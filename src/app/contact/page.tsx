import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us – Free Estimate in CLIENT_CITY, CLIENT_STATE',
  description:
    'Contact CLIENT_NAME for a free, no-obligation estimate in CLIENT_CITY, CLIENT_STATE. Call CLIENT_PHONE_DISPLAY or send us a message. Serving CLIENT_COUNTY.',
  openGraph: {
    title: 'Contact CLIENT_NAME | CLIENT_CITY, CLIENT_STATE',
    description: 'Get a free estimate from CLIENT_NAME. Call CLIENT_PHONE_DISPLAY or fill out our contact form.',
    url: 'https://CLIENT_DOMAIN/contact',
  },
  alternates: { canonical: 'https://CLIENT_DOMAIN/contact' },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact CLIENT_NAME',
  url: 'https://CLIENT_DOMAIN/contact',
  description: 'Contact page for CLIENT_NAME in CLIENT_CITY, CLIENT_STATE. Request a free estimate.',
  mainEntity: {
    '@type': 'LocalBusiness',
    name: 'CLIENT_NAME',
    telephone: 'CLIENT_PHONE_RAW',
    email: 'CLIENT_EMAIL',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'CLIENT_CITY',
      addressRegion: 'CLIENT_STATE',
      addressCountry: 'US',
    },
    sameAs: ['CLIENT_FACEBOOK_URL'],
  },
}

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ── PAGE HERO ───────────────────────────────────────────── */}
      <section className="bg-primary py-20 text-white text-center" aria-label="Contact page hero">
        <div className="container-wide">
          <p className="section-label">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Contact CLIENT_NAME
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Ready to start your project? Reach out for a free, no-obligation estimate. OWNER_NAME will get back to you promptly.
          </p>
        </div>
      </section>

      {/* ── CONTACT GRID ────────────────────────────────────────── */}
      <section className="section-padding bg-white" aria-labelledby="contact-form-heading">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 id="contact-info-heading" className="text-2xl md:text-3xl font-bold text-primary mb-6">
                Reach Out Directly
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">Phone</p>
                    <a href="tel:CLIENT_PHONE_RAW" className="text-gray-600 hover:text-accent transition-colors text-lg font-medium">
                      CLIENT_PHONE_DISPLAY
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">Email</p>
                    <a href="mailto:CLIENT_EMAIL" className="text-gray-600 hover:text-accent transition-colors break-all">
                      CLIENT_EMAIL
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">Location</p>
                    <p className="text-gray-600">CLIENT_CITY, CLIENT_STATE</p>
                    <p className="text-gray-500 text-sm">Serving CLIENT_COUNTY &amp; surrounding areas</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">Facebook</p>
                    <a
                      href="CLIENT_FACEBOOK_URL"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-accent transition-colors"
                    >
                      CLIENT_NAME
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h3 className="font-bold text-primary text-base mb-2">Free Estimates</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We offer free, no-obligation estimates on all projects. OWNER_NAME will walk through your space, understand your vision, and give you an honest price — no pressure.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 id="contact-form-heading" className="text-2xl md:text-3xl font-bold text-primary mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
