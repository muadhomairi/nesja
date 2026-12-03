/**
 * "How can the customer get started?" (Phase III §15, question 5) for each product page.
 * Every step describes a route that exists today. Self-service sign-up is switched off (claim CORE-W05),
 * so a workspace is set up with NESJA; trials follow the owner-approved Q-1 terms in the NESJA.OS catalogue.
 */
export interface GetStartedStep { title: string; body: string; href?: string; link?: string }

/** Products a company can trial from its own workspace, and for how long (catalogue 2026-12-revised trials). */
const trialDays: Record<string, number> = { quote: 30, contracts: 30, success: 60, intelligence: 30, marketing: 30, engage: 30 };

export function getStartedSteps(slug: string): GetStartedStep[] {
  if (slug === "ai") {
    return [
      { title: "See what works today", body: "Rule-based guidance is part of Pipeline and Accounts. AI in the Engage demo is simulated.", href: "/demo#tour", link: "Explore the demo" },
      { title: "Tell us your use case", body: "We record which AI uses customers ask for, and which provider they want to use, before we build.", href: "/contact?type=sales&product=ai", link: "Talk to us" },
      { title: "No AI charges today", body: "NESJA AI is not sold yet. When it is, AI usage will be customer-funded and switched on only with your approval." },
    ];
  }
  const demo = slug === "engage" ? "/demo#engage" : "/demo#tour";
  const days = trialDays[slug];
  return [
    { title: "Explore the hosted demo", body: "Click through the real product with synthetic sample data. No sign-up needed.", href: demo, link: "Explore the demo" },
    { title: "Set up your workspace with us", body: "A short call to agree users and edition, then NESJA opens your workspace. Bring a spreadsheet of your own records: imports are checked first and roll back completely if anything fails.", href: `/contact?type=sales&product=${slug}`, link: "Talk to sales" },
    days
      ? { title: "Start a trial when you need it", body: `Once your workspace is open, an administrator can start a ${days}-day trial from the Subscription page when the team is ready, not on the day you register. Your data stays yours, the trial never turns into a charge on its own, and you can export at any time.`, href: "/pricing", link: "See pricing" }
      : { title: "Choose your edition", body: "Pay only for the people who use NESJA. One person can hold several roles, so a small team never buys extra seats to fill a role.", href: "/pricing", link: "See pricing" },
  ];
}
