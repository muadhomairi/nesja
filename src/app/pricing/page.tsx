import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui/Section";
import { PricingExperience } from "@/components/pricing/PricingExperience";
import { ComparisonTable } from "@/components/pricing/ComparisonTable";
import { AddOns } from "@/components/pricing/AddOns";
import { EngagePricing } from "@/components/pricing/EngagePricing";
import { Faq } from "@/components/ui/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/layout/JsonLd";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import Link from "next/link";
import { pricingConfig, pricingFaqs, productOffers } from "@/config/pricing";
import { modules } from "@/config/modules";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { siteConfig } from "@/config/site";
import { startingPrice } from "@/lib/pricing/calculate";
import { ctas } from "@/config/ctas";

export const metadata: Metadata = buildMetadata({
  title: "Pricing",
  description: "NESJA.OS pricing: Essential from USD 49 and Professional from USD 99 per user per month billed annually, and NESJA Engage per named or concurrent agent. Calculate your investment or book a demo.",
  path: "/pricing",
});

/** Product/Offer structured data only when real prices are approved for publication. */
function productJsonLd() {
  if (!pricingConfig.publishStructuredOffers) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: siteConfig.name,
    description: siteConfig.description,
    offers: pricingConfig.editions.filter((e) => e.priceBook).map((e) => ({
      "@type": "Offer", name: e.name, priceCurrency: pricingConfig.defaultCurrency, price: startingPrice(e.id)?.price,
      priceSpecification: { "@type": "UnitPriceSpecification", unitText: "named user per month, billed annually" },
    })),
  };
}

export default function PricingPage() {
  const product = productJsonLd();
  return (
    <>
      <PageHero eyebrow="Pricing" title={<>Simple pricing. <span className="text-gradient">Connected value.</span></>}
        intro="Start with what your business needs and upgrade as you grow. Clear per-user pricing, billed monthly or annually, with every figure shown before you speak to anyone." className="pb-10 md:pb-14" />
      <section aria-label="Pricing and calculator" className="pb-20">
        <div className="container"><PricingExperience /></div>
      </section>
      <Section id="engage" className="border-t border-white/[0.06]" eyebrow="NESJA Engage" title="Contact centre pricing, per agent."
        intro="Subscribe to NESJA Engage on its own or alongside NESJA.OS. Choose named or concurrent agents.">
        <EngagePricing />
      </Section>
      <Section id="products" className="border-t border-white/[0.06]" eyebrow="Nine products" title="Nine products. One connected system."
        intro="Every edition runs on the same NESJA.OS core. Here is how each product is offered and what is available today.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <li key={m.slug} className="surface flex flex-col p-5">
              <div className="flex flex-wrap items-center justify-between gap-2"><Link href={`/platform/${m.slug}`} className="font-semibold text-cloud hover:text-teal">{m.name}</Link><StatusBadge status={m.availability} /></div>
              <p className="mt-1 text-sm text-silver">{m.promise}</p>
              <p className="mt-2 text-sm text-mist">{productOffers[m.slug]}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="compare" className="border-t border-white/[0.06]" align="center" eyebrow="Compare" title="What each edition includes.">
        <ComparisonTable />
      </Section>
      <Section id="addons" className="border-t border-white/[0.06]" eyebrow="Beyond the licence" title="Transparent about everything else." intro="Your licence covers the platform. Implementation and other services are scoped to your requirements and included in your proposal before you commit.">
        <AddOns />
      </Section>
      <Section id="faq" className="border-t border-white/[0.06]" eyebrow="Questions" title="Pricing, explained.">
        <div className="max-w-3xl"><Faq items={pricingFaqs} /></div>
      </Section>
      <FinalCta location="pricing-final" headline={["See what NESJA costs for your organisation,", "and what it changes."]} supporting="Book a demo, or request a proposal for your edition, users and billing." secondary={ctas.requestProposal} />
      <JsonLd data={faqJsonLd(pricingFaqs)} />
      {product && <JsonLd data={product} />}
    </>
  );
}
