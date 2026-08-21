import React from "react";
import type { About, Education } from "@portfolio/types";

interface AboutSectionProps {
  about: About;
  education: Education[];
}

export default function AboutSection({ about, education }: AboutSectionProps) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_16rem] lg:gap-16">
      <div className="max-w-2xl space-y-4">
        {about.paragraphs.map((paragraph) => (
          <p
            key={paragraph.slice(0, 48)}
            className="text-[0.9375rem] leading-relaxed text-foreground"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div>
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
          Education
        </h3>
        <ul className="space-y-5">
          {education.map((entry) => (
            <li key={`${entry.school}-${entry.period}`}>
              <p className="text-sm font-medium text-foreground">
                {entry.degree}
              </p>
              <p className="mt-0.5 text-sm text-[var(--muted-foreground)]">
                {entry.school}
              </p>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                {entry.period}
                {entry.status ? ` · ${entry.status}` : ""}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
