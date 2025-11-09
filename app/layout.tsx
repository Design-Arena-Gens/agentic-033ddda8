import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'हिंदी कहानियाँ - Hindi Stories',
  description: 'बच्चों के लिए प्रेरक हिंदी कहानियाँ',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  )
}
