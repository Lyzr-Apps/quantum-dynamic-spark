import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MedUnderwrite - Medical Analysis Platform',
  description: 'Automated medical document analysis and risk assessment for underwriting',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
