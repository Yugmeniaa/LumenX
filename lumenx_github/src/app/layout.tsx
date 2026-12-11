import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { Toaster } from 'sonner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: true,
})

export const metadata: Metadata = {
  title: {
    default: 'LumenX — Tools, News & Deep Dives for AI Practitioners',
    template: '%s | LumenX',
  },
  description: 'The definitive AI platform for practitioners. Search 500+ verified tools, read expert analysis, track GTA 6 PC ports. No marketing fluff — just signal.',
  keywords: ['AI tools', 'AI news', 'machine learning', 'LLM', 'GTA 6 PC port', 'AI directory', 'artificial intelligence'],
  authors: [{ name: 'LumenX' }],
  creator: 'LumenX',
  publisher: 'LumenX',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lumenx.dev',
    siteName: 'LumenX',
    title: 'LumenX — Tools, News & Deep Dives for AI Practitioners',
    description: 'Search 500+ verified AI tools, read expert analysis, track GTA 6 PC ports. Built by practitioners, for practitioners.',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'LumenX — AI Tools & News Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LumenX — Tools, News & Deep Dives',
    description: 'Search 500+ verified AI tools, read expert analysis, track GTA 6 PC ports.',
    images: ['/og-default.png'],
    creator: '@LumenX',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-base text-text-primary antialiased">
        <Providers>
          {children}
          <Toaster
            position="bottom-right"
            theme="dark"
            className="bg-base-elevated border border-border-subtle"
            toastOptions={{
              className: 'bg-base-elevated border border-border-subtle',
              style: { background: '#11111a', border: '1px solid #2a2a3a' },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}