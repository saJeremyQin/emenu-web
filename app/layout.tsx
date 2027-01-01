import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import { OPEN_GRAPH_BASE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'

const inter = Inter({ subsets: ['latin'] })

const HOME_TITLE = 'eMenu: table ordering for restaurants'

export const metadata: Metadata = {
  // Relative URLs below (canonical, og:url, og:image) are made absolute with this
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,        // a page's title "Privacy Policy" -> "Privacy Policy | eMenu"
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // One address per page, so search engines don't split ranking between variants
  // such as /privacy and /privacy/ (each page sets its own path)
  alternates: { canonical: '/' },
  // The preview shown when a link is shared (WhatsApp, LinkedIn, Facebook, Slack...).
  // The image is app/og.png/route.tsx.
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: '/',
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
  },
  // X uses the og: title, description and image; this only asks for the large image layout
  twitter: { card: 'summary_large_image' },
  // <meta name="build" content="<commit>"> in every page, to check which commit is live:
  //   curl -s https://emenu.au/ | grep -o '<meta name="build"[^>]*>'
  // GitHub Actions sets GITHUB_SHA during the build; a build on your own machine shows "local".
  other: { build: process.env.GITHUB_SHA?.slice(0, 7) ?? 'local' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-AU">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
