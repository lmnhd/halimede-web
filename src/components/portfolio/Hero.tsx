import React from "react";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { PersonalInfo } from "@portfolio/types";

interface HeroProps {
  personalInfo: PersonalInfo;
}

/**
 * Compact hero. Answers "what does he build / what proves it / how do I reach
 * him" above the fold without an animated background or oversized headshot.
 */
export default function Hero({ personalInfo }: HeroProps) {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto w-full max-w-5xl px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-12">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {personalInfo.name}
            </h1>

            <p className="mt-3 text-lg font-medium leading-snug text-foreground sm:text-xl">
              {personalInfo.positioning}
            </p>

            <p className="mt-5 text-[0.9375rem] leading-relaxed text-[var(--muted-foreground)]">
              {personalInfo.valueProposition}
            </p>

            <p className="mt-5 text-sm text-[var(--muted-foreground)]">
              {personalInfo.availability}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#work"
                className="inline-flex h-11 items-center justify-center rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-[var(--primary-hover)]"
              >
                View selected work
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex h-11 items-center justify-center rounded-sm border border-[var(--border-strong)] px-6 text-sm font-medium text-foreground transition-colors hover:bg-[var(--surface)]"
              >
                Contact Nathaniel
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--muted-foreground)] transition-colors hover:text-primary"
              >
                <FaLinkedin aria-hidden="true" className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--muted-foreground)] transition-colors hover:text-primary"
              >
                <FaGithub aria-hidden="true" className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={personalInfo.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted-foreground)] transition-colors hover:text-primary"
              >
                Upwork
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="break-all text-[var(--muted-foreground)] transition-colors hover:text-primary"
              >
                {personalInfo.email}
              </a>
            </div>
          </div>

          <div className="order-first sm:order-last">
            <Image
              src="/headshot.jpg"
              alt={`Portrait of ${personalInfo.name}`}
              width={256}
              height={256}
              priority
              sizes="(max-width: 640px) 112px, 128px"
              className="h-28 w-28 rounded-sm border border-border object-cover sm:h-32 sm:w-32"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
