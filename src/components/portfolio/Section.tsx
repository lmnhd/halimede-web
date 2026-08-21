import React from "react";

interface SectionProps {
  id: string;
  /** Small uppercase label above the heading. Provides editorial metadata. */
  eyebrow: string;
  title: string;
  intro?: string;
  /** Alternate surface tint to separate adjacent sections without borders. */
  tinted?: boolean;
  children: React.ReactNode;
}

/**
 * Standard section shell: editorial header on a left-aligned grid, consistent
 * vertical rhythm, and a shared container width.
 */
export default function Section({
  id,
  eyebrow,
  title,
  intro,
  tinted = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={tinted ? "bg-[var(--surface)]" : "bg-background"}
    >
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <header className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            {eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h2>
          {intro && (
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--muted-foreground)]">
              {intro}
            </p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
