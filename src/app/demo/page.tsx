import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ProductJourney } from "@/components/sections/ProductJourney";
import { buildMetadata } from "@/lib/seo";
import { ctas } from "@/config/ctas";
import { siteConfig } from "@/config/site";
import { modules } from "@/config/modules";
import { StatusBadge } from "@/components/ui/StatusBadge";

export const metadata: Metadata = buildMetadata({
  title: "Explore the NESJA demo",
  description: "Explore the nine NESJA.OS products with realistic synthetic data: a guided tour without sign-up, demo workspaces for evaluation teams, or a personalised demonstration.",
  path: "/demo",
});

const osTour = [
  ["Lead to opportunity", "A website lead is qualified, converted and owned, with its next action and history."],
  ["Pipeline and forecast", "Stages, weighted forecast and close dates across the sales team."],
  ["Costing and quotations", "Cost build-up, margin checks, price books and a branded proposal."],
  ["Tenders and approvals", "Bid/no-bid, approval thresholds and an auditable decision trail."],
  ["Contracts and renewals", "Agreements, obligations, renewal plans and revenue assurance."],
  ["Executive intelligence", "Pipeline, wins, margins and actions in one governed view."],
];
const engageTour = [
  ["Interactions and inbox", "Calls, chat and messaging in one timeline, with 15,000 synthetic conversations."],
  ["Agent workspace and Customer 360", "What the agent sees during a conversation, and the customer's full history."],
  ["Quality assurance", "Explainable evaluations on 100 playable sample recordings."],
  ["Workforce and coaching", "Schedules, adherence and coaching plans from quality findings."],
  ["Operational intelligence", "Service level, handle time, resolution and sentiment."],
];

/** Where each product can be seen in the hosted demos (checked 1 Dec 2026). */
const demoCoverage: Record<string, string> = {
  marketing: "NESJA.OS demo: campaigns, audiences, lead scoring, budgets and attribution. Campaign email delivery is simulated.",
  pipeline: "NESJA.OS demo: leads, opportunities, pipeline board, tenders and forecasts.",
  accounts: "NESJA.OS demo: Account 360, timeline and the account intelligence brief.",
  quote: "NESJA.OS demo: costing, BOQ, approvals and branded proposals.",
  contracts: "NESJA.OS demo: agreements, renewals and revenue assurance.",
  engage: "NESJA Engage demo: 15,000 synthetic conversations and 100 playable sample recordings, opened from NESJA.OS with the same sign-in.",
  success: "NESJA.OS demo: customer health, success reviews and renewal plans.",
  intelligence: "NESJA.OS demo: executive reviews, dashboards and report builder.",
  ai: "NESJA AI is on the roadmap. The Engage demo shows simulated agent assistance, and NESJA.OS shows rule-based deal-win signals and meeting briefs.",
};

export default function DemoPage() {
  return (
    <>
      <PageHero eyebrow="Explore the demo" title={<>See NESJA working, <span className="text-gradient">before you talk to anyone.</span></>}
        intro="The NESJA.OS demo runs on realistic synthetic companies. Take the guided tour now, ask for a demo workspace for your evaluation team, or book a personalised demonstration.">
        <ButtonLink href="#tour" size="lg" arrow>Start the guided tour</ButtonLink>
        <ButtonLink href={ctas.bookDemo.href} size="lg" variant="secondary">Request a personalised demo</ButtonLink>
      </PageHero>

      <Section id="choose" className="border-t border-white/[0.06]" eyebrow="Three ways in" title="Choose how you want to explore.">
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="surface flex flex-col p-7">
            <h3 className="text-lg font-semibold text-cloud">Guided tour</h3>
            <p className="mt-2 flex-1 text-sm text-mist">Walk through the commercial lifecycle in NESJA.OS and the customer journey in NESJA Engage. No sign-up.</p>
            <ButtonLink href="#tour" className="mt-6 self-start" variant="secondary">Take the tour</ButtonLink>
          </div>
          <div className="surface flex flex-col p-7">
            <h3 className="text-lg font-semibold text-cloud">Demo workspace access</h3>
            <p className="mt-2 flex-1 text-sm text-mist">For evaluation teams: we set up demo sign-ins for the roles you want to try (sales, finance, supervisor, agent). Demo workspaces hold synthetic data only and are separate from every customer and from live calls.</p>
            <ButtonLink href="/contact?type=sales&from=demo-access" className="mt-6 self-start" variant="secondary">Ask for demo access</ButtonLink>
          </div>
          <div className="surface flex flex-col p-7">
            <h3 className="text-lg font-semibold text-cloud">Personalised demonstration</h3>
            <p className="mt-2 flex-1 text-sm text-mist">Thirty minutes with a NESJA specialist, built around your process, your industry and your questions.</p>
            <ButtonLink href={ctas.bookDemo.href} className="mt-6 self-start">{ctas.bookDemo.label}</ButtonLink>
          </div>
        </div>
        <p className="mt-6 text-sm text-mist">Already have demo sign-in details? <a className="text-teal underline" href={`${siteConfig.apps.osDemo}/login`}>Open the NESJA.OS demo</a> or <a className="text-teal underline" href={`${siteConfig.apps.engageDemo}/login`}>the NESJA Engage demo</a>.</p>
      </Section>

      <Section id="products" className="border-t border-white/[0.06]" eyebrow="What the demo shows" title="Nine products, and where to see each one."
        intro="Everything in the demo uses synthetic data. Calls, recordings and AI in the Engage demo are simulated. A product's own page says what is available for production use.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <li key={m.slug} className="surface flex flex-col p-5">
              <div className="flex flex-wrap items-center justify-between gap-2"><Link href={`/platform/${m.slug}`} className="font-semibold text-cloud hover:text-teal">{m.name}</Link><StatusBadge status={m.availability} /></div>
              <p className="mt-2 text-sm text-mist">{demoCoverage[m.slug]}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tour" className="border-t border-white/[0.06] bg-midnight-900/40" eyebrow="Guided tour · NESJA.OS" title="From first signal to signed contract.">
        <ol className="mb-12 grid gap-4 md:grid-cols-3">
          {osTour.map(([t, b], i) => <li key={t} className="surface p-5"><span className="text-xs font-semibold text-teal">Step {i + 1}</span><h3 className="mt-1 font-semibold text-cloud">{t}</h3><p className="mt-1 text-sm text-mist">{b}</p></li>)}
        </ol>
        <ProductJourney />
      </Section>

      <Section id="engage" className="border-t border-white/[0.06]" eyebrow="Guided tour · NESJA Engage" title="Every interaction, agent and quality signal, connected."
        intro="Telephony, recordings and AI in the demo are simulated and labelled as such. In a customer deployment they connect to the customer's own carrier and AI service.">
        <ol className="grid gap-4 md:grid-cols-3">
          {engageTour.map(([t, b], i) => <li key={t} className="surface p-5"><span className="text-xs font-semibold text-teal">Step {i + 1}</span><h3 className="mt-1 font-semibold text-cloud">{t}</h3><p className="mt-1 text-sm text-mist">{b}</p></li>)}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/book-demo?product=both" arrow>{ctas.bookDemo.label}</ButtonLink>
          <ButtonLink href="/contact?type=sales" variant="secondary">{ctas.talkToSales.label}</ButtonLink>
          <Link href="/platform/engage" className="self-center text-sm text-teal underline">More about NESJA Engage</Link>
        </div>
      </Section>
    </>
  );
}
