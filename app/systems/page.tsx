import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import ContactLinks from "@/components/site/ContactLinks";
import Section from "@/components/portfolio/Section";
import FeaturedProjectCard from "@/components/portfolio/FeaturedProjectCard";
import halimedeData from "../halimede-data.json";
import portfolioData from "../portfolio-data.json";
import type { HalimedeData } from "../halimede-types";
import type { PortfolioData } from "../types";

const { company, systems, services, process, proof }: HalimedeData =
  halimedeData as HalimedeData;

export const metadata: Metadata = {
  title: systems.title,
  description: systems.description,
  alternates: {
    canonical: systems.path,
  },
  openGraph: {
    type: "website",
    siteName: company.name,
    url: systems.path,
    title: `${systems.title} | ${company.name}`,
    description: systems.description,
    images: ["/opengraph-image.jpg"],
  },
};

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "How it works" },
  { href: "/orange", label: "Portfolio" },
] as const;

export default function SystemsPage() {
  // The same evidence-backed records as the portfolio, so the two pages cannot
  // disagree about the work.
  const { featuredProjects, dataOperationsProjects, personalInfo }: PortfolioData =
    portfolioData as PortfolioData;
  const projects = [...featuredProjects, ...dataOperationsProjects];

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <SiteNav
        brand={company.name}
        brandHref="/"
        mark
        links={NAV_LINKS}
        action={{ href: "#contact", label: "Contact" }}
      />

      <main>
        <header className="bg-space overflow-hidden">
          <div className="relative mx-auto w-full max-w-5xl px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:px-10">
            <Image
              src="/home/moon.webp"
              alt=""
              width={320}
              height={320}
              className="absolute right-5 top-20 w-20 sm:right-8 sm:top-32 sm:w-44 lg:right-10 lg:w-56"
            />
            <div className="relative max-w-2xl">
              <h1 className="font-display text-5xl leading-none sm:text-7xl">
                {systems.title}
              </h1>
              <p className="mt-8 text-xl leading-snug">{company.positioning}</p>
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
          <div className="space-y-12">
            {projects.map((project, index) => (
              <FeaturedProjectCard
                key={project.slug}
                project={project}
                index={index + 1}
              />
            ))}
          </div>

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
          title={systems.contact.title}
          intro={systems.contact.intro}
        >
          <ContactLinks company={company} />
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
