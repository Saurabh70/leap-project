import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Leap - AI Admissions Counseling',
  description: 'Get instant personalized college admissions evaluations',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

