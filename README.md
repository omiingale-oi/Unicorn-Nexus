# Unicorn Nexus website

Plain pages, no server and no packages to install. Needs Node 22.18 or newer.

| To do this | Run |
| --- | --- |
| Build the site into `dist/` | `node build.mjs` |
| Look at it on this computer | `node tools/serve.mjs`, then open http://localhost:4820 |
| Same, with a pretend database | `node tools/serve.mjs --mock` (build with `NEXT_PUBLIC_SUPABASE_URL=http://localhost:4820`) |

The build stops if any internal link, picture or redirect is broken.

## Where things are

- `data/` service pages, city pages and articles. Edit the words here.
- `src/lib/home-content.mjs` homepage words. `src/pages/main.mjs` the other pages.
- `public/gallery/` put a photo here and it appears on the Gallery page.
- `src/site.css` the look. `src/site.js` the interactions, contact form and QR cards.
- `src/sound.js` every sound. They are made by the browser, so there are no audio files. `RULES` says which button makes which sound, `phrase` is the background music. Keep it calm: no hums, no constant noise, no sound tied to scrolling.
- `supabase/functions/notify-enquiry/` sends the enquiry email.

## Going live on Railway

1. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (same values as the old site). The build refuses to run on Railway without them.
2. Build command `node build.mjs`, output directory `dist`, no start command.
3. Redirects and headers come from `dist/_redirects` and `dist/_headers`. Clean addresses come from `vercel.json`.

## Enquiry email (needed before launch)

Without this, enquiries are saved in Supabase but nobody is emailed.

1. In Supabase, deploy the function `notify-enquiry` with JWT verification off. It checks its own secret.
2. Add the secrets `RESEND_API_KEY`, `ENQUIRY_INBOX` (the address that gets enquiries) and `WEBHOOK_SECRET` (any long random text).
3. Database, Webhooks: on INSERT into `contact_enquiries`, call the function with the header `x-webhook-secret` set to the same text.
4. Send one test enquiry and check the inbox.

## QR sign-in

Supabase, Authentication, URL Configuration: add `https://<address>/qr-generator` for every address the site runs on.
