import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { business, homeFaqs, products, BASE_URL } from "@/data/site";

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export const metadata: Metadata = {
  title: "Non-Exclusive PPF & Detailing Dealer Program",
  description:
    "PPF, windshield film, and detailing chemicals for qualified dealers. Non-exclusive dealer agreement, no annual minimum. One relationship. Three product lines.",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Non-Exclusive PPF & Detailing Dealer Program | Obsidian Shield",
    description:
      "PPF, windshield film, and detailing chemicals for qualified dealers. Non-exclusive dealer agreement, no annual minimum. One relationship. Three product lines.",
    url: BASE_URL,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Obsidian Shield — Premium PPF & Detailing for Dealers",
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Schema — LocalBusiness + WebSite on homepage
// ---------------------------------------------------------------------------

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE_URL}/#business`,
  name: business.name,
  url: BASE_URL,
  telephone: business.phoneRaw,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: business.city,
    addressRegion: business.state,
    addressCountry: "US",
  },
  founder: {
    "@type": "Person",
    "@id": `${BASE_URL}/#founder`,
    name: business.owner,
  },
  employee: [{ "@type": "Person", "@id": `${BASE_URL}/#founder` }],
  description:
    "Obsidian Shield manufactures and distributes Paint Protection Film, Windshield Protection Film, and professional Detailing Chemicals exclusively to qualified dealer accounts across the US.",
  areaServed: "US",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Obsidian Shield Dealer Product Catalog",
  },
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  name: "Obsidian Shield",
  url: BASE_URL,
  publisher: { "@id": `${BASE_URL}/#business` },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Become an Obsidian Shield Dealer",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Apply",
      text: "Contact us through the dealer program page or call (985) 227-2591 to start your application.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Sign the Dealer Agreement",
      text: "Review and sign the $7,500 non-exclusive dealer agreement. No annual minimum. No exclusivity requirement.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Stock and Sell",
      text: "Place your first order and start offering Obsidian Shield PPF, windshield film, and detailing chemicals in your shop.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Product card data
// ---------------------------------------------------------------------------

const productCards = [
  {
    slug: "ppf",
    href: "/products/ppf",
    name: "Paint Protection Film",
    tagline: "Self-healing TPU armor in three tiers",
    intro:
      "02 Carbon, 03 Ceramic, and 007 Ultra cover every job from daily drivers to flagship builds. One stocking relationship. Complete PPF coverage.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 01.75 12c0 6.627 5.373 12 12 12 6.628 0 12-5.373 12-12 0-2.072-.527-4.021-1.456-5.726A11.959 11.959 0 0115.002 2h-.002z" />
      </svg>
    ),
  },
  {
    slug: "windshield-protection-film",
    href: "/products/windshield-protection-film",
    name: "Windshield Protection Film",
    tagline: "Optical clarity that stops rock chips before they spread",
    intro:
      "Crystal-clear film engineered to absorb highway debris before it spiders into costly cracks. High-margin add-on. Pairs with every PPF or detailing sale.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    slug: "detailing",
    href: "/products/detailing",
    name: "Detailing Chemicals",
    tagline: "Professional-grade chemistry built for the shop floor",
    intro:
      "Five products covering every step of the production detail process — foam washing, all-purpose cleaning, degreasing, quick detail, and interior finish.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15a2.25 2.25 0 00.659-1.591V9m0 0l-3.75 5.5M19.8 9H20m-5.55-5.896A24.01 24.01 0 0012 3c-1.25 0-2.469.094-3.659.274" />
      </svg>
    ),
  },
];

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default function HomePage() {
  return (
    <>
      {/* JSON-LD: LocalBusiness + WebSite + HowTo */}
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={webSiteSchema} />
      <JsonLd data={howToSchema} />

      {/* ================================================================
          SECTION 1 — HERO
          ================================================================ */}
      <header
        className="relative min-h-[90vh] lg:min-h-screen flex items-center bg-obsidian overflow-hidden"
        aria-label="Page hero"
      >
        {/* Violet glow radial — always present */}
        <div
          className="absolute inset-0 bg-violet-radial pointer-events-none"
          aria-hidden="true"
        />

        {/* Hero background image — optional asset, rendered when file ships */}
        <Image
          src="/images/hero-home.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-[0.28]"
          sizes="100vw"
          priority
          aria-hidden="true"
        />

        {/* Readability gradient — left-heavy so text on left stays legible */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/70 to-obsidian/30 pointer-events-none"
          aria-hidden="true"
        />
        {/* Bottom fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 container-wide py-24 lg:py-32">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <p className="section-label mb-5 tracking-widest">
              B2B Automotive Protection — Dealer Direct
            </p>

            {/* H1 */}
            <h1 className="chrome-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-none mb-6">
              Power In<br />Every Layer
            </h1>

            {/* Positioning line */}
            <p className="text-chrome-dim text-lg md:text-xl lg:text-2xl leading-relaxed mb-10 max-w-xl font-body">
              Obsidian Shield supplies PPF, windshield film, and professional
              detailing chemicals exclusively to dealer accounts — no exclusivity
              required, no annual minimum.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link href="/become-a-dealer" className="btn-violet text-base lg:text-lg px-8 py-4">
                Become a Dealer
              </Link>
              <Link href="/products" className="btn-outline text-base lg:text-lg px-8 py-4">
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ================================================================
          SECTION 2 — THE WEDGE
          ================================================================ */}
      <section
        id="the-wedge"
        className="bg-obsidian-surface py-16 md:py-20 lg:py-24"
        aria-labelledby="wedge-heading"
      >
        <div className="container-wide">
          <h2 id="wedge-heading" className="sr-only">
            Why dealers choose Obsidian Shield
          </h2>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Non-Exclusive",
                body: "Keep every brand you already carry. Obsidian Shield does not ask you to drop existing lines, sign exclusivity clauses, or choose between us and another supplier. Your supplier relationships are yours.",
              },
              {
                title: "No Annual Minimum",
                body: "Order when your shop needs product. There is no quarterly quota, no annual volume target, and no risk of losing your dealer pricing because business slowed for a month.",
              },
              {
                title: "Own Your Shop",
                body: "One dealer agreement unlocks our full catalog — PPF, windshield film, and detailing chemicals. One relationship. Three revenue streams. Total control over how you sell.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-obsidian-elevated rounded-lg p-8 border border-violet/20 hover:border-violet/50 transition-colors duration-200"
              >
                <h3 className="chrome-heading text-2xl md:text-3xl mb-4">
                  {item.title}
                </h3>
                <p className="text-chrome-dim font-body leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3 — PRODUCT LINES OVERVIEW
          ================================================================ */}
      <Section
        id="products"
        eyebrow="Three Product Lines"
        heading="One Relationship. Complete Coverage."
        className="bg-obsidian"
      >
        <p className="text-chrome-dim font-body text-lg md:text-xl leading-relaxed mb-12 max-w-3xl">
          Obsidian Shield gives your shop a tiered PPF line, a high-margin
          windshield film add-on, and a branded detailing chemical suite — all under
          a single dealer account. Stock what you need. Skip what you don&apos;t.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {productCards.map((card) => (
            <Link
              key={card.slug}
              href={card.href}
              className="group bg-obsidian-surface border border-obsidian-elevated hover:border-violet/50 rounded-lg p-8 flex flex-col transition-colors duration-200"
            >
              {/* Icon */}
              <div className="text-violet mb-5 group-hover:text-violet-glow transition-colors duration-200">
                {card.icon}
              </div>

              {/* Name */}
              <h3 className="chrome-heading text-xl md:text-2xl mb-2">
                {card.name}
              </h3>

              {/* Tagline */}
              <p className="text-violet text-sm font-display uppercase tracking-wide mb-4">
                {card.tagline}
              </p>

              {/* Intro */}
              <p className="text-chrome-dim font-body leading-relaxed text-sm md:text-base flex-1">
                {card.intro}
              </p>

              {/* CTA link */}
              <span className="mt-6 inline-flex items-center gap-2 text-violet font-display uppercase tracking-wide text-sm group-hover:gap-3 transition-all duration-150">
                Learn More
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* ================================================================
          SECTION 4 — WHY OBSIDIAN SHIELD
          ================================================================ */}
      <Section
        id="why-obsidian-shield"
        eyebrow="Why Obsidian Shield"
        heading="Built for the Dealer. Not the Consumer."
        className="bg-obsidian-surface"
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Left column — intro paragraph */}
          <div>
            <p className="text-chrome-dim font-body text-lg leading-relaxed mb-8">
              Most automotive protection brands are built around the end
              consumer. Their marketing, their pricing strategy, their entire
              distribution model — all of it flows toward the retail buyer. The
              dealer is an afterthought.
            </p>
            <p className="text-chrome-dim font-body text-lg leading-relaxed">
              Obsidian Shield inverts that model. We manufacture and distribute
              exclusively through dealer accounts. We do not compete with you at
              the retail counter, and we do not build infrastructure that
              bypasses your shop. Your success is our distribution channel.
            </p>
          </div>

          {/* Right column — 4 H3 value props */}
          <div className="space-y-8">
            <div>
              <h3 className="chrome-heading text-xl mb-3">
                Tiered PPF for Every Job
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                With three PPF tiers — 02 Carbon, 03 Ceramic, and 007 Ultra —
                your installers can quote the right product for every customer
                without sending them to a different supplier. Entry-level jobs
                and high-margin flagship builds both live in your catalog.
              </p>
            </div>

            <div>
              <h3 className="chrome-heading text-xl mb-3">
                Direct Dealer Support
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                When your team has a product question, an installation question,
                or an order to place, you reach a person — not a ticket queue.
                Dealer accounts have direct access to our team for real answers
                in real time.
              </p>
            </div>

            <div>
              <h3 className="chrome-heading text-xl mb-3">
                Branded Chemical Line Drives Repeat Orders
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                Consumables are recurring revenue. Our five-product detailing
                chemical line covers your shop&apos;s core production steps and
                puts a branded product on your shelf that customers ask for by
                name — creating a reorder cycle that film alone can&apos;t build.
              </p>
            </div>

            <div>
              <h3 className="chrome-heading text-xl mb-3">
                Expanding Product Roadmap
              </h3>
              <p className="text-chrome-dim font-body leading-relaxed">
                Obsidian Shield is an active and growing brand. Dealer accounts
                get first access to new products and product line additions as we
                expand. Getting in early means your shop benefits from launch
                pricing and supply priority as the catalog grows.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ================================================================
          SECTION 5 — OBSIDIAN UNIVERSITY TEASER
          ================================================================ */}
      <section
        id="obsidian-university"
        className="relative bg-obsidian py-16 md:py-20 lg:py-24 overflow-hidden"
        aria-labelledby="university-heading"
      >
        {/* Violet glow accent */}
        <div className="absolute inset-0 bg-violet-radial opacity-60 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-4">Obsidian University</p>
            <h2
              id="university-heading"
              className="chrome-heading text-3xl md:text-4xl lg:text-5xl mb-6"
            >
              Knowledge Is Part of the Package
            </h2>
            <p className="text-chrome-dim font-body text-lg md:text-xl leading-relaxed mb-4">
              Obsidian University is our dealer-facing education hub — built to
              get your installers up to speed on PPF and windshield film
              installation, detailing chemical protocols, and best practices for
              building a protection service menu that converts.
            </p>
            <p className="text-chrome-dim font-body text-lg leading-relaxed mb-10">
              Whether your team is setting up a PPF service for the first time or
              refining a production detailing workflow, the University gives your
              team the resources to install with confidence — included with your
              dealer account.
            </p>
            <Link href="/obsidian-university" className="btn-violet px-8 py-4 text-base lg:text-lg">
              Explore the University
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6 — HOW THE DEALER PROGRAM WORKS
          ================================================================ */}
      <Section
        id="dealer-program"
        eyebrow="Dealer Program"
        heading="Three Steps to Your Dealer Account"
        className="bg-obsidian-surface"
      >
        <p className="text-chrome-dim font-body text-lg leading-relaxed mb-12 max-w-2xl">
          Getting set up with Obsidian Shield is straightforward. There is no
          lengthy application process, no waiting period, and no gatekeeping based
          on volume commitments.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Apply",
              body: "Contact us through the dealer program page or call us directly. Tell us about your shop — what you currently install, how your operation is structured, and what product lines you are looking to add. We will answer your questions before you commit to anything.",
            },
            {
              step: "02",
              title: "Sign the Agreement",
              body: "The Obsidian Shield dealer agreement is a $7,500 non-exclusive agreement. It unlocks dealer pricing across our full catalog — PPF, windshield film, and detailing chemicals. No annual purchase minimum. No exclusivity. No obligation to drop your current lines.",
            },
            {
              step: "03",
              title: "Stock and Sell",
              body: "Once your account is active, you can place your first order and start offering Obsidian Shield products in your shop. Your direct dealer rep handles ordering, product questions, and lead times. You focus on installing and selling.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="relative bg-obsidian rounded-lg p-8 border border-obsidian-elevated"
            >
              {/* Step number accent */}
              <div className="text-violet/20 font-display text-7xl font-bold absolute top-4 right-6 select-none leading-none" aria-hidden="true">
                {item.step}
              </div>
              <div className="relative z-10">
                <p className="section-label mb-3">{item.step}</p>
                <h3 className="chrome-heading text-2xl mb-4">{item.title}</h3>
                <p className="text-chrome-dim font-body leading-relaxed">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/become-a-dealer" className="btn-violet px-8 py-4 text-base">
            Start Your Application
          </Link>
        </div>
      </Section>

      {/* ================================================================
          SECTION 7 — HONEST COMPARISON VS. EXCLUSIVITY MODEL
          ================================================================ */}
      <Section
        id="comparison"
        eyebrow="Know the Difference"
        heading="The Exclusivity Model vs. the Obsidian Shield Model"
        className="bg-obsidian"
      >
        <p className="text-chrome-dim font-body text-lg leading-relaxed mb-10 max-w-3xl">
          Not all dealer programs are structured the same way. Many suppliers in
          the PPF and protective film space build their programs around exclusivity
          — requiring dealers to carry only their brand, commit to annual purchase
          minimums, or both. Here is how that model compares to ours.
        </p>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Exclusivity model — what others do */}
          <div className="bg-obsidian-surface rounded-lg p-8 border border-obsidian-elevated">
            <h3 className="font-display uppercase tracking-wide text-chrome-dim text-xl mb-6 border-b border-obsidian-elevated pb-4">
              The Exclusivity Model
            </h3>
            <ul className="space-y-4">
              {[
                "Requires you to carry only that brand's film — competitors' products must leave your shelf.",
                "Ties dealer pricing to annual volume minimums. Miss the target, lose the tier.",
                "Locks you into a single supplier for your core revenue category.",
                "Penalizes growth in other product lines because they compete with the required brand focus.",
                "Restricts your ability to adapt if a better product or a better deal becomes available.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-chrome-dim font-body leading-relaxed">
                  <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-obsidian-elevated flex items-center justify-center" aria-hidden="true">
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} className="w-3 h-3 text-chrome-dim/40">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3L3 9M3 3l6 6" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Obsidian Shield model */}
          <div className="bg-obsidian-surface rounded-lg p-8 border border-violet/30">
            <h3 className="chrome-heading text-xl mb-6 border-b border-violet/20 pb-4">
              The Obsidian Shield Model
            </h3>
            <ul className="space-y-4">
              {[
                "Non-exclusive — carry Obsidian Shield alongside any brands you already stock.",
                "No annual purchase minimum attached to your dealer agreement or pricing.",
                "One agreement covers three product categories: PPF, windshield film, and detailing chemicals.",
                "You control your shop's product mix. Add what fits. Skip what doesn't.",
                "Direct dealer support from a team that succeeds when you succeed.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-chrome font-body leading-relaxed">
                  <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-violet/20 flex items-center justify-center" aria-hidden="true">
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-3 h-3 text-violet">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 text-chrome-dim font-body text-base leading-relaxed max-w-3xl">
          We are not the right fit for every shop — and we will tell you that
          upfront. If you want a single-brand system with co-op marketing support
          and national advertising, an exclusive arrangement with a large
          incumbent brand may suit you better. If you want flexibility, direct
          support, and a product line that fits into your existing business
          without forcing a restructure, that is what we built.
        </p>
      </Section>

      {/* ================================================================
          SECTION 8 — FAQ
          ================================================================ */}
      <Section
        id="faq"
        eyebrow="Common Questions"
        className="bg-obsidian-surface"
      >
        <FaqSection faqs={homeFaqs} />
      </Section>

      {/* ================================================================
          SECTION 9 — FINAL DEALER CTA BAND
          ================================================================ */}
      <section
        id="dealer-cta"
        className="relative bg-obsidian py-20 md:py-28 lg:py-32 overflow-hidden"
        aria-labelledby="cta-heading"
      >
        {/* Strong violet glow for visual weight */}
        <div className="absolute inset-0 bg-violet-radial opacity-80 pointer-events-none" aria-hidden="true" />
        {/* Border top accent */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet to-transparent pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 container-wide text-center max-w-3xl mx-auto">
          <p className="section-label mb-4">Ready to Apply?</p>
          <h2
            id="cta-heading"
            className="chrome-heading text-4xl md:text-5xl lg:text-6xl mb-6"
          >
            There Is No Competition
          </h2>
          <p className="text-chrome-dim font-body text-lg md:text-xl leading-relaxed mb-10">
            Obsidian Shield is built for shops that want more from their supplier
            relationships — more product depth, more flexibility, more direct
            support. If that describes your operation, let&apos;s talk.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/become-a-dealer" className="btn-violet text-base lg:text-lg px-10 py-4">
              Become a Dealer
            </Link>
            <a
              href={`tel:${business.phoneRaw}`}
              className="btn-outline text-base lg:text-lg px-10 py-4"
            >
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
