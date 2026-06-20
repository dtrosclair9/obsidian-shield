import Link from 'next/link'
import { business } from '@/data/site'

const productLinks = [
  { label: 'Paint Protection Film', href: '/products/ppf' },
  { label: 'Windshield Protection Film', href: '/products/windshield-protection-film' },
  { label: 'Detailing Chemicals', href: '/products/detailing' },
]

const companyLinks = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Obsidian University', href: '/obsidian-university' },
  { label: 'Become a Dealer', href: '/become-a-dealer' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-obsidian border-t border-white/5" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">

        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand + tagline */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-block font-display uppercase tracking-tight text-xl text-chrome hover:text-violet transition-colors duration-200 mb-3"
              aria-label="Obsidian Shield — Home"
            >
              Obsidian<span className="text-violet"> Shield</span>
            </Link>
            <p className="text-chrome-dim text-sm leading-relaxed max-w-xs">
              {business.tagline} — premium PPF, windshield film, and detailing chemicals for qualified dealers.
            </p>
            <p className="mt-4 text-chrome-dim text-sm">
              {business.city}, {business.state}
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-violet font-display uppercase tracking-widest text-xs mb-5">
              Products
            </h3>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-chrome-dim hover:text-chrome text-sm transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-violet font-display uppercase tracking-widest text-xs mb-5">
              Company
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-chrome-dim hover:text-chrome text-sm transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-violet font-display uppercase tracking-widest text-xs mb-5">
              Contact
            </h3>
            <address className="not-italic space-y-3">
              <div>
                <a
                  href={`tel:${business.phoneRaw}`}
                  className="flex items-center gap-2 text-chrome-dim hover:text-chrome text-sm transition-colors duration-150"
                >
                  <svg className="w-4 h-4 text-violet shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {business.phoneDisplay}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-center gap-2 text-chrome-dim hover:text-chrome text-sm transition-colors duration-150 break-all"
                >
                  <svg className="w-4 h-4 text-violet shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {business.email}
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-chrome-dim">
          <p>&copy; {year} {business.name}. All rights reserved.</p>
          <nav aria-label="Legal navigation" className="flex items-center gap-4">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-chrome transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
