import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "@/components/ContactForm";
import { business, BASE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Obsidian Shield — Dealer Inquiries, Baton Rouge LA",
  description:
    "Contact Obsidian Shield to ask about dealer pricing, the non-exclusive dealer agreement, or any of our products. Call (985) 227-2591 or send a message.",
  alternates: { canonical: `${BASE_URL}/contact` },
  openGraph: {
    title: "Contact Obsidian Shield | Baton Rouge, LA",
    description:
      "Reach out to discuss the Obsidian Shield dealer program — PPF, windshield film, and detailing chemicals. Call (985) 227-2591 or send a message.",
    url: `${BASE_URL}/contact`,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Obsidian Shield",
  url: `${BASE_URL}/contact`,
  description:
    "Contact page for Obsidian Shield — dealer inquiries for PPF, windshield film, and detailing chemicals in Baton Rouge, LA.",
  mainEntity: {
    "@type": "Organization",
    name: business.name,
    telephone: business.phoneRaw,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressRegion: business.state,
      addressCountry: "US",
    },
    url: BASE_URL,
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactSchema} />

      <PageHero
        title="Contact Us"
        subtitle="Dealer inquiries, product questions, and program details — we are happy to talk."
        crumbs={[
          { name: "Home", url: `${BASE_URL}/` },
          { name: "Contact", url: `${BASE_URL}/contact` },
        ]}
      />

      {/* ── CONTACT GRID ─────────────────────────────────────────── */}
      <Section id="contact-main" className="bg-obsidian">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left column — contact info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <p className="section-label mb-3">Reach Out Directly</p>
              <h2 className="chrome-heading text-2xl md:text-3xl mb-6">
                Let&apos;s talk.
              </h2>
              <p className="text-chrome-dim leading-relaxed">
                Whether you are an established shop evaluating a new product
                line, a new shop looking to build your PPF offering, or just
                have questions about how the dealer agreement works — reach out
                and we will give you straight answers.
              </p>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-violet/10 flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5 text-violet"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-chrome-dim text-xs uppercase tracking-widest font-display mb-1">
                  Phone
                </p>
                <a
                  href={`tel:${business.phoneRaw}`}
                  className="text-chrome hover:text-violet transition-colors font-display font-bold text-lg"
                >
                  {business.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-violet/10 flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5 text-violet"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-chrome-dim text-xs uppercase tracking-widest font-display mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${business.email}`}
                  className="text-chrome hover:text-violet transition-colors break-all"
                >
                  {business.email}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-violet/10 flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5 text-violet"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-chrome-dim text-xs uppercase tracking-widest font-display mb-1">
                  Based In
                </p>
                <p className="text-chrome font-medium">
                  {business.city}, {business.state}
                </p>
              </div>
            </div>

            {/* Callout */}
            <div className="bg-obsidian-elevated rounded-xl p-6 border border-violet/20">
              <p className="text-chrome font-display font-bold text-base mb-2">
                Dealer Program
              </p>
              <p className="text-chrome-dim text-sm leading-relaxed">
                Our non-exclusive dealer agreement is $7,500 with no annual
                purchase minimum. You keep your existing product lines and
                order when your shop needs stock. Reach out to discuss whether
                it is the right fit for your operation.
              </p>
            </div>
          </div>

          {/* Right column — contact form */}
          <div className="lg:col-span-3">
            <p className="section-label mb-3">Send a Message</p>
            <h2 className="chrome-heading text-2xl md:text-3xl mb-8">
              Get in touch.
            </h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
