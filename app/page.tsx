import React from "react";
import type { Metadata } from "next";
import { Hanken_Grotesk, Libre_Caslon_Display } from "next/font/google";
import HomeNav from "@/components/home/HomeNav";
import HomeHero from "@/components/home/HomeHero";
import AuralvessaWorld from "@/components/home/AuralvessaWorld";
import homeStyles from "@/components/home/home.module.css";
import LegalLine from "@/components/site/LegalLine";
import OrganizationJsonLd from "@/components/site/OrganizationJsonLd";
import Section from "@/components/portfolio/Section";
import halimedeData from "./halimede-data.json";
import portfolioData from "./portfolio-data.json";
import type { HalimedeData } from "./halimede-types";
import type { PortfolioData } from "./types";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const displayFont = Libre_Caslon_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const sansFont = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const NAV_LINKS = [
  { href: "#auralvessa", label: "Auralvessa" },
  { href: "#contact", label: "Contact" },
] as const;

export default function HalimedeHomePage() {
  const data: HalimedeData = halimedeData as HalimedeData;
  const { company, home, auralvessa, services, process, proof } = data;

  // Both project groups use the same evidence-backed records as the portfolio,
  // so the company page and developer portfolio cannot disagree about the work.
  const { featuredProjects, dataOperationsProjects, personalInfo }: PortfolioData =
    portfolioData as PortfolioData;
  const selectedProjects = [...featuredProjects, ...dataOperationsProjects];

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <OrganizationJsonLd company={company} />
      <main>
        <div
          className={`${homeStyles.page} ${displayFont.variable} ${sansFont.variable}`}
        >
          <HomeNav brand={company.name} links={NAV_LINKS} />
          <HomeHero {...home} />
          <AuralvessaWorld app={auralvessa} />
        </div>

        {/* Everything below is the old home page. It moves to /systems once the
            new opening screen and Auralvessa section are approved. */}
        <header className="border-b border-border bg-background">
          <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                {company.name}
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {company.positioning}
              </h2>

              <p className="mt-5 text-[0.9375rem] leading-relaxed text-[var(--muted-foreground)]">
                {company.valueProposition}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#work"
                  className="inline-flex h-11 items-center justify-center rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-[var(--primary-hover)]"
                >
                  See what we have built
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex h-11 items-center justify-center rounded-sm border border-[var(--border-strong)] px-6 text-sm font-medium text-foreground transition-colors hover:bg-[var(--surface)]"
                >
                  Start a conversation
                </a>
              </div>

              <p className="mt-6 text-sm text-[var(--muted-foreground)]">
                {company.location}
              </p>
            </div>
          </div>
        </header>

        <Section id="services" eyebrow="Services" title="What we build" tinted>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.name}>
                <h3 className="text-base font-semibold text-foreground">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground">
                  {service.description}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {service.detail}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="work"
          eyebrow="Selected work"
          title="Systems already built"
          intro={proof.intro}
        >
          <ul className="space-y-8">
            {selectedProjects.map((project) => (
              <li
                key={project.slug}
                className="border-t border-border pt-6 first:border-t-0 first:pt-0"
              >
                <p className="mb-2 text-xs text-[var(--muted-foreground)]">
                  {project.businessContext}
                </p>

                <h3 className="text-base font-semibold text-foreground">
                  {project.title}
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground">
                  {project.summary}
                </p>

                {project.channels && project.channels.length > 0 && (
                  <p className="mt-3 text-xs text-[var(--muted-foreground)]">
                    {project.channels.join(" · ")}
                  </p>
                )}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {proof.note}{" "}
            <a
              href="/orange"
              className="text-primary underline-offset-4 hover:underline"
            >
              View the developer portfolio
            </a>
            .
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            The web-data work samples are also published on{" "}
            <a
              href={personalInfo.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              Upwork
            </a>
            .
          </p>
        </Section>

        <Section
          id="process"
          eyebrow="How it works"
          title="How an engagement runs"
          tinted
        >
          <ol className="space-y-8">
            {process.map((item, index) => (
              <li
                key={item.step}
                className="grid gap-2 sm:grid-cols-[3rem_1fr] sm:gap-6"
              >
                <span className="font-mono text-xs text-[var(--muted-foreground)] sm:pt-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.step}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="contact"
          eyebrow="Contact"
          title="Tell us what is slipping through"
          intro="If you are losing calls, comparing records by hand, or tracking work on paper, that is the conversation to have."
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={`mailto:${company.email}`}
              className="inline-flex min-h-11 items-center justify-center rounded-sm bg-primary px-6 py-2.5 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-[var(--primary-hover)]"
            >
              <span className="break-all">{company.email}</span>
            </a>
            <a
              href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex h-11 items-center justify-center rounded-sm border border-[var(--border-strong)] px-6 text-sm font-medium text-foreground transition-colors hover:bg-[var(--surface)]"
            >
              {company.phone}
            </a>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <LegalLine />
          <a
            href="/orange"
            className="text-sm text-[var(--muted-foreground)] underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            Developer portfolio
          </a>
        </div>
      </footer>
    </div>
  );
}
