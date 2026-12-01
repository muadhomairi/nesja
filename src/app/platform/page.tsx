import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { SystemMap } from "@/components/sections/SystemMap";
import { ModuleGrid } from "@/components/sections/ModuleGrid";
import { ProductJourney } from "@/components/sections/ProductJourney";
import { Category } from "@/components/sections/home/Category";
import { FinalCta } from "@/components/sections/FinalCta";
import { buildMetadata } from "@/lib/seo";
import { ctas } from "@/config/ctas";
import { brandStatements } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "NESJA.OS — One Commercial Operating System, nine products",
  description: "NESJA.OS is one core with nine connected products: Marketing, Pipeline, Accounts, Quote, Contracts, Engage, Success, Intelligence and AI. Start with one and add the rest when you are ready.",
  path: "/platform",
});

const together: [string, string][] = [
  ["Adopt one product", "Start with the product your team needs most, such as Pipeline, Quote or Engage. It works on its own from day one."],
  ["Add products as you grow", "Each new product joins the same core, so customers, contacts and history are already there. Nothing is re-keyed or re-integrated."],
  ["One sign-in, one company", "People sign in once and move between the products their role allows, in the same workspace."],
];

export default function PlatformPage() {
  return (
    <>
      <PageHero eyebrow="NESJA.OS" title={<>One Operating System. <span className="text-gradient">World-class products.</span></>}
        intro="NESJA.OS is built as an operating system, not a feature list. One data model, one sign-in and one process engine sit at the core. Nine products run on top and share everything: powerful individually, extraordinary together.">
        <ButtonLink href={ctas.bookDemo.href} size="lg" arrow track={{ event: "hero_demo_clicked", props: { location: "platform-hero" } }}>{ctas.bookDemo.label}</ButtonLink>
        <ButtonLink href="#modules" size="lg" variant="secondary">See the nine products</ButtonLink>
      </PageHero>
      <Section id="system" eyebrow="System map" title="Every product runs on one core." intro="Select a product to see what it does, what it connects to and whether you can use it today.">
        <SystemMap />
      </Section>
      <Section id="modules" className="border-t border-white/[0.06]" eyebrow="The nine products" title={brandStatements.primary}
        intro="From first impression to lasting relationship. Each product can be adopted on its own, with its own permissions, and connects natively to the others when you add them.">
        <ModuleGrid showStatus />
        <p className="mt-6 text-sm text-mist">Availability is checked against the product itself. <a href="/whats-new#availability" className="text-teal underline">See what is available today</a>.</p>
      </Section>
      <Section id="together" className="border-t border-white/[0.06]" eyebrow="Independent or together" title="Start where it matters most.">
        <ul className="grid gap-4 md:grid-cols-3">
          {together.map(([t, b]) => <li key={t} className="surface p-6"><h3 className="font-semibold text-cloud">{t}</h3><p className="mt-2 text-sm leading-relaxed text-mist">{b}</p></li>)}
        </ul>
      </Section>
      <Section id="journey" className="border-t border-white/[0.06] bg-midnight-900/40" eyebrow="In practice" title="From first signal to signed contract — without leaving NESJA.">
        <ProductJourney />
      </Section>
      <Category />
      <FinalCta location="platform-final" />
    </>
  );
}
