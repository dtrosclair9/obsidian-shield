import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { products, BASE_URL } from "@/data/site";
import { productSchema } from "@/lib/schema";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const windshield = products.find((p) => p.slug === "windshield-protection-film")!;

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export const metadata: Metadata = {
  title: "Windshield Protection Film — Rock Chip Defense for Dealer Accounts",
  description:
    "Obsidian Shield Windshield Film stops rock chips before they spread. Optical clarity, UV blocking, no tint. High-margin add-on for PPF shops and detail centers.",
  alternates: {
    canonical: `${BASE_URL}/products/windshield-protection-film`,
  },
  openGraph: {
    title: "Windshield Protection Film — Rock Chip Defense for Dealer Accounts | Obsidian Shield",
    description:
      "Obsidian Shield Windshield Film stops rock chips before they spread. Optical clarity, UV blocking, no tint. Available to dealer accounts only.",
    url: `${BASE_URL}/products/windshield-protection-film`,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Obsidian Shield Windshield Protection Film",
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default function WindshieldPage() {
  return (
    <>
      {/* Product schema — FAQPage schema emitted by FaqSection, BreadcrumbList by PageHero */}
      <JsonLd data={productSchema(windshield)} />

      {/* ── HERO ───────────────────────────────────────────────────── */}
      <PageHero
        title="Windshield Protection Film"
        subtitle={windshield.tagline}
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: "Windshield Protection Film", url: "/products/windshield-protection-film" },
        ]}
        bgImage={windshield.image}
      />

      {/* ── INTRO ──────────────────────────────────────────────────── */}
      <Section id="windshield-intro" className="bg-obsidian">
        <div className="max-w-3xl">
          <p className="section-label mb-4">Product Overview</p>
          <p className="text-chrome font-body text-lg md:text-xl leading-relaxed">
            {windshield.intro}
          </p>
        </div>
      </Section>

      {/* ── PROTECTION BENEFITS ────────────────────────────────────── */}
      <Section
        id="windshield-benefits"
        eyebrow="What It Does"
        heading="Protection Where the Road Hits First"
        className="bg-obsidian-surface"
      >
        <p className="text-chrome-dim font-body text-lg leading-relaxed mb-12 max-w-3xl">
          Every highway mile subjects a windshield to pebbles, road debris, and
          environmental wear. Obsidian Shield Windshield Film intercepts those
          impacts before they leave a mark — or before a chip turns into a crack
          that forces a replacement.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Impact & Rock Chip Absorption */}
          <div className="bg-obsidian rounded-lg p-8 border border-obsidian-elevated flex flex-col">
            <div className="mb-5">
              <div
                className="w-10 h-10 rounded-full bg-violet/20 flex items-center justify-center mb-4"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-violet"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="chrome-heading text-xl md:text-2xl">
                Rock Chip & Impact Absorption
              </h3>
            </div>
            <p className="text-chrome-dim font-body leading-relaxed flex-1">
              The film is engineered to absorb the energy of road debris impacts
              before that force reaches the glass. When a chip does occur, the
              film helps contain it and limits the spread that turns a small pit
              into a full crack — and a repair into a windshield replacement job.
            </p>
          </div>

          {/* Optical Clarity */}
          <div className="bg-obsidian rounded-lg p-8 border border-obsidian-elevated flex flex-col">
            <div className="mb-5">
              <div
                className="w-10 h-10 rounded-full bg-violet/20 flex items-center justify-center mb-4"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-violet"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                </svg>
              </div>
              <h3 className="chrome-heading text-xl md:text-2xl">
                Crystal Optical Clarity
              </h3>
            </div>
            <p className="text-chrome-dim font-body leading-relaxed flex-1">
              Windshield film that distorts the driver&apos;s view is a dealbreaker.
              Obsidian Shield Windshield Film is optically clear — no visible
              tint, no haze, no color shift. Driver sightlines remain fully
              unobstructed, and the film does not interfere with HUDs or ADAS
              camera systems in most installations.
            </p>
          </div>

          {/* UV Protection */}
          <div className="bg-obsidian rounded-lg p-8 border border-obsidian-elevated flex flex-col md:col-span-2 lg:col-span-1">
            <div className="mb-5">
              <div
                className="w-10 h-10 rounded-full bg-violet/20 flex items-center justify-center mb-4"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-violet"
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              </div>
              <h3 className="chrome-heading text-xl md:text-2xl">
                UV Blocking
              </h3>
            </div>
            <p className="text-chrome-dim font-body leading-relaxed flex-1">
              UV radiation enters the cabin through the windshield and degrades
              dashboards, upholstery, and interior surfaces over time. Obsidian
              Shield Windshield Film blocks UV at the glass, reducing long-term
              interior wear for your customers and adding another dimension to
              the protection story your installers can tell.
            </p>
          </div>
        </div>
      </Section>

      {/* ── SPECS ──────────────────────────────────────────────────── */}
      <Section
        id="windshield-specs"
        eyebrow="Specifications"
        heading="Film Specifications"
        className="bg-obsidian"
      >
        <div className="max-w-2xl">
          <dl className="divide-y divide-obsidian-elevated">
            {windshield.specs.map((spec) => (
              <div
                key={spec.label}
                className="py-4 grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-4"
              >
                <dt className="text-chrome-dim font-display uppercase tracking-wide text-sm">
                  {spec.label}
                </dt>
                <dd className="text-chrome font-body">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* ── WHY OFFER WINDSHIELD FILM ───────────────────────────────── */}
      <Section
        id="windshield-why"
        eyebrow="Dealer Opportunity"
        heading="The Add-On Your Customers Are Already Looking For"
        className="bg-obsidian-surface"
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — body copy */}
          <div className="space-y-10">
            <div>
              <h3 className="chrome-heading text-xl md:text-2xl mb-3">
                A Natural Cross-Sell on Every PPF Job
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                A customer who is protecting their paint is already thinking about
                protection. Windshield film is a direct extension of that conversation
                — same installation visit, same dealer relationship, higher per-vehicle
                revenue. Your installers do not need a separate pitch; the logic is
                self-evident to a customer who just said yes to PPF.
              </p>
            </div>

            <div>
              <h3 className="chrome-heading text-xl md:text-2xl mb-3">
                Reduces the Windshield Replacement Conversation
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                Windshield replacements are one of the most common and frustrating
                out-of-pocket expenses for vehicle owners. When your shop installs
                windshield film, you give your customers a credible defense against
                that cost and position yourself as a shop that thinks about the full
                vehicle — not just the install of the day.
              </p>
            </div>

            <div>
              <h3 className="chrome-heading text-xl md:text-2xl mb-3">
                Dealer Accounts, Not Retail
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                Obsidian Shield Windshield Film is available through dealer accounts
                only. That means your shop gets dealer pricing and a direct line to
                our team — not a consumer retail price list. The same dealer
                account that covers PPF and detailing chemicals covers windshield
                film. One relationship, full catalog access.
              </p>
            </div>
          </div>

          {/* Right — what&apos;s included callout */}
          <div>
            <div className="bg-obsidian rounded-lg p-8 border border-violet/20 h-full flex flex-col">
              <p className="section-label mb-4">What Dealers Get</p>
              <ul className="space-y-3 flex-1">
                {[
                  "Dealer pricing on windshield film — same account as PPF",
                  "Optically clear film, no tint or visible distortion",
                  "Rock chip absorption that limits crack propagation",
                  "UV blocking for interior surface protection",
                  "Natural cross-sell with any PPF or detailing package",
                  "Direct dealer support — questions answered by a person",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-chrome font-body text-sm leading-relaxed"
                  >
                    <span
                      className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full bg-violet/20 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 10 10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        className="w-2.5 h-2.5 text-violet"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2 5l2 2 4-4"
                        />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      <Section id="windshield-faq" eyebrow="Common Questions" className="bg-obsidian">
        <FaqSection faqs={windshield.faqs} />
      </Section>

      {/* ── DEALER CTA BAND ────────────────────────────────────────── */}
      <section
        id="windshield-dealer-cta"
        className="relative bg-obsidian-surface py-20 md:py-28 overflow-hidden"
        aria-labelledby="windshield-cta-heading"
      >
        {/* Violet glow */}
        <div
          className="absolute inset-0 bg-violet-glow opacity-60 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 container-wide text-center max-w-3xl mx-auto">
          <p className="section-label mb-4">Ready to Offer Windshield Film?</p>
          <h2
            id="windshield-cta-heading"
            className="chrome-heading text-3xl md:text-4xl lg:text-5xl mb-6"
          >
            Dealers Order at Wholesale
          </h2>
          <p className="text-chrome-dim font-body text-lg leading-relaxed mb-10">
            Obsidian Shield Windshield Film is available to qualified dealer accounts only.
            Apply once and unlock the full catalog — PPF, windshield film, and detailing
            chemicals under one dealer agreement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/become-a-dealer"
              className="btn-violet text-base lg:text-lg px-10 py-4"
            >
              Become a Dealer
            </Link>
            <Link href="/products" className="btn-outline text-base px-8 py-4">
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
