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

const ppf = products.find((p) => p.slug === "ppf")!;

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export const metadata: Metadata = {
  title: "Paint Protection Film — PPF Tiers for Dealer Accounts",
  description:
    "Obsidian Shield PPF: self-healing TPU in three tiers — 02 Carbon, 03 Ceramic, and 007 Ultra. Non-exclusive dealer wholesale. No annual minimum. Rock chips stop here.",
  alternates: {
    canonical: `${BASE_URL}/products/ppf`,
  },
  openGraph: {
    title: "Paint Protection Film — PPF Tiers for Dealer Accounts | Obsidian Shield",
    description:
      "Obsidian Shield PPF: self-healing TPU in three tiers — 02 Carbon, 03 Ceramic, and 007 Ultra. Non-exclusive dealer wholesale. No annual minimum.",
    url: `${BASE_URL}/products/ppf`,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Obsidian Shield Paint Protection Film — Three PPF Tiers",
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default function PPFPage() {
  return (
    <>
      {/* Product schema — FAQPage schema emitted by FaqSection, BreadcrumbList by PageHero */}
      <JsonLd data={productSchema(ppf)} />

      {/* ── HERO ───────────────────────────────────────────────────── */}
      <PageHero
        title="Paint Protection Film"
        subtitle={ppf.tagline}
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: "Paint Protection Film", url: "/products/ppf" },
        ]}
        bgImage={ppf.image}
      />

      {/* ── INTRO ──────────────────────────────────────────────────── */}
      <Section id="ppf-intro" className="bg-obsidian">
        <div className="max-w-3xl">
          <p className="section-label mb-4">PPF Overview</p>
          <p className="text-chrome font-body text-lg md:text-xl leading-relaxed">
            {ppf.intro}
          </p>
        </div>
      </Section>

      {/* ── THREE TIERS ────────────────────────────────────────────── */}
      <Section
        id="ppf-tiers"
        eyebrow="Film Tiers"
        heading="Three Tiers. One Dealer Account."
        className="bg-obsidian-surface"
      >
        <p className="text-chrome-dim font-body text-lg leading-relaxed mb-12 max-w-3xl">
          Obsidian Shield PPF covers the full market from everyday drivers to
          high-value builds. Carrying all three tiers means your shop can quote
          the right film for every customer — without sending them to a competing
          supplier.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 02 Carbon */}
          <div className="bg-obsidian rounded-lg p-8 border border-obsidian-elevated flex flex-col">
            <div className="mb-4">
              <p className="section-label mb-2">Entry Tier</p>
              <h3 className="chrome-heading text-2xl md:text-3xl">02 Carbon</h3>
              <p className="text-violet font-display uppercase tracking-wide text-sm mt-1">
                60&quot; x 100 ft
              </p>
            </div>
            <p className="text-chrome-dim font-body leading-relaxed flex-1">
              The practical choice for daily drivers and budget-conscious
              installations. Self-healing TPU construction protects paint from
              rock chips and road debris. The 100 ft roll is a manageable
              quantity for shops doing varied or smaller coverage areas.
            </p>
            <ul className="mt-6 space-y-2">
              {["Self-healing TPU", "Standard roll — 60″ × 100 ft", "Full-market entry coverage"].map(
                (item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-chrome-dim font-body text-sm"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-violet flex-shrink-0"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* 03 Ceramic */}
          <div className="bg-obsidian rounded-lg p-8 border border-violet/20 flex flex-col">
            <div className="mb-4">
              <p className="section-label mb-2">Mid Tier</p>
              <h3 className="chrome-heading text-2xl md:text-3xl">03 Ceramic</h3>
              <p className="text-violet font-display uppercase tracking-wide text-sm mt-1">
                Ceramic-enhanced
              </p>
            </div>
            <p className="text-chrome-dim font-body leading-relaxed flex-1">
              Designed for customers who want ceramic film properties alongside
              their paint protection. The 03 Ceramic bridges the gap between
              entry-level coverage and the full flagship experience — expanding
              your up-sell range without requiring a step all the way to Ultra.
            </p>
            <ul className="mt-6 space-y-2">
              {["Self-healing TPU with ceramic properties", "Mid-tier up-sell option", "Broader customer range coverage"].map(
                (item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-chrome-dim font-body text-sm"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-violet flex-shrink-0"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* 007 Ultra */}
          <div className="bg-obsidian rounded-lg p-8 border border-violet/40 flex flex-col relative overflow-hidden">
            {/* Top flag */}
            <div
              className="absolute top-0 right-0 bg-violet text-obsidian font-display uppercase tracking-wide text-xs px-3 py-1 rounded-bl"
              aria-label="Top tier"
            >
              Top Tier
            </div>
            <div className="mb-4">
              <p className="section-label mb-2">Flagship Tier</p>
              <h3 className="chrome-heading text-2xl md:text-3xl">007 Ultra</h3>
              <p className="text-violet font-display uppercase tracking-wide text-sm mt-1">
                Gloss Clear — 60&quot; x 510 RFT
              </p>
            </div>
            <p className="text-chrome-dim font-body leading-relaxed flex-1">
              Our top-tier film. At 7.5–8.5 mil with a factory-applied
              hydrophobic nano-ceramic coating, the 007 Ultra delivers
              shock-absorbent impact protection, self-healing performance, and
              the clearest, glossiest finish in the Obsidian Shield lineup. The
              510 RFT spool is built for high-volume shops.
            </p>
            <ul className="mt-6 space-y-2">
              {[
                "7.5–8.5 mil self-healing TPU",
                "Factory nano-ceramic hydrophobic coating",
                "Shock-absorbent, impact resistant",
                "Cutting-edge clarity & gloss",
                "60″ × 510 RFT spool",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-chrome font-body text-sm"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-violet flex-shrink-0"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── SPECS TABLE ────────────────────────────────────────────── */}
      <Section
        id="ppf-specs"
        eyebrow="Specifications"
        heading="Film Specifications"
        className="bg-obsidian"
      >
        <div className="max-w-2xl">
          <dl className="divide-y divide-obsidian-elevated">
            {ppf.specs.map((spec) => (
              <div
                key={spec.label}
                className="py-4 grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-4"
              >
                <dt className="text-chrome-dim font-display uppercase tracking-wide text-sm">
                  {spec.label}
                </dt>
                <dd className="text-chrome font-body">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* ── WHY OBSIDIAN SHIELD PPF ─────────────────────────────────── */}
      <Section
        id="ppf-why"
        eyebrow="Why Obsidian Shield PPF"
        heading="Built for the Installer. Designed for the Shop."
        className="bg-obsidian-surface"
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — body copy */}
          <div className="space-y-10">
            <div>
              <h3 className="chrome-heading text-xl md:text-2xl mb-3">
                A Tiered Line That Covers Every Job
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                Most shops run into the same problem: one PPF supplier covers
                their high-end installs but leaves a gap on everyday driver jobs
                — or vice versa. With 02 Carbon, 03 Ceramic, and 007 Ultra on
                your shelf, your installers can quote the right tier for every
                customer without routing them to a competitor. Entry-level jobs
                and high-margin flagship builds live in the same catalog, under
                the same dealer relationship.
              </p>
            </div>

            <div>
              <h3 className="chrome-heading text-xl md:text-2xl mb-3">
                The 007 Ultra: Factory Ceramic, No Extra Step
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                The 007 Ultra ships with a factory-applied hydrophobic
                nano-ceramic coating built directly into the film. That means
                your installers deliver the ceramic finish as part of the PPF
                job — no separate ceramic coat application required. Customers
                who want the full treatment get it in one visit, and your shop
                earns the margin on one product, not two.
              </p>
            </div>

            <div>
              <h3 className="chrome-heading text-xl md:text-2xl mb-3">
                Installs with Your Existing Equipment
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                Obsidian Shield PPF installs with standard professional equipment
                — slip solution, squeegees, a heat gun, and a plotter for
                pre-cut patterns. If your team already installs any major PPF
                brand, they can install ours with the same process. There is no
                proprietary tooling requirement and no mandatory certification
                program to clear before your first order.
              </p>
            </div>

            <div>
              <h3 className="chrome-heading text-xl md:text-2xl mb-3">
                Direct Dealer Support on Every Order
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                Dealer accounts reach a person — not a ticket queue. Product
                questions, installation questions, order lead times — your
                dealer rep handles all of it directly. Whether you are setting
                up a PPF service for the first time or refining a production
                workflow, Obsidian Shield is in your corner.
              </p>
            </div>
          </div>

          {/* Right — spec highlights & CTA */}
          <div className="flex flex-col gap-6">
            {/* What&apos;s included callout */}
            <div className="bg-obsidian rounded-lg p-8 border border-violet/20">
              <p className="section-label mb-4">What Dealers Get</p>
              <ul className="space-y-3">
                {[
                  "Full catalog access — all three PPF tiers",
                  "Windshield film and detailing chemicals on the same account",
                  "Non-exclusive agreement — keep your current lines",
                  "No annual purchase minimum",
                  "Direct dealer support for product and installation questions",
                  "Early access to new SKUs as the catalog expands",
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

            {/* Tier comparison mini-callout */}
            <div className="bg-obsidian rounded-lg p-8 border border-obsidian-elevated">
              <p className="section-label mb-4">Tier at a Glance</p>
              <div className="space-y-4">
                {[
                  { tier: "02 Carbon", use: "Daily drivers & entry PPF jobs" },
                  { tier: "03 Ceramic", use: "Mid-market with ceramic properties" },
                  { tier: "007 Ultra", use: "Flagship builds, high-volume shops" },
                ].map((row) => (
                  <div key={row.tier} className="flex items-start gap-3">
                    <span className="font-display uppercase tracking-wide text-violet text-sm whitespace-nowrap min-w-[80px]">
                      {row.tier}
                    </span>
                    <span className="text-chrome-dim font-body text-sm leading-snug">
                      {row.use}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      <Section
        id="ppf-faq"
        eyebrow="Common Questions"
        className="bg-obsidian"
      >
        <FaqSection faqs={ppf.faqs} />
      </Section>

      {/* ── DEALER CTA BAND ────────────────────────────────────────── */}
      <section
        id="ppf-dealer-cta"
        className="relative bg-obsidian-surface py-20 md:py-28 overflow-hidden"
        aria-labelledby="ppf-cta-heading"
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
          <p className="section-label mb-4">Ready to Stock PPF?</p>
          <h2
            id="ppf-cta-heading"
            className="chrome-heading text-3xl md:text-4xl lg:text-5xl mb-6"
          >
            Dealers Order at Wholesale
          </h2>
          <p className="text-chrome-dim font-body text-lg leading-relaxed mb-10">
            Obsidian Shield PPF is available exclusively to qualified dealer accounts.
            Non-exclusive agreement. No annual minimum. Apply once — unlock the full
            catalog including windshield film and detailing chemicals.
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
