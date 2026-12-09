import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'eMenu',
  description: 'Table ordering for restaurants: waiters take orders on a phone or tablet, owners manage the menu, tables and staff online.',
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
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
