// Creates the Visio Sonics contact and deal properties in HubSpot.
// Run once after creating the service key:
//   node scripts/hubspot/setup-properties.mjs
//
// Requires HUBSPOT_ACCESS_TOKEN (or .env.local) with:
//   crm.schemas.contacts.write
//   crm.schemas.deals.write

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

function option(value, index) {
  return { label: value, value, displayOrder: index, hidden: false };
}

const projectTypeOptions = [
  "Luxury Residence",
  "Commercial",
  "Boardroom",
  "Hospitality",
  "Private Cinema",
  "Other",
].map(option);

const properties = {
  contacts: [
    {
      name: "project_type",
      label: "Project Type",
      type: "enumeration",
      fieldType: "select",
      groupName: "contactinformation",
      description: "Project type selected on the website enquiry form.",
      options: projectTypeOptions,
    },
    {
      name: "project_location",
      label: "Project Location",
      type: "string",
      fieldType: "text",
      groupName: "contactinformation",
      description: "Location of the project, as provided on the website.",
    },
    {
      name: "project_timeline",
      label: "Project Timeline",
      type: "string",
      fieldType: "text",
      groupName: "contactinformation",
      description: "Anticipated project timeline, as provided on the website.",
    },
    {
      name: "project_vision",
      label: "Project Vision",
      type: "string",
      fieldType: "textarea",
      groupName: "contactinformation",
      description: "The project description and vision supplied by the client.",
    },
  ],
  deals: [
    {
      name: "project_type",
      label: "Project Type",
      type: "enumeration",
      fieldType: "select",
      groupName: "dealinformation",
      description: "Project type, copied from the contact when qualifying.",
      options: projectTypeOptions,
    },
    {
      name: "project_location",
      label: "Project Location",
      type: "string",
      fieldType: "text",
      groupName: "dealinformation",
      description: "Project location, copied from the contact when qualifying.",
    },
    {
      name: "project_timeline",
      label: "Project Timeline",
      type: "string",
      fieldType: "text",
      groupName: "dealinformation",
      description: "Project timeline, copied from the contact when qualifying.",
    },
    {
      name: "project_vision",
      label: "Project Vision",
      type: "string",
      fieldType: "textarea",
      groupName: "dealinformation",
      description: "Project vision, copied from the contact when qualifying.",
    },
    {
      name: "investment_display",
      label: "Investment Display (ZAR)",
      type: "string",
      fieldType: "text",
      groupName: "dealinformation",
      description: "Formatted ZAR amount for proposals, e.g. R 850 000 excluding VAT.",
    },
  ],
};

async function ensureProperty(objectType, definition) {
  const existing = await api(`/crm/v3/properties/${objectType}/${definition.name}`);

  if (existing.status === 200) {
    console.log(`exists   ${objectType}.${definition.name}`);
    return true;
  }

  if (existing.status !== 404) {
    console.error(
      `failed   ${objectType}.${definition.name} (GET ${existing.status}: ${JSON.stringify(existing.body)})`,
    );
    return false;
  }

  const created = await api(`/crm/v3/properties/${objectType}`, {
    method: "POST",
    body: JSON.stringify(definition),
  });

  if (created.status === 200 || created.status === 201) {
    console.log(`created  ${objectType}.${definition.name}`);
    return true;
  }

  console.error(
    `failed   ${objectType}.${definition.name} (POST ${created.status}: ${JSON.stringify(created.body)})`,
  );
  return false;
}

let ok = true;

for (const [objectType, definitions] of Object.entries(properties)) {
  for (const definition of definitions) {
    const result = await ensureProperty(objectType, definition);
    if (!result) ok = false;
  }
}

if (!ok) {
  console.error(
    "\nSome properties could not be created. Check that the service key has the schema write scopes and that the property names are free.",
  );
  process.exit(1);
}

console.log("\nAll properties are present. Next: node scripts/hubspot/test-enquiry.mjs");
