# HubSpot + DocuGen — proposal workflow

This is the operational layer behind the website enquiry form. It uses only free tiers: HubSpot Free, DocuGen Launch (400 credits/month), Zoho Invoice Free, Resend Free.

## 1. The flow

```
Website form
  → Server Action (HubSpot Contacts API + Deals API)
  → Contact created with project_* properties
  → Deal created in "New Enquiry", associated with the contact
  → Team qualifies and moves the deal through the pipeline
  → Discovery call + static PDF pitch (0 DocuGen credits)
  → Client approves direction
  → DocuGen recipe on the Deal: proposal PDF + e-signature (5 credits)
  → Signed → Deal stage "Signed"
  → Zoho Invoice (ZAR, VAT) → Resend email
  → Payment → Deal stage "Closed Won"
```

The website creates both the contact and a deal in the **New Enquiry** stage. If deal creation fails, the contact is still saved — the enquiry is never lost — and the failure is logged for follow-up. Qualification and every later stage remain a business decision.

## 2. HubSpot service key

Create a **service key** in HubSpot → Settings → Integrations → Service Keys. Private/legacy apps are retired on newer accounts. A project-based app is only needed for webhooks, UI extensions, or OAuth — this integration does not need one.

Scopes:

| Scope | Why |
|---|---|
| `crm.objects.contacts.read` | Verify and test contacts |
| `crm.objects.contacts.write` | Create/update enquiries |
| `crm.schemas.contacts.write` | Create the custom properties |
| `crm.objects.deals.read` | Read deals and pipelines |
| `crm.objects.deals.write` | Create deals automatically |
| `crm.schemas.deals.write` | Create the deal properties |

Copy the token into `.env.local` (local) and into Vercel → Settings → Environment Variables (production). Never prefix it with `NEXT_PUBLIC_`.

Then run, from the project root:

```powershell
node scripts/hubspot/setup-properties.mjs
node scripts/hubspot/test-enquiry.mjs
node scripts/hubspot/test-deal.mjs
```

The first creates the four properties on Contacts and Deals. The second creates a test contact, checks every field, and deletes it again. Both read `HUBSPOT_ACCESS_TOKEN` from the environment or `.env.local`.

## 3. Properties

Created by the setup script, on both Contacts and Deals:

| Internal name | Type | Form source |
|---|---|---|
| `project_type` | Dropdown (6 options) | Project Type |
| `project_location` | Single-line text | Project Location |
| `project_timeline` | Single-line text | Project Timeline |
| `project_vision` | Multi-line text | Share Your Vision |
| `investment_display` | Single-line text (deal only) | Typed as `R 850 000 excluding VAT` |

The website maps the visitor's name to `firstname`, email to `email`, phone to `phone`, and the rest to the four project properties above.

## 4. Deal pipeline

No new pipeline is required. The account already has a default Sales Pipeline:

1. New Enquiry (`appointmentscheduled`)
2. Qualified
3. Consultation Booked
4. Proposal Sent
5. Decision Pending
6. Closed Won
7. Closed Lost

The website creates every deal in **New Enquiry**. If your plan allows adding stages, add **Signed** between Decision Pending and Closed Won, and **Invoice Sent** before Closed Won. If it does not, use Decision Pending while awaiting signature and move to Closed Won only after payment; record the invoice date in a note.

Deal naming convention: `Surname — Project Type` (for example, `Smith — Home Cinema`).

Deal creation copies `project_type`, `project_location`, `project_timeline`, and `project_vision` automatically. If a deal is created manually, copy those fields from the contact.

### Account currency and time zone

Set these once in HubSpot → Settings → Account Management → **Account Defaults**:

- **Company currency:** South African Rand (ZAR)
- **Time zone:** (GMT+02:00) Johannesburg

If the portal was created with USD and currency is locked, ask HubSpot support to change it. The proposal does **not** depend on that setting: it uses the text property `investment_display`, so the document always reads in rand even if the portal currency is wrong.

Useful deal properties: `amount` (numeric, for reporting), `investment_display` (formatted ZAR text used in the proposal), `closedate`, and a `proposal_number` text property you control.

## 5. DocuGen setup

1. Install **DocuGen** from the HubSpot Marketplace. The Launch plan is **$0 with 400 credits/month** and works with any HubSpot plan, including Free.
2. Open a Deal → add the **DocuGen card** to the deal view.
3. Create the proposal template as a **Word `.docx`** (maximum 5 MB). DocuGen uses your own Word file, not a proprietary editor.
4. Keep the template **ASCII-only**: plain hyphens (`-`), straight quotes, no en dashes or smart quotes. DocuGen can render typographic characters as mojibake such as `Weeks 1â€“2`. If you edit the file in Word, turn off AutoCorrect's smart quotes and dash replacement first.
5. Insert properties with DocuGen's property picker. Placeholders use object paths, for example:

```
{{ deal.dealname }}
{{ deal.investment_display }}
{{ deal.project_location }}
{{ deal.project_timeline }}
{{ deal.project_vision }}
{{ contact.firstname }}
{{ contact.email }}
{{ contact.phone }}
```

Use the picker rather than typing from memory — it inserts the exact path for your portal, including custom properties.

`deal.amount` is numeric and follows the portal's company currency. Do **not** place it in a client proposal. Use `deal.investment_display`, a text property where you type the rand figure exactly as it should appear.

6. Add signers and signing fields:
   - In the Live editor, expand the **Signature** accordion → **Add signer**.
   - **Signer 1:** `Contact` — the client contact associated with the deal.
   - **Signer 2:** `Specific email address` — `hello@visiosonics.co.za`, or the person who countersigns. A specific address avoids failures when a deal owner is unset.
   - **Signing order:** Sequential — client first, Visio Sonics countersigns second.
   - Place **Signature**, **Name**, and **Date** (type: *Date signer signs*) under each heading in the Acceptance section. Optionally add **Initials** on every page.
   - Mark Signature and Name as **required**.
   - The template now leaves blank space under each acceptance heading; do not type manual underscore lines.

7. Signature settings:
   - Signing order: **Sequential**, with the client first.
   - Check **Only send when every signer's email is found**.
   - Reminders: every **3 days**; expire unsigned documents after **30 days** (the proposal validity).
   - Sender notifications: sent, opened, signed, declined.
   - Email subject and body: keep them short and in the brand voice. CC `hello@visiosonics.co.za`.
   - Send the **certificate of completion** to all signers.
   - A single decline ends the request for every signer.

8. Click **Save and close**, then **Preview**. Use **View as** to check the document as each signer sees it.

9. Generate and send: one PDF (1 credit) plus one signature envelope (4 credits) = **5 credits**. Previews remain free.

## 6. Proposal structure

1. **Cover** — client name, project, date, proposal reference.
2. **Understanding** — the brief in the client's language, from `project_vision`.
3. **Recommended approach** — architecture-first, invisible technology.
4. **Scope** — by room or discipline; what is included.
5. **Investment** — ZAR, excluding VAT, payment schedule, validity (30 days).
6. **Assumptions and exclusions** — what is not included, dependencies on other trades.
7. **Programme** — key dates and responsibilities.
8. **Terms** — change control, warranty, POPIA, acceptance.
9. **Signatures** — DocuGen signature fields.

Keep the design consistent with the website: restrained typography, generous white space, no equipment catalogue.

## 7. Credits

| Action | Credits |
|---|---:|
| Preview | 0 |
| Generated PDF | 1 |
| Generated PDF + Word | 2 |
| Signature envelope (any number of signers/documents) | 4 |

A proposal with one PDF and one signature send costs **5 credits**. At 400/month that is 80 proposals — far above the expected volume. The discipline that matters:

- Send a **static PDF pitch** after discovery. Generate nothing in DocuGen until the client approves the direction.
- Generate **PDF only**.
- Always preview first.
- One signature envelope per proposal, not one per revision.

## 8. After signature

1. DocuGen attaches the signed PDF to the deal and records the audit trail.
2. Move the deal to **Signed**.
3. Create the invoice in **Zoho Invoice**: same line items, ZAR, 15% VAT, reference the proposal number and deal.
4. Send it from `hello@visiosonics.co.za` via **Resend**, with the signed proposal attached or linked.
5. Log the invoice and send date on the deal; move to **Invoice Sent**.
6. On payment (EFT or Paystack link), move to **Closed Won** and start onboarding.

## 9. Test checklist

- [ ] `node scripts/hubspot/setup-properties.mjs` reports all properties present.
- [ ] `node scripts/hubspot/test-enquiry.mjs` passes.
- [ ] `node scripts/hubspot/test-deal.mjs` passes.
- [ ] Submit the website form; the contact **and** a deal in New Enquiry appear with all four project fields.
- [ ] Confirm the deal is associated with the contact, and the DocuGen card is visible.
- [ ] Preview the proposal with that deal; no empty or `undefined` placeholders.
- [ ] Generate the PDF once; confirm ZAR formatting and VAT wording.
- [ ] Send the envelope to your own address; sign; confirm the audit trail and signed PDF.
- [ ] Create a Zoho invoice; send via Resend; log it on the deal.
- [ ] Submit a second enquiry with the same email; confirm the contact updates and a new deal is created.

## 10. Limits and responsibilities

- The website creates a deal in the **default pipeline, New Enquiry stage**. Override with `HUBSPOT_DEAL_PIPELINE_ID` and `HUBSPOT_DEAL_STAGE_ID`, or disable with `HUBSPOT_CREATE_DEALS=false`. If deal creation fails, the contact is still saved and the error is logged — create the deal manually from the contact.
- DocuGen is configured in the HubSpot UI, not through code. There is no DocuGen API call in this repository.
- Free HubSpot workflow features are limited; stage changes may be manual. Do not promise automation that the plan does not include.
- POPIA: client data now lives in HubSpot, DocuGen, Zoho, and Resend. Confirm each processor’s terms, retention, and cross-border safeguards; the privacy notice must reflect them.
- Never put card details, ID numbers, or alarm codes in a proposal or a CRM field.
