/**
 * ============================================================================
 * WEBSITE CLAIMS REGISTER — what the website may promise, and why.
 * ============================================================================
 * Every capability shown on a product page carries one of five statuses and
 * the evidence behind it (src/config/modules.ts). Platform-wide claims live
 * here. `claimsRegister()` flattens both into one list, which:
 *   - renders the "Availability" badges on product pages and pricing,
 *   - is checked by tests/claims.test.ts (no claim without evidence),
 *   - is exported to docs/CLAIMS-REGISTER.md by `npm run claims:register`.
 *
 * `capabilityRef` points at the NESJA.OS capability and maturity register
 * (muadhomairi/nesja-os docs/genesis/maturity/MATURITY-REGISTER.json, IDs
 * MKT-, PIP-, ACC-, QTE-, CON-, ENG-, SUC-, INT-, AI-, CORE-). When that
 * register's `website_status` changes, update the matching claim here.
 *
 * Rules (Project Accelerate §27):
 *   - Do not advertise planned functionality as completed.
 *   - Do not advertise synthetic (demo) functionality as production-ready.
 *   - Evidence must be a repository path, a merged PR or a live URL. Never
 *     cite confidential customer data, internal vulnerabilities or secrets.
 */

import { modules } from "./modules";

export type ClaimStatus = "available" | "demo" | "early-access" | "custom" | "roadmap";

export const claimStatuses: Record<ClaimStatus, { label: string; meaning: string; tone: "teal" | "signal" | "neutral" | "amber" }> = {
  available: { label: "Available", meaning: "In NESJA.OS today. Your company can use it once NESJA has set up your workspace.", tone: "teal" },
  demo: { label: "Demo available", meaning: "Working in the hosted demo with synthetic data. Production use is arranged with NESJA.", tone: "signal" },
  "early-access": { label: "Early access", meaning: "Being built or piloted. Offered to selected customers by arrangement.", tone: "amber" },
  custom: { label: "Custom deployment", meaning: "Built, but needs setup specific to your organisation, such as your own carrier, provider account or licence.", tone: "neutral" },
  roadmap: { label: "Roadmap", meaning: "Planned. Not available today, and scope or timing may change.", tone: "neutral" },
};

export const claimStatusOrder: ClaimStatus[] = ["available", "demo", "early-access", "custom", "roadmap"];

/** Last full review of the register against the repositories and live deployments. */
export const claimsReviewedOn = "2026-12-03";

export interface Evidence {
  status: ClaimStatus;
  /** Repository path, merged PR or live URL that proves the status. */
  evidence: string;
  /** ID in the NESJA.OS maturity register, when known. */
  capabilityRef?: string;
}

export interface Claim extends Evidence {
  id: string;
  product: string;
  claim: string;
}

/** Platform-wide claims made on the home, platform, login, demo and pricing pages. */
export const platformClaims: Claim[] = [
  { id: "CORE-W01", product: "platform", claim: "Nine products run on one NESJA.OS core: one data model, one sign-in, one permission model.", status: "available", evidence: "nesja-commercial-hub PR #10 (platform layer, entitlements, launcher)", capabilityRef: "CORE" },
  { id: "CORE-W02", product: "platform", claim: "One NESJA sign-in opens NESJA.OS and NESJA Engage, with an app switcher and single sign-out.", status: "available", evidence: "nesja-commercial-hub PR #10 + nesja-engage PR #11; browser acceptance J1–J7 (project files genesis-acceptance/results-signed-in.json)", capabilityRef: "CORE" },
  { id: "CORE-W03", product: "platform", claim: "Each company's data is isolated in a shared, multi-company platform.", status: "custom", evidence: "nesja-commercial-hub PR #4 (row-level isolation on 208 tables, isolation tests) and PR #5", capabilityRef: "CORE" },
  { id: "CORE-W04", product: "platform", claim: "Hosted demonstrations of NESJA.OS and NESJA Engage with synthetic data.", status: "demo", evidence: "https://demo.nesja.ai and https://demo-engage.nesja.ai (hosted-demo banner, nesja-engage PR #10)", capabilityRef: "CORE" },
  { id: "CORE-W05", product: "platform", claim: "Self-service company sign-up without talking to NESJA.", status: "roadmap", evidence: "Built behind SELF_SIGNUP_ENABLED (nesja-commercial-hub PR #5) and switched off: https://demo.nesja.ai/signup returns 404 (checked 2026-12-03); website flag selfServeSignup off", capabilityRef: "CORE" },
  { id: "CORE-W06", product: "platform", claim: "Single sign-on with the customer's own identity provider (SAML / OIDC).", status: "roadmap", evidence: "Not implemented; NESJA sign-in only", capabilityRef: "CORE" },
  { id: "CORE-W08", product: "platform", claim: "Trials a company starts from its own workspace when it needs them: 30 days (60 for Success), no automatic billing, data kept and exportable.", status: "available", evidence: "nesja-commercial-hub PR #23 (catalogue trials, merged and live 2026-12-03); trial terms Q-1 approved by the owner 2026-12-03 (nesja-os PR #13); browser check c04 (project files accelerate-commercial/results-browser.json)", capabilityRef: "CORE" },
  { id: "CORE-W09", product: "platform", claim: "One person can hold several roles, and small teams can use owner approval where there is no second approver, with every approval recorded.", status: "available", evidence: "nesja-commercial-hub PR #20 (several roles per person, owner approval mode; merged and live 2026-12-03)", capabilityRef: "CORE" },
  { id: "CORE-W10", product: "platform", claim: "Spreadsheet import checked before it runs, with all-or-nothing rollback.", status: "available", evidence: "nesja-commercial-hub PR #20 (import rollback; merged and live 2026-12-03)", capabilityRef: "CORE" },
  { id: "CORE-W07", product: "platform", claim: "Email from NESJA.OS sent through the verified nesja.ai domain.", status: "available", evidence: "Resend EU, nesja.ai verified 2026-11-30; nesja-commercial-hub PR #9", capabilityRef: "CORE" },
];

/** Two-letter-ish prefixes used for capability claim IDs, aligned with the maturity register. */
const prefix: Record<string, string> = {
  marketing: "MKT", pipeline: "PIP", accounts: "ACC", quote: "QTE", contracts: "CON",
  engage: "ENG", success: "SUC", intelligence: "INT", ai: "AI",
};

/**
 * The full register: platform claims, each product's availability, and every capability claim.
 * (src/config/modules.ts imports only types from this file, so there is no runtime cycle.)
 */
export function claimsRegister(): Claim[] {
  return [
    ...platformClaims,
    ...modules.flatMap((m) => [
      { id: `${prefix[m.slug]}-W00`, product: m.slug, claim: `${m.name}: ${m.availabilityNote}`, status: m.availability, evidence: "Derived from the capabilities below", capabilityRef: prefix[m.slug] },
      ...m.capabilities.map((c, i) => ({
        id: `${prefix[m.slug]}-W${String(i + 1).padStart(2, "0")}`, product: m.slug, claim: `${c.title}: ${c.body}`,
        status: c.status, evidence: c.evidence, capabilityRef: c.capabilityRef,
      })),
    ]),
  ];
}
