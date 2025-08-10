import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ZenYC Zendesk App',
  description: 'AI-powered customer support sidebar for Zendesk',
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
