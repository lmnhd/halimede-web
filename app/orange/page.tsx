import React from "react";
import type { Metadata } from "next";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SiteNav from "@/components/site/SiteNav";
import LegalLine from "@/components/site/LegalLine";
import Hero from "@/components/portfolio/Hero";
import Section from "@/components/portfolio/Section";
import FeaturedProjectCard from "@/components/portfolio/FeaturedProjectCard";
import CapabilitiesGrid from "@/components/portfolio/CapabilitiesGrid";
import ExperienceList from "@/components/portfolio/ExperienceList";
import EarlierProjectList from "@/components/portfolio/EarlierProjectList";
import AboutSection from "@/components/portfolio/AboutSection";
import portfolioData from "../portfolio-data.json";
import type { PortfolioData } from "../types";

export const metadata: Metadata = {
  // absolute: this page stands on its own name, not "... | Halimede"
  title: {
    absolute: "Nathaniel Orange - AI Integration & Data Automation Developer",
  },
  description:
    "AI integration and data automation developer building voice agents, web-data workflows, and operational systems with Python, OpenAI Realtime, Twilio, and Next.js.",
  alternates: {
    canonical: "/orange",
  },
  openGraph: {
    type: "profile",
    siteName: "Halimede",
    url: "/orange",
    title: "Nathaniel Orange - AI Integration & Data Automation Developer",
    description:
      "Voice agents, web-data workflows, and operational systems.",
    images: ["/opengraph-image.png"],
  },
};

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#data-operations", label: "Data" },
  { href: "#capabilities", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "/", label: "Halimede" },
] as const;

export default function PortfolioPage() {
  const data: PortfolioData = portfolioData as PortfolioData;
  const {
    personalInfo,
    about,
    featuredProjects,
    dataOperationsProjects,
    capabilities,
    experience,
    earlierProjects,
    education,
  } = data;

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <SiteNav
        brand={personalInfo.name}
        brandHref="#top"
        links={NAV_LINKS}
        action={{ href: `mailto:${personalInfo.email}`, label: "Contact" }}
      />

      <main>
        <Hero personalInfo={personalInfo} />

        <Section
          id="work"
          eyebrow="Selected work"
          title="Selected systems and case studies"
          intro="A selection of work described by what exists in the source repository. Status is stated plainly: a proof of concept is labeled as one."
          tinted
        >
          <div className="space-y-12">
            {featuredProjects.map((project, index) => (
              <FeaturedProjectCard
                key={project.slug}
                project={project}
                index={index + 1}
              />
            ))}
          </div>
        </Section>

        <Section
          id="data-operations"
          eyebrow="Upwork portfolio"
          title="Web data, matching, and decision support"
          intro="Two public work samples show how I collect, normalize, compare, and match records while preserving provenance and routing uncertainty to a person. Both are portfolio demonstrations, with their limits stated plainly."
        >
          <div className="mb-10">
            <a
              href={personalInfo.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-sm border border-[var(--border-strong)] px-4 text-sm font-medium text-foreground transition-colors hover:bg-[var(--surface)]"
            >
              View Upwork profile
              <span aria-hidden="true" className="ml-2">
                &rarr;
              </span>
            </a>
          </div>

          <div className="space-y-12">
            {dataOperationsProjects.map((project, index) => (
              <FeaturedProjectCard
                key={project.slug}
                project={project}
                index={featuredProjects.length + index + 1}
              />
            ))}
          </div>
        </Section>

        <Section
          id="capabilities"
          eyebrow="Capabilities"
          title="What I can take on"
        >
          <CapabilitiesGrid capabilities={capabilities} />
        </Section>

        <Section
          id="experience"
          eyebrow="Experience"
          title="Career history"
          tinted
        >
          <ExperienceList experience={experience} />
        </Section>

        <Section
          id="earlier-work"
          eyebrow="Earlier work"
          title="Experiments and prototypes"
          intro="Smaller projects that show range in generative and multi-agent systems. These are experiments, not client systems."
        >
          <EarlierProjectList projects={earlierProjects} />
        </Section>

        <Section id="about" eyebrow="About" title={about.title} tinted>
          <AboutSection about={about} education={education} />
        </Section>

        <Section
          id="contact"
          eyebrow="Contact"
          title="Let's talk about what you need built"
          intro="Whether you need an AI integration developer, a web-data workflow, or a practical system for work that is slipping through, I'm glad to walk through any of the projects above."
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex min-h-11 items-center justify-center rounded-sm bg-primary px-6 py-2.5 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-[var(--primary-hover)]"
            >
              <span className="break-all">{personalInfo.email}</span>
            </a>
            <a
              href={`tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex h-11 items-center justify-center rounded-sm border border-[var(--border-strong)] px-6 text-sm font-medium text-foreground transition-colors hover:bg-[var(--surface)]"
            >
              {personalInfo.phone}
            </a>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <LegalLine />

          <div className="flex items-center gap-5 text-sm">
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
          </div>
        </div>
      </footer>
    </div>
  );
}
