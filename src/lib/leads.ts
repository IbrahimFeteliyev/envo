"use server";

/**
 * Lead capture (Server Action).
 *
 * The brief is POSTed as JSON to `LEADS_WEBHOOK_URL` — a CRM webhook, form
 * service or automation endpoint that Envo has confirmed. Without that variable
 * nothing is sent and `ok` is false; the contact page then shows the form as
 * inactive instead of pretending that a request was delivered.
 */

export interface LeadPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  /** "project" or "demo". */
  topic?: string;
  /** Demo industry id when `topic` is "demo". */
  industry?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  consent: boolean;
  locale: string;
  source: string;
}

export interface LeadResult {
  ok: boolean;
}

const clip = (value: unknown, max = 200) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function submitLead(input: LeadPayload): Promise<LeadResult> {
  const endpoint = process.env.LEADS_WEBHOOK_URL;
  if (!endpoint) return { ok: false };

  // Server actions are public endpoints: re-validate and bound every field.
  const lead = {
    name: clip(input.name),
    email: clip(input.email, 254),
    phone: clip(input.phone, 40),
    company: clip(input.company),
    topic: clip(input.topic, 20),
    industry: clip(input.industry, 40),
    service: clip(input.service, 40),
    budget: clip(input.budget, 20),
    timeline: clip(input.timeline, 20),
    message: clip(input.message, 4000),
    locale: clip(input.locale, 5),
    source: clip(input.source, 40),
    consent: input.consent === true,
    submittedAt: new Date().toISOString(),
  };
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email) || !lead.consent) return { ok: false };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}
