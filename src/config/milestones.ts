/**
 * Public milestones (What's New). Every entry is checked against deployment or repository evidence before it is
 * published (Project Accelerate §27). `evidence` stays in the source; the page shows only the date and the text.
 * Never add a milestone that has not happened, such as a paying customer, a certification or an unvalidated feature.
 */
export interface Milestone {
  date: string; // ISO date, UTC
  title: string;
  body: string;
  products?: string[];
  evidence: string;
}

export const milestones: Milestone[] = [
  { date: "2026-12-01", title: "NESJA Marketing joins NESJA.OS as the ninth product", body: "NESJA.OS is now presented as nine connected products. Website enquiry capture is available today; campaign tools are in early access.", products: ["marketing"], evidence: "nesja website PR (nine-product alignment); Marketing claims in src/config/modules.ts" },
  { date: "2026-12-01", title: "One sign-in and product switching", body: "People sign in once at NESJA and move between NESJA.OS and NESJA Engage from the app switcher, with a single sign-out. Validated with automated browser checks.", products: ["engage"], evidence: "nesja-commercial-hub PR #10, nesja-engage PR #11 (merged 1 Dec 2026); live acceptance 14/14 signed-in and 14/14 signed-out (nesja-os PR #8)" },
  { date: "2026-12-01", title: "NESJA runs its own business on NESJA.OS", body: "NESJA's own enquiries and pipeline now live in NESJA.OS, starting with website enquiries.", products: ["marketing", "pipeline"], evidence: "nesja-os PR #8 (Customer Zero, NESJA HQ); nesja website PR #5 lead intake" },
  { date: "2026-12-01", title: "Hosted NESJA Engage demonstration", body: "NESJA Engage opened for demonstrations at demo-engage.nesja.ai with about 15,000 synthetic conversations and 100 playable sample recordings. Calls, recordings and AI in the demo are simulated.", products: ["engage"], evidence: "Vercel nesja-engage domain demo-engage.nesja.ai (30 Nov 2026); nesja-engage PR #10 hosted-demo mode (1 Dec 2026)" },
  { date: "2026-11-30", title: "Multi-company SaaS foundation", body: "NESJA.OS now serves many companies from one platform, with each company's data kept separate.", evidence: "nesja-commercial-hub PR #4 and #5 (merged 30 Nov 2026)" },
  { date: "2026-11-30", title: "Email from nesja.ai", body: "NESJA.OS sends its email through the verified nesja.ai domain.", evidence: "Resend EU, nesja.ai verified 30 Nov 2026 (daily report 1 Dec 2026 §3.4)" },
  { date: "2026-11-30", title: "One NESJA design", body: "The website and NESJA.OS adopted the NESJA brand layer first built for NESJA Engage: Sky, Inter and Sora, and the official NESJA symbol.", evidence: "nesja website PR #3, nesja-commercial-hub PR #6 (merged 30 Nov 2026)" },
  { date: "2026-11-30", title: "NESJA Engage design transformation (V1.1.7)", body: "NESJA Engage received its new design system and enterprise experience.", products: ["engage"], evidence: "nesja-engage tag v1.1.7-rc1 (30 Nov 2026), merged to main in PR #9" },
  { date: "2026-11-30", title: "Government costs and enterprise experience in NESJA Quote", body: "Manpower quotations gained government cost build-ups, alongside new enterprise screens such as My Work and Account 360.", products: ["quote", "accounts"], evidence: "nesja-commercial-hub PR #1, #2, #3 (merged 30 Nov 2026)" },
  { date: "2026-11-23", title: "Hosted NESJA.OS demonstration", body: "NESJA.OS opened for demonstrations at demo.nesja.ai with a complete synthetic company.", evidence: "Vercel nesja-commercial-hub domain demo.nesja.ai (added 23 Nov 2026)" },
  { date: "2026-11-23", title: "The Commercial Operating System foundation", body: "NESJA.OS brought pipeline, costing, quotations, tenders, contracts, renewals and executive intelligence together on one core.", products: ["pipeline", "quote", "contracts", "success", "intelligence"], evidence: "muadhomairi/nesja-os and nesja-commercial-hub created 23 Nov 2026; staging deployed 23 Nov 2026" },
  { date: "2026-11-17", title: "NESJA Engage introduced", body: "NESJA Engage brought customer experience and contact centre operations into the NESJA family.", products: ["engage"], evidence: "muadhomairi/nesja-engage created 17 Nov 2026 (V1.0 and V1.1 commits)" },
  { date: "2026-10-11", title: "www.nesja.ai launched", body: "The NESJA website went live, introducing the Commercial Operating System.", evidence: "nesja PR #1 merged 11 Oct 2026; Vercel domains www.nesja.ai and nesja.ai added 11 Oct 2026" },
];

/** What comes next. Shown with a Roadmap label; never with a date we cannot commit to. */
export const nextMilestones = [
  "Campaigns, audiences, lead scoring and attribution in NESJA Marketing",
  "First customer companies onboarded to NESJA.OS",
  "Live telephony for NESJA Engage customers",
  "Generative assistance across NESJA.OS, with cited sources",
];
