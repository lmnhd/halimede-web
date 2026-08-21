import React from "react";

const NAV_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: "#work", label: "Work" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
];

interface NavbarManagerProps {
  name: string;
  email: string;
}

/**
 * Static server-rendered nav. Links scroll to sections via native anchors, so
 * no client JavaScript is needed. On narrow screens the link row scrolls
 * horizontally instead of wrapping or overflowing the viewport.
 */
export default function NavbarManager({ name, email }: NavbarManagerProps) {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="shrink-0 text-sm font-semibold tracking-tight text-foreground"
        >
          {name}
        </a>

        <div className="flex min-w-0 items-center gap-5">
          <ul className="hidden items-center gap-5 md:flex">
            {NAV_LINKS.map((link) => (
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
            href={`mailto:${email}`}
            className="inline-flex h-9 shrink-0 items-center rounded-sm bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-[var(--primary-hover)]"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
