# Setup runbook — what I do, what needs you

You only need to act at four points. Everything else I handle.

## 1. HubSpot service key — you, about 5 minutes

🔐 **Requires your HubSpot login and 2FA.**

Private/legacy apps are retired on this account. **Create a service key, not a project-based app** — a project is only for webhooks or UI extensions, which this integration does not use.

1. HubSpot → gear icon → **Integrations → Service Keys → Create service key**. (If your account still shows **Private Apps**, use that page instead.)
2. Name: `Visio Sonics Website`.
3. Add scopes:
   - `crm.objects.contacts.read`
   - `crm.objects.contacts.write`
   - `crm.schemas.contacts.write`
   - `crm.objects.deals.read`
   - `crm.objects.deals.write`
   - `crm.schemas.deals.write`
4. Create the key, copy it, and open `D:\Development\visio-sonics\.env.local`; paste it after `HUBSPOT_ACCESS_TOKEN=`.
5. Tell me “token is in” — **do not paste the key into chat or a screenshot.**

## 2. Property setup and test — me, about 1 minute

Once the token is in place I run:

```powershell
node scripts/hubspot/setup-properties.mjs
node scripts/hubspot/test-enquiry.mjs
node scripts/hubspot/test-deal.mjs
```

I’ll report whether the four properties exist, whether a test contact reads back correctly, and whether a test deal is created and associated. If HubSpot rejects a scope or a property name, I’ll tell you exactly which one and what to change.

## 3. Production token — you, about 3 minutes

🔐 **Requires your Vercel login.**

1. Vercel → the Visio Sonics project → **Settings → Environment Variables**.
2. Add `HUBSPOT_ACCESS_TOKEN` with the same value, for **Production** and **Preview**.
3. Redeploy.

Until the site is deployed, we test the form locally with `npm run dev`.

## 4. DocuGen — you, about 5 minutes

🔐 **Requires your HubSpot login.**

1. HubSpot Marketplace → search **DocuGen** → **Install**.
2. Choose the **Launch** plan: $0, 400 credits/month.
3. Open any Deal → **Add the DocuGen card** to the deal view.
4. Tell me it is installed. I will give you the proposal template and the exact placeholder map; you upload it and click through the recipe.

## 5. Pipeline — you, about 3 minutes

In HubSpot → Settings → Objects → Deals → Pipelines, the default Sales Pipeline already contains the stages we need: **New Enquiry → Qualified → Consultation Booked → Proposal Sent → Decision Pending → Closed Won/Lost**. No new pipeline is required. If your plan allows, add **Signed** and **Invoice Sent** before Closed Won.

While you are in Settings → **Account Management → Account Defaults**, also set:

- **Company currency:** South African Rand (ZAR)
- **Time zone:** (GMT+02:00) Johannesburg

If currency is locked, ask HubSpot support to change it. The proposal template uses a text field, so documents remain in rand even if the portal currency is wrong.

## 6. First test proposal — us, about 10 minutes

I will give you a test deal script:

1. Submit a test enquiry — the contact and a deal in New Enquiry are created automatically.
2. Open the deal; confirm the four project fields were copied.
3. Open the DocuGen card → Preview → check every placeholder.
4. Generate the PDF once (1 credit).
5. Send the signature envelope to your own email (4 credits).
6. Sign and confirm the signed PDF and audit trail.

## What needs your approval or password

| Moment | Why |
|---|---|
| HubSpot login / 2FA | Create the service key, copy it |
| Vercel login | Add the production token and redeploy |
| DocuGen install | Marketplace installation is account-level |
| UAC prompt | Only if a local command needs elevation; the HubSpot scripts do not |
| Anything that spends money | DocuGen paid plan, HubSpot upgrade, Zoho paid tier |

## What I handle without you

- Running the setup and test scripts.
- Reading the results and correcting property names, scopes, or payloads.
- Writing and updating the Word proposal template.
- Mapping placeholders and fixing empty fields.
- Adding automatic deal creation after the manual flow is proven.
- Keeping the repository clean and documenting each change.

## Safety rules

- The token lives only in `.env.local` and Vercel. It is never committed, never put in `NEXT_PUBLIC_`, and never pasted into chat.
- If a token is ever exposed, revoke it in HubSpot immediately and create a new one.
- Test contacts use `@example.com` addresses and are deleted by the test script.
