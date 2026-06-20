import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import { products, BASE_URL } from "@/data/site";
import { itemListSchema } from "@/lib/schema";

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export const metadata: Metadata = {
  title: "PPF, Windshield Film & Detailing Chemicals for Dealers",
  description:
    "Explore Obsidian Shield's three product lines — Paint Protection Film, Windshield Protection Film, and professional Detailing Chemicals. Dealer wholesale pricing. No annual minimum.",
  alternates: {
    canonical: `${BASE_URL}/products`,
  },
  openGraph: {
    title: "PPF, Windshield Film & Detailing Chemicals for Dealers | Obsidian Shield",
    description:
      "Explore Obsidian Shield's three product lines — Paint Protection Film, Windshield Protection Film, and professional Detailing Chemicals. Dealer wholesale pricing. No annual minimum.",
    url: `${BASE_URL}/products`,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Obsidian Shield Product Lines — PPF, Windshield Film, Detailing",
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

const productCards = [
  {
    slug: "ppf",
    href: "/products/ppf",
    name: "Paint Protection Film",
    tagline: "Self-healing TPU armor in three tiers",
    description:
      "Three tiers — 02 Carbon, 03 Ceramic, and 007 Ultra — cover every job from daily drivers to flagship builds. One stocking relationship. Complete PPF coverage for your shop.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-10 h-10"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 01.75 12c0 6.627 5.373 12 12 12 6.628 0 12-5.373 12-12 0-2.072-.527-4.021-1.456-5.726A11.959 11.959 0 0115.002 2h-.002z"
        />
      </svg>
    ),
    highlights: [
      "Self-healing TPU construction",
      "Hydrophobic nano-ceramic coating on 007 Ultra",
      "Three tiers: 02 Carbon, 03 Ceramic, 007 Ultra",
    ],
  },
  {
    slug: "windshield-protection-film",
    href: "/products/windshield-protection-film",
    name: "Windshield Protection Film",
    tagline: "Optical clarity that stops rock chips before they spread",
    description:
      "Crystal-clear film engineered to absorb highway debris before it spiders into costly cracks. A high-margin add-on that pairs naturally with every PPF or detailing sale.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-10 h-10"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    highlights: [
      "Impact and rock chip absorption",
      "Crystal optical clarity — no tint or haze",
      "UV-blocking, no sightline distortion",
    ],
  },
  {
    slug: "detailing",
    href: "/products/detailing",
    name: "Detailing Chemicals",
    tagline: "Professional-grade chemistry built for the shop floor",
    description:
      "Five products covering the complete production detail process — foam washing, all-purpose cleaning, degreasing, quick detail, and interior finish. Branded consumables that drive repeat dealer orders.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-10 h-10"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15a2.25 2.25 0 00.659-1.591V9m0 0l-3.75 5.5M19.8 9H20m-5.55-5.896A24.01 24.01 0 0012 3c-1.25 0-2.469.094-3.659.274"
        />
      </svg>
    ),
    highlights: [
      "All Purpose Cleaner, Hyper Foam (Pink), Quick Detailer",
      "Heavy Duty Degreaser and Air Freshener",
      "Five products — complete shop coverage",
    ],
  },
];

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default function ProductsIndexPage() {
  // Build ItemList data from the canonical products array
  const itemList = itemListSchema(
    products.map((p) => ({
      name: p.name,
      url: `/products/${p.slug}`,
    }))
  );

  return (
    <>
      {/* ItemList schema — auto-built from products array */}
      <JsonLd data={itemList} />

      {/* ── HERO ───────────────────────────────────────────────────── */}
      <PageHero
        title="Our Product Lines"
        subtitle="PPF, Windshield Protection Film, and professional Detailing Chemicals — three lines, one dealer relationship, no annual minimum."
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
        ]}
      />

      {/* ── PRODUCT CARDS ──────────────────────────────────────────── */}
      <Section
        id="product-lines"
        eyebrow="Three Lines, One Account"
        heading="Everything Your Shop Needs"
        className="bg-obsidian"
      >
        <p className="text-chrome-dim font-body text-lg md:text-xl leading-relaxed mb-12 max-w-3xl">
          Obsidian Shield dealers access the full catalog under a single, non-exclusive
          agreement. Stock what fits your shop. Skip what doesn&apos;t. Order on your
          schedule — there is no annual minimum.
        </p>

        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {productCards.map((card) => (
            <article
              key={card.slug}
              className="bg-obsidian-surface border border-obsidian-elevated hover:border-violet/40 rounded-lg flex flex-col transition-colors duration-200"
            >
              {/* Card header */}
              <div className="p-8 border-b border-obsidian-elevated">
                <div className="text-violet mb-5">{card.icon}</div>
                <h2 className="chrome-heading text-2xl md:text-3xl mb-2">
                  {card.name}
                </h2>
                <p className="text-violet font-display uppercase tracking-wide text-sm">
                  {card.tagline}
                </p>
              </div>

              {/* Card body */}
              <div className="p-8 flex-1 flex flex-col">
                <p className="text-chrome-dim font-body leading-relaxed mb-6">
                  {card.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2 mb-8 flex-1">
                  {card.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-chrome-dim font-body text-sm leading-relaxed"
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

                {/* Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                  <Link
                    href={card.href}
                    className="btn-violet flex-1 text-center text-sm"
                  >
                    View Product Details
                  </Link>
                  <Link
                    href="/become-a-dealer"
                    className="btn-outline flex-1 text-center text-sm"
                  >
                    Dealer Wholesale
                  </Link>
                </div>

                {/* Dealer callout */}
                <p className="mt-4 text-chrome-dim/70 font-body text-xs text-center leading-relaxed">
                  Dealers order at wholesale pricing.{" "}
                  <Link
                    href="/become-a-dealer"
                    className="text-violet hover:text-violet-glow underline underline-offset-2 transition-colors"
                  >
                    Become a Dealer
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ── DEALER CTA BAND ────────────────────────────────────────── */}
      <section
        id="products-dealer-cta"
        className="relative bg-obsidian-surface py-16 md:py-20 lg:py-24 overflow-hidden"
        aria-labelledby="products-cta-heading"
      >
        {/* Violet glow accent */}
        <div
          className="absolute inset-0 bg-violet-radial opacity-50 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 container-wide text-center max-w-3xl mx-auto">
          <p className="section-label mb-4">Ready to Stock?</p>
          <h2
            id="products-cta-heading"
            className="chrome-heading text-3xl md:text-4xl lg:text-5xl mb-6"
          >
            Dealers Order at Wholesale
          </h2>
          <p className="text-chrome-dim font-body text-lg leading-relaxed mb-10">
            All Obsidian Shield products are available to qualified dealer accounts.
            Non-exclusive agreement, no annual minimum, direct dealer support.
            Apply once — access the full catalog.
          </p>
          <Link
            href="/become-a-dealer"
            className="btn-violet text-base lg:text-lg px-10 py-4"
          >
            Become a Dealer
          </Link>
        </div>
      </section>
    </>
  );
}
