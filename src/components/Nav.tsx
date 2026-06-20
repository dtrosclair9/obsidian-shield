'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { business } from '@/data/site'

const productsDropdown = [
  { label: 'Paint Protection Film', href: '/products/ppf' },
  { label: 'Windshield Protection Film', href: '/products/windshield-protection-film' },
  { label: 'Detailing Chemicals', href: '/products/detailing' },
  { label: 'Obsidian University', href: '/obsidian-university' },
  { label: 'Become a Dealer', href: '/become-a-dealer' },
]

const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
    setProductsOpen(false)
  }, [pathname])

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close products dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false)
      }
    }
    if (productsOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [productsOpen])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isProductsActive = pathname.startsWith('/products') ||
    pathname === '/obsidian-university' ||
    pathname === '/become-a-dealer'

  const linkBase = 'text-sm font-display uppercase tracking-wide transition-colors duration-200'
  const linkActive = 'text-violet'
  const linkIdle = 'text-chrome-dim hover:text-chrome'

  return (
    <>
      {/* ── HEADER ───────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-obsidian/95 border-b border-white/5 transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_4px_24px_rgba(168,85,247,0.08)]' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo / Brand */}
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0 group"
              aria-label="Obsidian Shield — Home"
            >
              <span className="font-display uppercase tracking-tight text-lg lg:text-xl text-chrome group-hover:text-violet transition-colors duration-200">
                Obsidian<span className="text-violet"> Shield</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden lg:flex items-center gap-6 xl:gap-8"
              aria-label="Main navigation"
            >
              <Link
                href="/"
                className={`${linkBase} ${pathname === '/' ? linkActive : linkIdle}`}
              >
                Home
              </Link>

              {/* Products dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProductsOpen((o) => !o)}
                  aria-expanded={productsOpen}
                  aria-haspopup="true"
                  className={`${linkBase} ${isProductsActive ? linkActive : linkIdle} flex items-center gap-1`}
                >
                  Products
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {productsOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-60 bg-obsidian-surface border border-violet/20 rounded-lg shadow-xl shadow-obsidian overflow-hidden"
                    role="menu"
                  >
                    {productsDropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setProductsOpen(false)}
                        className={`block px-4 py-3 text-sm font-display uppercase tracking-wide border-b border-white/5 last:border-b-0 transition-colors duration-150 ${
                          pathname === item.href
                            ? 'bg-violet/10 text-violet'
                            : 'text-chrome-dim hover:bg-violet/5 hover:text-chrome'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/about"
                className={`${linkBase} ${pathname === '/about' ? linkActive : linkIdle}`}
              >
                About
              </Link>

              <Link
                href="/contact"
                className={`${linkBase} ${pathname === '/contact' ? linkActive : linkIdle}`}
              >
                Contact
              </Link>

              {/* Phone CTA */}
              <a
                href={`tel:${business.phoneRaw}`}
                className="ml-2 bg-violet hover:bg-violet-deep text-white font-display uppercase tracking-wide text-sm px-5 py-2.5 rounded transition-colors duration-200 shrink-0"
                aria-label={`Call Obsidian Shield at ${business.phoneDisplay}`}
              >
                {business.phoneDisplay}
              </a>
            </nav>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 text-chrome-dim hover:text-chrome transition-colors"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Spacer so page content doesn't hide under fixed header */}
      <div className="h-16 lg:h-20" aria-hidden="true" />

      {/* ── MOBILE DRAWER ────────────────────────────────────────── */}
      {/*
        CRITICAL: No backdrop-blur/backdrop-filter on this fixed element or any
        fixed ancestor. backdrop-filter creates a new containing block, which
        collapses fixed children to height 0 and makes the menu invisible.
        Use solid bg-obsidian instead.
      */}
      {menuOpen && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-label="Mobile navigation menu"
          aria-modal="true"
          className="lg:hidden fixed inset-0 z-40 flex flex-col"
          style={{ top: '4rem' /* matches h-16 header */ }}
        >
          {/* Solid background — no backdrop-filter */}
          <div className="flex-1 bg-obsidian overflow-y-auto">
            <nav
              className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-1"
              aria-label="Mobile main navigation"
            >
              <Link
                href="/"
                className={`px-3 py-3 rounded text-sm font-display uppercase tracking-wide transition-colors ${
                  pathname === '/' ? 'text-violet bg-violet/10' : 'text-chrome-dim hover:text-chrome hover:bg-white/5'
                }`}
              >
                Home
              </Link>

              {/* Products — expandable sub-section */}
              <div>
                <button
                  onClick={() => setProductsOpen((o) => !o)}
                  className={`w-full flex items-center justify-between px-3 py-3 rounded text-sm font-display uppercase tracking-wide transition-colors ${
                    isProductsActive ? 'text-violet bg-violet/10' : 'text-chrome-dim hover:text-chrome hover:bg-white/5'
                  }`}
                >
                  Products
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {productsOpen && (
                  <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l border-violet/20 pl-3">
                    {productsDropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`px-3 py-2.5 rounded text-sm font-display uppercase tracking-wide transition-colors ${
                          pathname === item.href
                            ? 'text-violet bg-violet/10'
                            : 'text-chrome-dim hover:text-chrome hover:bg-white/5'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/about"
                className={`px-3 py-3 rounded text-sm font-display uppercase tracking-wide transition-colors ${
                  pathname === '/about' ? 'text-violet bg-violet/10' : 'text-chrome-dim hover:text-chrome hover:bg-white/5'
                }`}
              >
                About
              </Link>

              <Link
                href="/contact"
                className={`px-3 py-3 rounded text-sm font-display uppercase tracking-wide transition-colors ${
                  pathname === '/contact' ? 'text-violet bg-violet/10' : 'text-chrome-dim hover:text-chrome hover:bg-white/5'
                }`}
              >
                Contact
              </Link>

              {/* Phone CTA */}
              <div className="mt-4 pt-4 border-t border-white/5">
                <a
                  href={`tel:${business.phoneRaw}`}
                  className="block w-full text-center bg-violet hover:bg-violet-deep text-white font-display uppercase tracking-wide text-sm px-5 py-3.5 rounded transition-colors duration-200"
                  aria-label={`Call Obsidian Shield at ${business.phoneDisplay}`}
                >
                  {business.phoneDisplay}
                </a>
              </div>
            </nav>
          </div>

          {/* Tap-outside overlay to close */}
          <button
            className="fixed inset-0 z-[-1] bg-obsidian/60 cursor-default"
            aria-hidden="true"
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
          />
        </div>
      )}
    </>
  )
}
