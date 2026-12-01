/** Writes docs/CLAIMS-REGISTER.md from src/config (npm run claims:register). The source of truth stays in code. */
import { writeFileSync } from "node:fs";
import { claimsRegister, claimStatuses, claimsReviewedOn } from "../src/config/claims";

const rows = claimsRegister();
const esc = (s: string) => s.replace(/\|/g, "\\|");
const counts = Object.entries(claimStatuses).map(([k, v]) => `${v.label}: ${rows.filter((r) => r.status === k).length}`).join(" · ");
const md = [
  "# Website claims register",
  "",
  `Generated from \`src/config/claims.ts\` and \`src/config/modules.ts\` by \`npm run claims:register\`. Last review: ${claimsReviewedOn}. Do not edit by hand.`,
  "",
  "Statuses: " + Object.values(claimStatuses).map((s) => `**${s.label}**: ${s.meaning}`).join(" "),
  "",
  `Totals: ${counts}`,
  "",
  "Capability references (`MKT`, `PIP`, …) point at the NESJA.OS maturity register in muadhomairi/nesja-os `docs/genesis/maturity/`. Evidence without a repository prefix is in muadhomairi/nesja-commercial-hub; `engage:` is muadhomairi/nesja-engage.",
  "",
  "| ID | Product | Claim | Status | Evidence | Register |",
  "|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.id} | ${r.product} | ${esc(r.claim)} | ${claimStatuses[r.status].label} | ${esc(r.evidence)} | ${r.capabilityRef ?? ""} |`),
  "",
].join("\n");
writeFileSync(new URL("../docs/CLAIMS-REGISTER.md", import.meta.url), md);
console.log(`docs/CLAIMS-REGISTER.md: ${rows.length} claims (${counts})`);
