/**
 * Drift check: the website's published prices (src/config/pricing.ts) must equal the published NESJA.OS
 * commercial catalogue, which is the source of truth (Project Accelerate Phase II §8).
 * Usage: npm run pricing:check  (exit 1 on any difference; set CATALOGUE_URL to override)
 */
import { engagePlans, pricingConfig } from "../src/config/pricing";

const url = process.env.CATALOGUE_URL ?? "https://demo.nesja.ai/api/platform/catalogue";

type Price = { licence_unit: string; billing_interval: string; currency: string; unit_price: number };
type Pkg = { code: string; custom_pricing?: boolean; allowances?: { marketing_contacts?: number }; prices: Price[] };

async function main() {
  const res = await fetch(url, { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error(`catalogue ${url} returned ${res.status}`);
  const cat = (await res.json()) as { version: string; status: string; packages: Pkg[]; add_ons?: { code: string; unit_price: number; block_size: number }[] };
  const errors: string[] = [];
  const pkg = (code: string) => cat.packages.find((p) => p.code === code);
  const price = (p: Pkg | undefined, unit: string, interval: string) => p?.prices.find((x) => x.licence_unit === unit && x.billing_interval === interval && x.currency === "USD")?.unit_price;
  const eq = (label: string, site: unknown, catalogue: unknown) => { if (site !== catalogue) errors.push(`${label}: website ${site}, catalogue ${catalogue}`); };

  if (cat.status !== "published") errors.push(`catalogue status is ${cat.status}`);
  for (const e of pricingConfig.editions) {
    const p = pkg(e.id);
    if (!p) { errors.push(`catalogue has no package ${e.id}`); continue; }
    if (!e.priceBook) { if (p.prices.length) errors.push(`${e.id}: custom on the website but priced in the catalogue`); continue; }
    eq(`${e.id} monthly`, e.priceBook.USD?.monthly, price(p, "named_user", "monthly"));
    eq(`${e.id} annual`, e.priceBook.USD?.["12m"], price(p, "named_user", "annual"));
  }
  eq("essential contacts", 1000, pkg("essential")?.allowances?.marketing_contacts);
  eq("professional contacts", 5000, pkg("professional")?.allowances?.marketing_contacts);
  for (const e of engagePlans) {
    const p = pkg(e.id.replace("-", "_"));
    eq(`${e.id} named`, e.priceBook.USD?.named, price(p, "named_agent", "monthly"));
    eq(`${e.id} concurrent`, e.priceBook.USD?.concurrent, price(p, "concurrent_agent", "monthly"));
  }
  const extra = cat.add_ons?.find((a) => a.code === "marketing_contacts_1000");
  eq("extra contacts per 1,000", pricingConfig.addOns.find((a) => a.id === "marketing-contacts")?.price, extra?.unit_price);

  if (errors.length) { console.error(`Pricing drift against catalogue ${cat.version}:\n- ${errors.join("\n- ")}`); process.exit(1); }
  console.log(`Website prices match catalogue ${cat.version} (${cat.status}).`);
}

main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
