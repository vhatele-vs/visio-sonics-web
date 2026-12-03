# Setup runbook — what I do, what needs you

You only need to act at four points. Everything else I handle.

## 1. HubSpot private app — you, about 5 minutes

🔐 **Requires your HubSpot login and 2FA.**

1. HubSpot → gear icon → **Integrations → Private Apps → Create a private app**.
2. Name: `Visio Sonics Website`.
3. Open the **Scopes** tab and add:
   - `crm.objects.contacts.read`
   - `crm.objects.contacts.write`
   - `crm.schemas.contacts.write`
   - `crm.objects.deals.read`
   - `crm.objects.deals.write`
   - `crm.schemas.deals.write`
4. Create the app, then **Show token** and copy it.
5. Open `D:\Development\visio-sonics\.env.local` and paste it after `HUBSPOT_ACCESS_TOKEN=`.
6. Tell me “token is in” — **do not paste the token into chat or a screenshot.**

## 2. Property setup and test — me, about 1 minute

Once the token is in place I run:

```powershell
node scripts/hubspot/setup-properties.mjs
node scripts/hubspot/test-enquiry.mjs
```

I’ll report whether the four properties exist and whether a test contact reads back correctly. If HubSpot rejects a scope or a property name, I’ll tell you exactly which one and what to change.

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

In HubSpot → Settings → Objects → Deals → Pipelines, create one pipeline called **Visio Sonics** with these stages:

`New Enquiry → Discovery → Proposal Draft → Proposal Sent → Signed → Invoice Sent → Closed Won → Closed Lost`

## 6. First test proposal — us, about 10 minutes

I will give you a test deal script:

1. Create a deal from the test contact.
2. Copy the four project fields.
3. Open the DocuGen card → Preview → check every placeholder.
4. Generate the PDF once (1 credit).
5. Send the signature envelope to your own email (4 credits).
6. Sign and confirm the signed PDF and audit trail.

## What needs your approval or password

| Moment | Why |
|---|---|
| HubSpot login / 2FA | Create the private app, copy the token |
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
