/**
 * Whether the project brief form can deliver requests (see `submitLead` in
 * `leads.ts`). Server-only; read when the contact page is rendered, so set
 * `LEADS_WEBHOOK_URL` in the build environment.
 */
export function isLeadCaptureEnabled(): boolean {
  return Boolean(process.env.LEADS_WEBHOOK_URL);
}
