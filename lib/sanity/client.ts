import { createClient } from "@sanity/client";

const projectId = process.env.SANITY_PROJECT_ID || "bhdds6xi";
const dataset = process.env.SANITY_DATASET || "production";

const validConfig = /^[a-z0-9]+$/.test(projectId) && /^[a-z0-9][a-z0-9_-]*$/.test(dataset);

export const sanityClient = validConfig ? createClient({
  projectId,
  dataset,
  apiVersion: "2025-02-19",
  useCdn: false,
  perspective: "published",
}) : null;
