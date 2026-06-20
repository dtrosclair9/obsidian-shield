import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import { business, BASE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "About Obsidian Shield — B2B Automotive Protection Brand",
  description:
    "Obsidian Shield is a dealer-exclusive automotive protection brand founded by Dax Normand in Baton Rouge, LA. PPF, windshield film, and detailing chemicals built for serious shops.",
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    title: "About Obsidian Shield | Baton Rouge, LA",
    description:
      "Founded by Dax Normand in Baton Rouge, Obsidian Shield is a dealer-only brand delivering PPF, windshield film, and detailing chemicals to professional automotive shops.",
    url: `${BASE_URL}/about`,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Obsidian Shield",
  url: `${BASE_URL}/about`,
  description:
    "Obsidian Shield is a B2B automotive protection brand — dealer-exclusive PPF, windshield film, and detailing chemicals — founded by Dax Normand in Baton Rouge, Louisiana.",
  mainEntity: {
    "@type": "Organization",
    name: business.name,
    url: BASE_URL,
    founder: {
      "@type": "Person",
      name: business.owner,
      jobTitle: "Founder",
      address: {
        "@type": "PostalAddress",
        addressLocality: business.city,
        addressRegion: business.state,
        addressCountry: "US",
      },
    },
    telephone: business.phoneRaw,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressRegion: business.state,
      addressCountry: "US",
    },
  },
};

const pillars = [
  {
    id: "pillar-product",
    eyebrow: "The Product",
    heading: "Built to perform, not just to brand.",
    body: "Every Obsidian Shield SKU — from the 007 Ultra PPF to the Hyper Foam wash soap — was developed with the production shop floor in mind. That means reliable results, consistent quality batch to batch, and formulations your installers can trust on a customer's flagship build. We do not private-label whatever is cheapest and put our name on it.",
    icon: (
      <svg
        className="w-8 h-8 text-violet"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    id: "pillar-dealer",
    eyebrow: "The Model",
    heading: "Dealer-first. No minimums. No exclusivity.",
    body: "Obsidian Shield sells only to qualified dealers — we do not sell direct to consumers. Our agreement is non-exclusive ($7,500), and there is no annual purchase minimum to maintain your pricing. You keep your current lines, add ours, and order when your shop needs product. That is the model we chose because it is the one that makes sense for serious shops.",
    icon: (
      <svg
        className="w-8 h-8 text-violet"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    id: "pillar-catalog",
    eyebrow: "The Catalog",
    heading: "One relationship. Three product lines.",
    body: "PPF in three tiers, windshield protection film, and a five-SKU detailing chemical line. A dealer account covers your shop's full exterior protection stack from a single supplier. That reduces your procurement overhead and gives your customers a consistent Obsidian Shield brand experience across every product category.",
    icon: (
      <svg
        className="w-8 h-8 text-violet"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutSchema} />

      <PageHero
        title="About Obsidian Shield"
        subtitle="A dealer-exclusive automotive protection brand — built in Baton Rouge, distributed nationally."
        crumbs={[
          { name: "Home", url: `${BASE_URL}/` },
          { name: "About", url: `${BASE_URL}/about` },
        ]}
      />

      {/* ── BRAND STORY ──────────────────────────────────────────── */}
      <Section
        id="brand-story"
        eyebrow="Our Story"
        heading="There is no competition."
        className="bg-obsidian-surface"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="space-y-5 text-chrome-dim leading-relaxed text-base md:text-lg">
            <p>
              Obsidian Shield started from a simple observation: the automotive
              protection category had plenty of brands, but very few built
              specifically for the dealer. Most brands structure their programs
              around end-consumer marketing, leaving the shops that actually do
              the installations to fight for margin and navigate complicated
              exclusivity agreements.
            </p>
            <p>
              Obsidian Shield was built to flip that. Every decision — the
              non-exclusive dealer agreement, the no-minimum ordering structure,
              the three-tier PPF lineup, the full detailing chemical line — was
              made with the dealer as the primary customer. When we say there is
              no competition, we mean that in the market we are actually
              serving: a product brand designed from the ground up around what
              professional installers and dealer shops actually need.
            </p>
            <p>
              The brand is headquartered in{" "}
              <strong className="text-chrome">{business.city}, {business.state}</strong>{" "}
              and was founded by{" "}
              <strong className="text-chrome">{business.owner}</strong>. Our
              dealer network is active in the region and expanding — reach out
              if you want to discuss what carrying the line looks like for your
              specific operation.
            </p>
          </div>

          <div className="bg-obsidian-elevated rounded-xl p-8 border border-violet/20 space-y-6">
            <p className="section-label">The numbers</p>
            <ul className="space-y-5">
              {[
                { stat: "3 tiers", label: "of PPF — from daily drivers to flagship builds" },
                { stat: "5 SKUs", label: "in the detailing chemical line, covering the full shop workflow" },
                { stat: "$7,500", label: "non-exclusive dealer agreement, no annual purchase minimum" },
                { stat: "Non-exclusive", label: "keep your current lines alongside ours" },
              ].map(({ stat, label }) => (
                <li key={stat} className="flex items-start gap-4">
                  <span className="text-violet font-display font-bold text-xl shrink-0 leading-tight">
                    {stat}
                  </span>
                  <span className="text-chrome-dim text-sm leading-snug">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── BRAND PILLARS ────────────────────────────────────────── */}
      <Section id="brand-pillars" eyebrow="What We Stand For" heading="How Obsidian Shield is built." className="bg-obsidian">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="bg-obsidian-elevated rounded-xl p-8 border border-white/5"
            >
              <div className="mb-5 w-14 h-14 rounded-lg bg-violet/10 flex items-center justify-center">
                {pillar.icon}
              </div>
              <p className="section-label mb-2">{pillar.eyebrow}</p>
              <h3 className="text-chrome font-display font-bold text-lg mb-4 leading-snug">
                {pillar.heading}
              </h3>
              <p className="text-chrome-dim text-sm leading-relaxed">{pillar.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* ── NON-EXCLUSIVE PHILOSOPHY ─────────────────────────────── */}
      <Section id="dealer-philosophy" eyebrow="Dealer Philosophy" heading="Your business stays yours." className="bg-obsidian-surface">
        <div className="max-w-3xl space-y-6 text-chrome-dim leading-relaxed text-base md:text-lg">
          <p>
            Many product brands in the protection film category push for
            exclusivity — they want to be your only PPF line, or they attach
            purchase minimums that create financial pressure on your
            operation. We chose a different approach.
          </p>
          <p>
            The Obsidian Shield dealer agreement is non-exclusive. You can
            carry any other PPF brand, any other chemical line, any other
            product alongside ours. You order when your shop needs product,
            not on a schedule we set. The $7,500 agreement establishes your
            dealer account and unlocks dealer pricing — there is no annual
            minimum attached to it.
          </p>
          <p>
            We made this choice because we believe the products will earn their
            place in your lineup on their own merits. If a dealer has to be
            locked in to keep carrying a brand, that is a signal the brand
            is not confident in what it makes. We are.
          </p>
        </div>
      </Section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <Section id="about-cta" className="bg-violet/10 border-t border-violet/20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="section-label mb-4">Get Started</p>
          <h2 className="chrome-heading text-3xl md:text-4xl lg:text-5xl mb-6">
            Ready to carry the line?
          </h2>
          <p className="text-chrome-dim text-lg mb-8 leading-relaxed">
            Reach out to discuss the dealer program, ask product questions, or
            get a first order started. We are based in{" "}
            {business.city}, {business.state} and happy to talk through what
            the agreement looks like for your operation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-violet">
              Contact Us
            </Link>
            <Link href="/become-a-dealer" className="btn-outline">
              Dealer Program
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
