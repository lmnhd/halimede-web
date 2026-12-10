import React from "react";
import HalimedeMark from "@/components/site/HalimedeMark";
import styles from "./home.module.css";

interface HomeNavProps {
  brand: string;
  links: ReadonlyArray<{ href: string; label: string }>;
}

export default function HomeNav({ brand, links }: HomeNavProps) {
  return (
    <nav className={styles.nav} aria-label="Main">
      <a href="#top" className={styles.brand} aria-label={brand}>
        <HalimedeMark className={styles.brandMark} />
      </a>
      <ul className={styles.navLinks}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
