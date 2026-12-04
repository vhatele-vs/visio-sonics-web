# Visio Sonics - go-live To Do

**Definition of live:** `visiosonics.co.za` serves the new site; the enquiry form creates a HubSpot contact and a deal; images, film, SEO, privacy notice and mobile layout work. **DocuGen signatures are not a launch blocker** - they continue after the site is live.

## Critical path (today, about 45 minutes)

| # | Task | Owner | Time | Done when |
|---|---|---|---|---|
| 1 | Merge release into `main` | Done locally - `main` is at `9f92d11` | - | `main` contains the release |
| 2 | Add `HUBSPOT_ACCESS_TOKEN` in Vercel for **Production** and **Preview** | You - Vercel login | 3 min | Variable saved in both environments |
| 3 | Push `main` to GitHub | You - GitHub login/2FA | 2 min | `origin/main` at `9f92d11` |
| 4 | Let Vercel build the preview from `main` | Automatic | 3 min | Preview URL is green |
| 5 | Test the preview: submit the form, confirm contact **and** deal with four fields; check film, six images, mobile | Me + you | 10 min | Contact and deal appear in HubSpot; visuals correct |
| 6 | Promote to production and open `https://visiosonics.co.za` | You - Vercel | 5 min | Domain serves the new site, not "Coming soon" |
| 7 | Post-deploy checks: all routes 200, video range, OG previews, sitemap, robots | Me | 10 min | Report with any failures |

**Gate:** do task 2 before task 3. A push triggers a production deploy; if the token is missing, the form fails live.

## Parallel - does not block launch

| Task | Owner | Notes |
|---|---|---|
| Privacy notice legal review | You + counsel | Current notice is a working disclosure; have it reviewed this week. Do not let the review hold the technical deploy if you accept the interim risk. |
| HubSpot currency and time zone | You | Account Defaults: ZAR and Johannesburg. The proposal already uses a text field, so documents are correct either way. |
| Facebook profile and cover upload | You | Assets ready in `docs/social/facebook`. |
| DocuGen signature test | Us | After launch; 5 credits. No client sees it until it passes. |
| Zoho Invoice and Resend templates | Us | After the first signed proposal. |
| Deploy Sanity Studio | Us | Optional; the site works without it. Content can be edited locally or the Studio deployed later. |
| Neon backup secrets and test | You | Ops hygiene, not launch. |

## Deliberately postponed - do not let these delay launch

1. DocuGen signature envelope and certificate testing.
2. New HubSpot pipeline stages; the default pipeline is sufficient.
3. Currency conversion or historical deal cleanup.
4. Instagram feed, Meta Pixel, LinkedIn Insight Tag.
5. Social auto-posting from Sanity.
6. Performance micro-optimisation beyond the current build.

## What I can do now

- Keep `main` ready and verify the build.
- Run the full post-deploy route, SEO, video and form checks once a URL exists.
- Confirm the contact and deal in HubSpot after your test submission.
- Fix anything that fails, without touching DocuGen until the site is live.

## What needs you

1. **Vercel login** - add the HubSpot token to Production and Preview.
2. **GitHub login/2FA** - push `main`.
3. **Vercel** - confirm the production deployment and domain.
4. **Legal** - send the privacy notice to counsel.
5. **HubSpot** - change currency and time zone when convenient.

## First 24 hours after launch

- [ ] Submit one real enquiry from a phone.
- [ ] Confirm contact + deal in HubSpot with the four project fields.
- [ ] Confirm the film plays and the six images are correct on mobile.
- [ ] Re-scrape the homepage with Facebook Sharing Debugger and LinkedIn Post Inspector.
- [ ] Submit `sitemap.xml` in Google Search Console.
- [ ] Send one internal DocuGen signature test (5 credits).
- [ ] Create a Zoho invoice for the internal deal and send it via Resend.
