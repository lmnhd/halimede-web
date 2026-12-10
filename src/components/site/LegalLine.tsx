import React from "react";
import halimedeData from "../../../app/halimede-data.json";

/** The company's legal line. Every page's footer carries it. */
export default function LegalLine() {
  return (
    <p className="text-sm text-[var(--muted-foreground)]">
      {halimedeData.company.legalLine}
    </p>
  );
}
