import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getModule, modules } from "@/config/modules";
import { claimStatuses, claimStatusOrder } from "@/config/claims";
import { PageHero, Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AppFrame } from "@/components/mockups/AppFrame";
import { journeyViews, moduleViews } from "@/components/mockups/views";
import { ModuleGrid } from "@/components/sections/ModuleGrid";
import { FinalCta } from "@/components/sections/FinalCta";
import { TrackOnView } from "@/components/analytics/TrackOnView";
import { JsonLd } from "@/components/layout/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { ctas } from "@/config/ctas";
import { productOffers } from "@/config/pricing";
import { getStartedSteps } from "@/config/get-started";

type Params = { params: Promise<{ module: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => modules.map((m) => ({ module: m.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const m = getModule((await params).module);
  if (!m) return {};
  return buildMetadata({ title: `${m.name} — ${m.summary}`, description: `${m.promise} ${m.intro}`, path: `/platform/${m.slug}` });
}

/**
 * One structure for all nine product pages (Project Accelerate §26): promise, problems, capabilities with their
 * availability, an example workflow, benefits, integrations, availability and a call to action.
 */
export default async function ModulePage({ params }: Params) {
  const m = getModule((await params).module);
  if (!m) notFound();
  const View = journeyViews[moduleViews[m.slug] ?? "dashboard"];
  const demoHref = m.slug === "engage" ? "/demo#engage" : "/demo#tour";
  const usedStatuses = claimStatusOrder.filter((s) => m.capabilities.some((c) => c.status === s));
  return (
    <>
      <TrackOnView event="module_viewed" props={{ module: m.slug }} />
      <PageHero eyebrow={m.name} title={m.headline} intro={m.intro}>
        <ButtonLink href={`${ctas.bookDemo.href}?module=${m.slug}`} size="lg" arrow track={{ event: "hero_demo_clicked", props: { location: `module-${m.slug}` } }}>{ctas.bookDemo.label}</ButtonLink>
        <ButtonLink href={demoHref} size="lg" variant="secondary">{ctas.exploreDemo.label}</ButtonLink>
      </PageHero>

      <section aria-label={`${m.name} product view`} className="-mt-4 pb-8">
        <div className="container">
          <AppFrame activeModule={m.slug} title={m.label.toLowerCase()} className="mx-auto max-w-5xl"><View /></AppFrame>
          <p className="mx-auto mt-3 max-w-5xl text-center text-xs text-mist">Illustrative screen with sample data. See the real product in the <a href={demoHref} className="text-teal underline">demo</a>.</p>
        </div>
      </section>

      <Section id="who" eyebrow="Who it's for" title={`Built for teams like yours.`}>
        <ul className="grid gap-4 md:grid-cols-3">
          {m.audience.map((a) => <li key={a} className="surface p-6 text-silver">{a}</li>)}
        </ul>
      </Section>

      <Section id="problems" className="border-t border-white/[0.06]" eyebrow={m.promise} title="The problems it solves.">
        <ul className="grid gap-4 md:grid-cols-3">
          {m.problems.map((p) => <li key={p} className="surface p-6 text-silver">{p}</li>)}
        </ul>
      </Section>

      <Section id="capabilities" className="border-t border-white/[0.06]" eyebrow="Capabilities" title={`Inside ${m.name}`}
        intro="Each capability shows whether you can use it today. We only call something available when it is in the product.">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {m.capabilities.map((c) => (
            <li key={c.title} className="bg-midnight p-7">
              <div className="flex flex-wrap items-start justify-between gap-3"><h3 className="font-semibold text-cloud">{c.title}</h3><StatusBadge status={c.status} /></div>
              <p className="mt-2 text-sm leading-relaxed text-mist">{c.body}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-6 grid gap-2 text-xs text-mist sm:grid-cols-2">
          {usedStatuses.map((s) => <div key={s}><dt className="inline font-semibold text-silver">{claimStatuses[s].label}: </dt><dd className="inline">{claimStatuses[s].meaning}</dd></div>)}
        </dl>
      </Section>

      <Section id="workflow" className="border-t border-white/[0.06] bg-midnight-900/40" eyebrow="In practice" title="An example workflow.">
        <ol className="grid gap-4 md:grid-cols-5">
          {m.workflow.map((step, i) => <li key={step} className="surface p-5"><span className="text-xs font-semibold text-teal">Step {i + 1}</span><p className="mt-1 text-sm text-cloud">{step}</p></li>)}
        </ol>
      </Section>

      <Section id="outcomes" className="border-t border-white/[0.06]" eyebrow="Benefits" title="What changes for your teams.">
        <ul className="grid gap-4 md:grid-cols-3">
          {m.outcomes.map((o) => <li key={o} className="surface flex gap-3 p-6 text-cloud"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-teal" /><span className="font-medium">{o}</span></li>)}
        </ul>
      </Section>

      <Section id="availability" className="border-t border-white/[0.06]" eyebrow="Availability" title="What you can use today.">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="surface p-7">
            <StatusBadge status={m.availability} />
            <p className="mt-3 text-silver">{m.availabilityNote}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={`/contact?type=sales&product=${m.slug}`} variant="secondary">{ctas.talkToSales.label}</ButtonLink>
            </div>
          </div>
          <div className="surface p-7">
            <h3 className="font-semibold text-cloud">Integrations</h3>
            <ul className="mt-3 space-y-2 text-sm text-mist">
              {m.integrations.map((i) => <li key={i} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />{i}</li>)}
            </ul>
            <a href="/integrations" className="mt-4 inline-block text-sm font-semibold text-teal hover:underline">All integrations</a>
          </div>
        </div>
      </Section>

      <Section id="get-started" className="border-t border-white/[0.06]" eyebrow="Get started" title={`How to start with ${m.name}.`} intro={productOffers[m.slug]}>
        <ol className="grid gap-4 md:grid-cols-3">
          {getStartedSteps(m.slug).map((s, i) => (
            <li key={s.title} className="surface p-6"><span className="text-xs font-semibold text-teal">Step {i + 1}</span>
              <h3 className="mt-1 font-semibold text-cloud">{s.title}</h3><p className="mt-2 text-sm leading-relaxed text-mist">{s.body}</p>
              {s.href && <a href={s.href} className="mt-3 inline-block text-sm font-semibold text-teal hover:underline">{s.link}</a>}</li>
          ))}
        </ol>
      </Section>

      <Section id="connected" className="border-t border-white/[0.06]" eyebrow="Powerful individually. Extraordinary together." title={`${m.name} works with`} intro="Every product runs on one core, so context moves with the work instead of being re-keyed. Start with one product and add others when you are ready.">
        <ModuleGrid only={m.connectsTo} />
      </Section>
      <FinalCta location={`module-${m.slug}-final`} secondary={{ label: ctas.exploreDemo.label, href: demoHref }} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Platform", path: "/platform" }, { name: m.name, path: `/platform/${m.slug}` }])} />
    </>
  );
}
