import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateQuote, startingPrice, termSavingsPercent } from "../src/lib/pricing/calculate";
import { engagePlans, pricingConfig } from "../src/config/pricing";

// Approved rate card, 3 December 2026 (Project Accelerate Phase II §5, §7).
test("Essential: USD 49 annual, USD 59 monthly, per named user", () => {
  const annual = calculateQuote({ editionId: "essential", termId: "12m", seats: 10 });
  assert.equal(annual.status, "priced");
  assert.equal(annual.pricePerUser, 49);
  assert.equal(annual.monthlyCost, 490);
  assert.equal(annual.contractValue, 5880);
  assert.equal(annual.totalSavings, (59 - 49) * 10 * 12);
  const monthly = calculateQuote({ editionId: "essential", termId: "monthly", seats: 10 });
  assert.equal(monthly.pricePerUser, 59);
  assert.equal(monthly.contractValue, 590);
  assert.equal(monthly.totalSavings, 0);
});

test("Professional: USD 99 annual, USD 119 monthly", () => {
  assert.equal(calculateQuote({ editionId: "professional", termId: "12m", seats: 1 }).pricePerUser, 99);
  assert.equal(calculateQuote({ editionId: "professional", termId: "monthly", seats: 1 }).pricePerUser, 119);
});

test("annual saving is the plain price difference, floored, with no historic term discounts", () => {
  assert.equal(termSavingsPercent("essential", "12m"), 16); // 1 - 49/59 = 16.9%
  assert.equal(termSavingsPercent("professional", "12m"), 16); // 1 - 99/119 = 16.8%
  assert.deepEqual(pricingConfig.terms.map((t) => t.id), ["monthly", "12m"]);
  assert.deepEqual(pricingConfig.volumeTiers, []);
});

test("packaging: Essential has core Marketing, Pipeline, Accounts, Intelligence; Professional adds Quote, Contracts, Success", () => {
  const ed = (id: string) => pricingConfig.editions.find((e) => e.id === id)!;
  assert.deepEqual(ed("essential").includedModules, ["marketing", "pipeline", "accounts", "intelligence"]);
  assert.deepEqual(ed("professional").includedModules, ["marketing", "pipeline", "accounts", "intelligence", "quote", "contracts", "success"]);
});

test("starting price is the annual rate", () => {
  assert.equal(startingPrice("essential")?.price, 49);
  assert.equal(startingPrice("professional")?.price, 99);
});

test("Engage named and concurrent rates", () => {
  const p = Object.fromEntries(engagePlans.map((e) => [e.id, e.priceBook.USD]));
  assert.deepEqual(p["engage-essential"], { named: 29, concurrent: 45 });
  assert.deepEqual(p["engage-professional"], { named: 59, concurrent: 89 });
});

test("additional marketing contacts: USD 5 per 1,000 a month", () => {
  const a = pricingConfig.addOns.find((x) => x.id === "marketing-contacts")!;
  assert.equal(a.price, 5);
  assert.match(a.unit ?? "", /1,000/);
});

test("enterprise is custom", () => {
  assert.equal(calculateQuote({ editionId: "enterprise", termId: "12m", seats: 500 }).status, "custom");
});

test("seat input is clamped and rounded", () => {
  assert.equal(calculateQuote({ editionId: "essential", termId: "12m", seats: -4 }).seats, 1);
  assert.equal(calculateQuote({ editionId: "essential", termId: "12m", seats: 12.6 }).seats, 13);
});
