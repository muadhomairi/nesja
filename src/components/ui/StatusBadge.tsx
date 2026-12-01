import { Badge } from "@/components/ui/Section";
import { claimStatuses, type ClaimStatus } from "@/config/claims";

/** Availability badge driven by the website claims register (src/config/claims.ts). */
export function StatusBadge({ status, className }: { status: ClaimStatus; className?: string }) {
  const s = claimStatuses[status];
  return <Badge tone={s.tone} className={className}><span title={s.meaning}>{s.label}</span></Badge>;
}
