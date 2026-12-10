import React from "react";
import type { ProjectStatus } from "@portfolio/types";

interface StatusBadgeProps {
  status: ProjectStatus;
}

/**
 * Status is deliberately plain text on a tinted chip rather than a colored
 * "success" pill - a proof of concept should not read as a shipped product.
 * Only Production gets the accent treatment.
 */
const STATUS_STYLES: Record<ProjectStatus, string> = {
  Production: "border-primary bg-[var(--primary-subtle)] text-primary",
  "Active development":
    "border-primary bg-[var(--primary-subtle)] text-primary",
  "Proof of concept":
    "border-[var(--border-strong)] bg-[var(--surface-strong)] text-[var(--muted-foreground)]",
  Prototype:
    "border-[var(--border-strong)] bg-[var(--surface-strong)] text-[var(--muted-foreground)]",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}
