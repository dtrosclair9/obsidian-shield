import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: '[Trade] Services in CLIENT_CITY, CLIENT_STATE',
  description:
    'Expert [trade] services in CLIENT_CITY, CLIENT_STATE. [Service 1], [Service 2], [Service 3] & more. Serving CLIENT_COUNTY.',
  openGraph: {
    title: '[Trade] Services in CLIENT_CITY, CLIENT_STATE | CLIENT_NAME',
    description: '[Service 1], [Service 2], [Service 3] & more. Serving CLIENT_CITY and CLIENT_COUNTY.',
    url: 'https://CLIENT_DOMAIN/services',
  },
  alternates: { canonical: 'https://CLIENT_DOMAIN/services' },
}

// TODO: Replace all entries with this client's actual services
// Each service needs: id (for anchor), title, tagline, description, highlights[], image, imageAlt
const services = [
  {
    id: 'service-1',
    title: 'Service 1',
    tagline: 'Short tagline that sells the service.',
    description:
      'Full paragraph description of this service. What do you do, how do you do it, why are you good at it? What materials or methods do you use? Write 3–5 sentences.',
    highlights: [
      'Highlight point 1',
      'Highlight point 2',
      'Highlight point 3',
      'Highlight point 4',
      'Highlight point 5',
      'Highlight point 6',
    ],
    image: '/images/service-1.jpg',
    imageAlt: 'SERVICE DESCRIPTION by CLIENT_NAME in CLIENT_CITY, CLIENT_STATE',
  },
  {
    id: 'service-2',
    title: 'Service 2',
    tagline: 'Short tagline that sells the service.',
    description:
      'Full paragraph description of this service. What do you do, how do you do it, why are you good at it? Write 3–5 sentences.',
    highlights: [
      'Highlight point 1',
      'Highlight point 2',
      'Highlight point 3',
      'Highlight point 4',
      'Highlight point 5',
      'Highlight point 6',
    ],
    image: '/images/service-2.jpg',
    imageAlt: 'SERVICE DESCRIPTION by CLIENT_NAME in CLIENT_CITY, CLIENT_STATE',
  },
  {
    id: 'service-3',
    title: 'Service 3',
    tagline: 'Short tagline that sells the service.',
    description:
      'Full paragraph description of this service. What do you do, how do you do it, why are you good at it? Write 3–5 sentences.',
    highlights: [
      'Highlight point 1',
      'Highlight point 2',
      'Highlight point 3',
      'Highlight point 4',
    ],
    image: '/images/service-3.jpg',
    imageAlt: 'SERVICE DESCRIPTION by CLIENT_NAME in CLIENT_CITY, CLIENT_STATE',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '[Trade] Services – CLIENT_NAME',
  description: '[Trade] services offered by CLIENT_NAME in CLIENT_CITY, CLIENT_STATE',
  url: 'https://CLIENT_DOMAIN/services',
  itemListElement: services.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.title,
      description: s.description,
      provider: {
        '@type': 'LocalBusiness',
        name: 'CLIENT_NAME',
        url: 'https://CLIENT_DOMAIN',
      },
      areaServed: { '@type': 'AdministrativeArea', name: 'CLIENT_COUNTY' },
      url: `https://CLIENT_DOMAIN/services#${s.id}`,
    },
  })),
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ── PAGE HERO ───────────────────────────────────────────── */}
      <section className="bg-primary py-20 text-white text-center" aria-label="Services page hero">
        <div className="container-wide">
          <p className="section-label">CLIENT_NAME</p>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            [Trade] Services in CLIENT_CITY, CLIENT_STATE
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            From [service 1] to [service 2] — quality craftsmanship across every service we offer.
          </p>
        </div>
      </section>

      {/* ── SERVICE ANCHOR NAV ──────────────────────────────────── */}
      <nav
        className="bg-white border-b border-gray-200 sticky top-20 z-40 shadow-sm"
        aria-label="Jump to service section"
      >
        <div className="container-wide overflow-x-auto">
          <ul className="flex gap-1 py-3 text-sm font-medium whitespace-nowrap">
            {services.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="px-3 py-1.5 rounded text-gray-600 hover:text-primary hover:bg-gray-100 transition-colors"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ── SERVICES ────────────────────────────────────────────── */}
      <div className="bg-white">
        {services.map((service, i) => (
          <section
            key={service.id}
            id={service.id}
            className={`section-padding ${i % 2 !== 0 ? 'bg-gray-50' : 'bg-white'}`}
            aria-labelledby={`service-${service.id}-heading`}
          >
            <div className="container-wide">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={`relative h-72 md:h-96 rounded-xl overflow-hidden shadow-lg ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                  <p className="section-label">{service.tagline}</p>
                  <h2 id={`service-${service.id}-heading`} className="text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                        <svg className="w-4 h-4 text-accent mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact" className="btn-accent">
                    Get a Free Quote
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* ── CTA BANNER ──────────────────────────────────────────── */}
      <section className="bg-primary section-padding text-white text-center" aria-labelledby="services-cta-heading">
        <div className="container-wide">
          <h2 id="services-cta-heading" className="text-3xl md:text-4xl font-bold mb-4">
            Not Sure Where to Start?
          </h2>
          <p className="text-gray-300 text-lg max-w-xl mx-auto mb-8">
            Contact CLIENT_NAME for a free walkthrough and estimate. We&apos;ll help you prioritize and plan.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-accent text-base">
              Schedule a Free Estimate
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
