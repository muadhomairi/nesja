/**
 * Trust & security configuration.
 *
 * status:
 *  - "achieved"    → shown as achieved. ONLY set after the certificate/report exists.
 *  - "implemented" → a control that is in the product today (shown as "In place"). Evidence in `evidence`.
 *  - "in-progress" → shown as "In progress" (an audit is actually underway).
 *  - "planned"     → shown as "Planned".
 *  - "hidden"      → not rendered.
 * Never mark anything achieved without evidence. Defaults are conservative.
 */
export type TrustStatus = "achieved" | "implemented" | "in-progress" | "planned" | "hidden";

export interface TrustItem {
  id: string;
  name: string;
  description: string;
  status: TrustStatus;
  evidenceUrl?: string;
  /** Internal evidence for an "implemented" control (repository path or PR). Not rendered. */
  evidence?: string;
}

export const certifications: TrustItem[] = [
  { id: "iso27001", name: "ISO/IEC 27001", description: "Information security management system certification.", status: "planned" },
  { id: "soc2", name: "SOC 2 Type II", description: "Independent attestation of security, availability and confidentiality controls.", status: "planned" },
  { id: "gdpr", name: "GDPR alignment", description: "Data-protection practices aligned with the EU General Data Protection Regulation.", status: "planned" },
];

export const controls: TrustItem[] = [
  { id: "encryption", name: "Encryption", description: "HTTPS for all traffic, with HSTS. Data at rest is encrypted by our hosting provider.", status: "implemented", evidence: "nesja next.config.ts HSTS; Vercel TLS; Supabase encryption at rest" },
  { id: "isolation", name: "Company data isolation", description: "Each company's records are separated at the database level in our multi-company platform.", status: "implemented", evidence: "nesja-commercial-hub PR #4 (row-level isolation, isolation tests)" },
  { id: "mfa", name: "Multi-factor authentication", description: "An authenticator-app second factor that every user can turn on.", status: "implemented", evidence: "nesja-commercial-hub src/app/(app)/account/mfa-panel.tsx" },
  { id: "rbac", name: "Role-based access control", description: "Permissions scoped by role and product, in NESJA.OS and NESJA Engage.", status: "implemented", evidence: "nesja-commercial-hub roles and entitlements (PR #10); nesja-engage permissions catalogue" },
  { id: "audit", name: "Audit trails", description: "A record of who changed what, and when.", status: "implemented", evidence: "nesja-commercial-hub crm.audit_log; nesja-engage append-only ledger" },
  { id: "sso", name: "Single sign-on with your identity provider", description: "Sign in through your corporate identity provider (SAML or OpenID Connect).", status: "planned" },
  { id: "backups", name: "Backups", description: "Regular, tested backups of customer data.", status: "planned" },
  { id: "dr", name: "Disaster recovery", description: "Documented recovery objectives and procedures.", status: "planned" },
  { id: "residency", name: "Data residency", description: "Customer data is hosted in the EU (Frankfurt) today. A choice of hosting region is planned.", status: "planned" },
  { id: "sovereign", name: "Sovereign hosting", description: "Deployment within national or sovereign cloud environments for regulated organisations.", status: "planned" },
];

export const securityPrinciples = [
  { title: "Your data is yours", body: "Customer data belongs to the customer. We process it to deliver NESJA, and nothing else." },
  { title: "Least privilege", body: "Access to customer data is limited to the people who need it to deliver the service." },
  { title: "Transparency over claims", body: "We publish the status of every certification and control, including those on our roadmap." },
  { title: "Room to grow into dedicated hosting", body: "Customers share one isolated, multi-company platform today. Dedicated environments for Enterprise customers are offered on request, and sovereign hosting is planned." },
];

export const statusLabel: Record<TrustStatus, string> = { achieved: "Achieved", implemented: "In place", "in-progress": "In progress", planned: "Planned", hidden: "" };
export const visible = (items: TrustItem[]) => items.filter((i) => i.status !== "hidden");
