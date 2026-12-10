import React from "react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import type { FeaturedProject } from "@portfolio/types";
import StatusBadge from "./StatusBadge";

interface FeaturedProjectCardProps {
  project: FeaturedProject;
  /** 1-based position, rendered as editorial metadata. */
  index: number;
}

function LabelledList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
        {label}
      </h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="relative pl-4 text-sm leading-relaxed text-foreground before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-[var(--border-strong)]"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Compact case study: metadata rail, narrative blocks, then evidence. Structured
 * so a reader can stop after the summary and still know what the system is.
 */
export default function FeaturedProjectCard({
  project,
  index,
}: FeaturedProjectCardProps) {
  const position = String(index).padStart(2, "0");

  return (
    <article className="border-t border-border pt-8 first:border-t-0 first:pt-0">
      <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="font-mono text-xs text-[var(--muted-foreground)]">
          {position}
        </span>
        <StatusBadge status={project.status} />
        <span className="text-xs text-[var(--muted-foreground)]">
          {project.year}
        </span>
      </div>

      <h3 className="font-display text-3xl leading-tight text-foreground">
        {project.title}
      </h3>
      <p className="mt-1.5 text-sm text-[var(--muted-foreground)]">
        {project.businessContext}
      </p>

      <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-foreground">
        {project.summary}
      </p>

      {project.image && (
        <figure className="mt-6 max-w-md">
          <div className="overflow-hidden rounded-sm border border-border bg-[var(--surface)]">
            <Image
              src={project.image}
              alt={project.imageAlt || `${project.title} interface`}
              width={1600}
              height={1000}
              sizes="(max-width: 640px) 100vw, 448px"
              className="h-auto w-full"
            />
          </div>
        </figure>
      )}

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
            Challenge
          </h4>
          <p className="text-sm leading-relaxed text-foreground">
            {project.challenge}
          </p>
        </div>
        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
            Role
          </h4>
          <p className="text-sm leading-relaxed text-foreground">
            {project.role}
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <LabelledList label="What I built" items={project.built} />
        <LabelledList label="Verifiable in the source" items={project.evidence} />
      </div>

      {project.statusNote && (
        <p className="mt-7 border-l-2 border-[var(--border-strong)] pl-4 text-sm leading-relaxed text-[var(--muted-foreground)]">
          {project.statusNote}
        </p>
      )}

      <dl className="mt-7 space-y-3">
        {project.channels && project.channels.length > 0 && (
          <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-3">
            <dt className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)] sm:w-28 sm:pt-0.5">
              Channels
            </dt>
            <dd className="text-sm text-foreground">
              {project.channels.join(", ")}
            </dd>
          </div>
        )}
        <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-3">
          <dt className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)] sm:w-28 sm:pt-0.5">
            Stack
          </dt>
          <dd className="text-sm text-foreground">
            {project.technologies.join(", ")}
          </dd>
        </div>
      </dl>

      {(project.liveUrl || project.repositoryUrl || project.liveUrlNote) && (
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-sm border border-[var(--border-strong)] px-4 font-medium text-foreground transition-colors hover:bg-[var(--surface)]"
            >
              {project.liveUrlLabel ?? "View live demo"}
              <span aria-hidden="true" className="ml-2">
                &rarr;
              </span>
            </a>
          )}
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--muted-foreground)] transition-colors hover:text-primary"
            >
              <FaGithub aria-hidden="true" className="h-4 w-4" />
              Source
            </a>
          )}
          {!project.liveUrl && project.liveUrlNote && (
            <p className="text-[var(--muted-foreground)]">{project.liveUrlNote}</p>
          )}
        </div>
      )}
    </article>
  );
}
