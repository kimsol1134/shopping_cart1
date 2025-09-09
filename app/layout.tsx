import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '장바구니',
  description: 'Shopping cart application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}