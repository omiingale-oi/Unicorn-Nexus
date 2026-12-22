# Unicorn Nexus website

Plain pages, no server and no packages to install. Needs Node 22.18 or newer.

| To do this | Run |
| --- | --- |
| Build the site into `dist/` | `node build.mjs` |
| Look at it on this computer | `node tools/serve.mjs`, then open http://localhost:4820 |
| Same, with a pretend database | `node tools/serve.mjs --mock` (build with `MOCK_DB=http://localhost:4820`) |

The build stops if any internal link, picture or redirect is broken.

## Where things are

- `data/` service pages, city pages and articles. Edit the words here.
- `src/lib/home-content.mjs` homepage words. `src/pages/main.mjs` the other pages.
- `public/gallery/` put a photo here and it appears on the Gallery page.
- `src/site.css` the look. `src/site.js` the interactions, contact form and QR cards.
- `src/sound.js` every sound. They are made by the browser, so there are no audio files. `RULES` says which button makes which sound, `phrase` is the background music. Keep it calm: no hums, no constant noise, no sound tied to scrolling.
- `supabase/setup.sql` the whole database: enquiries, the enquiry email, and QR cards (10 for each Google account).
- `supabase/nightly-backup.sql` emails a copy of all cards and enquiries at 2:00 am India time when something changed, and every Sunday. Run it last. The top of the file says how to bring everything back.
- `supabase/no-internet-enquiries.sql` lets the no-internet page send a phone number without an email. Run it after `setup.sql`. The page is `src/offline.html`, shown by `src/sw.js`.
- `supabase/card-designs.sql` remembers which design a QR card uses. Run it after `setup.sql`. The designs are in `src/card-face.js` and `src/card-face.css`.
- `supabase/card-rules.sql` what each box of a QR card accepts. Run it after `setup.sql`. The form uses the same rules from `src/card-rules.js`; change both together.
- `supabase/cards-per-gmail.sql` the one-time update for a database made before 23 December 2026. Never run it after a new `setup.sql`.

## Going live on Railway

1. No variables are needed. The database address and its public key are in `build.mjs`. Never put a secret key there.
2. Build command `node build.mjs`, output directory `dist`, no start command.
3. Redirects and headers come from `dist/_redirects` and `dist/_headers`. Clean addresses come from `vercel.json`.

## Database (Supabase, company account)

1. New project, then SQL Editor: run `supabase/setup.sql` once, then `supabase/card-rules.sql` , `supabase/card-designs.sql`, `supabase/no-internet-enquiries.sql` and `supabase/nightly-backup.sql`.
2. Vault: add `resend_api_key` (from Resend) and `enquiry_inbox` (the address that gets enquiries). Without them enquiries are saved but not emailed.
3. Authentication, Providers: Google on, Email off. In Google Cloud (project `unicorn-nexus-qr`) the client's redirect URIs must include `https://www.unicornnexus360.com/qr-generator`, so the Google screen names the website, and the Supabase callback as a fallback. A card belongs to the Google account with the same email, so email sign-up must stay off.
4. Send one test enquiry and check the inbox. Email problems show in the table `net._http_response`.

The free database pauses after a quiet week. `.github/workflows/keep-database-awake.yml` on the `main` branch looks something up every 6 hours so it stays awake. With the repository secret `SUPABASE_ACCESS_TOKEN` it can also wake a paused database.

## QR sign-in

Supabase, Authentication, URL Configuration: add `https://<address>/qr-generator` for every address the site runs on.
