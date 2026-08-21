import React from "react";
import type { EarlierProject } from "@portfolio/types";
import StatusBadge from "./StatusBadge";

interface EarlierProjectListProps {
  projects: EarlierProject[];
}

/**
 * Secondary collection. Intentionally denser and image-free so these read as
 * range rather than competing with the featured case studies.
 */
export default function EarlierProjectList({
  projects,
}: EarlierProjectListProps) {
  return (
    <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {projects.map((project) => (
        <li key={project.slug}>
          <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
            <StatusBadge status={project.status} />
            <span className="text-xs text-[var(--muted-foreground)]">
              {project.year}
            </span>
          </div>

          <h3 className="text-base font-semibold text-foreground">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {project.summary}
          </p>

          <p className="mt-3 text-xs text-[var(--muted-foreground)]">
            {project.technologies.join(" · ")}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline-offset-4 hover:underline"
              >
                Live demo
              </a>
            )}
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted-foreground)] underline-offset-4 transition-colors hover:text-primary hover:underline"
              >
                Source
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
