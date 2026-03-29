'use client'
import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // TODO: 실제 인증 로직 연결
    alert(mode === 'login' ? '로그인 처리 (백엔드 연결 필요)' : '회원가입 처리 (백엔드 연결 필요)')
  }

  return (
    <div className="glow-bg min-h-screen">
      <Navbar />
      <div className="relative z-10 flex items-center justify-center min-h-screen px-6">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="font-serif text-4xl text-white mb-2">
              {mode === 'login' ? '다시 오셨군요' : '시작해볼까요'}
            </h1>
            <p className="text-muted text-sm">
              {mode === 'login' ? '계정에 로그인하세요' : 'KOL Finder 계정을 만드세요'}
            </p>
          </div>

          {/* Card */}
          <div className="bg-surface border border-border2 rounded-2xl p-8">
            {/* Toggle */}
            <div className="flex bg-surface2 rounded-xl p-1 mb-6">
              {(['login', 'signup'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    mode === m ? 'bg-accent text-white' : 'text-muted hover:text-white'
                  }`}
                >
                  {m === 'login' ? '로그인' : '회원가입'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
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
                <label className="text-xs uppercase tracking-widest text-muted block mb-2">비밀번호</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-surface2 border border-border rounded-xl px-4 py-3 text-sm text-white placeholder-muted outline-none focus:border-accent transition-colors"
                />
              </div>

              {mode === 'login' && (
                <div className="text-right">
                  <a href="#" className="text-xs text-muted hover:text-white transition-colors">
                    비밀번호를 잊으셨나요?
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent2 text-white font-medium py-3.5 rounded-xl transition-all mt-2"
              >
                {mode === 'login' ? '로그인' : '계정 만들기'}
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
