import type { Metadata } from 'next'
import { Oswald, Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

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
  metadataBase: new URL('https://obsidianshield.com'),
  title: {
    default: 'Obsidian Shield | Window Tinting in CLIENT_CITY, CLIENT_STATE',
    template: '%s | Obsidian Shield',
  },
  description:
    'Obsidian Shield offers professional window tinting, paint protection film, and ceramic coating services. Serving CLIENT_CITY and surrounding areas.',
  keywords: [
    'window tinting CLIENT_CITY',
    'paint protection film CLIENT_CITY',
    'ceramic coating CLIENT_CITY',
    'Obsidian Shield',
  ],
  authors: [{ name: 'Obsidian Shield' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://obsidianshield.com',
    siteName: 'Obsidian Shield',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Obsidian Shield – Professional Window Tinting & Paint Protection',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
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
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
