import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { MobileBookingCTA } from '@/components/mobile-booking-cta'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: {
    default: 'AutoLavage | Lavage Auto à Domicile - Nador',
    template: '%s | AutoLavage'
  },
  description: 'Service de lavage automobile professionnel à domicile à Nador, Al Aroui, Zghanghan et Selouane. Simple, rapide et écologique.',
  keywords: ['lavage auto', 'lavage domicile', 'car wash', 'Nador', 'Al Aroui', 'Zghanghan', 'Selouane', 'écologique', 'service mobile'],
  authors: [{ name: 'AutoLavage' }],
  creator: 'AutoLavage',
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    url: 'https://autolavage.ma',
    siteName: 'AutoLavage',
    title: 'AutoLavage | Lavage Auto à Domicile - Nador',
    description: 'Service de lavage automobile professionnel à domicile à Nador et région.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AutoLavage | Lavage Auto à Domicile - Nador',
    description: 'Service de lavage automobile professionnel à domicile à Nador et région.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBookingCTA />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
