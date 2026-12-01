import type { z } from "zod";
import type { attributionSchema } from "@/lib/validation";
import type { EnquiryCategory } from "@/config/enquiries";

export type LeadType = "demo_request" | "contact_sales" | "subscription";

/**
 * Canonical lead shape. Mirrors what NESJA.OS will ingest as a Lead record,
 * so the website can post straight into NESJA once its API is available.
 */
export interface Lead {
  type: LeadType;
  /** Commercial classification. Subscriptions are not enquiries and carry none. */
  category?: EnquiryCategory;
  contact: { name?: string; email: string; company?: string; role?: string; country?: string; phone?: string };
  details: Record<string, string | number | boolean | undefined>;
  attribution?: z.infer<typeof attributionSchema>;
  /** Page and form the visitor submitted from (e.g. "/pricing", "pricing-calculator"). */
  source?: { page?: string; formContext?: string };
  meta: { userAgent: string; referer: string; submittedAt: string; ip?: string };
  /** The visitor asked to be contacted about this enquiry (implied by submitting it); marketing only when opted in. */
  consent?: { contact: boolean; marketing?: boolean };
}

/** acknowledged: the receiving system already emailed the visitor a confirmation (the website then does not). */
export interface LeadResult { id: string; adapter: string; acknowledged?: boolean }

export interface LeadAdapter {
  id: string;
  submit(lead: Lead): Promise<LeadResult>;
}
