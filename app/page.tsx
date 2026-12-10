import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import HomeNav from "@/components/home/HomeNav";
import HomeHero from "@/components/home/HomeHero";
import AuralvessaWorld from "@/components/home/AuralvessaWorld";
import OldLinkRedirect from "@/components/home/OldLinkRedirect";
import ContactLinks from "@/components/site/ContactLinks";
import OrganizationJsonLd from "@/components/site/OrganizationJsonLd";
import SiteFooter from "@/components/site/SiteFooter";
import styles from "@/components/home/home.module.css";
import halimedeData from "./halimede-data.json";
import type { HalimedeData } from "./halimede-types";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const NAV_LINKS = [
  { href: "#auralvessa", label: "Auralvessa" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export default function HalimedeHomePage() {
  const { company, home, auralvessa, systems }: HalimedeData =
    halimedeData as HalimedeData;

  return (
    <div id="top" className={styles.page}>
      <OldLinkRedirect systemsPath={systems.path} />
      <OrganizationJsonLd company={company} />
      <HomeNav brand={company.name} links={NAV_LINKS} />

      <main>
        <HomeHero headline={home.headline} actionLabel={home.actionLabel} />
        <AuralvessaWorld app={auralvessa} />

        <div className={styles.homecoming}>
          <section id="about" className={styles.about}>
            <Image
              src="/home/moon.webp"
              alt=""
              width={320}
              height={320}
              className={styles.aboutMoon}
            />
            <div>
              <h2>{home.about.title}</h2>
              {home.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <a href={systems.path} className={styles.systemsCard}>
            <span>
              <span className={styles.systemsTitle}>{systems.title}</span>
              <span className={styles.systemsText}>{systems.cardText}</span>
            </span>
            <span aria-hidden="true">&rarr;</span>
          </a>

          <section id="contact" className={styles.contact}>
            <h2>{home.contact.title}</h2>
            <ContactLinks company={company} />
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
