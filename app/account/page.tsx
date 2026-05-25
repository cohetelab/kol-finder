'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import { getSession, setSession, clearSession, type Session } from '@/lib/mock'

const PLATFORM_COLOR: Record<string, string> = {
  TikTok:    '#ff2d55',
  Instagram: '#e1306c',
  YouTube:   '#ff0000',
}

const MOCK_HISTORY = [
  { platform: 'TikTok',    username: '@fashionista_kr',  followers: '128K',  date: '2025-04-26 14:32' },
  { platform: 'Instagram', username: '@daily_beauty_kr', followers: '52K',   date: '2025-04-26 11:15' },
  { platform: 'YouTube',   username: '@cooking_master',  followers: '890K',  date: '2025-04-25 18:44' },
  { platform: 'TikTok',    username: '@travel_with_me',  followers: '2.1M',  date: '2025-04-24 09:20' },
  { platform: 'Instagram', username: '@fit_life_ko',     followers: '340K',  date: '2025-04-23 16:05' },
]

const MOCK_PAYMENTS = [
  { plan: '프로 플랜 (500 크레딧)',     amount: 39000,  date: '2025-04-01', status: '완료' },
  { plan: '프로 플랜 (500 크레딧)',     amount: 39000,  date: '2025-03-01', status: '완료' },
  { plan: '스타터 플랜 (100 크레딧)',   amount: 9900,   date: '2025-02-01', status: '완료' },
]

export default function AccountPage() {
  const router   = useRouter()
  const [session, setLocalSession] = useState<Session | null>(null)
  const [tab,     setTab]          = useState<'history' | 'payments'>('history')
  const [name,    setName]         = useState('')
  const [saved,   setSaved]        = useState(false)

  useEffect(() => {
    const s = getSession()
    if (!s) { router.push('/login'); return }
    setLocalSession(s)
    setName(s.name)
  }, [router])

  if (!session) return null

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    const updated = { ...session!, name }
    setSession(updated)
    setLocalSession(updated)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function logout() {
    clearSession()
    router.push('/')
  }

  const creditPct = Math.min(100, (session.credits / 500) * 100)

  return (
    <div className="glow-bg min-h-screen">
      <Navbar />
      <div className="relative z-10 pt-28 pb-20 px-6 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="font-serif text-3xl text-white">내 계정</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {/* Sidebar */}
          <div className="space-y-4">
            {/* Profile */}
            <div className="bg-surface border border-border2 rounded-2xl p-6">
              <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center font-serif text-2xl text-white mx-auto mb-5">
                {session.name.slice(0, 1)}
              </div>
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted block mb-2">이름</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-surface2 border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted block mb-2">이메일</label>
                  <div className="bg-surface2 border border-border rounded-xl px-4 py-2.5 text-sm text-muted">
                    {session.email}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-sm font-medium bg-accent/10 hover:bg-accent/20 text-accent2 border border-accent/20 transition-all"
                >
                  {saved ? '저장됨 ✓' : '저장하기'}
                </button>
              </form>
            </div>

            {/* Credits */}
            <div className="bg-surface border border-border2 rounded-2xl p-6">
              <div className="text-xs uppercase tracking-widest text-muted mb-3">잔여 크레딧</div>
              <div className="font-serif text-4xl text-white mb-3">{session.credits.toLocaleString()}</div>
              <div className="h-1.5 bg-surface2 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-accent rounded-full transition-all"
                  style={{ width: `${creditPct}%` }}
                />
              </div>
              <p className="text-xs text-muted mb-4">조회 1건당 1크레딧 차감</p>
              <Link
                href="/pricing"
                className="block text-center py-2.5 rounded-xl text-sm font-medium bg-accent hover:bg-accent2 text-white transition-all"
              >
                크레딧 충전하기
              </Link>
            </div>

            <button
              onClick={logout}
              className="w-full py-3 rounded-xl text-sm text-muted hover:text-white border border-border hover:border-border2 transition-all"
            >
              로그아웃
            </button>
          </div>

          {/* Main content */}
          <div className="md:col-span-2">
            <div className="flex gap-1 bg-surface2 rounded-xl p-1 mb-5">
              {([
                { id: 'history',  label: '조회 이력' },
                { id: 'payments', label: '결제 내역' },
              ] as const).map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    tab === t.id ? 'bg-accent text-white' : 'text-muted hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {tab === 'history' ? (
              <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                {MOCK_HISTORY.map((h, i) => (
                  <div key={i} className="flex items-center gap-4 px-6 py-4 border-b border-border last:border-0 hover:bg-surface2/40 transition-colors">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{ background: PLATFORM_COLOR[h.platform] }}
                    >
                      {h.platform[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-white truncate">{h.username}</div>
                      <div className="text-xs text-muted">{h.platform} · {h.followers} 팔로워</div>
                    </div>
                    <div className="text-xs text-muted flex-shrink-0">{h.date}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                {MOCK_PAYMENTS.map((p, i) => (
                  <div key={i} className="flex items-center gap-4 px-6 py-4 border-b border-border last:border-0">
                    <div className="flex-1">
                      <div className="text-sm text-white">{p.plan}</div>
                      <div className="text-xs text-muted mt-0.5">{p.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-white font-mono mb-1">₩{p.amount.toLocaleString()}</div>
                      <span className="text-xs text-green-400">{p.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
