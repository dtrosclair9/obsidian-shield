'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

// TODO: Replace with actual project photos and categories for this client
const photos = [
  {
    src: '/images/photo-1.jpg',
    alt: 'PROJECT DESCRIPTION by CLIENT_NAME in CLIENT_CITY, CLIENT_STATE',
    category: 'Category 1',
    title: 'Project Title 1',
  },
  {
    src: '/images/photo-2.jpg',
    alt: 'PROJECT DESCRIPTION by CLIENT_NAME in CLIENT_CITY, CLIENT_STATE',
    category: 'Category 1',
    title: 'Project Title 2',
  },
  {
    src: '/images/photo-3.jpg',
    alt: 'PROJECT DESCRIPTION by CLIENT_NAME in CLIENT_CITY, CLIENT_STATE',
    category: 'Category 2',
    title: 'Project Title 3',
  },
  {
    src: '/images/photo-4.jpg',
    alt: 'PROJECT DESCRIPTION by CLIENT_NAME in CLIENT_CITY, CLIENT_STATE',
    category: 'Category 2',
    title: 'Project Title 4',
  },
  {
    src: '/images/photo-5.jpg',
    alt: 'PROJECT DESCRIPTION by CLIENT_NAME in CLIENT_CITY, CLIENT_STATE',
    category: 'Category 3',
    title: 'Project Title 5',
  },
  {
    src: '/images/photo-6.jpg',
    alt: 'PROJECT DESCRIPTION by CLIENT_NAME in CLIENT_CITY, CLIENT_STATE',
    category: 'Category 3',
    title: 'Project Title 6',
  },
]

// TODO: Update categories to match the actual photo groupings above
const categories = ['All', 'Category 1', 'Category 2', 'Category 3']

export default function GalleryPage() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? photos : photos.filter((p) => p.category === active)

  return (
    <>
      {/* ── PAGE HERO ───────────────────────────────────────────── */}
      <section className="bg-primary py-20 text-white text-center" aria-label="Gallery page hero">
        <div className="container-wide">
          <p className="section-label">Our Portfolio</p>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Project Gallery</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Browse completed projects from real CLIENT_CITY homeowners. Every photo is a project we&apos;re proud to stand behind.
          </p>
        </div>
      </section>

      {/* ── FILTER & GRID ───────────────────────────────────────── */}
      <section className="section-padding bg-white" aria-labelledby="gallery-grid-heading">
        <div className="container-wide">
          <div className="flex flex-wrap gap-2 justify-center mb-10" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  active === cat ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <h2 id="gallery-grid-heading" className="sr-only">
            Project photos {active !== 'All' ? `– ${active}` : ''}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((photo) => (
              <figure
                key={photo.src}
                className="relative group overflow-hidden rounded-xl shadow-sm border border-gray-100"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/50 transition-colors duration-300" />
                </div>
                <figcaption className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-primary/80 to-transparent">
                  <span className="inline-block text-accent text-xs font-semibold uppercase tracking-wider mb-0.5">
                    {photo.category}
                  </span>
                  <p className="text-white text-sm font-semibold font-serif">{photo.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-16">No photos in this category yet.</p>
          )}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="bg-gray-50 section-padding text-center border-t border-gray-200" aria-labelledby="gallery-cta-heading">
        <div className="container-wide">
          <h2 id="gallery-cta-heading" className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto mb-8">
            Your home could be the next project in this gallery. Contact CLIENT_NAME for a free estimate today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-accent text-base">
              Get a Free Quote
            </Link>
            <a href="tel:CLIENT_PHONE_RAW" className="inline-flex items-center gap-2 text-primary border-2 border-primary hover:bg-primary hover:text-white font-semibold px-6 py-3 rounded transition-colors duration-200 text-base">
              Call CLIENT_PHONE_DISPLAY
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
