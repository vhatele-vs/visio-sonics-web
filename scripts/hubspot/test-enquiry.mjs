// End-to-end test of the contact properties used by the website form.
//   node scripts/hubspot/test-enquiry.mjs
//   node scripts/hubspot/test-enquiry.mjs --keep
//
// Creates a test contact, verifies every custom property, and deletes it again
// unless --keep is passed. Requires HUBSPOT_ACCESS_TOKEN with contact read/write.

import fs from "node:fs";
import path from "node:path";

const BASE = "https://api.hubapi.com";
const keep = process.argv.includes("--keep");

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
  console.error("HUBSPOT_ACCESS_TOKEN is not set. Add it to .env.local or the environment.");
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

  let body = null;
  const text = await response.text();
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
const email = `integration-test+${stamp}@example.com`;
const properties = {
  email,
  firstname: "Integration Test",
  phone: "+27000000000",
  project_type: "Luxury Residence",
  project_location: "Johannesburg",
  project_timeline: "Q2 2027",
  project_vision: "Automated integration test from scripts/hubspot/test-enquiry.mjs.",
};

const propertyList = Object.keys(properties).join(",");

console.log(`Test contact: ${email}`);

let create = await api("/crm/v3/objects/contacts", {
  method: "POST",
  body: JSON.stringify({ properties }),
});

let contactId = create.body?.id ?? null;

if (create.status === 409) {
  console.log("Contact already exists; updating by email.");
  const update = await api(
    `/crm/v3/objects/contacts/${encodeURIComponent(email)}?idProperty=email`,
    { method: "PATCH", body: JSON.stringify({ properties }) },
  );
  if (update.status !== 200) {
    console.error(`FAIL update ${update.status}: ${JSON.stringify(update.body)}`);
    process.exit(1);
  }
  contactId = update.body?.id ?? null;
} else if (create.status !== 201 && create.status !== 200) {
  console.error(`FAIL create ${create.status}: ${JSON.stringify(create.body)}`);
  process.exit(1);
}

const read = await api(
  `/crm/v3/objects/contacts/${encodeURIComponent(email)}?idProperty=email&properties=${propertyList}`,
);

if (read.status !== 200) {
  console.error(`FAIL read ${read.status}: ${JSON.stringify(read.body)}`);
  process.exit(1);
}

const returned = read.body?.properties ?? {};
let ok = true;

for (const [key, expected] of Object.entries(properties)) {
  const actual = returned[key];
  if (actual === expected) {
    console.log(`ok       ${key} = ${actual}`);
  } else {
    ok = false;
    console.error(`MISMATCH ${key}: expected "${expected}", got "${actual}"`);
  }
}

if (!keep && contactId) {
  const deleted = await api(`/crm/v3/objects/contacts/${contactId}`, { method: "DELETE" });
  if (deleted.status === 204 || deleted.status === 200) {
    console.log("Cleaned up test contact.");
  } else {
    console.warn(`Could not delete test contact (${deleted.status}); delete ${email} manually.`);
  }
}

console.log(ok ? "\nPASS: HubSpot contact integration is working." : "\nFAIL: see mismatches above.");
process.exit(ok ? 0 : 1);
