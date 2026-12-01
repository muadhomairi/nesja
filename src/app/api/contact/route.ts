import { contactSchema } from "@/lib/validation";
import { json, leadSource, parseBody, requestMeta } from "@/lib/server/http";
import { getLeadService } from "@/services/leads";
import { contactAcknowledgement } from "@/services/email/templates";
import { notifyTeam, safeSend } from "@/services/notify";

export async function POST(req: Request) {
  const parsed = await parseBody(req, contactSchema);
  if ("response" in parsed) return parsed.response;
  const d = parsed.data;
  if (d.website) return json({ ok: true, id: "ignored" }); // honeypot

  try {
    const result = await getLeadService().submit({
      type: "contact_sales",
      category: d.enquiryType,
      contact: { name: d.name, email: d.email, company: d.company, role: d.role || undefined, country: d.country || undefined, phone: d.phone || undefined },
      details: { message: d.message, enterprise: d.enterprise, companySize: d.companySize || undefined, estimatedUsers: d.estimatedUsers === "" ? undefined : d.estimatedUsers, product: d.product || undefined, industry: d.industry || undefined },
      consent: { contact: true },
      attribution: d.attribution,
      source: leadSource(req, d.submission),
      meta: requestMeta(req),
    });
    const { website: _hp, submission, ...summary } = d;
    void _hp;
    await Promise.all([
      // NESJA.OS already confirmed to the visitor (with their reference) when the lead went into the NESJA pipeline
      result.acknowledged ? Promise.resolve(true) : safeSend({ to: d.email, ...contactAcknowledgement({ name: d.name }) }),
      notifyTeam(`${d.enquiryType} enquiry`, { ...summary, sourcePage: submission?.sourcePage, formContext: submission?.formContext, attribution: d.attribution?.lastTouch }),
    ]);
    return json({ ok: true, id: result.id });
  } catch (e) {
    console.error("[contact] lead submission failed", e);
    return json({ ok: false, error: "We couldn't send your message just now. Please try again in a moment." }, 502);
  }
}
