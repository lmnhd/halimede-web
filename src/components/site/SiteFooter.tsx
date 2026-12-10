import React from "react";
import halimedeData from "../../../app/halimede-data.json";
import type { HalimedeData } from "../../../app/halimede-types";
import LegalLine from "./LegalLine";

/** Footer for every page. `children` adds page-specific links. */
export default function SiteFooter({ children }: { children?: React.ReactNode }) {
  const { auralvessa, systems }: HalimedeData = halimedeData as HalimedeData;

  return (
    <footer className="border-t border-border bg-[var(--space-deep)]">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 py-10 sm:px-8 lg:px-10">
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 text-sm text-[var(--muted-foreground)] [&_a:hover]:text-foreground [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:transition-colors"
        >
          <a href="/">Home</a>
          <a href={systems.path}>{systems.title}</a>
          <a href="/orange">Developer portfolio</a>
          <a href={auralvessa.url}>{auralvessa.name}</a>
          <a href={auralvessa.privacyUrl}>{auralvessa.name} privacy</a>
          <a href={auralvessa.termsUrl}>{auralvessa.name} terms</a>
          {children}
        </nav>
        <LegalLine />
      </div>
    </footer>
  );
}
