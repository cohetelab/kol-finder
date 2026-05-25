'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { getSession, clearSession, type Session } from '@/lib/mock'

export default function Navbar() {
  const path    = usePathname()
  const router  = useRouter()
  const [session, setSession] = useState<Session | null>(null)
  const [open,    setOpen]    = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setSession(getSession())
  }, [path])

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  function logout() {
    clearSession()
    setSession(null)
    setOpen(false)
    router.push('/')
  }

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

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { href: '/',          label: '홈' },
            { href: '/pricing',   label: '요금제' },
            { href: '/dashboard', label: '조회하기' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm transition-colors ${path === href ? 'text-white' : 'text-muted hover:text-white'}`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Auth area */}
        {session ? (
          <div className="flex items-center gap-3" ref={menuRef}>
            {/* Credits badge */}
            <Link
              href="/pricing"
              className="hidden sm:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-border2 text-muted hover:text-white hover:border-white/20 transition-all"
            >
              <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
              {session.credits.toLocaleString()} 크레딧
            </Link>

            {/* Avatar + dropdown */}
            <div className="relative">
              <button
                onClick={() => setOpen((o) => !o)}
                className="w-9 h-9 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center font-serif text-white text-sm hover:bg-accent/30 transition-colors"
              >
                {session.name.slice(0, 1)}
              </button>

              {open && (
                <div className="absolute right-0 top-12 w-52 bg-surface border border-border2 rounded-xl shadow-2xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-border">
                    <div className="text-sm text-white font-medium truncate">{session.name}</div>
                    <div className="text-xs text-muted truncate">{session.email}</div>
                  </div>
                  <div className="py-1">
                    {[
                      { href: '/account',   label: '내 계정' },
                      { href: '/dashboard', label: '대시보드' },
                      ...(session.isAdmin ? [{ href: '/admin', label: '관리자' }] : []),
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block px-4 py-2.5 text-sm text-muted hover:text-white hover:bg-surface2 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2.5 text-sm text-muted hover:text-red-400 hover:bg-surface2 transition-colors border-t border-border mt-1"
                    >
                      로그아웃
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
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
        )}
      </div>
    </nav>
  )
}
