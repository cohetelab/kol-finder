import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KOL Finder — KOL 정보 조회 서비스',
  description: 'TikTok, Instagram, YouTube KOL 정보를 즉시 조회하세요.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
