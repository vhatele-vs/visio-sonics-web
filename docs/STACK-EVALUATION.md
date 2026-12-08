# Visio Sonics stack evaluation and integration order

Evaluated 8 December 2026 against the repository, live DNS, and the live domain.

## 1. Layer-by-layer evaluation

| Layer | Current state | Live readiness | Main risk |
|---|---|---|---|
| **Next.js** | App Router, production build passes, 14 routes, images/video/SEO tested locally | Ready | Vercel is not building the repository |
| **Sanity** | `@sanity/client` reads published Case Studies and Service Pages; local copy fallback; Studio only local | Read path ready | Studio not deployed, so the owner cannot edit live content; public dataset |
| **Vercel + Cloudflare** | Domain `visiosonics.co.za` serves a separate 574-byte "Coming soon" project (`visio-sonics`, `prj_dAEbNGeX…`). The repo is not imported as a Vercel project. No `cf-ray` header, so Cloudflare is DNS-only (correct for Vercel). | **Blocked** | Wrong project/domain; pushing `main` deploys nothing |
| **Email** | Zoho MX (`mx.zoho.com`), SPF `include:zohomail.com`, DMARC `p=reject`; Resend DKIM (`resend._domainkey`) and `send.visiosonics.co.za` SPF/MX via Amazon SES | DNS ready; code needs env | Resend not yet verified end-to-end; alert code was uncommitted |
| **HubSpot + DocuGen** | Service key working; four properties on contacts and deals; contact + deal creation tested; currency now ZAR, time zone Johannesburg; DocuGen installed, template previewed, signature fields pending | Lead capture ready; proposals 90% | Signature envelope untested; DocuGen recipe can cache old templates |
| **Payments** | Manual EFT; no gateway; invoice via Zoho planned | Acceptable for volume | No automatic reconciliation or instant card/EFT; manual proof-of-payment |
| **Neon + R2** | Site does not query Postgres; no `DATABASE_URL`; backup workflow exists but secrets unset; R2 used only for backups | Not active | Backup is unverified; media still served from Vercel, not R2 |
| **Monitoring** | No Sentry or Better Stack in code; only Vercel logs | Gap | A failing form or deploy could go unnoticed |
| **Automation / socials** | Facebook/Instagram/LinkedIn links, Messenger/WhatsApp entry, Open Graph previews; Facebook assets ready. No Zapier, no auto-posting, no Pixel/feed | Social identity ready | Manual posting discipline; no automated lead/social workflows |

## 2. The one true launch blocker

**Vercel must build this repository and own the domain.** Everything else is either ready or can run after launch.

Evidence:

- Live title: `VisioSonics | Coming soon`
- `visio-sonics.vercel.app`: same static page
- `visio-sonics-web.vercel.app`: 404
- GitHub commit status: `pending`, with no Vercel check
- `.vercel/project.json`: project `visio-sonics` — the old static project

Fix: import `vhatele-vs/visio-sonics-web` as a new Vercel project, add `HUBSPOT_ACCESS_TOKEN`, deploy, then move `visiosonics.co.za` from the old project.

## 3. Integration order for live

### P0 — launch (today)

1. **Vercel project + domain** — import repo, root `./`, Next.js, production branch `main`, deploy.
2. **HubSpot token in Vercel** — `HUBSPOT_ACCESS_TOKEN` for Production and Preview.
3. **Resend enquiry alert** — set `RESEND_API_KEY` and `RESEND_ENQUIRY_FROM`; verify with one form submission.
4. **Form end-to-end** — confirm contact + deal + four fields in HubSpot and the alert in Zoho Mail.
5. **Privacy notice** — publish as drafted; legal review in parallel.

### P1 — first 48 hours

6. **Better Stack uptime** — monitor `https://visiosonics.co.za` and `/api/health` every minute; alert to `hello@`.
7. **Resend deliverability** — send one test from the verified domain; confirm DMARC alignment (SPF via `send.` subdomain, DKIM `resend`).
8. **DocuGen signature test** — preview deal, 5 credits, certificate of completion.
9. **Neon/R2 backup** — add GitHub secrets, run manually, restore into a Neon branch.

### P2 — first two weeks

10. **Sentry** — add `@sentry/nextjs` with a DSN, capture Server Action and image errors.
11. **Cloudflare R2 media** — move the 4.5 MB film and portfolio images only if Vercel egress grows; not needed at current volume.
12. **Zapier** — see section 5.
13. **Social pixels/feed** — Meta Pixel and LinkedIn Insight Tag only with consent; Instagram feed last.

## 4. Social integrations, in order

| Order | Integration | Status | Why |
|---|---|---|---|
| 1 | Open Graph/Twitter previews for Facebook and LinkedIn | Done | Every shared link renders correctly |
| 2 | Facebook profile and cover | Assets ready | First impression for referrals |
| 3 | Messenger and WhatsApp entry | Done | Low-friction conversations |
| 4 | Manual posting of case studies | Process | Luxury positioning; no auto-generated copy |
| 5 | Zapier: new Sanity case study → LinkedIn/Facebook draft | P2 | Saves time without posting unchecked |
| 6 | Meta Pixel + LinkedIn Insight Tag | P2 | Requires consent and privacy update |
| 7 | Instagram feed | P2 | Adds a Meta token and third-party requests |

Do not auto-post to Instagram. The brand depends on curated composition; schedule drafts, publish by hand.

## 5. Zapier recommendations

Zapier is a convenience layer, not a launch dependency. On the free plan (100 tasks/month, two-step Zaps), useful automations are:

1. **New HubSpot deal → email/Slack alert** — redundant with the Resend alert; add only if the team lives in Slack.
2. **Signed DocuGen document → create Zoho invoice reminder task** — if DocuGen exposes the trigger; otherwise manual.
3. **New Sanity case study → LinkedIn/Facebook draft** — reduces copy-paste; keep approval manual.
4. **Monthly backup-success check** — Better Stack or GitHub Actions is better suited.

Do not route the website form through Zapier. The Server Action writes to HubSpot directly; inserting Zapier adds latency and a failure point.

## 6. Cost and operations

| Layer | Plan | Watch |
|---|---|---|
| Vercel | Pro | Bandwidth from the film; image optimization |
| Cloudflare | Free | DNS-only for Vercel; DMARC reports |
| Zoho Mail | Free/paid mailbox | Deliverability, aliases |
| Resend | Free 3,000/month | Domain verification, DMARC alignment |
| HubSpot | Free | Contact/deal limits, workflow limits |
| DocuGen | Launch, 400 credits | 1 per document, 4 per signature envelope |
| Neon | Free | Compute/storage limits; no app usage yet |
| R2 | Free tier | Backup retention and lifecycle |
| Sentry | Free | Error quota |
| Better Stack | Free | Monitor count and check interval |
| Zapier | Free | 100 tasks/month |

## 7. Implemented in this pass

- Reviewed and retained the Resend enquiry alert, sent via `after()` so a slow email never delays the form response.
- Added `GET /api/health` for Better Stack and any uptime monitor.
- Documented the integration order above.

The alert contains only HubSpot record links — no client PII in email.
