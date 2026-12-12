# Visio Sonics

Next.js App Router site for Visio Sonics. The visual system is intentionally restrained: deep charcoal, warm neutrals, architectural photography, generous space, and concise narrative-led copy. New work should preserve that quiet, timeless character rather than introduce trend-driven motion, loud gradients, or technology-first language.

## Local development

```bash
npm ci
npm run dev
```

Useful checks: `npm run lint`, `npm run build`, and `npm.cmd --prefix cms run build` after Studio schema changes.

## Enquiry form and HubSpot

The `/contact` project enquiry form uses a Next.js Server Action and the HubSpot CRM Contacts API. The private token is read only on the server as `HUBSPOT_ACCESS_TOKEN`. Use a HubSpot **service key** (called a private app on older accounts) with the least privileges required, including `crm.objects.contacts.write`; never expose the token through a `NEXT_PUBLIC_` variable or client code.

Create these HubSpot contact properties (the setup script does this for you):

- `project_type` — dropdown with the six website options
- `project_location` — single-line text
- `project_timeline` — single-line text
- `project_vision` — multi-line text

```powershell
# with HUBSPOT_ACCESS_TOKEN in .env.local
node scripts/hubspot/setup-properties.mjs
node scripts/hubspot/test-enquiry.mjs
node scripts/hubspot/test-deal.mjs
```

The setup script creates the properties on contacts and deals; the test scripts create a temporary contact and a deal, verify every field and the association, then remove them. The website creates a contact and a deal in **New Enquiry** automatically. A deal failure is logged but never loses the contact. The proposal workflow — DocuGen, e-signature, Zoho Invoice, Resend — is documented in `docs/hubspot-docugen-workflow.md`.

Optional internal enquiry alert: set `RESEND_API_KEY` and `RESEND_ENQUIRY_FROM` (an address on a verified Resend domain). After HubSpot saves the lead, the form sends a short alert with record links to `hello@visiosonics.co.za`. It runs after the response and never blocks or fails the form. `GET /api/health` is available for Better Stack or any uptime monitor.

Optional error monitoring: set `NEXT_PUBLIC_SENTRY_DSN` in Vercel Production and Preview to activate Sentry. Error reporting is enabled without session replay or performance tracing. To upload readable source maps on builds, also set `SENTRY_ORG`, `SENTRY_PROJECT`, and the secret `SENTRY_AUTH_TOKEN`; source-map upload is disabled unless all three are present. Better Stack monitors can use `https://visiosonics.co.za/` and `https://visiosonics.co.za/api/health` with an HTTP GET check; alert notifications still need to be configured in the Better Stack account.

Spam and lead protection: the form uses a honeypot, a Cloudflare Turnstile challenge (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`; create the widget in Cloudflare and set both in Vercel), a per-IP rate limit, and a duplicate-submission guard. HubSpot calls retry on 429/5xx, and if HubSpot still cannot save the contact the full enquiry is emailed to the studio inbox through Resend. Without the Turnstile keys the form still works but is protected only by the honeypot and rate limit. The rate limit and duplicate guard are in-memory per server instance, so treat them as a speed bump, not a guarantee. Project types live in `lib/content/projectTypes.ts` and must match the HubSpot `project_type` dropdown.

The form requires acknowledgement of the privacy notice before submission. The notice at `/privacy` is a starting disclosure, not a legal opinion or proof of POPIA compliance. Before launch, confirm actual hosting/subprocessor locations, lawful basis and purpose, retention/deletion process, cross-border safeguards, operator agreements, Information Officer obligations, the data-subject request workflow, and the exact wording with South African privacy counsel. Do not treat enquiry acknowledgement as consent to unrelated marketing.

## Sanity CMS

Sanity Studio lives in `cms/`. The web app reads published Case Study and Service Page content through `@sanity/client`, using `SANITY_PROJECT_ID` and `SANITY_DATASET` (defaults target the existing `bhdds6xi/production` dataset). Public published queries need no secret. Keep future read, write, or preview tokens server-only and use a private dataset for confidential content.

Run the Studio:

```powershell
npm.cmd --prefix cms ci
npm.cmd --prefix cms run dev
```

What is CMS-driven now:

- Case studies: project listing, `/projects/[slug]` pages, and the homepage “Selected Work” section. Local project copy remains as an outage fallback.
- Service pages: `/services/[slug]` pages and the “In Detail” index on `/services`.

The schemas include room-by-room project storytelling, gallery imagery with required alt text, and editorial service-page sections. Existing Sanity records should be opened and saved so slugs and any newly desired fields are populated. Confirm the selected project and dataset belong to Visio Sonics before publishing. Keep photography licensing and client consent current, and write accurate image alt text.

The website does not embed the Studio, so content editors use the separately run Studio (or a deployed Studio) rather than a route in the production site.

## Social links, previews, and messaging

- Profile URLs live in `lib/config/social.ts`, used by the footer and the JSON-LD `sameAs` entries.
- `lib/seo/metadata.ts` builds complete Open Graph and Twitter metadata for every page. Keep using it: Next.js replaces a page's `openGraph` object wholesale, so a page that defines its own block must include the image, site name, and locale.
- After deploying, re-scrape shared links with Facebook Sharing Debugger and LinkedIn Post Inspector; both cache previews.
- `components/chat/ChatEntry.tsx` adds a plain-link WhatsApp/Messenger entry (no chat SDK, no third-party script). It is **off by default**: a floating chat launcher reads consumer-grade and invites unqualified conversations. Set `NEXT_PUBLIC_CHAT_ENTRY_ENABLED=true` for a campaign or event where instant messaging suits the audience.

Before launch, confirm the WhatsApp number is enabled on WhatsApp (a landline will not work) and that `m.me/<username>` resolves to the correct Facebook Page — or replace it with the numeric Page ID. There is no messaging SDK, so no additional consent is required, but conversations move to those platforms under their own terms.

## Analytics and consent

- A consent banner loads before any analytics. No HubSpot script is requested until **Accept analytics** is chosen; the choice is stored in `localStorage` and can be changed via **Cookie preferences** in the footer.
- `components/analytics/HubSpotTracking.tsx` loads the HubSpot tracking code with `next/script` after consent, records client-side route changes, and the enquiry form calls `identify` with the visitor's email after a successful submission so HubSpot can connect the session to the contact.
- Set the public `NEXT_PUBLIC_HUBSPOT_PORTAL_ID` (not a secret). The code falls back to `149890294`.
- **Disable HubSpot's own cookie banner** in the portal (Settings → Privacy & Consent → Cookie banner) and let this banner be the single consent source. If HubSpot's banner remains on an opt-in policy, it can block analytics cookies even after the visitor accepts here.
- Verify tracking in Chrome or Edge. Brave Shields, ad blockers, and privacy extensions can block the script or its cookies even when consent is given.
- The privacy notice explains HubSpot cookies and withdrawal; have it reviewed with the rest of the notice.

## DNS, deployment, and external services

Verify Cloudflare DNS, Vercel environment variables and domains, HubSpot notifications, and Sanity dataset ownership in their respective dashboards.

If another third-party script is added, load it with `next/script` using `strategy="afterInteractive"`, add its origins to `lib/security/csp.ts`, and update `/privacy` plus the consent controls before activation.

## Security

Environment files are excluded by `.gitignore`. Keep secrets server-only and rotate anything that has been exposed. Audit the website and the separate Studio package after updating their dependencies.
