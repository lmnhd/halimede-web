import React from "react";
import type { Experience } from "@portfolio/types";

interface ExperienceListProps {
  experience: Experience[];
}

export default function ExperienceList({ experience }: ExperienceListProps) {
  return (
    <ol className="space-y-8">
      {experience.map((job) => (
        <li
          key={`${job.company}-${job.period}`}
          className="grid gap-2 border-t border-border pt-6 sm:grid-cols-[10rem_1fr] sm:gap-6 first:border-t-0 first:pt-0"
        >
          <p className="text-xs text-[var(--muted-foreground)] sm:pt-1">
            {job.period}
          </p>

          <div>
            <h3 className="text-base font-semibold text-foreground">
              {job.title}
            </h3>
            <p className="mt-0.5 text-sm text-[var(--muted-foreground)]">
              {job.company}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-foreground">
              {job.description}
            </p>

            {job.projects && job.projects.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {job.projects.map((item) => (
                  <li
                    key={item}
                    className="relative pl-4 text-sm leading-relaxed text-[var(--muted-foreground)] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-[var(--border-strong)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}

            {job.technologies && job.technologies.length > 0 && (
              <p className="mt-3 text-xs text-[var(--muted-foreground)]">
                {job.technologies.join(" · ")}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
