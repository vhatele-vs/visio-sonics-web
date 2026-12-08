/**
 * Preview deployments share the production environment variables, so without a
 * guard every test submission on a preview URL would create a real HubSpot
 * contact and deal and email the studio. Previews and local development skip
 * those side effects unless HUBSPOT_ENABLE_IN_PREVIEW=true is set for that
 * environment (for example against a HubSpot test portal).
 */
export function shouldSkipCrmWrites(): boolean {
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv !== "preview") return false;
  return process.env.HUBSPOT_ENABLE_IN_PREVIEW?.trim() !== "true";
}
