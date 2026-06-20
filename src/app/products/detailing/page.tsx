import type { Metadata } from "next";
import Image from "next/image";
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

const detailing = products.find((p) => p.slug === "detailing")!;

// The 5 SKUs with descriptions come from detailing.specs (skipping the first
// "Line coverage" entry which is a summary, not an individual product).
const chemicalSkus = detailing.specs.filter((s) => s.label !== "Line coverage");

// Icon map — simple SVG paths keyed to product label
const skuIcons: Record<string, JSX.Element> = {
  "All Purpose Cleaner": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 text-violet"
      aria-hidden="true"
    >
      <path d="M12 2v6M8 8H4a2 2 0 00-2 2v8a2 2 0 002 2h16a2 2 0 002-2v-8a2 2 0 00-2-2h-4M8 8h8" />
    </svg>
  ),
  "Hyper Foam (Pink)": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 text-violet"
      aria-hidden="true"
    >
      <circle cx="8" cy="14" r="3" />
      <circle cx="14" cy="11" r="4" />
      <circle cx="17" cy="16" r="2" />
    </svg>
  ),
  "Quick Detailer": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 text-violet"
      aria-hidden="true"
    >
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  ),
  "Heavy Duty Degreaser": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 text-violet"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  "Air Freshener": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 text-violet"
      aria-hidden="true"
    >
      <path d="M12 22a7 7 0 007-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 007 7z" />
    </svg>
  ),
};

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export const metadata: Metadata = {
  title: "Detailing Chemicals — Professional Shop Line for Dealer Accounts",
  description:
    "Obsidian Shield Detailing Chemicals: five professional-grade SKUs covering foam washing, all-purpose cleaning, degreasing, quick detailing, and interior freshening. Dealer accounts only.",
  alternates: {
    canonical: `${BASE_URL}/products/detailing`,
  },
  openGraph: {
    title: "Detailing Chemicals — Professional Shop Line for Dealer Accounts | Obsidian Shield",
    description:
      "Obsidian Shield Detailing Chemicals: five professional-grade SKUs for the shop floor. Available to qualified dealer accounts.",
    url: `${BASE_URL}/products/detailing`,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Obsidian Shield Detailing Chemical Line",
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default function DetailingPage() {
  return (
    <>
      {/* Product schema — FAQPage schema emitted by FaqSection, BreadcrumbList by PageHero */}
      <JsonLd data={productSchema(detailing)} />

      {/* ── HERO ───────────────────────────────────────────────────── */}
      <PageHero
        title="Detailing Chemicals"
        subtitle={detailing.tagline}
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: "Detailing Chemicals", url: "/products/detailing" },
        ]}
        bgImage={detailing.image}
      />

      {/* ── INTRO ──────────────────────────────────────────────────── */}
      <Section id="detailing-intro" className="bg-obsidian">
        <div className="max-w-3xl">
          <p className="section-label mb-4">Chemical Line Overview</p>
          <p className="text-chrome font-body text-lg md:text-xl leading-relaxed">
            {detailing.intro}
          </p>
        </div>
      </Section>

      {/* ── PRODUCT LINEUP IMAGE ───────────────────────────────────── */}
      <Section id="detailing-lineup" eyebrow="The Line" heading="Five SKUs. Every Core Shop Need." className="bg-obsidian-surface">
        <p className="text-chrome-dim font-body text-lg leading-relaxed mb-10 max-w-3xl">
          Obsidian Shield&apos;s detailing chemical line is built to cover a
          production shop from start to finish — pre-wash through interior
          finishing — under a single dealer relationship.
        </p>

        {/* Lineup image — displayed once here; not repeated in the card grid below */}
        <div className="relative w-full max-w-3xl mx-auto mb-14 rounded-lg overflow-hidden border border-obsidian-elevated">
          <Image
            src="/images/products/detailing.jpg"
            alt="Obsidian Shield detailing chemical lineup — five bottles including All Purpose Cleaner, Hyper Foam, Quick Detailer, Heavy Duty Degreaser, and Air Freshener"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 75vw, 896px"
          />
        </div>

        {/* ── SKU CARD GRID ──────────────────────────────────────────── */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {chemicalSkus.map((sku, index) => {
            const icon = skuIcons[sku.label] ?? null;
            // Highlight the last card differently when count is odd so it
            // doesn&apos;t sit alone in a 3-col layout — use col-span on lg
            const isLastOdd =
              index === chemicalSkus.length - 1 && chemicalSkus.length % 3 !== 0;

            return (
              <div
                key={sku.label}
                className={`bg-obsidian rounded-lg p-8 border border-obsidian-elevated flex flex-col${
                  isLastOdd ? " md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="mb-5">
                  {icon && (
                    <div
                      className="w-10 h-10 rounded-full bg-violet/20 flex items-center justify-center mb-4"
                    >
                      {icon}
                    </div>
                  )}
                  <h3 className="chrome-heading text-xl md:text-2xl">{sku.label}</h3>
                </div>
                <p className="text-chrome-dim font-body leading-relaxed flex-1">
                  {sku.value}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── WHY CARRY THE CHEMICAL LINE ────────────────────────────── */}
      <Section
        id="detailing-why"
        eyebrow="Dealer Opportunity"
        heading="Consumables That Come Back Every Month"
        className="bg-obsidian"
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — body copy */}
          <div className="space-y-10">
            <div>
              <h3 className="chrome-heading text-xl md:text-2xl mb-3">
                Repeat Orders, Not One-Time Installs
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                PPF and windshield film are installation jobs — sold once per
                vehicle. Detailing chemicals are consumables. Every shop that
                carries the Obsidian Shield chemical line reorders when product
                runs out. That recurring relationship is a different kind of
                dealer revenue than a film roll purchase, and it keeps the
                Obsidian Shield name in front of your team every single day.
              </p>
            </div>

            <div>
              <h3 className="chrome-heading text-xl md:text-2xl mb-3">
                Branded for the Shelf
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                The Obsidian Shield chemical line is designed to sit on your
                shelf or your supply rack as a branded product — not an
                unbranded commodity. For shops that retail chemicals to customers
                alongside services, the branding adds perceived value to both
                the product and your shop.
              </p>
            </div>

            <div>
              <h3 className="chrome-heading text-xl md:text-2xl mb-3">
                One Dealer Account, Full Coverage
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                Adding detailing chemicals to your dealer account does not
                require a separate agreement. The same account that covers your
                PPF and windshield film orders covers the full chemical line.
                Fewer supplier relationships, more product under one roof.
              </p>
            </div>
          </div>

          {/* Right — what dealers get callout */}
          <div>
            <div className="bg-obsidian-surface rounded-lg p-8 border border-violet/20 h-full flex flex-col">
              <p className="section-label mb-4">What Dealers Get</p>
              <ul className="space-y-3 flex-1">
                {[
                  "Five SKUs covering foam wash, APC, degreasing, quick detailing, and freshening",
                  "Branded packaging suited to shop use and retail shelving",
                  "Dealer pricing on all SKUs — same account as PPF and windshield film",
                  "No minimum order quantity — reorder on your schedule",
                  "Direct dealer support for product questions and bulk pricing",
                  "Compatible formulations for use alongside PPF and ceramic-coated surfaces",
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
      <Section id="detailing-faq" eyebrow="Common Questions" className="bg-obsidian-surface">
        <FaqSection faqs={detailing.faqs} />
      </Section>

      {/* ── DEALER CTA BAND ────────────────────────────────────────── */}
      <section
        id="detailing-dealer-cta"
        className="relative bg-obsidian py-20 md:py-28 overflow-hidden"
        aria-labelledby="detailing-cta-heading"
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
          <p className="section-label mb-4">Ready to Stock Detailing Chemicals?</p>
          <h2
            id="detailing-cta-heading"
            className="chrome-heading text-3xl md:text-4xl lg:text-5xl mb-6"
          >
            Dealers Order at Wholesale
          </h2>
          <p className="text-chrome-dim font-body text-lg leading-relaxed mb-10">
            Obsidian Shield Detailing Chemicals are available to qualified dealer
            accounts only. Apply once — unlock dealer pricing across the full catalog
            including PPF, windshield film, and the complete five-SKU chemical line.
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
