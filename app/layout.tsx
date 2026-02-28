import type { Metadata } from 'next'
import { Syne, Crimson_Pro } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
})

const crimson = Crimson_Pro({
  subsets: ['latin'],
  variable: '--font-crimson',
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ben Broadley — Portfolio',
  description: 'Personal projects and experiments by Ben Broadley.',
  metadataBase: new URL('https://ibenn.co.uk'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${syne.variable} ${crimson.variable}`}>
      <body>{children}</body>
    </html>
  )
}
