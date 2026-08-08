import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: {
    default: 'CivilWire News - Family Law Information & Education',
    template: '%s | CivilWire News'
  },
  description: 'CivilWire News provides informational and educational content about family law, divorce, custody, and civil matters. Get perspectives from both sides.',
  keywords: ['family law', 'divorce', 'custody', 'legal information', 'his side', 'her side', 'attorney directory'],
  authors: [{ name: 'CivilWire News' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://civilwire.news',
    siteName: 'CivilWire News',
    title: 'CivilWire News - Family Law Information & Education',
    description: 'Get informed about family law matters with perspectives from both sides.',
    images: ['/images/civilwirenews_banner.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CivilWire News',
    description: 'Family Law Information & Education',
    images: ['/images/civilwirenews_banner.jpg'],
  },
  icons: {
    icon: '/images/civilwirenews_logo.png',
    apple: '/images/civilwirenews_logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A1628',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
