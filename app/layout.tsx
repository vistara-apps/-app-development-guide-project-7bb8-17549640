
import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'Rankr - Create and Share Any Leaderboard',
  description: 'Create and share dynamic leaderboards based on onchain and social data for Base users.',
  other: {
    'of:version': '1.0.0',
    'of:accepts:farcaster': 'vNext',
    'of:accepts:xmtp': 'vNext',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
