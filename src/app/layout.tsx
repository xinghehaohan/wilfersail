import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: "Wilfer Sails — World's Leading Sailmaker OEM",
    template: '%s | Wilfer Sails',
  },
  description:
    'Wilfer Sails Technology (Heyuan) Limited — Asia\'s largest sail manufacturer, delivering OEM precision for global sailmakers since 2004.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.wilfersail.com'),
  openGraph: {
    siteName: 'Wilfer Sails',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children
}
