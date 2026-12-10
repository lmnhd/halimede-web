import React from "react";
import type { CompanyInfo } from "../../../app/halimede-types";

/** Email and phone, shared by the home and systems pages. */
export default function ContactLinks({ company }: { company: CompanyInfo }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <a
        href={`mailto:${company.email}`}
        className="inline-flex min-h-11 items-center justify-center rounded-sm bg-primary px-6 py-2.5 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-[var(--primary-hover)]"
      >
        <span className="break-all">{company.email}</span>
      </a>
      <a
        href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
        className="inline-flex h-11 items-center justify-center rounded-sm border border-[var(--border-strong)] px-6 text-sm font-medium text-foreground transition-colors hover:bg-[var(--surface)]"
      >
        {company.phone}
      </a>
    </div>
  );
}
