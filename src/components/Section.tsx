// Server component — consistent section rhythm wrapper.
// Usage: <Section id="why-us" eyebrow="Why Us" heading="Built for dealers.">…</Section>

import { type ReactNode } from "react";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, eyebrow, heading, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={heading ? `${id ?? "section"}-heading` : undefined}
      className={`py-16 md:py-20 lg:py-24 ${className}`}
    >
      <div className="container-wide">
        {(eyebrow || heading) && (
          <div className="mb-10 lg:mb-14">
            {eyebrow && (
              <p className="section-label mb-3">{eyebrow}</p>
            )}
            {heading && (
              <h2
                id={`${id ?? "section"}-heading`}
                className="chrome-heading text-3xl md:text-4xl lg:text-5xl"
              >
                {heading}
              </h2>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
