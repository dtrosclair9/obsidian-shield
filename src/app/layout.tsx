import type { Metadata } from 'next'
import { Oswald, Inter } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { organizationSchema } from '@/lib/schema'
import { BASE_URL } from '@/data/site'

const display = Oswald({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Obsidian Shield — Premium PPF & Detailing for Dealers',
    template: '%s | Obsidian Shield',
  },
  description:
    'Obsidian Shield supplies Paint Protection Film, Windshield Protection Film, and professional Detailing Chemicals exclusively to qualified dealers. Non-exclusive, no-minimum dealer agreements.',
  keywords: [
    'paint protection film dealer',
    'PPF distributor',
    'windshield protection film wholesale',
    'detailing chemicals dealer program',
    'Obsidian Shield',
    'auto dealer PPF program',
  ],
  authors: [{ name: 'Obsidian Shield' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'Obsidian Shield',
    title: 'Obsidian Shield — Premium PPF & Detailing for Dealers',
    description:
      'Premium Paint Protection Film, Windshield Film, and Detailing Chemicals for qualified dealers. Non-exclusive. No annual minimum.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Obsidian Shield — Premium PPF & Detailing for Dealers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Obsidian Shield — Premium PPF & Detailing for Dealers',
    description:
      'Premium Paint Protection Film, Windshield Film, and Detailing Chemicals for qualified dealers.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-obsidian text-chrome font-body antialiased">
        <JsonLd data={organizationSchema()} />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
