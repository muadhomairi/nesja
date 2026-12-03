"use client";
/**
 * NESJA Engage rate card: named or concurrent agents. Values come from src/config/pricing.ts (engagePlans).
 */
import { useState } from "react";
import { engageNotes, engagePlans, pricingConfig } from "@/config/pricing";
import { formatMoney } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type Licence = "named" | "concurrent";

const licences: { id: Licence; label: string; help: string }[] = [
  { id: "named", label: "Named agent", help: "One licence per person. Best when each agent works most shifts." },
  { id: "concurrent", label: "Concurrent agent", help: "One licence per agent signed in at the same time, shared across shifts." },
];

export function EngagePricing() {
  const [licence, setLicence] = useState<Licence>("named");
  const currency = pricingConfig.defaultCurrency;
  return (
    <div>
      <fieldset className="mx-auto mb-10 max-w-md">
        <legend className="mb-4 w-full text-center text-sm font-medium text-silver">Licence type</legend>
        <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/[0.08] bg-midnight-800/60 p-1.5">
          {licences.map((l) => (
            <label key={l.id} className={cn("flex cursor-pointer flex-col items-center rounded-xl px-3 py-3 text-center transition-all duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-teal",
              licence === l.id ? "bg-midnight-600 shadow-panel" : "hover:bg-white/[0.04]")}>
              <input type="radio" name="engage-licence" value={l.id} checked={licence === l.id} onChange={() => setLicence(l.id)} className="sr-only" />
              <span className={cn("text-sm font-semibold", licence === l.id ? "text-cloud" : "text-silver")}>{l.label}</span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-mist" aria-live="polite">{licences.find((l) => l.id === licence)?.help}</p>
      </fieldset>
      <div className="grid gap-5 md:grid-cols-2">
        {engagePlans.map((p) => {
          const price = p.priceBook[currency]?.[licence];
          return (
            <article key={p.id} aria-labelledby={`eng-${p.id}`} className="flex flex-col rounded-3xl border border-white/[0.08] bg-midnight-800/50 p-7 md:p-8">
              <h3 id={`eng-${p.id}`} className="text-sm font-bold uppercase tracking-[0.16em] text-cloud">{p.name}</h3>
              <p className="mt-1 text-sm text-teal-soft">{p.tagline}</p>
              <p className="mt-6 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold tracking-tight text-cloud tabular-nums">{price != null ? formatMoney(price, currency) : "Custom"}</span>
                {price != null && <span className="text-sm text-mist">/ {licence} agent / month</span>}
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-silver">{p.description}</p>
              <ul className="mt-6 space-y-2.5 text-sm text-silver">
                {p.highlights.map((h) => <li key={h} className="flex gap-2.5"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-teal" />{h}</li>)}
              </ul>
              <div className="mt-auto pt-8">
                <ButtonLink href={`/book-demo?product=engage&plan=${p.id}&licence=${licence}`} variant="secondary" className="w-full"
                  track={{ event: "pricing_cta_clicked", props: { edition: p.id, term: licence, seats: 0, cta: "engage-card" } }}>Book an Engage demo</ButtonLink>
              </div>
            </article>
          );
        })}
      </div>
      <ul className="mx-auto mt-8 max-w-3xl space-y-2 text-sm text-mist">
        {engageNotes.map((n) => <li key={n}>{n}</li>)}
      </ul>
    </div>
  );
}
