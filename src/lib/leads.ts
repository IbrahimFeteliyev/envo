/**
 * Lead capture — frontend-only for now.
 *
 * These functions are the single integration point for the future backend:
 * replace the bodies with a `fetch("/api/leads")`, a Server Action, a CRM
 * webhook (HubSpot, Bitrix24, amoCRM) or a form service. The UI already
 * handles loading, success and error states.
 */

export interface LeadPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  locale: string;
  source: string;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function submitLead(payload: LeadPayload): Promise<boolean> {
  await wait(900);
  if (process.env.NODE_ENV !== "production") console.info("[lead]", payload);
  return true;
}

export async function subscribeNewsletter(email: string): Promise<boolean> {
  await wait(600);
  if (process.env.NODE_ENV !== "production") console.info("[newsletter]", email);
  return true;
}
