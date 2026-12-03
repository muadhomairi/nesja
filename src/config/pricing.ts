/**
 * ============================================================================
 * CENTRAL PRICING CONFIGURATION — the only place commercial values live.
 * ============================================================================
 * Every number the pricing page, calculator, comparison table and structured
 * data show is derived from this file via src/lib/pricing/calculate.ts.
 * UI components must never hard-code prices, discounts or savings.
 *
 * Values are published on the live site. Rate card approved by the founder on
 * 3 December 2026 (Project Accelerate Phase II §5, §7): per named user per
 * month, annual billing vs monthly billing. It replaces the earlier
 * $99 / $84 / $74 / $64 term ladder; the old 15/25/35% term discounts are not
 * carried over (§8). Keep these values identical to the NESJA.OS versioned
 * commercial catalogue (nesja-commercial-hub), which is the source of truth and is
 * served at https://demo.nesja.ai/api/platform/catalogue. `npm run pricing:check` fails on any drift.
 */
import type { CurrencyCode } from "./locales";

export type TermId = "monthly" | "12m";
export type EditionId = "essential" | "professional" | "enterprise";
export type BillingFrequency = "monthly" | "annual" | "upfront";

export interface ContractTerm {
  id: TermId;
  label: string;
  shortLabel: string;
  months: number;
  /** Plain-language commitment statement shown next to every price for this term. */
  commitment: string;
  /** Billing frequency options. The first is the default that pricing assumes. */
  billing: BillingFrequency[];
  highlight?: "most-popular";
}

export interface VolumeTier {
  /** Inclusive seat threshold at which this discount starts applying. */
  minSeats: number;
  /** Additional fractional discount (0.05 = 5%) applied on top of the term price. */
  discount: number;
}

export interface Edition {
  id: EditionId;
  name: string;
  tagline: string;
  description: string;
  /** null = custom pricing (Talk to Sales). Keys: currency → term → price per user per month. */
  priceBook: Partial<Record<CurrencyCode, Record<TermId, number>>> | null;
  includedModules: string[];
  highlights: string[];
  suitableFor?: string[];
  cta: "book-demo" | "talk-to-sales" | "start-trial";
  minSeats: number;
  maxSelfServeSeats?: number;
  recommended?: boolean;
}

export type AddOnModel = "per-user" | "flat-monthly" | "usage" | "one-off" | "quoted";

export interface AddOn {
  id: string;
  name: string;
  description: string;
  model: AddOnModel;
  /** Leave null while pricing is quoted. Shown as "Priced on request". */
  price: number | null;
  unit?: string;
  status: "available" | "planned";
  category: "module" | "integration" | "implementation" | "communication" | "ai";
}

export const pricingConfig = {
  defaultCurrency: "USD" as CurrencyCode,
  defaultEdition: "essential" as EditionId,
  defaultTerm: "monthly" as TermId, // Never pre-select a long-term commitment.
  defaultSeats: 10,
  /** Seat counts offered as quick presets in the calculator. */
  seatPresets: [10, 25, 50, 100, 250, 500, 1000, 5000] as number[],
  /** At or above this, the calculator recommends a tailored Enterprise agreement. */
  enterpriseSeatThreshold: 10000,
  minSeats: 1,
  /** Shown as "Save X%" — floored so displayed savings are never overstated. */
  savingsRounding: "floor" as const,
  /**
   * Volume tiers apply on top of term pricing. Empty = no volume discounts yet.
   * Example: [{ minSeats: 500, discount: 0.05 }, { minSeats: 1000, discount: 0.1 }]
   */
  volumeTiers: [] as VolumeTier[],
  /** Publish prices in structured data (schema.org Offer). Keep false until all prices are confirmed. */
  publishStructuredOffers: true,
  /** Version of the approved rate card shown on the site. */
  rateCardVersion: "2026-12-03",

  terms: [
    { id: "monthly", label: "Monthly billing", shortLabel: "Monthly", months: 1, commitment: "Billed monthly. No long-term commitment.", billing: ["monthly"] },
    { id: "12m", label: "Annual billing", shortLabel: "Annual", months: 12, commitment: "12-month subscription, billed annually. Price shown per user, per month.", billing: ["annual"] },
  ] as ContractTerm[],

  editions: [
    {
      id: "essential",
      name: "Essential",
      tagline: "Core commercial execution",
      description: "Demand, customers, opportunities and core reporting in one connected system, from day one.",
      priceBook: { USD: { monthly: 59, "12m": 49 } },
      includedModules: ["marketing", "pipeline", "accounts", "intelligence"],
      highlights: ["Core NESJA Marketing (early access)", "Lead, opportunity and pipeline management", "360° accounts and contacts", "Core dashboards and reporting", "1,000 marketing contacts per organisation"],
      cta: "book-demo",
      minSeats: 1,
    },
    {
      id: "professional",
      name: "Professional",
      tagline: "Advanced commercial operations",
      description: "The complete commercial lifecycle: demand, opportunities, quotes, contracts, customer success and advanced intelligence.",
      priceBook: { USD: { monthly: 119, "12m": 99 } },
      includedModules: ["marketing", "pipeline", "accounts", "intelligence", "quote", "contracts", "success"],
      highlights: ["Everything in Essential", "Advanced NESJA Marketing (early access)", "CPQ, BOQ and bundle configuration", "Contract lifecycle and obligations", "Customer success and renewals", "Advanced intelligence and forecasting", "5,000 marketing contacts per organisation"],
      cta: "book-demo",
      minSeats: 1,
      recommended: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      tagline: "Organisation-wide Commercial OS",
      description: "For organisations running every commercial motion on NESJA, with dedicated environments and advanced governance.",
      priceBook: null,
      includedModules: ["marketing", "pipeline", "accounts", "intelligence", "quote", "contracts", "success"],
      highlights: ["Everything in Professional", "Dedicated environment on request", "Advanced integrations and governance", "Enterprise security reviews"],
      suitableFor: ["Large enterprises", "Private cloud", "Sovereign hosting", "Advanced integrations", "Enterprise security", "Dedicated environment", "High-volume communication", "Custom AI deployment"],
      cta: "talk-to-sales",
      minSeats: 1,
    },
  ] as Edition[],

  /** Pricing components beyond the licence: implementation, integrations and consumption. */
  addOns: [
    { id: "marketing-contacts", name: "Additional marketing contacts", description: "Extra marketing contacts beyond your organisation's allowance (1,000 in Essential, 5,000 in Professional). Added only with your consent; never charged automatically.", model: "flat-monthly", price: 5, unit: "per 1,000 contacts / month", status: "available", category: "module" },
    { id: "implementation", name: "Implementation services", description: "Configuration, data migration and enablement, scoped to your organisation.", model: "quoted", price: null, status: "available", category: "implementation" },
    { id: "integrations", name: "Integration packs", description: "Connections to ERP, finance, identity and communication platforms.", model: "quoted", price: null, status: "planned", category: "integration" },
    { id: "communication", name: "Communication consumption", description: "Usage-based messaging for WhatsApp, SMS and voice channels.", model: "usage", price: null, unit: "message / minute", status: "planned", category: "communication" },
    { id: "ai-usage", name: "AI consumption", description: "No AI usage is included in any edition. When NESJA AI is available, usage will be customer-funded, through your own provider key or a prepaid balance, and switched on only with your approval.", model: "usage", price: null, unit: "AI credit", status: "planned", category: "ai" },
  ] as AddOn[],
};

/** Feature comparison rows. Values: true / false / string (e.g. "Add-on"). */
export const comparisonGroups: { group: string; rows: { feature: string; values: Record<EditionId, boolean | string> }[] }[] = [
  {
    group: "Pipeline & accounts",
    rows: [
      { feature: "Lead and opportunity management", values: { essential: true, professional: true, enterprise: true } },
      { feature: "Configurable sales stages", values: { essential: true, professional: true, enterprise: true } },
      { feature: "360° account view", values: { essential: true, professional: true, enterprise: true } },
      { feature: "Account hierarchies and account plans", values: { essential: "Roadmap", professional: "Roadmap", enterprise: "Roadmap" } },
      { feature: "Tenders and bid / no-bid", values: { essential: true, professional: true, enterprise: true } },
      { feature: "Territory and routing rules", values: { essential: "Roadmap", professional: "Roadmap", enterprise: "Roadmap" } },
    ],
  },
  {
    group: "Quote & contracts",
    rows: [
      { feature: "Product catalogue and price books", values: { essential: false, professional: true, enterprise: true } },
      { feature: "CPQ, BOQ and bundle configuration", values: { essential: false, professional: true, enterprise: true } },
      { feature: "Discount approval workflows", values: { essential: false, professional: true, enterprise: true } },
      { feature: "Contract lifecycle and obligations", values: { essential: false, professional: true, enterprise: true } },
    ],
  },
  {
    group: "Communications & success",
    rows: [
      { feature: "Email and activity tracking", values: { essential: true, professional: true, enterprise: true } },
      { feature: "Customer success and renewals", values: { essential: false, professional: true, enterprise: true } },
      { feature: "NESJA Engage (contact centre)", values: { essential: "Separate subscription", professional: "Separate subscription", enterprise: "Separate subscription" } },
      { feature: "NESJA Marketing (early access)", values: { essential: "Core", professional: "Advanced", enterprise: "Advanced" } },
      { feature: "Marketing contacts included per organisation", values: { essential: "1,000", professional: "5,000", enterprise: "Agreed" } },
    ],
  },
  {
    group: "Intelligence & AI",
    rows: [
      { feature: "Core dashboards and reporting", values: { essential: true, professional: true, enterprise: true } },
      { feature: "Forecasting", values: { essential: false, professional: true, enterprise: true } },
      { feature: "Deal-win signals and meeting briefs (rule-based)", values: { essential: true, professional: true, enterprise: true } },
      { feature: "Sales performance, objectives and incentives", values: { essential: false, professional: true, enterprise: true } },
      { feature: "NESJA AI", values: { essential: "Roadmap", professional: "Roadmap", enterprise: "Roadmap" } },
    ],
  },
  {
    group: "Platform & governance",
    rows: [
      { feature: "Role-based access", values: { essential: true, professional: true, enterprise: true } },
      { feature: "One NESJA sign-in across NESJA.OS and NESJA Engage", values: { essential: true, professional: true, enterprise: true } },
      { feature: "Single sign-on with your identity provider (SSO)", values: { essential: false, professional: "Roadmap", enterprise: "Roadmap" } },
      { feature: "Dedicated / private-cloud environment", values: { essential: false, professional: false, enterprise: "On request" } },
      { feature: "Sovereign hosting options", values: { essential: false, professional: false, enterprise: "On request" } },
    ],
  },
];

/**
 * How each of the nine products is offered: which edition includes it, or that it is a separate subscription. Availability comes from the claims register (src/config/modules.ts).
 */
export const productOffers: Record<string, string> = {
  marketing: "Core in Essential, advanced in Professional (early access)",
  pipeline: "Included from Essential",
  accounts: "Included from Essential",
  quote: "Included from Professional",
  contracts: "Included from Professional",
  engage: "Separate subscription: Engage Essential or Professional, per named or concurrent agent",
  success: "Included from Professional",
  intelligence: "Core from Essential; advanced intelligence and forecasting from Professional",
  ai: "On the roadmap. Rule-based guidance is included in Pipeline and Accounts",
};

/**
 * NESJA Engage rate card (approved 3 December 2026, mandate §5.3–5.5). Per agent per month. A named agent licence
 * belongs to one person; a concurrent licence covers one agent signed in at a time, shared across a team.
 * Engage can be bought without NESJA.OS user seats. No minimum seats, commitment terms or discounts are set.
 */
export interface EngagePlan {
  id: "engage-essential" | "engage-professional";
  name: string;
  tagline: string;
  description: string;
  priceBook: Partial<Record<CurrencyCode, { named: number; concurrent: number }>>;
  highlights: string[];
}

export const engagePlans: EngagePlan[] = [
  {
    id: "engage-essential",
    name: "Engage Essential",
    tagline: "Run your contact centre",
    description: "An accessible entry point for teams establishing or operating a contact centre or customer experience team.",
    priceBook: { USD: { named: 29, concurrent: 45 } },
    highlights: ["Unified inbox, cases and customer 360", "Website chat and interactions ledger", "Queues, routing and supervisor view", "Core contact centre reporting"],
  },
  {
    id: "engage-professional",
    name: "Engage Professional",
    tagline: "Advanced customer experience operations",
    description: "For operations that manage quality, people and performance at scale.",
    priceBook: { USD: { named: 59, concurrent: 89 } },
    highlights: ["Everything in Engage Essential", "Quality management and coaching", "Workforce management", "Operational assurance and advanced reporting"],
  },
];

/** Shown under the Engage plans. Live voice and AI are customer-funded and set up per customer. */
export const engageNotes = [
  "Engage does not require NESJA.OS user seats. Customers using both share one sign-in and one customer record.",
  "Telephony numbers, carrier minutes, messaging and AI usage are customer-funded and set up for your organisation; they are not included in agent prices.",
];

export const pricingFaqs = [
  { q: "What is the difference between annual and monthly billing?", a: "Annual billing is a 12-month subscription paid yearly, at a lower price per user. Monthly billing carries no long-term commitment. Both prices are shown per named user, per month." },
  { q: "What is a named user?", a: "A named user is one person with their own NESJA sign-in. Licences can be reassigned when someone leaves." },
  { q: "How do marketing contact allowances work?", a: "Essential includes 1,000 marketing contacts and Professional 5,000, shared across your organisation. Ordinary CRM records, archived, unsubscribed and suppressed contacts do not count. Additional contacts cost USD 5 a month per 1,000, and are only added with your consent." },
  { q: "How is NESJA Engage priced?", a: "Engage is a separate subscription, per agent per month: Engage Essential USD 29 per named agent or USD 45 per concurrent agent, Engage Professional USD 59 per named agent or USD 89 per concurrent agent. You can subscribe to Engage without NESJA.OS user seats." },
  { q: "What is not included in the licence price?", a: "Implementation services, integration packs and usage-based consumption such as email volume, messaging, telephony and AI are customer-funded and scoped separately. We quote these transparently before you commit, and nothing chargeable is switched on without your approval." },
  { q: "Can we buy one product on its own?", a: "NESJA.OS is offered as Essential or Professional, so your teams work in one connected system from day one. NESJA Engage can be bought on its own. Tell us what you need and we will propose the right edition." },
  { q: "Can we start with some teams and expand?", a: "Yes. Start with the people who need NESJA today and add users as more teams move onto it, at the same per-user price." },
  { q: "Do you support local currencies?", a: "Pricing is displayed in USD. Contact NESJA for applicable regional or enterprise commercial terms." },
  { q: "Can we receive a formal proposal?", a: "Yes. Request a proposal with your edition, number of users and preferred term, and NESJA will prepare a commercial proposal for your organisation." },
];
