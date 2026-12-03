# Website claims register

Generated from `src/config/claims.ts` and `src/config/modules.ts` by `npm run claims:register`. Last review: 2026-12-03. Do not edit by hand.

Statuses: **Available**: In NESJA.OS today. Your company can use it once NESJA has set up your workspace. **Demo available**: Working in the hosted demo with synthetic data. Production use is arranged with NESJA. **Early access**: Being built or piloted. Offered to selected customers by arrangement. **Custom deployment**: Built, but needs setup specific to your organisation, such as your own carrier, provider account or licence. **Roadmap**: Planned. Not available today, and scope or timing may change.

Totals: Available: 46 · Demo available: 9 · Early access: 9 · Custom deployment: 4 · Roadmap: 8

Capability references (`MKT`, `PIP`, …) point at the NESJA.OS maturity register in muadhomairi/nesja-os `docs/genesis/maturity/`. Evidence without a repository prefix is in muadhomairi/nesja-commercial-hub; `engage:` is muadhomairi/nesja-engage.

| ID | Product | Claim | Status | Evidence | Register |
|---|---|---|---|---|---|
| CORE-W01 | platform | Nine products run on one NESJA.OS core: one data model, one sign-in, one permission model. | Available | nesja-commercial-hub PR #10 (platform layer, entitlements, launcher) | CORE |
| CORE-W02 | platform | One NESJA sign-in opens NESJA.OS and NESJA Engage, with an app switcher and single sign-out. | Available | nesja-commercial-hub PR #10 + nesja-engage PR #11; browser acceptance J1–J7 (project files genesis-acceptance/results-signed-in.json) | CORE |
| CORE-W03 | platform | Each company's data is isolated in a shared, multi-company platform. | Custom deployment | nesja-commercial-hub PR #4 (row-level isolation on 208 tables, isolation tests) and PR #5 | CORE |
| CORE-W04 | platform | Hosted demonstrations of NESJA.OS and NESJA Engage with synthetic data. | Demo available | https://demo.nesja.ai and https://demo-engage.nesja.ai (hosted-demo banner, nesja-engage PR #10) | CORE |
| CORE-W05 | platform | Self-service company sign-up without talking to NESJA. | Roadmap | Built behind SELF_SIGNUP_ENABLED (nesja-commercial-hub PR #5) and switched off: https://demo.nesja.ai/signup returns 404 (checked 2026-12-03); website flag selfServeSignup off | CORE |
| CORE-W06 | platform | Single sign-on with the customer's own identity provider (SAML / OIDC). | Roadmap | Not implemented; NESJA sign-in only | CORE |
| CORE-W08 | platform | Trials a company starts from its own workspace when it needs them: 30 days (60 for Success), no automatic billing, data kept and exportable. | Available | nesja-commercial-hub PR #23 (catalogue trials, merged and live 2026-12-03); trial terms Q-1 approved by the owner 2026-12-03 (nesja-os PR #13); browser check c04 (project files accelerate-commercial/results-browser.json) | CORE |
| CORE-W09 | platform | One person can hold several roles, and small teams can use owner approval where there is no second approver, with every approval recorded. | Available | nesja-commercial-hub PR #20 (several roles per person, owner approval mode; merged and live 2026-12-03) | CORE |
| CORE-W10 | platform | Spreadsheet import checked before it runs, with all-or-nothing rollback. | Available | nesja-commercial-hub PR #20 (import rollback; merged and live 2026-12-03) | CORE |
| CORE-W07 | platform | Email from NESJA.OS sent through the verified nesja.ai domain. | Available | Resend EU, nesja.ai verified 2026-11-30; nesja-commercial-hub PR #9 | CORE |
| MKT-W00 | marketing | NESJA Marketing: In early access: you can see campaigns, audiences, scoring and attribution in the NESJA.OS demo. Campaign email delivery is simulated in the demo. | Early access | Derived from the capabilities below | MKT |
| MKT-W01 | marketing | Website enquiry capture: Enquiries from your website arrive in NESJA.OS as leads with their source and campaign codes, ready to assign. | Early access | PR #10 website lead intake, PR #14 campaign tracking | MKT-03 |
| MKT-W02 | marketing | Campaign management: Plan campaigns with goals, audiences, dates and owners, with a second person approving launch. | Early access | PR #14 NESJA Marketing | MKT-02 |
| MKT-W03 | marketing | Audiences and lead scoring: Segment contacts and score leads with rules you can read, and a clear qualified-lead threshold. | Early access | PR #14 NESJA Marketing | MKT-04 |
| MKT-W04 | marketing | Email campaigns with consent: Prepare, preview and approve campaign email, with consent and unsubscribe handled for you. | Early access | PR #14 (delivery simulated in the demo) | MKT-07 |
| MKT-W05 | marketing | Lead to opportunity: Qualified leads convert into opportunities in NESJA Pipeline with their history intact. | Early access | PR #14 NESJA Marketing | MKT-09 |
| MKT-W06 | marketing | Campaign-to-revenue attribution: Follow each campaign through opportunities and contracts to revenue. | Early access | PR #14 NESJA Marketing | MKT-10 |
| MKT-W07 | marketing | Budgets and content planning: Budget and spend by campaign, and a content plan for each one. | Early access | PR #14 NESJA Marketing | MKT-08 |
| MKT-W08 | marketing | Marketing dashboard: Campaign and pipeline performance in one view. | Early access | PR #14 NESJA Marketing | MKT-01 |
| PIP-W00 | pipeline | NESJA Pipeline: Available in NESJA.OS today, and in the hosted demo. | Available | Derived from the capabilities below | PIP |
| PIP-W01 | pipeline | Leads and qualification: Bring in leads from web forms, imports and enquiries, check for duplicates and qualify them consistently. | Available | src/app/(app)/leads, leads/duplicates, imports | PIP |
| PIP-W02 | pipeline | Configurable sales stages: Model your commercial process with stages, probabilities and required information. | Available | src/app/(app)/opportunities, admin configuration | PIP |
| PIP-W03 | pipeline | Pipeline board and health: Board and list views of the same pipeline, with close-date and health checks. | Available | src/app/(app)/opportunities/pipeline-board.tsx, pipeline-health.tsx, close-dates | PIP |
| PIP-W04 | pipeline | Tenders and bid / no-bid: Tender registers, bid / no-bid recommendations and tender packs with the rule behind every result. | Available | src/app/(app)/tenders, src/lib/deal-win.ts | PIP |
| PIP-W05 | pipeline | Activities and My Work: Tasks, meetings and next steps live on the record and in each person's work list. | Available | src/app/(app)/activities, my-work | PIP |
| PIP-W06 | pipeline | Communications: Compose and log commercial email and meetings against the account or opportunity they belong to. | Available | src/app/(app)/communications/compose, communications/meeting | PIP |
| PIP-W07 | pipeline | Outlook capture: Capture Outlook email and meetings into NESJA.OS from your Microsoft 365 tenant. | Custom deployment | src/server/outlook, src/lib/outlook-capture.ts (needs the customer's Microsoft 365 app registration) | PIP |
| PIP-W08 | pipeline | Sales performance and incentives: Objectives, sales incentive plans and team performance against scheduled revenue. Part of advanced Intelligence, included in Professional. | Available | src/app/(app)/performance | PIP |
| ACC-W00 | accounts | NESJA Accounts: Available in NESJA.OS today, and in the hosted demo. | Available | Derived from the capabilities below | ACC |
| ACC-W01 | accounts | Account 360: Contacts, opportunities, quotes, contracts and activity for a customer on one page. | Available | src/app/(app)/accounts/[id] (PR #1 Account 360) | ACC |
| ACC-W02 | accounts | Contacts and buying committee: Map decision makers and influencers with their role in each pursuit. | Available | src/lib/deal-win.ts (buying committee) | ACC |
| ACC-W03 | accounts | Unified timeline: Every email, meeting, quote and contract milestone in one chronological view. | Available | src/components/records/timeline-panel.tsx | ACC |
| ACC-W04 | accounts | Account intelligence brief: A meeting brief with agenda and follow-ups, built from the record by rules you can see. | Available | src/app/(app)/accounts/[id]/brief, src/lib/account-brief.ts | ACC |
| ACC-W05 | accounts | Data quality: Duplicate detection, merge and data-quality checks keep the account record trustworthy. | Available | src/app/(app)/data-quality, src/lib/data-quality.ts | ACC |
| ACC-W06 | accounts | Account hierarchy and account plans: Parent companies, subsidiaries and shared account plans. | Roadmap | Not in NESJA.OS today | ACC |
| QTE-W00 | quote | NESJA Quote: Available in NESJA.OS today, and in the hosted demo. | Available | Derived from the capabilities below | QTE |
| QTE-W01 | quote | Bill of quantities (BOQ): Structure large, multi-line quotations by section, site or phase with quantities and unit rates. | Available | src/app/(app)/quotes/[id] (BOQ) | QTE |
| QTE-W02 | quote | Manpower costing: Build up people costs, allowances and government costs into the price. | Available | V1.5.1-H government costs (PR #3, SQL 59), manpower costing | QTE |
| QTE-W03 | quote | Bundles and options: Assemble solutions from products, services and options. | Available | quote bundles (src/server/queries/quotes.ts) | QTE |
| QTE-W04 | quote | Margin and costing checks: Cost behaviour and costing checks flag thin margins before the quote goes out. | Available | src/lib/costing-checks.ts, src/lib/cost-behaviour.ts | QTE |
| QTE-W05 | quote | Discount approvals: Approval routes trigger when discounts or terms exceed policy, with a full trail. | Available | src/app/(app)/approvals, delegations | QTE |
| QTE-W06 | quote | Branded proposals: Generate on-brand proposal documents and send them from the quote. | Available | src/app/(app)/quotes/[id]/proposal, quotes/[id]/email, src/server/pdf | QTE |
| QTE-W07 | quote | Quote to contract: Accepted quotes create or update the contract without re-keying a line. | Available | src/components/quotes/opportunity-quotes.tsx | QTE |
| CON-W00 | contracts | NESJA Contracts: Available in NESJA.OS today, and in the hosted demo. E-signature connects once your provider is chosen. | Available | Derived from the capabilities below | CON |
| CON-W01 | contracts | Agreements and clauses: Produce agreements from templates and clauses, pre-filled from the accepted quote. | Available | src/app/(app)/contracts/agreements, src/lib/agreements.ts | CON |
| CON-W02 | contracts | Obligations and amendments: Track obligations and milestones, and keep amendments linked to the original agreement. | Available | src/app/(app)/contracts/[id] | CON |
| CON-W03 | contracts | Renewals and 180-day plan: Renewal windows surface early, with a renewal action plan for the next 180 days. | Available | src/app/(app)/contracts/renewals, renewals/plan, src/lib/action-register.ts | CON |
| CON-W04 | contracts | Revenue assurance: Reconcile contract value with what has been invoiced, month by month, and raise exceptions. | Available | src/app/(app)/contracts/assurance, src/lib/revenue-assurance.ts | CON |
| CON-W05 | contracts | Contract data quality: Checks that keep contract records complete and consistent. | Available | src/app/(app)/contracts/data-quality | CON |
| CON-W06 | contracts | E-signature: The signing workflow is built; the DocuSign or Adobe Sign connector is added once your licence is chosen. | Roadmap | src/server/esign/unlicensed.ts (connectors refuse until licensed) | CON |
| ENG-W00 | engage | NESJA Engage: Explore it in the hosted demo with synthetic data. Live calls need a phone server and carrier set up for your organisation. | Demo available | Derived from the capabilities below | ENG |
| ENG-W01 | engage | Unified interactions: Calls, chat, WhatsApp, email and SMS in one interaction model with a full timeline, notes and tags. | Demo available | engage: FEATURE_STATUS.md §B; https://demo-engage.nesja.ai | ENG |
| ENG-W02 | engage | Agent workspace and Customer 360: One screen for the agent: the conversation, the customer's history, scripts and next steps. | Demo available | engage: FEATURE_STATUS.md §B–C; hosted demo | ENG |
| ENG-W03 | engage | Quality assurance: Scorecards, calibrated evaluations and explainable findings, shown on 100 playable sample recordings. | Demo available | engage: FEATURE_STATUS.md §E; hosted demo recordings (PR #10) | ENG |
| ENG-W04 | engage | Workforce management: Forecasts, schedules, intraday adherence and time-off, built around your service levels. | Demo available | engage: FEATURE_STATUS.md §F | ENG |
| ENG-W05 | engage | Coaching and learning: Coaching plans from quality findings, tracked against measurable outcomes. | Demo available | engage: FEATURE_STATUS.md §E | ENG |
| ENG-W06 | engage | Supervisor cockpit and intelligence: Live queues, agents and alerts, with service level, handle time and resolution from one governed metric layer. | Demo available | engage: FEATURE_STATUS.md §C, §G | ENG |
| ENG-W07 | engage | Live telephony: Inbound and outbound calls, IVR, queues and recording on your own phone server and carrier. | Custom deployment | engage: FEATURE_STATUS.md §A (needs a carrier; demo calls are simulated) | ENG |
| ENG-W08 | engage | WhatsApp, SMS and Microsoft 365 email: Channels connect with your own provider accounts. | Custom deployment | engage: FEATURE_STATUS.md §B (needs external accounts) | ENG |
| SUC-W00 | success | NESJA Success: Available in NESJA.OS today, and in the hosted demo. | Available | Derived from the capabilities below | SUC |
| SUC-W01 | success | Customer health: Health levels with the reasons behind them: confirmed facts and potential risks. | Available | src/app/(app)/client-success, src/lib/client-success.ts | SUC |
| SUC-W02 | success | Success reviews: Prepare business reviews from live data instead of assembled slides. | Available | src/app/(app)/client-success/reviews/[id] | SUC |
| SUC-W03 | success | Renewal management: Renewal status, plans and actions that start well before the date. | Available | src/app/(app)/contracts/renewals | SUC |
| SUC-W04 | success | Action and decision registers: One register of open actions and management decisions across accounts. | Available | src/lib/action-register.ts | SUC |
| SUC-W05 | success | Onboarding plans and expansion plays: Structured onboarding milestones and expansion opportunities created into Pipeline. | Roadmap | Planned in the maturity register | SUC |
| INT-W00 | intelligence | NESJA Intelligence: Available in NESJA.OS today, and in the hosted demo. | Available | Derived from the capabilities below | INT |
| INT-W01 | intelligence | Executive and growth reviews: Performance status, year-end forecast, revenue and margin bridges in one executive view. | Available | src/app/(app)/reviews, src/lib/exec-intel.ts, src/lib/growth.ts | INT |
| INT-W02 | intelligence | Forecasting: Forecast layers by month, with movement between snapshots. | Available | src/lib/forecast.ts | INT |
| INT-W03 | intelligence | Dashboards and report builder: Prebuilt dashboards, a report builder and drill-down to the records behind every figure. | Available | src/app/(app)/dashboards, reports/builder, analytics/drill | INT |
| INT-W04 | intelligence | Sales Command Center: A weekly view of targets, scheduled revenue and actions for each salesperson. | Available | src/lib/command-center.ts | INT |
| INT-W05 | intelligence | Export: Excel exports of reports and registers, with the same figures as the screen. | Available | src/server/excel, src/server/export.ts | INT |
| AI-W00 | ai | NESJA AI: On the roadmap. Rule-based guidance is part of Pipeline and Accounts today, and AI in the Engage demo is simulated. | Roadmap | Derived from the capabilities below | AI |
| AI-W01 | ai | Governed AI across NESJA.OS: Drafting, summaries and answers grounded in your records, with sources cited and every use governed. | Roadmap | nesja-os maturity register AI-01 (Roadmap); no AI service connected in NESJA.OS | AI-01 |
| AI-W02 | ai | Risk and next-step suggestions: Opportunities and accounts flagged with the reason and a suggested next step. | Roadmap | nesja-os maturity register AI-01 | AI-01 |
| AI-W03 | ai | Agent assistance in NESJA Engage: Conversation summaries, sentiment and suggestions for agents, shown simulated in the Engage demo. | Demo available | engage: AI features return 'unavailable' unless configured; simulated in the hosted demo | ENG |
| AI-W04 | ai | Explainable rules today: Bid / no-bid, deal-win signals and meeting briefs already work by visible rules in Pipeline and Accounts. | Available | src/lib/deal-win.ts, src/lib/account-brief.ts (counted under PIP-03 and Accounts) | PIP-03 |
