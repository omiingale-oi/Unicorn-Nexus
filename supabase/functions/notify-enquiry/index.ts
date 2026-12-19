// Emails every new website enquiry to the Unicorn Nexus inbox.
// Runs on Supabase (not Railway) when a row is added to contact_enquiries.
// Secrets to set in Supabase: RESEND_API_KEY, ENQUIRY_INBOX, WEBHOOK_SECRET.

const env = (k: string) => Deno.env.get(k) ?? "";
const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

Deno.serve(async (req) => {
  const secret = env("WEBHOOK_SECRET");
  if (!secret || req.headers.get("x-webhook-secret") !== secret) {
    return new Response("Not allowed", { status: 401 });
  }

  const { type, table, record } = await req.json().catch(() => ({}));
  if (type !== "INSERT" || table !== "contact_enquiries" || !record) {
    return new Response("Ignored", { status: 200 });
  }

  const row = (label: string, value: unknown) =>
    `<p><strong>${label}:</strong><br />${esc(value).replace(/\n/g, "<br />")}</p>`;
  const line = `<hr style="border: 0; border-top: 1px solid #ddd; margin: 20px 0;" />`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Unicorn Nexus <onboarding@resend.dev>",
      to: [env("ENQUIRY_INBOX")],
      reply_to: record.email,
      subject: `New Enquiry - ${String(record.service ?? "").replace(/\s+/g, " ").slice(0, 100)}`,
      html: `<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">
        <h2 style="margin-bottom: 20px;">New Contact Enquiry</h2>
        <p>You have received a new enquiry through the Unicorn Nexus website.</p>
        ${line}
        ${row("Name", record.name)}
        ${row("Phone", record.phone)}
        ${row("Email", record.email)}
        ${row("Service", record.service)}
        ${row("Message", record.message || "No message provided.")}
        ${line}
        <p style="color: #666; font-size: 13px;">This enquiry was submitted from the Unicorn Nexus 360 website.</p>
      </div>`,
    }),
  });

  if (!res.ok) {
    console.error("Resend error:", res.status, await res.text());
    return new Response("Email failed", { status: 502 });
  }
  return new Response("Sent", { status: 200 });
});
