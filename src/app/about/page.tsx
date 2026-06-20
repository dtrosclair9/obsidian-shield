import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us – Meet OWNER_NAME',
  description:
    'CLIENT_NAME is owned and operated by OWNER_NAME, a OWNER_HOMETOWN native serving CLIENT_CITY and CLIENT_COUNTY. Learn our story.',
  openGraph: {
    title: 'About CLIENT_NAME | CLIENT_CITY, CLIENT_STATE Contractor',
    description: 'Meet OWNER_NAME, founder of CLIENT_NAME. A local craftsman committed to quality.',
    url: 'https://CLIENT_DOMAIN/about',
  },
  alternates: { canonical: 'https://CLIENT_DOMAIN/about' },
}

// TODO: Update with this client's actual core values / selling points
const values = [
  {
    title: 'Value 1',
    description: 'Explain what this value means in practice and why clients care about it.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    title: 'Value 2',
    description: 'Explain what this value means in practice and why clients care about it.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: 'Value 3',
    description: 'Explain what this value means in practice and why clients care about it.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About CLIENT_NAME',
  url: 'https://CLIENT_DOMAIN/about',
  description: 'Learn about CLIENT_NAME and its founder, OWNER_NAME — a OWNER_HOMETOWN native serving CLIENT_CITY and CLIENT_COUNTY.',
  mainEntity: {
    '@type': 'LocalBusiness',
    name: 'CLIENT_NAME',
    founder: {
      '@type': 'Person',
      name: 'OWNER_NAME',
      jobTitle: 'Owner & Contractor',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'CLIENT_CITY',
        addressRegion: 'CLIENT_STATE',
        addressCountry: 'US',
      },
    },
    url: 'https://CLIENT_DOMAIN',
    telephone: 'CLIENT_PHONE_RAW',
  },
}

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ── PAGE HERO ───────────────────────────────────────────── */}
      <section className="bg-primary py-20 text-white text-center" aria-label="About page hero">
        <div className="container-wide">
          <p className="section-label">Our Story</p>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            About CLIENT_NAME
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            A locally owned [trade] company built on hard work, honest relationships, and a genuine love for the craft.
          </p>
        </div>
      </section>

      {/* ── ABOUT OWNER ─────────────────────────────────────────── */}
      <section className="section-padding bg-white" aria-labelledby="owner-heading">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative h-96 lg:h-[520px] rounded-xl overflow-hidden shadow-xl">
              {/* TODO: Replace with owner photo or best project photo */}
              <Image
                src="/images/owner-photo.jpg"
                alt="CLIENT_NAME — quality craftsmanship in CLIENT_CITY, CLIENT_STATE"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent p-6">
                <p className="text-accent font-semibold text-sm uppercase tracking-wider">CLIENT_CITY, CLIENT_STATE</p>
                <p className="text-white font-bold text-xl font-serif">OWNER_NAME, Owner</p>
              </div>
            </div>

            <div>
              <p className="section-label">Meet the Owner</p>
              <h2 id="owner-heading" className="text-3xl md:text-4xl font-bold text-primary mt-2 mb-6">
                OWNER_NAME
              </h2>

              <div className="space-y-4 text-gray-600 leading-relaxed">
                {/* TODO: Replace with owner's actual story — 3–4 paragraphs */}
                <p>
                  OWNER_NAME was raised in <strong className="text-primary">OWNER_HOMETOWN</strong> — a community rooted in hard work and family. From an early age, [he/she] had big ambitions: to build something of [his/her] own and do it the right way.
                </p>
                <p>
                  After years of honing [his/her] skills and earning trust one project at a time, OWNER_NAME founded <strong className="text-primary">CLIENT_NAME</strong> to bring professional-grade craftsmanship to the homeowners of CLIENT_CITY and CLIENT_COUNTY.
                </p>
                <p>
                  [Add personal detail — community involvement, background, what drives them.] When you call CLIENT_NAME, you&apos;re getting OWNER_NAME — someone who treats your home like it&apos;s [his/her] own.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-accent">
                  Work With OWNER_NAME
                </Link>
                <a
                  href="CLIENT_FACEBOOK_URL"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary border-2 border-primary hover:bg-primary hover:text-white font-semibold px-6 py-3 rounded transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Follow on Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ──────────────────────────────────────────────── */}
      <section className="section-padding bg-gray-50" aria-labelledby="values-heading">
        <div className="container-wide">
          <div className="text-center mb-12">
            <p className="section-label">How We Work</p>
            <h2 id="values-heading" className="text-3xl md:text-4xl font-bold text-primary mt-2">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <article key={value.title} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-5">
                  {value.icon}
                </div>
                <h3 className="text-primary font-bold text-xl mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA ────────────────────────────────────────── */}
      <section className="section-padding bg-white" aria-labelledby="service-area-heading">
        <div className="container-wide text-center">
          <p className="section-label">Where We Work</p>
          <h2 id="service-area-heading" className="text-3xl md:text-4xl font-bold text-primary mt-2 mb-6">
            Proudly Serving [Region Name]
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            CLIENT_NAME is based in <strong>CLIENT_CITY, CLIENT_STATE</strong> and serves homeowners throughout CLIENT_COUNTY and surrounding communities.
          </p>
          {/* TODO: Replace with actual cities this client serves */}
          <div className="flex flex-wrap gap-3 justify-center text-sm font-medium">
            {['City 1', 'City 2', 'City 3', 'City 4', 'City 5', 'City 6'].map((city) => (
              <span key={city} className="bg-primary/5 border border-primary/10 text-primary px-4 py-2 rounded-full">
                {city}, CLIENT_STATE
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="bg-primary section-padding text-white text-center" aria-labelledby="about-cta-heading">
        <div className="container-wide">
          <h2 id="about-cta-heading" className="text-3xl md:text-4xl font-bold mb-4">
            Let&apos;s Build Something Together
          </h2>
          <p className="text-gray-300 text-lg max-w-xl mx-auto mb-8">
            Ready to start your next project? Reach out to OWNER_NAME for a free estimate and friendly conversation about your vision.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-accent text-base">
              Get a Free Quote
            </Link>
            <a href="tel:CLIENT_PHONE_RAW" className="btn-outline text-base">
              Call CLIENT_PHONE_DISPLAY
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
