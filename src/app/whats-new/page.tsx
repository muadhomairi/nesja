import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FinalCta } from "@/components/sections/FinalCta";
import { modules } from "@/config/modules";
import { claimStatuses, claimStatusOrder, claimsReviewedOn, platformClaims } from "@/config/claims";
import { milestones, nextMilestones } from "@/config/milestones";
import { buildMetadata } from "@/lib/seo";
import { ctas } from "@/config/ctas";

export const metadata: Metadata = buildMetadata({
  title: "What's new — NESJA.OS milestones and availability",
  description: "Milestones in the NESJA.OS story, and what each of the nine products can do today: available, in the demo, in early access, by custom deployment or on the roadmap.",
  path: "/whats-new",
});

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const name = (slug: string) => modules.find((m) => m.slug === slug)?.name ?? slug;

export default function WhatsNewPage() {
  return (
    <>
      <PageHero eyebrow="What's new" title={<>Promises that follow <span className="text-gradient">what we have built.</span></>}
        intro="Every milestone here has happened, and every capability on this site carries its real availability. When something moves from the roadmap into the product, this page changes first." />

      <Section id="milestones" eyebrow="Milestones" title="The NESJA.OS story so far.">
        <ol className="relative space-y-8 border-s border-white/10 ps-6">
          {milestones.map((m) => (
            <li key={`${m.date}-${m.title}`} className="relative">
              <span aria-hidden className="absolute -start-[1.95rem] top-1.5 h-3 w-3 rounded-full border border-teal/60 bg-midnight" />
              <time dateTime={m.date} className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">{fmt(m.date)}</time>
              <h3 className="mt-1 text-lg font-semibold text-cloud">{m.title}</h3>
              <p className="mt-1 max-w-3xl text-mist">{m.body}</p>
              {m.products && <ul className="mt-2 flex flex-wrap gap-1.5">{m.products.map((p) => <li key={p}><Link href={`/platform/${p}`} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-silver hover:border-teal/50 hover:text-cloud">{name(p)}</Link></li>)}</ul>}
            </li>
          ))}
        </ol>
        <div className="surface mt-12 p-6">
          <h3 className="font-semibold text-cloud">Coming next</h3>
          <ul className="mt-3 space-y-2 text-sm text-mist">{nextMilestones.map((n) => <li key={n} className="flex flex-wrap items-center gap-2"><StatusBadge status="roadmap" />{n}</li>)}</ul>
        </div>
      </Section>

      <Section id="availability" className="border-t border-white/[0.06]" eyebrow="Availability" title="What each product can do today."
        intro={`Checked against the products themselves on ${fmt(claimsReviewedOn)}.`}>
        <dl className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {claimStatusOrder.map((s) => <div key={s} className="surface p-4"><dt><StatusBadge status={s} /></dt><dd className="mt-2 text-xs text-mist">{claimStatuses[s].meaning}</dd></div>)}
        </dl>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="surface p-6">
            <h3 className="font-semibold text-cloud">NESJA.OS platform</h3>
            <ul className="mt-3 space-y-2.5">{platformClaims.map((c) => <li key={c.id} className="flex items-start justify-between gap-3 text-sm text-mist"><span>{c.claim}</span><StatusBadge status={c.status} className="shrink-0" /></li>)}</ul>
          </div>
          {modules.map((m) => (
            <div key={m.slug} className="surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-2"><Link href={`/platform/${m.slug}`} className="font-semibold text-cloud hover:text-teal">{m.name}</Link><StatusBadge status={m.availability} /></div>
              <ul className="mt-3 space-y-2.5">{m.capabilities.map((c) => <li key={c.title} className="flex items-start justify-between gap-3 text-sm text-mist"><span>{c.title}</span><StatusBadge status={c.status} className="shrink-0" /></li>)}</ul>
            </div>
          ))}
        </div>
      </Section>
      <FinalCta location="whats-new-final" secondary={ctas.exploreDemo} />
    </>
  );
}
