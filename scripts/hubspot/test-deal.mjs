// Tests automatic deal creation and contact association.
//   node scripts/hubspot/test-deal.mjs
// Requires HUBSPOT_ACCESS_TOKEN with contacts/deals read-write.

import fs from "node:fs";
import path from "node:path";

const BASE = "https://api.hubapi.com";

function loadEnv() {
  if (process.env.HUBSPOT_ACCESS_TOKEN) return;
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    const [, key, value] = match;
    if (!process.env[key]) process.env[key] = value.replace(/^["']|["']$/g, "");
  }
}

loadEnv();

const token = process.env.HUBSPOT_ACCESS_TOKEN;
if (!token) {
  console.error("HUBSPOT_ACCESS_TOKEN is not set.");
  process.exit(1);
}

async function api(endpoint, options = {}) {
  const response = await fetch(`${BASE}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });
  const text = await response.text();
  let body = null;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      body = text;
    }
  }
  return { status: response.status, body };
}

const stamp = Date.now();
const email = `deal-test+${stamp}@example.com`;

const contact = await api("/crm/v3/objects/contacts", {
  method: "POST",
  body: JSON.stringify({
    properties: {
      email,
      firstname: "Deal Test",
      project_type: "Private Cinema",
      project_location: "Cape Town",
      project_timeline: "Q3 2027",
      project_vision: "Automated deal test.",
    },
  }),
});

if (contact.status !== 201) {
  console.error(`FAIL contact ${contact.status}: ${JSON.stringify(contact.body)}`);
  process.exit(1);
}

const contactId = contact.body?.id;
let dealId = null;
let ok = true;

try {
  const deal = await api("/crm/v3/objects/deals", {
    method: "POST",
    body: JSON.stringify({
      properties: {
        dealname: "Test — Private Cinema",
        description: "Automated deal test.",
        pipeline: process.env.HUBSPOT_DEAL_PIPELINE_ID || "default",
        dealstage: process.env.HUBSPOT_DEAL_STAGE_ID || "appointmentscheduled",
        project_type: "Private Cinema",
        project_location: "Cape Town",
        project_timeline: "Q3 2027",
        project_vision: "Automated deal test.",
      },
      associations: [
        {
          to: { id: contactId },
          types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 3 }],
        },
      ],
    }),
  });

  if (deal.status !== 201) {
    console.error(`FAIL deal ${deal.status}: ${JSON.stringify(deal.body)}`);
    process.exitCode = 1;
  } else {
    dealId = deal.body.id;

    const read = await api(
      `/crm/v3/objects/deals/${dealId}?properties=dealname,pipeline,dealstage,project_type,project_location,project_timeline,project_vision&associations=contacts`,
    );

    const expected = {
      dealname: "Test — Private Cinema",
      pipeline: process.env.HUBSPOT_DEAL_PIPELINE_ID || "default",
      dealstage: process.env.HUBSPOT_DEAL_STAGE_ID || "appointmentscheduled",
      project_type: "Private Cinema",
      project_location: "Cape Town",
      project_timeline: "Q3 2027",
      project_vision: "Automated deal test.",
    };

    for (const [key, value] of Object.entries(expected)) {
      const actual = read.body?.properties?.[key];
      if (actual === value) {
        console.log(`ok       ${key} = ${actual}`);
      } else {
        ok = false;
        console.error(`MISMATCH ${key}: expected "${value}", got "${actual}"`);
      }
    }

    const associated = read.body?.associations?.contacts?.results?.[0]?.id;
    if (associated === contactId) {
      console.log(`ok       associated contact ${associated}`);
    } else {
      ok = false;
      console.error(`MISMATCH association: expected ${contactId}, got ${associated}`);
    }
  }
} finally {
  if (dealId) await api(`/crm/v3/objects/deals/${dealId}`, { method: "DELETE" });
  if (contactId) await api(`/crm/v3/objects/contacts/${contactId}`, { method: "DELETE" });
  console.log("Cleaned up test deal and contact.");
}

console.log(ok && !process.exitCode ? "\nPASS: deal creation works." : "\nFAIL: see mismatches above.");
process.exit(ok && !process.exitCode ? 0 : 1);
