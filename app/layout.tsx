import './globals.css'
import { ThemeProviderRoot } from './theme'
import type { Metadata } from 'next'
import '@fontsource-variable/geist'
import '@fontsource/ibm-plex-mono/latin-400.css'

export const metadata: Metadata = {
  title: 'Tejas Phopale — Software Engineer',
  description:
    'Software Engineer at 17LIVE. Backend & distributed systems, Go, cloud.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProviderRoot>{children}</ThemeProviderRoot>
      </body>
    </html>
  )
}
