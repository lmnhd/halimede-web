import React from "react";
import Image from "next/image";
import type { AppFeature } from "../../../app/halimede-types";
import PhoneFrame from "./PhoneFrame";
import styles from "./auralvessa.module.css";

const WAVES = [
  styles.waveSleep,
  styles.waveReverie,
  styles.waveCalm,
  styles.waveFocus,
];

/** The immersive Auralvessa section: the page crosses into the app's world. */
export default function AuralvessaWorld({ app }: { app: AppFeature }) {
  const { surprise, directions, layers, compose } = app.moments;

  return (
    <section id="auralvessa" className={styles.world} aria-labelledby="auralvessa-title">
      <div className={styles.arrival}>
        <div className={styles.art} aria-hidden="true">
          <Image
            src="/auralvessa/moonlit-tide.webp"
            alt=""
            fill
            sizes="(max-width: 768px) 130vw, 85vw"
            quality={80}
          />
        </div>
        <div className={styles.ribbons} aria-hidden="true">
          <div className={styles.ribbonOne} />
          <div className={styles.ribbonTwo} />
        </div>

        <div className={styles.arrivalCopy}>
          <h2 id="auralvessa-title">
            <Image
              src="/auralvessa/wordmark.webp"
              alt={app.name}
              width={760}
              height={160}
              className={styles.logo}
            />
          </h2>
          <p className={styles.headline}>{app.headline}</p>
          <p className={styles.lede}>{app.description}</p>
          <div className={styles.actions}>
            <a href={app.url} className={styles.visit}>
              {app.actionLabel}
            </a>
            <p>{app.availability}</p>
          </div>
        </div>
      </div>

      <div className={`${styles.moment} ${styles.surprise}`}>
        <div className={styles.momentCopy}>
          <h3>{surprise.title}</h3>
          <p>{surprise.description}</p>
        </div>
        <div className={styles.stage}>
          <div className={styles.ripples} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative and already sized */}
            <img src="/auralvessa/ripples.webp" alt="" loading="lazy" />
          </div>
          <PhoneFrame
            src="/auralvessa/screen-deck.webp"
            height={1564}
            alt="Auralvessa on an iPhone, with a Scape ready to play and a Surprise me button."
          />
        </div>
      </div>

      <div className={styles.directions}>
        <h3>{directions.title}</h3>
        <ul>
          {directions.items.map((name, index) => (
            <li key={name}>
              <div className={`${styles.wave} ${WAVES[index]}`} aria-hidden="true" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={`${styles.moment} ${styles.layers}`}>
        <div className={styles.stage}>
          <PhoneFrame
            src="/auralvessa/screen-mix.webp"
            height={1457}
            inset
            alt="The mix screen in Auralvessa, with a level control for each layer of a Scape."
          />
        </div>
        <div className={styles.momentCopy}>
          <h3>{layers.title}</h3>
          <p>{layers.description}</p>
          <ul className={styles.strata}>
            {layers.items.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`${styles.moment} ${styles.compose}`}>
        <div className={styles.momentCopy}>
          <h3>{compose.title}</h3>
          <p>{compose.description}</p>
        </div>
        <div className={styles.stage}>
          <div className={styles.ring}>
            <Image
              src="/auralvessa/sequencer-ring.webp"
              alt="The Compose ring, with six harmonies placed around a circle."
              width={1000}
              height={1000}
              sizes="(max-width: 768px) 110vw, 720px"
            />
          </div>
          <PhoneFrame
            src="/auralvessa/screen-compose.webp"
            height={1564}
            alt="The Compose screen in Auralvessa, where harmonies are arranged around a ring."
          />
        </div>
      </div>
    </section>
  );
}
