'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const path = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
            </svg>
          </div>
          <span className="font-serif text-lg text-white">KOL Finder</span>
          <span className="text-[10px] font-medium tracking-widest text-accent2 bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full uppercase">Pro</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { href: '/', label: '홈' },
            { href: '/pricing', label: '요금제' },
            { href: '/dashboard', label: '조회하기' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm transition-colors ${
                path === href ? 'text-white' : 'text-muted hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-muted hover:text-white transition-colors">
            로그인
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-medium bg-accent hover:bg-accent2 text-white px-4 py-2 rounded-lg transition-colors"
          >
            시작하기
          </Link>
        </div>
      </div>
    </nav>
  )
}
