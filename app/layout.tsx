import type { Metadata } from 'next'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/newsreader/standard.css'
import '@fontsource-variable/newsreader/standard-italic.css'
import './globals.css'
import Navigation from './components/Navigation'
import Footer from './components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.superiorcloudaccounting.com'),
  title: {
    default: 'Superior Cloud Accounting | Small Business Bookkeeping & Tax',
    template: '%s | Superior Cloud Accounting',
  },
  description: 'Meet the Eagle, Idaho team helping small businesses with monthly bookkeeping, tax preparation, and QuickBooks Online training and cleanup.',
  openGraph: {
    siteName: 'Superior Cloud Accounting',
    type: 'website',
    images: [{ url: '/superior-accounting.png', width: 1200, height: 630, alt: 'Superior Cloud Accounting' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Navigation />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
