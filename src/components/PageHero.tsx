// Server component — dark hero with title, optional subtitle, breadcrumb trail,
// and automatic BreadcrumbList JSON-LD emission.
// Pages NEVER hand-code breadcrumb schema — PageHero owns it.

import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

interface Crumb {
  name: string;
  url: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
  bgImage?: string;
}

export function PageHero({ title, subtitle, crumbs, bgImage }: PageHeroProps) {
  return (
    <>
      {/* Auto-emit breadcrumb schema — pages never hand-code this */}
      {crumbs.length > 0 && <JsonLd data={breadcrumbSchema(crumbs)} />}

      <header
        className="relative bg-obsidian overflow-hidden"
        aria-label="Page hero"
      >
        {/* Background image + readability gradient */}
        {bgImage && (
          <>
            <Image
              src={bgImage}
              alt=""
              fill
              className="object-cover opacity-30"
              sizes="100vw"
              priority
              aria-hidden="true"
            />
            {/* Gradient overlay — keeps text legible at all viewport widths */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/40 to-obsidian/90 pointer-events-none"
              aria-hidden="true"
            />
          </>
        )}

        <div className="relative z-10 container-wide py-16 md:py-20 lg:py-28">
          {/* Breadcrumb trail */}
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-chrome-dim font-body">
                {crumbs.map((crumb, i) => {
                  const isLast = i === crumbs.length - 1;
                  return (
                    <li key={crumb.url} className="flex items-center gap-x-2">
                      {i > 0 && (
                        <span aria-hidden="true" className="text-chrome-dim/50">
                          /
                        </span>
                      )}
                      {isLast ? (
                        <span aria-current="page" className="text-chrome">
                          {crumb.name}
                        </span>
                      ) : (
                        <Link
                          href={crumb.url}
                          className="hover:text-violet transition-colors duration-150"
                        >
                          {crumb.name}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          {/* Title */}
          <h1 className="chrome-heading text-4xl md:text-5xl lg:text-6xl max-w-3xl">
            {title}
          </h1>

          {/* Optional subtitle */}
          {subtitle && (
            <p className="mt-4 text-chrome-dim text-lg md:text-xl max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </header>
    </>
  );
}
