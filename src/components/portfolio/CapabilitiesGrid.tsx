import React from "react";
import type { CapabilityGroup } from "@portfolio/types";

interface CapabilitiesGridProps {
  capabilities: CapabilityGroup[];
}

/**
 * Capability-first presentation: the service leads, the technology list sits
 * beneath it as supporting proof rather than as the headline.
 */
export default function CapabilitiesGrid({
  capabilities,
}: CapabilitiesGridProps) {
  return (
    <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {capabilities.map((capability) => (
        <div key={capability.name}>
          <h3 className="text-base font-semibold text-foreground">
            {capability.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {capability.description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {capability.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-sm border border-border bg-background px-2 py-1 text-xs text-[var(--muted-foreground)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
