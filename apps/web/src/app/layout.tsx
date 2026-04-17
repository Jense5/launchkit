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
    default: 'Oaklaunch — You built it. Let\u2019s get it to 100 users.',
    template: '%s | Oaklaunch',
  },
  description: 'I personally help indie founders get their first 100 users. Free distribution strategy and execution for a small number of pilot projects.',
  openGraph: {
    title: 'Oaklaunch — You built it. Let\u2019s get it to 100 users.',
    description: 'I personally help indie founders get their first 100 users. Free distribution strategy and execution for a small number of pilot projects.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oaklaunch — You built it. Let\u2019s get it to 100 users.',
    description: 'I personally help indie founders get their first 100 users. Free distribution strategy and execution for a small number of pilot projects.',
  },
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
