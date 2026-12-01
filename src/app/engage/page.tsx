import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { FinalCta } from "@/components/sections/FinalCta";
import { buildMetadata } from "@/lib/seo";
import { ctas } from "@/config/ctas";

export const metadata: Metadata = buildMetadata({
  title: "NESJA Engage — Customer experience and contact centre",
  description: "NESJA Engage runs customer engagement and contact centre operations: interactions, agent workspace, Customer 360, quality assurance, workforce management, coaching and customer insight.",
  path: "/engage",
});

/** Capabilities shown here are built and demonstrable today; anything that needs a live carrier or AI service says so. */
const capabilities = [
  { t: "Unified interactions", b: "Calls, chat, WhatsApp, email and SMS in one interaction model with a full timeline, notes and tags." },
  { t: "Agent workspace", b: "One screen for the agent: the conversation, the customer's history, scripts, dispositions and next steps." },
  { t: "Customer 360 and Agent 360", b: "Every interaction, case and sentiment signal for a customer; performance, quality and coaching for an agent." },
  { t: "Quality assurance", b: "Scorecards, calibrated evaluations and explainable quality findings linked to the exact moment in the conversation." },
  { t: "Workforce management", b: "Forecasts, schedules, intraday adherence and time-off, built around your service levels." },
  { t: "Coaching and learning", b: "Coaching plans from quality findings, with progress tracked against measurable outcomes." },
  { t: "Operational intelligence", b: "Service level, handle time, first-contact resolution and customer sentiment from one governed metric layer." },
  { t: "Supervisor cockpit", b: "Live queues, agents and alerts, with the ability to reassign and intervene." },
];

const honest = [
  "Live telephony needs a phone server and a carrier connection, which are set up per customer.",
  "AI features (summaries, sentiment, assistance) run only when an AI service is configured for your workspace.",
  "Channels such as WhatsApp and Microsoft 365 email connect with your own provider accounts.",
];

export default function EngagePage() {
  return (
    <>
      <PageHero eyebrow="NESJA Engage" title={<>Customer experience, <span className="text-gradient">run as one operation.</span></>}
        intro="NESJA Engage is the customer experience and contact centre platform of the NESJA ecosystem. It connects every interaction, agent and quality signal, so service teams improve what customers actually feel.">
        <ButtonLink href="/book-demo?product=nesja-engage" size="lg" arrow track={{ event: "hero_demo_clicked", props: { location: "engage-hero" } }}>{ctas.bookDemo.label}</ButtonLink>
        <ButtonLink href="/demo#engage" size="lg" variant="secondary">{ctas.exploreDemo.label}</ButtonLink>
      </PageHero>
      <Section id="capabilities" eyebrow="What it does" title="From the first contact to the coaching conversation.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <li key={c.t} className="surface p-6"><h3 className="font-semibold text-cloud">{c.t}</h3><p className="mt-2 text-sm leading-relaxed text-mist">{c.b}</p></li>
          ))}
        </ul>
      </Section>
      <Section id="ecosystem" className="border-t border-white/[0.06]" eyebrow="One NESJA" title="Works with NESJA.OS under one sign-in."
        intro="Teams that use both products sign in once with their NESJA account and move between NESJA.OS and NESJA Engage from the app switcher, in the same organisation and workspace.">
        <ul className="grid gap-3 text-sm text-mist">
          {honest.map((h) => <li key={h} className="flex gap-3"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />{h}</li>)}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/contact?type=sales&product=nesja-engage" variant="secondary">{ctas.talkToSales.label}</ButtonLink>
        </div>
      </Section>
      <FinalCta location="engage-final" secondary={ctas.exploreDemo} />
    </>
  );
}
