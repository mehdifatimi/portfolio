import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { cn } from '@/lib/utils'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: {
    default: 'Alex | Full Stack Developer',
    template: '%s | Alex',
  },
  description: 'Pro portfolio of a Full Stack Developer specializing in Next.js, React, and TypeScript.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://portfolio.example.com',
    siteName: 'Alex Portfolio',
    images: [
      {
        url: 'https://portfolio.example.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Alex Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alex | Full Stack Developer',
    description: 'Pro portfolio of a Full Stack Developer specializing in Next.js, React, and TypeScript.',
    images: ['https://portfolio.example.com/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased",
        inter.variable
      )}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
