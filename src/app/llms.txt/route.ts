/**
 * /llms.txt: a plain-text summary of NESJA for AI assistants and search tools (llmstxt.org convention).
 * Generated from the same configuration as the website (products, claims register, rate card), so it can never
 * say more than the site does. Rules (Phase III §15): no unvalidated claims, and no external AI-agent
 * integrations until they are validated (the agent API and MCP endpoint are not public; claims register has no entry).
 */
import { siteConfig } from "@/config/site";
import { modules } from "@/config/modules";
import { claimStatuses, claimsReviewedOn, platformClaims } from "@/config/claims";
import { engagePlans, pricingConfig, productOffers } from "@/config/pricing";

export const dynamic = "force-static";

export function GET() {
  const base = siteConfig.url;
  const ed = (id: string) => pricingConfig.editions.find((e) => e.id === id)!;
  const usd = (id: string, t: "monthly" | "12m") => ed(id).priceBook?.USD?.[t];
  const lines: string[] = [
    "# NESJA.OS",
    "",
    "> NESJA.OS is a Commercial Operating System: nine connected products for marketing, sales pipeline, accounts, quoting, contracts, customer engagement (contact centre), customer success, intelligence and AI, on one shared core with one sign-in. Built for B2B companies, from a one-person business to large organisations, with a focus on professional services, outsourcing, staffing, facilities and managed services, and contact centres.",
    "",
    `Every capability on the website carries an availability status with evidence (claims register, last reviewed ${claimsReviewedOn}). Statuses:`,
    ...Object.values(claimStatuses).map((s) => `- ${s.label}: ${s.meaning}`),
    "",
    "## Products",
    ...modules.map((m) => `- [${m.name}](${base}/platform/${m.slug}): ${m.promise} ${m.summary}. Status: ${claimStatuses[m.availability].label}. ${m.availabilityNote} Offer: ${productOffers[m.slug]}.`),
    "",
    "## Platform facts",
    ...platformClaims.map((c) => `- ${c.claim} (${claimStatuses[c.status].label})`),
    "",
    `## Pricing (USD, rate card ${pricingConfig.rateCardVersion}, per user per month)`,
    `- NESJA.OS Essential: ${usd("essential", "12m")} with annual billing, ${usd("essential", "monthly")} with monthly billing. Marketing (early access), Pipeline, Accounts, core Intelligence; 1,000 marketing contacts per organisation.`,
    `- NESJA.OS Professional: ${usd("professional", "12m")} with annual billing, ${usd("professional", "monthly")} with monthly billing. Adds Quote, Contracts, Success and advanced Intelligence; 5,000 marketing contacts.`,
    "- NESJA.OS Enterprise: custom.",
    ...engagePlans.map((p) => `- ${p.name}: ${p.priceBook.USD?.named} per named agent or ${p.priceBook.USD?.concurrent} per concurrent agent. No NESJA.OS seats required.`),
    "- Additional marketing contacts: 5 per 1,000 contacts per month, added only with consent.",
    "- Not included: implementation, integrations and usage such as telephony, messaging and AI, which are customer-funded and quoted before anything is switched on.",
    `- Full price list: ${base}/pricing. Machine-readable catalogue: ${siteConfig.apps.osDemo}/api/platform/catalogue`,
    "",
    "## Getting started",
    `- Hosted demos with synthetic data: ${siteConfig.apps.osDemo} (NESJA.OS) and ${siteConfig.apps.engageDemo} (NESJA Engage).`,
    "- Self-service sign-up is not open yet. NESJA sets up each workspace after a short conversation; trials are then started by the customer when needed, with no automatic billing.",
    `- Contact sales: ${base}/contact?type=sales · Book a demo: ${base}/book-demo`,
    "",
    "## Not available today",
    "- No public developer API, webhooks or integrations with external AI assistants are offered yet.",
    "- NESJA AI is on the roadmap; no AI is included in any subscription.",
    "- No security certification (ISO 27001, SOC 2) has been achieved; both are planned.",
    "- No customer logos, testimonials or customer counts are published.",
    "",
    "## Optional",
    `- [Security and trust](${base}/security)`,
    `- [What's new](${base}/whats-new)`,
    `- [Pricing](${base}/pricing)`,
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
