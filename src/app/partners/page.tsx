import type { Metadata } from "next";
import { FuturePage } from "@/components/sections/FuturePage";
import { ctas } from "@/config/ctas";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ title: "Partners", description: "Partner with NESJA: implementation, technology and regional partnerships around the Commercial Operating System.", path: "/partners" });

export default function PartnersPage() {
  return <FuturePage eyebrow="Partners" title="Partner with NESJA." intro="NESJA works with advisers, implementers and technology firms who serve growing B2B companies. Every partnership is agreed in writing, one partner at a time. If a referral fee or margin is agreed, it is paid only from revenue NESJA has actually collected from the customer."
    section={{ eyebrow: "Partnership models", title: "Ways to work with us.", intro: "Tell us which fits you. We register each introduction you bring, so it is clear who introduced which customer." }}
    points={[
      { t: "Referral partners", b: "Advisers, accountants and consultants who introduce a company that may need NESJA. You make the introduction; we run the sale." },
      { t: "Implementation partners", b: "Consultancies that configure NESJA, migrate data and train teams for their clients." },
      { t: "Resellers", b: "Firms that sell NESJA to their own customers in their market, under a written reseller agreement." },
      { t: "Technology partners", b: "Software companies whose products customers want connected to NESJA.OS or NESJA Engage." },
      { t: "Independent sales representatives", b: "Experienced B2B sellers who represent NESJA in a region or sector on agreed terms." },
      { t: "Regional partners", b: "Organisations bringing NESJA to new markets and languages." },
    ]}
    cta={{ label: ctas.discussPartnership.label, href: `${ctas.discussPartnership.href}&from=partners` }} />;
}
