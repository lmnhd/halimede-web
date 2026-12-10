import React from "react";

const STEM =
  "M201 212H493a10 10 0 0 1 0 20C445 236 422 270 422 330V915C422 975 448 1011 493 1014a10 10 0 0 1 0 20H201a10 10 0 0 1 0-20C246 1011 268 975 268 915V330C268 270 246 236 201 232a10 10 0 0 1 0-20Z";

/** The Halimede H and star, redrawn from the logo file as a vector. */
export default function HalimedeMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="180 200 894 846"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={STEM} fill="currentColor" />
      <path d={STEM} fill="currentColor" transform="translate(562)" />
      <path
        d="M628 367C640 480 722 574 835 583 722 590 640 682 628 799 616 682 535 590 422 583 535 574 616 480 628 367Z"
        fill="var(--star)"
      />
    </svg>
  );
}
