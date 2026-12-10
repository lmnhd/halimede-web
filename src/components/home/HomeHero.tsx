import React from "react";
import Image from "next/image";
import type { HomeContent } from "../../../app/halimede-types";
import styles from "./home.module.css";

/**
 * Half of the moon's orbit. Drawn twice, once behind Neptune and once in front,
 * each clipped to its own half, so the moon really passes around the planet.
 */
function Orbit({ side }: { side: "back" | "front" }) {
  return (
    <div className={`${styles.orbit} ${styles[side]}`}>
      <svg viewBox="0 0 1000 1000" className={styles.orbitLine}>
        <ellipse cx="500" cy="500" rx="499" ry="130" />
      </svg>
      <div className={styles.orbitPlane}>
        <div className={styles.orbitSpin}>
          <div className={styles.moonArm}>
            <div className={styles.moonUpright}>
              <div className={styles.moonUnsquash}>
                {/* eslint-disable-next-line @next/next/no-img-element -- already sized, and shown twice */}
                <img src="/home/moon.webp" alt="" className={styles.moon} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Opening screen: Neptune, its moon Halimede, and one thing to do. */
export default function HomeHero({
  headline,
  actionLabel,
}: Pick<HomeContent, "headline" | "actionLabel">) {
  return (
    <header className={styles.hero}>
      <div className={styles.sky} aria-hidden="true">
        <div className={styles.stars} />
        <div className={styles.scene}>
          <Orbit side="back" />
          <Image
            src="/home/neptune.webp"
            alt=""
            width={1500}
            height={1500}
            priority
            sizes="(max-width: 768px) 120vw, 62vw"
            className={styles.planet}
          />
          <Orbit side="front" />
        </div>
        <div className={styles.heroFade} />
      </div>

      <div className={styles.heroCopy}>
        <p className={styles.wordmark}>Halimede</p>
        <h1 className={styles.headline}>{headline}</h1>
        <a href="#auralvessa" className={styles.starButton}>
          {actionLabel}
        </a>
      </div>
    </header>
  );
}
