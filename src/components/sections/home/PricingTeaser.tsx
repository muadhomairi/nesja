import { pricingConfig } from "@/config/pricing";
import { calculateQuote } from "@/lib/pricing/calculate";
import { formatMoney } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

/** Simple pricing teaser: priced editions, annual and monthly. Values come from pricing config. */
export function PricingTeaser() {
  const priced = pricingConfig.editions.filter((e) => e.priceBook);
  return (
    <section id="economics" aria-labelledby="economics-title" className="py-24 md:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow mb-4">Pricing</p>
          <h2 id="economics-title" className="text-display-md text-cloud">Start with what you need. Upgrade as you grow.</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist">Clear per-user pricing for NESJA.OS, with NESJA Engage priced per agent. See exactly what it costs before you speak to anyone.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/pricing" variant="secondary" arrow track={{ event: "cta_clicked", props: { label: "See pricing", href: "/pricing", location: "home-pricing" } }}>See pricing</ButtonLink>
          </div>
        </div>
        <div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {priced.map((e) => {
              const annual = calculateQuote({ editionId: e.id, termId: "12m", seats: 1 });
              const monthly = calculateQuote({ editionId: e.id, termId: "monthly", seats: 1 });
              return (
                <li key={e.id} className={cn("relative rounded-2xl border p-6", e.recommended ? "border-teal/50 bg-teal/[0.07]" : "border-white/[0.08] bg-midnight-800/50")}>
                  <p className="text-sm font-semibold text-cloud">{e.name}</p>
                  <p className="mt-1 text-xs text-mist">{e.tagline}</p>
                  <p className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-semibold tracking-tight text-cloud tabular-nums">{formatMoney(annual.pricePerUser, annual.currency)}</span>
                    <span className="text-xs text-mist">/ user / month</span>
                  </p>
                  <p className="mt-1 text-xs text-mist">Billed annually, or {formatMoney(monthly.pricePerUser, monthly.currency)} billed monthly.</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-xs text-mist">Prices in USD per named user, excluding applicable taxes. Enterprise and NESJA Engage pricing on the pricing page.</p>
        </div>
      </Container>
    </section>
  );
}
