import React from "react";
import HalimedeMark from "./HalimedeMark";

export interface NavLink {
  href: string;
  label: string;
}

interface SiteNavProps {
  /** Wordmark text, linking to the given home path. */
  brand: string;
  brandHref: string;
  /** Show the Halimede H beside the name. */
  mark?: boolean;
  links: ReadonlyArray<NavLink>;
  /** Right-hand call to action. */
  action: NavLink;
}

/**
 * Shared fixed nav for every route. Server-rendered: links are native anchors,
 * so no client JavaScript is required. Below md the link row is hidden and only
 * the brand and action remain, which keeps narrow screens from overflowing.
 */
export default function SiteNav({
  brand,
  brandHref,
  mark = false,
  links,
  action,
}: SiteNavProps) {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background print:hidden">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a
          href={brandHref}
          className="inline-flex min-h-11 shrink-0 items-center gap-3 text-sm font-semibold tracking-tight text-foreground"
        >
          {mark && <HalimedeMark className="h-6 w-auto" />}
          {brand}
        </a>

        <div className="flex min-w-0 items-center gap-5">
          <ul className="hidden items-center gap-5 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-[var(--muted-foreground)] transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={action.href}
            className="inline-flex h-9 shrink-0 items-center rounded-sm bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-[var(--primary-hover)]"
          >
            {action.label}
          </a>
        </div>
      </div>
    </nav>
  );
}
