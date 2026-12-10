import React from "react";
import Image from "next/image";
import type { AppFeature } from "../../../app/halimede-types";

/** Short introduction to the Auralvessa app, first on the home page. */
export default function AuralvessaFeature({ app }: { app: AppFeature }) {
  return (
    <section
      id="auralvessa"
      className="bg-[var(--aural-background)] text-[var(--aural-foreground)]"
    >
      <div className="mx-auto grid w-full max-w-5xl gap-10 px-5 pb-16 pt-28 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-14 sm:px-8 sm:pb-20 sm:pt-32 lg:px-10">
        <div className="max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--aural-aqua)]">
            {app.eyebrow}
          </p>
          <h2 className="font-[Georgia,serif] text-4xl sm:text-5xl">
            {app.name}
          </h2>
          <p className="mt-4 font-[Georgia,serif] text-xl text-[var(--aural-lavender)]">
            {app.headline}
          </p>
          <p className="mt-4 leading-relaxed">{app.description}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={app.url}
              className="inline-flex h-11 items-center justify-center rounded-sm bg-[var(--aural-aqua)] px-6 text-sm font-semibold text-[var(--aural-background)] transition-opacity hover:opacity-90"
            >
              {app.actionLabel}
            </a>
            <p className="text-sm">{app.availability}</p>
          </div>
        </div>

        <Image
          src="/auralvessa/emblem.webp"
          alt=""
          width={480}
          height={480}
          priority
          sizes="(max-width: 640px) 160px, 240px"
          className="order-first h-40 w-40 sm:order-last sm:h-60 sm:w-60"
        />
      </div>
    </section>
  );
}
