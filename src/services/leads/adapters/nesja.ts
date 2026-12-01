/**
 * PRODUCTION TARGET: posts website leads into NESJA's own internal workspace in NESJA.OS.
 * "NESJA uses NESJA to sell NESJA."
 * Requires NESJA_API_URL (the NESJA.OS address, e.g. https://demo.nesja.ai) and NESJA_API_KEY (the shared intake key,
 * WEBSITE_INTAKE_KEY on the NESJA.OS side). NESJA.OS validates, de-duplicates, assigns an owner and a next action,
 * and emails the visitor a confirmation with their reference.
 */
import { requireEnv } from "@/lib/server/env";
import type { LeadAdapter } from "../types";

export const nesjaLeadAdapter: LeadAdapter = {
  id: "nesja",
  async submit(lead) {
    const base = requireEnv("NESJA_API_URL").replace(/\/$/, "");
    const res = await fetch(`${base}/api/platform/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${requireEnv("NESJA_API_KEY")}` },
      body: JSON.stringify({
        source: "website",
        type: lead.type,
        category: lead.category,
        sourcePage: lead.source?.page,
        formContext: lead.source?.formContext,
        contact: lead.contact,
        details: Object.fromEntries(Object.entries(lead.details).map(([k, v]) => [k, v === undefined ? null : v])),
        attribution: lead.attribution,
        consent: lead.consent ?? { contact: true },
        meta: lead.meta,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`NESJA intake responded ${res.status}`);
    const data = (await res.json().catch(() => ({}))) as { id?: string; acknowledged?: boolean };
    return { id: data.id ?? "nesja", adapter: "nesja", acknowledged: !!data.acknowledged };
  },
};
