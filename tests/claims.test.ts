import { test } from "node:test";
import assert from "node:assert/strict";
import { claimsRegister, claimStatuses } from "../src/config/claims";
import { modules } from "../src/config/modules";
import { milestones } from "../src/config/milestones";
import { pricingConfig, productOffers } from "../src/config/pricing";

const portfolio = ["marketing", "pipeline", "accounts", "quote", "contracts", "engage", "success", "intelligence", "ai"];

test("the portfolio is exactly the nine NESJA.OS products, in order", () => {
  assert.deepEqual(modules.map((m) => m.slug), portfolio);
  for (const m of modules) assert.ok(m.name.startsWith("NESJA "), m.name);
});

test("every product has the page structure: promise, problems, capabilities, workflow, benefits, integrations", () => {
  for (const m of modules) {
    assert.ok(m.promise.length > 0, m.slug);
    assert.ok(m.problems.length >= 3, `${m.slug} problems`);
    assert.ok(m.capabilities.length >= 4, `${m.slug} capabilities`);
    assert.ok(m.workflow.length >= 3, `${m.slug} workflow`);
    assert.ok(m.outcomes.length >= 3, `${m.slug} outcomes`);
    assert.ok(m.integrations.length >= 1, `${m.slug} integrations`);
    for (const c of m.connectsTo) assert.ok(portfolio.includes(c), `${m.slug} connects to unknown ${c}`);
  }
});

test("every claim has a valid status and evidence", () => {
  const ids = new Set<string>();
  for (const c of claimsRegister()) {
    assert.ok(c.status in claimStatuses, `${c.id} status ${c.status}`);
    assert.ok(c.evidence.trim().length > 8, `${c.id} needs evidence`);
    assert.ok(!ids.has(c.id), `duplicate claim id ${c.id}`);
    ids.add(c.id);
  }
});

test("a product is only 'Available' if most of its capabilities are available", () => {
  for (const m of modules.filter((x) => x.availability === "available")) {
    const available = m.capabilities.filter((c) => c.status === "available").length;
    assert.ok(available / m.capabilities.length >= 0.6, `${m.slug} is marked available with ${available}/${m.capabilities.length}`);
  }
});

test("pricing names an offer for every product and never includes a product that is not available", () => {
  for (const slug of portfolio) assert.ok(productOffers[slug], `no offer for ${slug}`);
  for (const e of pricingConfig.editions) {
    for (const s of e.includedModules) {
      const status = modules.find((m) => m.slug === s)?.availability;
      if (status === "available") continue;
      // Marketing is packaged in Essential/Professional (Phase II §6) but keeps its early-access status, which the
      // edition must say out loud.
      assert.equal(status, "early-access", `${e.id} includes ${s} (${status})`);
      assert.ok(e.highlights.some((h) => /early access|^Everything in Professional/i.test(h)), `${e.id} must label ${s} as early access`);
    }
  }
});

test("published prices match the rate card approved on 3 December 2026", () => {
  assert.deepEqual(pricingConfig.editions.find((e) => e.id === "essential")?.priceBook, { USD: { monthly: 59, "12m": 49 } });
  assert.deepEqual(pricingConfig.editions.find((e) => e.id === "professional")?.priceBook, { USD: { monthly: 119, "12m": 99 } });
  assert.equal(pricingConfig.editions.find((e) => e.id === "enterprise")?.priceBook, null);
});

test("milestones are dated, in order, in the past and evidenced", () => {
  const today = new Date().toISOString().slice(0, 10);
  for (let i = 0; i < milestones.length; i++) {
    const m = milestones[i];
    assert.match(m.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(m.date <= today, `${m.title} is in the future`);
    assert.ok(m.evidence.length > 8, `${m.title} needs evidence`);
    if (i > 0) assert.ok(milestones[i - 1].date >= m.date, `${m.title} out of order`);
  }
});

test("no customer is named on the website", () => {
  const text = JSON.stringify({ modules, milestones, claims: claimsRegister() }).toLowerCase();
  assert.ok(!text.includes("infoline"), "Infoline must not be named");
});
