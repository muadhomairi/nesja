# www.nesja.ai commercial review, 3 December 2026

Phase III §15 (Workstream F). Scope: every product page, pricing, platform claims, trust page, partners page and machine-readable files. The 73 claims in the register (7 platform + 66 product) were each re-checked against the repositories and live deployments on 3 Dec 2026. No redesign, no price changes. Prices are checked against https://demo.nesja.ai/api/platform/catalogue (`npm run pricing:check`, passes on catalogue `2026-12-revised`).

## 1. Result of the 73-claim re-review

| Result | Count | Claims |
|---|---|---|
| Still accurate, no change | 70 | All product capability claims except those below; CORE-W01 to W04, W06, W07 |
| Reworded to stay accurate | 2 | CORE-W05 now says *self-service company sign-up* is on the roadmap (live check: demo.nesja.ai/signup returns 404). PIP-W08 now says sales performance and incentives need advanced Intelligence (Professional), which is how entitlements work since Hub PR #23 |
| Re-confirmed but worth watching | 1 | CORE-W03 (tenant isolation) keeps "Custom deployment" wording; isolation is in place for every company, so a later register pass could move it to Available once the Phase III isolation acceptance tests (Workstream A) are recorded |
| New claims added with evidence | 3 | CORE-W08 trials started when needed (Hub #23, Q-1 approved), CORE-W09 several roles per person and owner approval (Hub #20), CORE-W10 spreadsheet import with full rollback (Hub #20) |

The register now has 76 claims (`docs/CLAIMS-REGISTER.md`, regenerated).

**Deliberately not added:** the agent API and MCP endpoint (Hub PR #22) are not merged or validated with Claude, ChatGPT or Copilot, so the site and llms.txt say no external AI-assistant integration is offered yet. Multi-workspace identity (Hub #19) is live but its signed-in production test is still pending, so it is not advertised beyond the existing CORE-W02.

## 2. Contradictions found and fixed

| Where | Problem | Fix |
|---|---|---|
| Pricing comparison | "Account hierarchies" ticked for all editions, but ACC-W06 says Roadmap | Split into "360° account view" (yes) and "Account hierarchies and account plans" (Roadmap) |
| Pricing comparison | "Territory and routing rules: Standard / Advanced" has no evidence in NESJA.OS | Marked Roadmap; added "Tenders and bid / no-bid" (in Essential) |
| Pricing comparison | Bid / no-bid and meeting briefs shown as Professional only, but they are in Pipeline and Accounts, which Essential includes | Essential: yes. Sales performance and incentives listed separately as Professional |
| Pricing comparison | Product catalogue "Basic" in Essential, but the catalogue right belongs to Quote (Professional) | Essential: no |
| Pricing add-ons | "AI capacity beyond the allowance included with your edition" implied an AI allowance | No AI is included; future usage is customer-funded and switched on only with approval |
| Trust page | "Built for regulated industries ... sovereign deployment models" overstated (sovereign hosting is Planned) | "Room to grow into dedicated hosting": dedicated on request, sovereign planned |

**Open, not fixed here (application side):** the catalogue's `accounts_core` description in nesja-commercial-hub says "hierarchies", while the website and maturity register say Roadmap. Workstream C or E should correct the catalogue text, as a new catalogue version if needed.

## 3. The five questions, per product page

Each product page now answers all five. Q1 and Q5 are new sections ("Who it's for", "Get started"); Q2 to Q4 existed.

| Product | 1. Who is it for | 2. Problem | 3. Improvement | 4. Usable today | 5. Getting started |
|---|---|---|---|---|---|
| Marketing | Founder-led and small B2B teams; marketing leads; Pipeline users | Enquiries lost in inboxes; no campaign-to-deal link | Every enquiry owned; campaigns judged by pipeline | Early access (demo; email delivery simulated) | Demo → workspace → 30-day advanced Marketing trial |
| Pipeline | Founder-sellers; sales teams 5–500; services, outsourcing, staffing | Spreadsheet pipelines, blurred ownership | One pipeline, clear owners | Available | Demo → workspace (Essential) → choose edition |
| Accounts | Account managers; recurring-contract businesses; leadership | Customer data scattered | One record per customer | Available (hierarchies Roadmap) | Demo → workspace (Essential) → choose edition |
| Quote | Manpower, facilities, managed services; bid teams; owners approving discounts | Spreadsheet pricing, email approvals, late margin | Fast, consistent, margin-visible quotes | Available | Demo → workspace → 30-day Quote trial |
| Contracts | Recurring-contract firms; finance; delivery | Lost agreements, surprise renewals | Commitments visible, renewals early | Available (e-signature Roadmap) | Demo → workspace → 30-day Contracts trial |
| Engage | Contact centres; BPO; Engage-only buyers | Fragmented channels and QA | One interaction model, QA, WFM | Demo available; live telephony Custom | Engage demo → workspace → 30-day Engage trial |
| Success | CSMs; retention-dependent businesses | Late churn signals | Health with reasons, early renewals | Available (onboarding plans Roadmap) | Demo → workspace → 60-day Success trial |
| Intelligence | Owners; sales managers; finance | Competing numbers | One governed set of figures | Available | Demo → workspace → 30-day advanced Intelligence trial |
| AI | Teams planning governed AI | — | — | Roadmap | See rule-based guidance; tell us the use case; no AI charges |

Every "Get started" step describes a route that works today: hosted demo, a sales conversation (self-sign-up is off), and customer-started trials under the approved Q-1 terms.

## 4. Positioning: buy, assemble or build

The existing build-vs-buy case (nesja-os PR #11, `15-BUILD-VS-BUY-AND-MESSAGING.md`) is the source. Website guidance, not yet a page change:

- Against fragmented software: one record from enquiry to renewal, one sign-in, one set of numbers.
- Against conventional CRM: quoting with manpower and BOQ, contracts and revenue assurance are native, not add-ons.
- Against building with AI coding tools: do not call that software inferior. The case is total cost of ownership: hosting, security, tenant isolation, backups, upgrades, support and adoption that someone must keep running after the first version. NESJA does not remove all custom work; integrations and unusual processes may still need it.

Recommendation: add one short section with these three points to /platform after PR #11 is merged, so the wording matches the sales kit.

## 5. Machine-readable files

- New `/llms.txt`, generated from the same config as the site (products, statuses, claims, rate card, how to start, what is not available). It cannot say more than the site.
- `robots.ts` and `sitemap.ts` unchanged; structured `Offer` data already comes from `pricing.ts`.

## 6. Other review points (no change made)

| Area | Finding | Recommendation |
|---|---|---|
| Registration | No self-service sign-up; /signup page says "Start with a conversation" | Keep until Workstream C's activation journeys and a payment route are validated |
| Login | Links to demo.nesja.ai sign-in (CORE-W02) | OK |
| Trust signals | Social proof arrays empty; certifications Planned | Correct. Add the first customer only with written consent |
| Legal pages | Terms and privacy exist; SLA not published | Keep SLA unpublished (no unsupported service levels) |
| Hosting | Site runs on Vercel Hobby (non-commercial terms) | Founder decision P2-1 (Workstream A) |
| Partners | Page now lists six partner types; any fee paid only from collected revenue; no rates published | Rates stay off the site until the founder approves the partner programme (approval register) |
