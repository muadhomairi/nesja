/**
 * The nine NESJA.OS products. The system map, navigation, footer, product
 * pages, pricing, sitemap and journey all read from this list, so adding a
 * product here adds it everywhere. Shape is CMS-ready (plain serialisable data).
 *
 * Every capability carries a status and the evidence behind it. The website
 * claims register (src/config/claims.ts) is built from these entries, and
 * tests/claims.test.ts fails if a capability has no evidence.
 *
 * Evidence paths without a repository prefix are in muadhomairi/nesja-commercial-hub
 * (the NESJA.OS application, demo.nesja.ai). "engage:" paths are in muadhomairi/nesja-engage.
 */
import type { ClaimStatus, Evidence } from "./claims";

export type CapabilityStatus = ClaimStatus;

export interface ModuleCapability extends Evidence {
  title: string;
  body: string;
}

export interface ProductModule {
  slug: string;
  name: string;
  label: string;
  /** The customer-facing promise (Project Accelerate §25). */
  promise: string;
  summary: string;
  headline: string;
  intro: string;
  icon: IconName;
  accent: "teal" | "signal";
  /** Overall availability of the product, from its capabilities' evidence. */
  availability: ClaimStatus;
  /** One plain sentence explaining the availability, shown next to the badge. */
  availabilityNote: string;
  /** Who the product is for (website review, Phase III §15 question 1). */
  audience: string[];
  /** Business problems the product addresses. */
  problems: string[];
  /** Benefits. */
  outcomes: string[];
  capabilities: ModuleCapability[];
  /** An example workflow, in plain steps. */
  workflow: string[];
  integrations: string[];
  connectsTo: string[];
  seoKeywords: string[];
}

export type IconName =
  | "pipeline" | "accounts" | "quote" | "contracts" | "engage" | "success" | "intelligence" | "ai"
  | "marketing" | "core";

const HUB = "";
const ENGAGE = "engage: ";

export const modules: ProductModule[] = [
  {
    slug: "marketing",
    name: "NESJA Marketing",
    label: "Marketing",
    promise: "Generate demand. Create opportunities.",
    summary: "Campaigns, audiences and demand generation",
    headline: "Generate demand. Create opportunities.",
    intro:
      "NESJA Marketing turns campaigns and website enquiries into qualified opportunities, then shows which programmes actually create pipeline. Because it runs on the same core as sales, nothing is lost between a first enquiry and a signed contract.",
    icon: "marketing",
    accent: "signal",
    availability: "early-access",
    availabilityNote: "In early access: you can see campaigns, audiences, scoring and attribution in the NESJA.OS demo. Campaign email delivery is simulated in the demo.",
    audience: ["Founder-led and small B2B teams who want every website enquiry to reach an owner", "Marketing leads who need to show which campaigns create pipeline", "Companies already using NESJA Pipeline who want demand and sales in one system"],
    problems: ["Enquiries sit in inboxes instead of reaching sales", "Nobody can say which campaign created which deal", "Marketing and sales disagree on what a qualified lead is"],
    outcomes: ["Every enquiry reaches an owner the same day", "Campaigns judged by the pipeline they create", "One shared definition of a qualified lead"],
    capabilities: [
      { title: "Website enquiry capture", body: "Enquiries from your website arrive in NESJA.OS as leads with their source and campaign codes, ready to assign.", status: "early-access", evidence: `${HUB}PR #10 website lead intake, PR #14 campaign tracking`, capabilityRef: "MKT-03" },
      { title: "Campaign management", body: "Plan campaigns with goals, audiences, dates and owners, with a second person approving launch.", status: "early-access", evidence: `${HUB}PR #14 NESJA Marketing`, capabilityRef: "MKT-02" },
      { title: "Audiences and lead scoring", body: "Segment contacts and score leads with rules you can read, and a clear qualified-lead threshold.", status: "early-access", evidence: `${HUB}PR #14 NESJA Marketing`, capabilityRef: "MKT-04" },
      { title: "Email campaigns with consent", body: "Prepare, preview and approve campaign email, with consent and unsubscribe handled for you.", status: "early-access", evidence: `${HUB}PR #14 (delivery simulated in the demo)`, capabilityRef: "MKT-07" },
      { title: "Lead to opportunity", body: "Qualified leads convert into opportunities in NESJA Pipeline with their history intact.", status: "early-access", evidence: `${HUB}PR #14 NESJA Marketing`, capabilityRef: "MKT-09" },
      { title: "Campaign-to-revenue attribution", body: "Follow each campaign through opportunities and contracts to revenue.", status: "early-access", evidence: `${HUB}PR #14 NESJA Marketing`, capabilityRef: "MKT-10" },
      { title: "Budgets and content planning", body: "Budget and spend by campaign, and a content plan for each one.", status: "early-access", evidence: `${HUB}PR #14 NESJA Marketing`, capabilityRef: "MKT-08" },
      { title: "Marketing dashboard", body: "Campaign and pipeline performance in one view.", status: "early-access", evidence: `${HUB}PR #14 NESJA Marketing`, capabilityRef: "MKT-01" },
    ],
    workflow: ["A visitor sends an enquiry from your website", "It lands in NESJA.OS as a lead with its source", "Marketing qualifies it and hands it to an owner", "The owner converts it into an opportunity in Pipeline", "Leadership sees which campaign created the deal"],
    integrations: ["Your website forms (early access)", "Campaign email delivery (early access; simulated in the demo)"],
    connectsTo: ["pipeline", "accounts", "intelligence", "ai"],
    seoKeywords: ["marketing automation", "lead generation software", "campaign attribution", "demand generation"],
  },
  {
    slug: "pipeline",
    name: "NESJA Pipeline",
    label: "Pipeline",
    promise: "Win more business.",
    summary: "Leads, opportunities, tenders and forecasts",
    headline: "Every signal becomes an opportunity you can see, own and move.",
    intro:
      "NESJA Pipeline captures demand from every source, qualifies it consistently and carries each opportunity through a governed sales process. Your team works one pipeline, and leadership reads the same one.",
    icon: "pipeline",
    accent: "teal",
    availability: "available",
    availabilityNote: "Available in NESJA.OS today, and in the hosted demo.",
    audience: ["A single salesperson or founder who sells and also approves", "Sales teams of 5 to 500 people working tenders, bids and long sales cycles", "Professional services, outsourcing, staffing and managed-service businesses"],
    problems: ["Opportunities are tracked in spreadsheets and inboxes", "Ownership blurs at every handoff", "Forecasts change depending on who prepared them"],
    outcomes: ["One pipeline across every team and region", "Clear ownership at every stage", "Fewer opportunities lost between handoffs"],
    capabilities: [
      { title: "Leads and qualification", body: "Bring in leads from web forms, imports and enquiries, check for duplicates and qualify them consistently.", status: "available", evidence: `${HUB}src/app/(app)/leads, leads/duplicates, imports`, capabilityRef: "PIP" },
      { title: "Configurable sales stages", body: "Model your commercial process with stages, probabilities and required information.", status: "available", evidence: `${HUB}src/app/(app)/opportunities, admin configuration`, capabilityRef: "PIP" },
      { title: "Pipeline board and health", body: "Board and list views of the same pipeline, with close-date and health checks.", status: "available", evidence: `${HUB}src/app/(app)/opportunities/pipeline-board.tsx, pipeline-health.tsx, close-dates`, capabilityRef: "PIP" },
      { title: "Tenders and bid / no-bid", body: "Tender registers, bid / no-bid recommendations and tender packs with the rule behind every result.", status: "available", evidence: `${HUB}src/app/(app)/tenders, src/lib/deal-win.ts`, capabilityRef: "PIP" },
      { title: "Activities and My Work", body: "Tasks, meetings and next steps live on the record and in each person's work list.", status: "available", evidence: `${HUB}src/app/(app)/activities, my-work`, capabilityRef: "PIP" },
      { title: "Communications", body: "Compose and log commercial email and meetings against the account or opportunity they belong to.", status: "available", evidence: `${HUB}src/app/(app)/communications/compose, communications/meeting`, capabilityRef: "PIP" },
      { title: "Outlook capture", body: "Capture Outlook email and meetings into NESJA.OS from your Microsoft 365 tenant.", status: "custom", evidence: `${HUB}src/server/outlook, src/lib/outlook-capture.ts (needs the customer's Microsoft 365 app registration)`, capabilityRef: "PIP" },
      { title: "Sales performance and incentives", body: "Objectives, sales incentive plans and team performance against scheduled revenue. Part of advanced Intelligence, included in Professional.", status: "available", evidence: `${HUB}src/app/(app)/performance`, capabilityRef: "PIP" },
    ],
    workflow: ["A lead is qualified and converted", "The opportunity moves through your stages with a clear owner", "A tender is assessed for bid / no-bid", "The solution moves to NESJA Quote", "The forecast updates for leadership"],
    integrations: ["Spreadsheet import (available)", "Website enquiries (available)", "Microsoft 365 Outlook (custom deployment)"],
    connectsTo: ["marketing", "accounts", "quote", "intelligence"],
    seoKeywords: ["sales pipeline management", "opportunity management software", "lead management", "tender management"],
  },
  {
    slug: "accounts",
    name: "NESJA Accounts",
    label: "Accounts",
    promise: "Know your customers better.",
    summary: "Customer 360 and account intelligence",
    headline: "The whole relationship, on one page.",
    intro:
      "NESJA Accounts brings contacts, opportunities, quotes, contracts, conversations and service health together around each customer. Anyone who touches the account understands it in minutes.",
    icon: "accounts",
    accent: "signal",
    availability: "available",
    availabilityNote: "Available in NESJA.OS today, and in the hosted demo.",
    audience: ["Account managers who inherit customers and need the history fast", "Businesses with recurring customer contracts", "Leadership who want one record of each customer instead of several spreadsheets"],
    problems: ["Customer information is spread across people and systems", "New account owners start from nothing", "Meetings happen without the full picture"],
    outcomes: ["A single source of truth for every customer", "Faster onboarding for new account owners", "Relationship context available before every meeting"],
    capabilities: [
      { title: "Account 360", body: "Contacts, opportunities, quotes, contracts and activity for a customer on one page.", status: "available", evidence: `${HUB}src/app/(app)/accounts/[id] (PR #1 Account 360)`, capabilityRef: "ACC" },
      { title: "Contacts and buying committee", body: "Map decision makers and influencers with their role in each pursuit.", status: "available", evidence: `${HUB}src/lib/deal-win.ts (buying committee)`, capabilityRef: "ACC" },
      { title: "Unified timeline", body: "Every email, meeting, quote and contract milestone in one chronological view.", status: "available", evidence: `${HUB}src/components/records/timeline-panel.tsx`, capabilityRef: "ACC" },
      { title: "Account intelligence brief", body: "A meeting brief with agenda and follow-ups, built from the record by rules you can see.", status: "available", evidence: `${HUB}src/app/(app)/accounts/[id]/brief, src/lib/account-brief.ts`, capabilityRef: "ACC" },
      { title: "Data quality", body: "Duplicate detection, merge and data-quality checks keep the account record trustworthy.", status: "available", evidence: `${HUB}src/app/(app)/data-quality, src/lib/data-quality.ts`, capabilityRef: "ACC" },
      { title: "Account hierarchy and account plans", body: "Parent companies, subsidiaries and shared account plans.", status: "roadmap", evidence: "Not in NESJA.OS today", capabilityRef: "ACC" },
    ],
    workflow: ["Open the account before a meeting", "Read the brief: open deals, contracts, renewals and recent activity", "Hold the meeting and log the follow-ups", "Everyone on the account sees the same picture"],
    integrations: ["Spreadsheet import (available)", "Microsoft 365 Outlook (custom deployment)"],
    connectsTo: ["pipeline", "engage", "success", "intelligence"],
    seoKeywords: ["account management software", "customer 360", "key account management"],
  },
  {
    slug: "quote",
    name: "NESJA Quote",
    label: "Quote",
    promise: "Price with confidence.",
    summary: "Costing, CPQ, BOQ and proposals",
    headline: "Configure complex offers. Quote with confidence.",
    intro:
      "NESJA Quote turns your costs, rates and commercial rules into accurate quotations. It handles simple quotes and complex bills of quantity, manpower costing and government costs, with approval thresholds and margin visible before anything is sent.",
    icon: "quote",
    accent: "teal",
    availability: "available",
    availabilityNote: "Available in NESJA.OS today, and in the hosted demo.",
    audience: ["Companies that price people, services and materials, such as manpower, facilities and managed services", "Bid and pricing teams working with bills of quantities", "Owners who approve discounts and want margin visible before a quote goes out"],
    problems: ["Pricing lives in spreadsheets that only one person understands", "Discounts are approved in email, if at all", "Margin is discovered after the deal is signed"],
    outcomes: ["Quotes produced in minutes, not days", "Pricing and discount policy applied consistently", "Margin visible before a proposal leaves the building"],
    capabilities: [
      { title: "Bill of quantities (BOQ)", body: "Structure large, multi-line quotations by section, site or phase with quantities and unit rates.", status: "available", evidence: `${HUB}src/app/(app)/quotes/[id] (BOQ)`, capabilityRef: "QTE" },
      { title: "Manpower costing", body: "Build up people costs, allowances and government costs into the price.", status: "available", evidence: `${HUB}V1.5.1-H government costs (PR #3, SQL 59), manpower costing`, capabilityRef: "QTE" },
      { title: "Bundles and options", body: "Assemble solutions from products, services and options.", status: "available", evidence: `${HUB}quote bundles (src/server/queries/quotes.ts)`, capabilityRef: "QTE" },
      { title: "Margin and costing checks", body: "Cost behaviour and costing checks flag thin margins before the quote goes out.", status: "available", evidence: `${HUB}src/lib/costing-checks.ts, src/lib/cost-behaviour.ts`, capabilityRef: "QTE" },
      { title: "Discount approvals", body: "Approval routes trigger when discounts or terms exceed policy, with a full trail.", status: "available", evidence: `${HUB}src/app/(app)/approvals, delegations`, capabilityRef: "QTE" },
      { title: "Branded proposals", body: "Generate on-brand proposal documents and send them from the quote.", status: "available", evidence: `${HUB}src/app/(app)/quotes/[id]/proposal, quotes/[id]/email, src/server/pdf`, capabilityRef: "QTE" },
      { title: "Quote to contract", body: "Accepted quotes create or update the contract without re-keying a line.", status: "available", evidence: `${HUB}src/components/quotes/opportunity-quotes.tsx`, capabilityRef: "QTE" },
    ],
    workflow: ["Build the cost: manpower, materials and government costs", "Check margin against policy", "Route the discount for approval", "Send a branded proposal", "Turn the accepted quote into a contract"],
    integrations: ["Spreadsheet import and Excel export (available)"],
    connectsTo: ["pipeline", "contracts", "intelligence", "ai"],
    seoKeywords: ["CPQ software", "configure price quote", "BOQ software", "quotation software", "manpower costing"],
  },
  {
    slug: "contracts",
    name: "NESJA Contracts",
    label: "Contracts",
    promise: "Turn commitments into value.",
    summary: "Contract lifecycle, renewals and revenue assurance",
    headline: "Know what you've promised, and when it's due.",
    intro:
      "NESJA Contracts manages agreements from draft to renewal. Because contracts come from approved quotes, the commitments your team made are visible to delivery, finance and customer success.",
    icon: "contracts",
    accent: "signal",
    availability: "available",
    availabilityNote: "Available in NESJA.OS today, and in the hosted demo. E-signature connects once your provider is chosen.",
    audience: ["Companies with recurring service contracts and renewals", "Finance teams reconciling contract value with invoicing", "Delivery and account teams who must know what was promised"],
    problems: ["Signed agreements are hard to find", "Renewals and expiries arrive as surprises", "Contract value and invoiced revenue never reconcile"],
    outcomes: ["Commitments visible across the organisation", "No surprise renewals or expiries", "A clear trail from quote to signed agreement"],
    capabilities: [
      { title: "Agreements and clauses", body: "Produce agreements from templates and clauses, pre-filled from the accepted quote.", status: "available", evidence: `${HUB}src/app/(app)/contracts/agreements, src/lib/agreements.ts`, capabilityRef: "CON" },
      { title: "Obligations and amendments", body: "Track obligations and milestones, and keep amendments linked to the original agreement.", status: "available", evidence: `${HUB}src/app/(app)/contracts/[id]`, capabilityRef: "CON" },
      { title: "Renewals and 180-day plan", body: "Renewal windows surface early, with a renewal action plan for the next 180 days.", status: "available", evidence: `${HUB}src/app/(app)/contracts/renewals, renewals/plan, src/lib/action-register.ts`, capabilityRef: "CON" },
      { title: "Revenue assurance", body: "Reconcile contract value with what has been invoiced, month by month, and raise exceptions.", status: "available", evidence: `${HUB}src/app/(app)/contracts/assurance, src/lib/revenue-assurance.ts`, capabilityRef: "CON" },
      { title: "Contract data quality", body: "Checks that keep contract records complete and consistent.", status: "available", evidence: `${HUB}src/app/(app)/contracts/data-quality`, capabilityRef: "CON" },
      { title: "E-signature", body: "The signing workflow is built; the DocuSign or Adobe Sign connector is added once your licence is chosen.", status: "roadmap", evidence: `${HUB}src/server/esign/unlicensed.ts (connectors refuse until licensed)`, capabilityRef: "CON" },
    ],
    workflow: ["An accepted quote becomes a draft agreement", "Legal and finance approve it", "Obligations and milestones get owners", "Revenue assurance checks invoicing every month", "The renewal plan starts 180 days out"],
    integrations: ["Excel export (available)", "DocuSign / Adobe Sign (roadmap)"],
    connectsTo: ["quote", "success", "accounts", "intelligence"],
    seoKeywords: ["contract management software", "contract lifecycle management", "CLM", "revenue assurance"],
  },
  {
    slug: "engage",
    name: "NESJA Engage",
    label: "Engage",
    promise: "Make every interaction count.",
    summary: "Customer experience and contact centre",
    headline: "Make every interaction count.",
    intro:
      "NESJA Engage runs customer experience and contact centre operations. It connects every interaction, agent and quality signal, so service teams improve what customers actually feel, and the commercial teams in NESJA.OS see it too.",
    icon: "engage",
    accent: "teal",
    availability: "demo",
    availabilityNote: "Explore it in the hosted demo with synthetic data. Live calls need a phone server and carrier set up for your organisation.",
    audience: ["Contact centres and customer service teams, from a few agents to large operations", "Outsourcing (BPO) providers running several client programmes", "Companies that buy Engage on its own, without NESJA.OS seats"],
    problems: ["Calls, chats and messages live in separate tools", "Quality is checked on a tiny sample, long after the fact", "Schedules, quality and coaching are run from spreadsheets"],
    outcomes: ["Every interaction in one timeline", "Quality findings tied to the exact moment in the conversation", "Coaching driven by evidence, not impressions"],
    capabilities: [
      { title: "Unified interactions", body: "Calls, chat, WhatsApp, email and SMS in one interaction model with a full timeline, notes and tags.", status: "demo", evidence: `${ENGAGE}FEATURE_STATUS.md §B; https://demo-engage.nesja.ai`, capabilityRef: "ENG" },
      { title: "Agent workspace and Customer 360", body: "One screen for the agent: the conversation, the customer's history, scripts and next steps.", status: "demo", evidence: `${ENGAGE}FEATURE_STATUS.md §B–C; hosted demo`, capabilityRef: "ENG" },
      { title: "Quality assurance", body: "Scorecards, calibrated evaluations and explainable findings, shown on 100 playable sample recordings.", status: "demo", evidence: `${ENGAGE}FEATURE_STATUS.md §E; hosted demo recordings (PR #10)`, capabilityRef: "ENG" },
      { title: "Workforce management", body: "Forecasts, schedules, intraday adherence and time-off, built around your service levels.", status: "demo", evidence: `${ENGAGE}FEATURE_STATUS.md §F`, capabilityRef: "ENG" },
      { title: "Coaching and learning", body: "Coaching plans from quality findings, tracked against measurable outcomes.", status: "demo", evidence: `${ENGAGE}FEATURE_STATUS.md §E`, capabilityRef: "ENG" },
      { title: "Supervisor cockpit and intelligence", body: "Live queues, agents and alerts, with service level, handle time and resolution from one governed metric layer.", status: "demo", evidence: `${ENGAGE}FEATURE_STATUS.md §C, §G`, capabilityRef: "ENG" },
      { title: "Live telephony", body: "Inbound and outbound calls, IVR, queues and recording on your own phone server and carrier.", status: "custom", evidence: `${ENGAGE}FEATURE_STATUS.md §A (needs a carrier; demo calls are simulated)`, capabilityRef: "ENG" },
      { title: "WhatsApp, SMS and Microsoft 365 email", body: "Channels connect with your own provider accounts.", status: "custom", evidence: `${ENGAGE}FEATURE_STATUS.md §B (needs external accounts)`, capabilityRef: "ENG" },
    ],
    workflow: ["A customer calls or messages", "The agent sees their history and handles the interaction", "Quality findings attach to the exact moment", "A coaching plan follows from the finding", "Supervisors and commercial teams see the trend"],
    integrations: ["Your SIP carrier (custom deployment)", "WhatsApp Business (custom deployment)", "SMS providers (custom deployment)", "Microsoft 365 email (custom deployment)"],
    connectsTo: ["accounts", "success", "intelligence", "ai"],
    seoKeywords: ["contact centre software", "customer experience platform", "quality assurance software", "workforce management"],
  },
  {
    slug: "success",
    name: "NESJA Success",
    label: "Success",
    promise: "Retain customers. Grow relationships.",
    summary: "Customer success, retention and growth",
    headline: "See everything promised before the contract was signed.",
    intro:
      "NESJA Success hands customer success teams the full commercial story: what was sold, what was promised and what matters to the customer. Retention and growth become managed processes, not reactions.",
    icon: "success",
    accent: "signal",
    availability: "available",
    availabilityNote: "Available in NESJA.OS today, and in the hosted demo.",
    audience: ["Account and customer-success managers who own renewals and growth", "Businesses whose revenue depends on keeping existing customers", "Leaders who want an early view of at-risk customers"],
    problems: ["Handoffs from sales arrive incomplete", "Churn risk is discovered at renewal", "Business reviews are assembled by hand"],
    outcomes: ["Clean handoff from sales to success", "Earlier visibility of churn risk", "Renewals managed well before the date"],
    capabilities: [
      { title: "Customer health", body: "Health levels with the reasons behind them: confirmed facts and potential risks.", status: "available", evidence: `${HUB}src/app/(app)/client-success, src/lib/client-success.ts`, capabilityRef: "SUC" },
      { title: "Success reviews", body: "Prepare business reviews from live data instead of assembled slides.", status: "available", evidence: `${HUB}src/app/(app)/client-success/reviews/[id]`, capabilityRef: "SUC" },
      { title: "Renewal management", body: "Renewal status, plans and actions that start well before the date.", status: "available", evidence: `${HUB}src/app/(app)/contracts/renewals`, capabilityRef: "SUC" },
      { title: "Action and decision registers", body: "One register of open actions and management decisions across accounts.", status: "available", evidence: `${HUB}src/lib/action-register.ts`, capabilityRef: "SUC" },
      { title: "Onboarding plans and expansion plays", body: "Structured onboarding milestones and expansion opportunities created into Pipeline.", status: "roadmap", evidence: "Planned in the maturity register", capabilityRef: "SUC" },
    ],
    workflow: ["The contract goes live and success takes over", "Health is tracked with its reasons", "A review is prepared from live data", "Renewal actions start 180 days out"],
    integrations: ["Excel export (available)"],
    connectsTo: ["contracts", "accounts", "engage", "intelligence"],
    seoKeywords: ["customer success platform", "customer retention software", "renewal management"],
  },
  {
    slug: "intelligence",
    name: "NESJA Intelligence",
    label: "Intelligence",
    promise: "Turn information into decisions.",
    summary: "Dashboards, forecasting and executive reviews",
    headline: "One version of commercial performance.",
    intro:
      "NESJA Intelligence reports on the whole commercial lifecycle from one data model. Pipeline, quoting, contracts and retention are measured together, so leadership decisions rest on the same facts.",
    icon: "intelligence",
    accent: "teal",
    availability: "available",
    availabilityNote: "Available in NESJA.OS today, and in the hosted demo.",
    audience: ["Owners and leadership teams who want one set of numbers", "Sales managers running weekly pipeline and target reviews", "Finance teams who need forecasts tied to real records"],
    problems: ["Reports are reconciled by hand from different systems", "Every figure has a different definition", "Leadership sees performance only after someone assembles it"],
    outcomes: ["Forecasts leadership can trust", "No more reconciling reports from different systems", "Performance visible from team to board level"],
    capabilities: [
      { title: "Executive and growth reviews", body: "Performance status, year-end forecast, revenue and margin bridges in one executive view.", status: "available", evidence: `${HUB}src/app/(app)/reviews, src/lib/exec-intel.ts, src/lib/growth.ts`, capabilityRef: "INT" },
      { title: "Forecasting", body: "Forecast layers by month, with movement between snapshots.", status: "available", evidence: `${HUB}src/lib/forecast.ts`, capabilityRef: "INT" },
      { title: "Dashboards and report builder", body: "Prebuilt dashboards, a report builder and drill-down to the records behind every figure.", status: "available", evidence: `${HUB}src/app/(app)/dashboards, reports/builder, analytics/drill`, capabilityRef: "INT" },
      { title: "Sales Command Center", body: "A weekly view of targets, scheduled revenue and actions for each salesperson.", status: "available", evidence: `${HUB}src/lib/command-center.ts`, capabilityRef: "INT" },
      { title: "Export", body: "Excel exports of reports and registers, with the same figures as the screen.", status: "available", evidence: `${HUB}src/server/excel, src/server/export.ts`, capabilityRef: "INT" },
    ],
    workflow: ["Open the executive review", "See performance, forecast and margin together", "Drill from a figure to the records behind it", "Agree actions and track them in the register"],
    integrations: ["Excel export (available)", "BI platform connection (roadmap)"],
    connectsTo: ["pipeline", "quote", "success", "ai"],
    seoKeywords: ["sales forecasting software", "commercial intelligence", "revenue dashboards"],
  },
  {
    slug: "ai",
    name: "NESJA AI",
    label: "AI",
    promise: "Work smarter across everything.",
    summary: "Assistance and automation across every product",
    headline: "Intelligence woven into every commercial motion.",
    intro:
      "NESJA AI is planned as governed intelligence across every product rather than a standalone assistant. It is on the roadmap. Today the products already give explainable, rule-based guidance, such as bid / no-bid and meeting briefs, and the Engage demo shows simulated AI assistance for agents.",
    icon: "ai",
    accent: "signal",
    availability: "roadmap",
    availabilityNote: "On the roadmap. Rule-based guidance is part of Pipeline and Accounts today, and AI in the Engage demo is simulated.",
    audience: ["Teams planning governed AI on top of their commercial records", "Organisations that need to keep control of which AI provider sees their data"],
    problems: ["Teams spend hours preparing instead of selling", "Risks are noticed after they cost revenue", "Recommendations nobody can explain are not trusted"],
    outcomes: ["Risks surfaced before they become losses", "Less time preparing, more time selling", "Recommendations you can trace to a rule or a source"],
    capabilities: [
      { title: "Governed AI across NESJA.OS", body: "Drafting, summaries and answers grounded in your records, with sources cited and every use governed.", status: "roadmap", evidence: "nesja-os maturity register AI-01 (Roadmap); no AI service connected in NESJA.OS", capabilityRef: "AI-01" },
      { title: "Risk and next-step suggestions", body: "Opportunities and accounts flagged with the reason and a suggested next step.", status: "roadmap", evidence: "nesja-os maturity register AI-01", capabilityRef: "AI-01" },
      { title: "Agent assistance in NESJA Engage", body: "Conversation summaries, sentiment and suggestions for agents, shown simulated in the Engage demo.", status: "demo", evidence: `${ENGAGE}AI features return 'unavailable' unless configured; simulated in the hosted demo`, capabilityRef: "ENG" },
      { title: "Explainable rules today", body: "Bid / no-bid, deal-win signals and meeting briefs already work by visible rules in Pipeline and Accounts.", status: "available", evidence: `${HUB}src/lib/deal-win.ts, src/lib/account-brief.ts (counted under PIP-03 and Accounts)`, capabilityRef: "PIP-03" },
    ],
    workflow: ["Today: a pursuit is assessed against your rules in Pipeline", "Planned: NESJA AI drafts the brief and flags risks, citing its sources", "The owner reviews and acts from the same screen", "Every AI use is logged and governed"],
    integrations: ["Your AI service (custom deployment, Engage)"],
    connectsTo: ["pipeline", "accounts", "engage", "intelligence"],
    seoKeywords: ["AI sales platform", "AI for sales teams", "sales automation", "explainable AI"],
  },
];

export const getModule = (slug: string) => modules.find((m) => m.slug === slug);

/** Products sold or adopted on their own, in the order the website presents them. */
export const productSlugs = modules.map((m) => m.slug);
