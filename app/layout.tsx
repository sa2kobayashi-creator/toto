import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TOTO予想アプリ',
  description: 'サッカーくじTOTOの予想を行うアプリケーション',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}

