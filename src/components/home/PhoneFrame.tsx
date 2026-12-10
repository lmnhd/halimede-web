import React from "react";
import Image from "next/image";
import styles from "./auralvessa.module.css";

interface PhoneFrameProps {
  src: string;
  alt: string;
  height: number;
  /** For a screenshot that starts below the phone's status bar. */
  inset?: boolean;
}

/** An app screenshot (720px wide) in a phone body drawn with CSS. */
export default function PhoneFrame({
  src,
  alt,
  height,
  inset = false,
}: PhoneFrameProps) {
  return (
    <div className={styles.phone}>
      <div className={`${styles.phoneScreen} ${inset ? styles.inset : ""}`}>
        <Image
          src={src}
          alt={alt}
          width={720}
          height={height}
          sizes="(max-width: 768px) 270px, 330px"
        />
      </div>
    </div>
  );
}
