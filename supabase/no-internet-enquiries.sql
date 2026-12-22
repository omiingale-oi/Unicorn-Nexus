-- The no-internet page (src/offline.html) asks only for a phone number, so an enquiry from there may come without an email.
-- Every other enquiry still needs one. Safe to run again.
begin;
alter table public.contact_enquiries alter column email drop not null;
alter table public.contact_enquiries drop constraint if exists contact_enquiries_email_needed;
alter table public.contact_enquiries add constraint contact_enquiries_email_needed check (email is not null or service = 'No internet page');
create or replace function private.email_enquiry() returns trigger language plpgsql security definer set search_path = '' as $$
declare
  api_key text;
  inbox text;
  line constant text := '<hr style="border: 0; border-top: 1px solid #ddd; margin: 20px 0;" />';
begin
  -- a flood of fake enquiries must not become a flood of emails
  if (select count(*) from public.contact_enquiries where created_at > now() - interval '1 hour') > 30 then
    return new;
  end if;
  select decrypted_secret into api_key from vault.decrypted_secrets where name = 'resend_api_key';
  select decrypted_secret into inbox from vault.decrypted_secrets where name = 'enquiry_inbox';
  if api_key is null or inbox is null then
    raise warning 'Enquiry saved, but email is not set up';
    return new;
  end if;
  perform net.http_post(
    url := 'https://api.resend.com/emails',
    headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer ' || trim(api_key)),
    body := jsonb_strip_nulls(jsonb_build_object(
      'from', 'Unicorn Nexus <onboarding@resend.dev>',
      'to', jsonb_build_array(trim(inbox)),
      'reply_to', new.email, -- left out when there is no email
      -- the name keeps Gmail from bundling different clients into one conversation
      'subject', 'New Enquiry - ' || regexp_replace(new.name || ' - ' || new.service, '\s+', ' ', 'g'),
      'html', '<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">'
        || '<h2 style="margin-bottom: 20px;">New Contact Enquiry</h2>'
        || '<p>You have received a new enquiry through the Unicorn Nexus website.</p>' || line
        || '<p><strong>Name:</strong><br />' || private.esc(new.name) || '</p>'
        || '<p><strong>Phone:</strong><br />' || private.esc(new.phone)
        || '<br /><a href="tel:+91' || new.phone || '">Call</a> &nbsp;|&nbsp; <a href="https://wa.me/91' || new.phone || '">WhatsApp</a></p>'
        || '<p><strong>Email:</strong><br />' || private.esc(coalesce(new.email, 'Not given. Please call this person.')) || '</p>'
        || '<p><strong>Service:</strong><br />' || private.esc(new.service) || '</p>'
        || '<p><strong>Message:</strong><br />' || private.esc(coalesce(new.message, 'No message provided.')) || '</p>' || line
        || '<p style="color: #666; font-size: 13px;">This enquiry was submitted from the Unicorn Nexus 360 website.</p></div>'
    ))
  );
  return new;
exception when others then
  raise warning 'Enquiry saved, but the email failed: %', sqlerrm;
  return new;
end $$;
commit;
