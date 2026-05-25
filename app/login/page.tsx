'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { setSession } from '@/lib/mock'

export default function LoginPage() {
  const router = useRouter()
  const [mode,     setMode]     = useState<'login' | 'signup'>('login')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [name,     setName]     = useState('')
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    // TODO: 실제 Supabase Auth 연결
    await new Promise((r) => setTimeout(r, 900))

    const isAdmin = email.startsWith('admin')
    setSession({
      name:    name || (isAdmin ? '관리자' : email.split('@')[0]),
      email,
      credits: 10,
      plan:    'free',
      isAdmin,
    })

    setLoading(false)
    router.push(isAdmin ? '/admin' : '/dashboard')
  }

  return (
    <div className="glow-bg min-h-screen">
      {/* Simple top bar */}
      <div className="border-b border-border px-6 h-16 flex items-center">
        <Link href="/" className="font-serif text-lg text-white">KOL Finder</Link>
      </div>

      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-serif text-4xl text-white mb-2">
              {mode === 'login' ? '다시 오셨군요' : '시작해볼까요'}
            </h1>
            <p className="text-muted text-sm">
              {mode === 'login' ? '계정에 로그인하세요' : 'KOL Finder 계정을 만드세요'}
            </p>
          </div>

          <div className="bg-surface border border-border2 rounded-2xl p-8">
            {/* Toggle */}
            <div className="flex bg-surface2 rounded-xl p-1 mb-6">
              {(['login', 'signup'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setError('') }}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    mode === m ? 'bg-accent text-white' : 'text-muted hover:text-white'
                  }`}
                >
                  {m === 'login' ? '로그인' : '회원가입'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted block mb-2">이름</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="홍길동"
                    required
                    className="w-full bg-surface2 border border-border rounded-xl px-4 py-3 text-sm text-white placeholder-muted outline-none focus:border-accent transition-colors"
                  />
                </div>
              )}
              <div>
                <label className="text-xs uppercase tracking-widest text-muted block mb-2">이메일</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full bg-surface2 border border-border rounded-xl px-4 py-3 text-sm text-white placeholder-muted outline-none focus:border-accent transition-colors"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs uppercase tracking-widest text-muted">비밀번호</label>
                  {mode === 'login' && (
                    <a href="#" className="text-xs text-muted hover:text-white transition-colors">비밀번호 찾기</a>
                  )}
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-surface2 border border-border rounded-xl px-4 py-3 text-sm text-white placeholder-muted outline-none focus:border-accent transition-colors"
                />
              </div>

              {error && (
                <p className="text-red-400 text-xs">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-accent hover:bg-accent2 disabled:opacity-60 text-white font-medium py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/>
                      <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    처리 중...
                  </>
                ) : mode === 'login' ? '로그인' : '계정 만들기'}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-border text-center text-sm text-muted">
              {mode === 'login' ? (
                <>계정이 없으신가요?{' '}
                  <button onClick={() => setMode('signup')} className="text-accent2 hover:text-white transition-colors">
                    회원가입
                  </button>
                </>
              ) : (
                <>이미 계정이 있으신가요?{' '}
                  <button onClick={() => setMode('login')} className="text-accent2 hover:text-white transition-colors">
                    로그인
                  </button>
                </>
              )}
            </div>
          </div>

          <p className="text-center text-xs text-muted mt-6">
            계속 진행하면{' '}
            <a href="#" className="text-accent2 hover:text-white transition-colors">이용약관</a>
            {' '}및{' '}
            <a href="#" className="text-accent2 hover:text-white transition-colors">개인정보 처리방침</a>
            에 동의하는 것으로 간주됩니다.
          </p>
        </div>
      </div>
    </div>
  )
}
