'use client'
import { useState, useEffect } from 'react'
import Navbar from '@/components/layout/Navbar'
import { getSession, deductCredit, type Session } from '@/lib/mock'

type Platform = 'tiktok' | 'instagram' | 'youtube'

interface KolData {
  username: string
  platform: string
  email?: string
  description?: string
  nickname?: string
  url?: string
  followerCount?: number
  region?: string
  averagePlayCount?: number
  averageLikeCount?: number
}

const PLATFORMS: { id: Platform; label: string; placeholder: string; color: string }[] = [
  { id: 'tiktok',    label: 'TikTok',    placeholder: 'https://www.tiktok.com/@username',    color: '#ff2d55' },
  { id: 'instagram', label: 'Instagram', placeholder: 'https://www.instagram.com/username',  color: '#e1306c' },
  { id: 'youtube',   label: 'YouTube',   placeholder: 'https://www.youtube.com/@channel',    color: '#ff0000' },
]

function formatNum(n?: number | null) {
  if (!n) return '—'
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000)     return (n / 1_000).toFixed(1) + 'K'
  return String(n)
}

function getInitials(name?: string) {
  if (!name) return 'K'
  return name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
}

export default function DashboardPage() {
  const [session,  setSessionState] = useState<Session | null>(null)
  const [tab,      setTab]      = useState<Platform>('tiktok')
  const [url,      setUrl]      = useState('')
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')
  const [result,   setResult]   = useState<KolData | null>(null)
  const [history,  setHistory]  = useState<KolData[]>([])

  useEffect(() => {
    setSessionState(getSession())
  }, [])

  const activePlatform = PLATFORMS.find((p) => p.id === tab)!

  async function handleSearch() {
    if (!url.trim()) { setError('URL을 입력해주세요.'); return }

    if (session && session.credits < 1) {
      setError('크레딧이 부족합니다. 충전 후 이용해주세요.')
      return
    }

    setLoading(true); setError(''); setResult(null)

    try {
      const res  = await fetch(`/api/kol?url=${encodeURIComponent(url)}`)
      const json = await res.json()

      if (json.data) {
        // 성공 시 크레딧 차감
        if (session) {
          const updated = deductCredit(session)
          setSessionState(updated)
        }
        setResult(json.data)
        setHistory((prev) => [json.data, ...prev].slice(0, 8))
      } else {
        setError(json.message || '조회 실패')
      }
    } catch {
      // Demo mock
      const mock: KolData = {
        username: url.split('/').filter(Boolean).pop()?.replace('@', '') || 'demo_user',
        platform: tab.toUpperCase(),
        email: 'contact@example.com',
        nickname: '데모 KOL',
        url,
        followerCount: 128000,
        region: 'KR',
        averagePlayCount: 45000,
        averageLikeCount: 3200,
        description: 'API 연동 전 데모 모드입니다. 실제 데이터는 API 키 설정 후 표시됩니다.',
      }
      if (session) {
        const updated = deductCredit(session)
        setSessionState(updated)
      }
      setResult(mock)
      setHistory((prev) => [mock, ...prev].slice(0, 8))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glow-bg min-h-screen">
      <Navbar />

      <div className="relative z-10 pt-28 pb-20 px-6 max-w-4xl mx-auto">
        {/* Credits bar */}
        <div className="flex items-center justify-between mb-8 bg-surface border border-border rounded-xl px-5 py-3">
          <span className="text-sm text-muted">잔여 크레딧</span>
          <div className="flex items-center gap-3">
            <span className={`font-serif text-xl ${(session?.credits ?? 10) <= 3 ? 'text-red-400' : 'text-white'}`}>
              {session?.credits ?? 10}
            </span>
            <span className="text-xs text-muted">크레딧</span>
            <a
              href="/pricing"
              className="text-xs text-accent2 hover:text-white transition-colors border border-accent/30 px-3 py-1 rounded-full"
            >
              충전하기
            </a>
          </div>
        </div>

        {/* Search card */}
        <div className="bg-surface border border-border2 rounded-2xl p-8 mb-8">
          {/* Platform tabs */}
          <div className="flex gap-2 mb-6">
            {PLATFORMS.map((p) => (
              <button
                key={p.id}
                onClick={() => { setTab(p.id); setUrl('') }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm border transition-all ${
                  tab === p.id
                    ? 'border-white/20 text-white bg-white/5'
                    : 'border-border text-muted hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                {p.label}
              </button>
            ))}
          </div>

          {/* Input + button */}
          <div className="flex gap-3 mb-4">
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder={activePlatform.placeholder}
              className="flex-1 bg-surface2 border border-border rounded-xl px-4 py-3.5 text-sm text-white placeholder-muted outline-none focus:border-accent transition-colors"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-accent hover:bg-accent2 disabled:opacity-50 text-white font-medium px-6 py-3.5 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap"
            >
              {loading ? (
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/>
                  <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
              ) : (
                <svg width="16" height="16" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              )}
              {loading ? '조회 중...' : '조회하기'}
            </button>
          </div>

          <p className="text-xs text-muted">
            · 조회 1건당 1크레딧 차감 &nbsp;·&nbsp; 실패 시 미차감 &nbsp;·&nbsp; 100회/분 동시 지원
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-950/30 border border-red-800/40 text-red-300 text-sm rounded-xl px-5 py-4 mb-6">
            {error}
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="bg-surface border border-border2 rounded-2xl overflow-hidden mb-8 fade-up">
            <div className="flex items-start gap-5 p-8 border-b border-border">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center font-serif text-2xl text-white flex-shrink-0"
                style={{
                  background:
                    result.platform === 'TIKTOK'    ? 'linear-gradient(135deg,#ff2d55,#ff6b8a)' :
                    result.platform === 'INSTAGRAM' ? 'linear-gradient(135deg,#e1306c,#f77737)' :
                    'linear-gradient(135deg,#ff0000,#ff6b6b)',
                }}
              >
                {getInitials(result.nickname || result.username)}
              </div>
              <div>
                <h2 className="font-serif text-2xl text-white mb-1">
                  {result.nickname || result.username}
                </h2>
                <p className="text-muted text-sm mb-3">@{result.username}</p>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 border border-border2 text-muted">
                  {result.platform}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
              {[
                { label: '팔로워',     value: formatNum(result.followerCount) },
                { label: '평균 조회수', value: formatNum(result.averagePlayCount) },
                { label: '평균 좋아요', value: formatNum(result.averageLikeCount) },
              ].map((s) => (
                <div key={s.label} className="text-center py-6">
                  <div className="font-serif text-3xl text-white mb-1">{s.value}</div>
                  <div className="text-xs text-muted uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 p-8">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted mb-1">지역</div>
                <div className="text-sm text-white">{result.region || '—'}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted mb-1">이메일</div>
                <div className="text-sm text-white">{result.email || '—'}</div>
              </div>
              <div className="col-span-2">
                <div className="text-xs uppercase tracking-widest text-muted mb-1">채널 링크</div>
                <a href={result.url} target="_blank" rel="noreferrer" className="text-sm text-accent2 hover:text-white transition-colors break-all">
                  {result.url || '—'}
                </a>
              </div>
              {result.description && (
                <div className="col-span-2">
                  <div className="text-xs uppercase tracking-widest text-muted mb-1">소개</div>
                  <p className="text-sm text-muted leading-relaxed line-clamp-3">{result.description}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* History */}
        {history.length > 0 && (
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-muted mb-4">최근 조회</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {history.map((h, i) => (
                <div
                  key={i}
                  className="bg-surface border border-border rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:border-border2 transition-colors"
                  onClick={() => setResult(h)}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-serif text-white flex-shrink-0"
                    style={{
                      background:
                        h.platform === 'TIKTOK'    ? '#ff2d55' :
                        h.platform === 'INSTAGRAM' ? '#e1306c' : '#ff0000',
                    }}
                  >
                    {getInitials(h.nickname || h.username)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-white truncate">{h.nickname || h.username}</div>
                    <div className="text-xs text-muted">{formatNum(h.followerCount)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
