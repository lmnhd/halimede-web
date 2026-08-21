import React from "react";
import type { Metadata } from "next";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SiteNav from "@/components/site/SiteNav";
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
  // absolute: this page stands on its own name, not "... | Halimede AI"
  title: {
    absolute: "Nathaniel Orange - AI Integration Developer",
  },
  description:
    "AI Integration Developer building voice agents, operational tools, and vertical business systems with OpenAI Realtime, Twilio, and Next.js.",
};

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "/", label: "Halimede AI" },
] as const;

export default function PortfolioPage() {
  const data: PortfolioData = portfolioData as PortfolioData;
  const {
    personalInfo,
    about,
    featuredProjects,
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
          title="Three systems, built end to end"
          intro="Each is described by what exists in the source repository. Status is stated plainly: a proof of concept is labeled as one."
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
          intro="Whether you're hiring for an AI integration role or you run a business losing calls, I'm glad to walk through any of the systems above."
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
          <p className="text-sm text-[var(--muted-foreground)]">
            &copy; {new Date().getFullYear()} {personalInfo.name} &middot;{" "}
            {personalInfo.location}
          </p>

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
