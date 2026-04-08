import type { Metadata } from 'next'
import { Inter, Instrument_Serif } from 'next/font/google'
import { Header } from '@/components/Header'
import '../globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const instrumentSerif = Instrument_Serif({
  variable: '--font-serif',
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'LaunchKit — Get your first 100 users',
    template: '%s | LaunchKit',
  },
  description:
    'Paste your product URL. Get a 2-week distribution plan with specific channels, draft posts, and effort scores.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${instrumentSerif.variable} font-sans antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  )
}
