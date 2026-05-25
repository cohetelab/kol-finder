'use client'
import { useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { getSession, setSession, addCredits } from '@/lib/mock'

const PLANS = {
  starter:  { name: '스타터',   credits: 100,  price: 9900 },
  pro:      { name: '프로',     credits: 500,  price: 39000 },
  business: { name: '비즈니스', credits: 2000, price: 129000 },
} as const

type PayMethod = 'card' | 'kakao' | 'naver'

function CheckoutContent() {
  const params   = useSearchParams()
  const router   = useRouter()
  const planKey  = (params.get('plan') ?? 'pro') as keyof typeof PLANS
  const plan     = PLANS[planKey] ?? PLANS.pro

  const [method,  setMethod]  = useState<PayMethod>('card')
  const [cardNum, setCardNum] = useState('')
  const [expiry,  setExpiry]  = useState('')
  const [cvc,     setCvc]     = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  function fmtCard(v: string) {
    return v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  }
  function fmtExpiry(v: string) {
    const d = v.replace(/\D/g, '').slice(0, 4)
    return d.length > 2 ? d.slice(0, 2) + ' / ' + d.slice(2) : d
  }

  async function handlePay(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1800))

    const session = getSession()
    if (session) {
      addCredits(session, plan.credits)
    } else {
      setSession({
        name: '신규 유저',
        email: 'user@example.com',
        credits: plan.credits,
        plan: planKey,
      })
    }

    setLoading(false)
    setSuccess(true)
    setTimeout(() => router.push('/dashboard'), 2200)
  }

  if (success) {
    return (
      <div className="glow-bg min-h-screen flex items-center justify-center">
        <div className="text-center fade-up">
          <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
            <svg width="32" height="32" fill="none" stroke="#4ade80" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="font-serif text-3xl text-white mb-2">결제 완료!</h2>
          <p className="text-muted">크레딧 {plan.credits.toLocaleString()}개가 충전되었습니다.</p>
          <p className="text-muted text-sm mt-1">대시보드로 이동 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="glow-bg min-h-screen">
      <div className="border-b border-border bg-bg/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-serif text-lg text-white">KOL Finder</Link>
          <Link href="/pricing" className="text-sm text-muted hover:text-white transition-colors">← 요금제 변경</Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[3px] text-accent2 mb-2">결제</p>
          <h1 className="font-serif text-4xl text-white">크레딧 충전</h1>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* Order summary */}
          <div className="md:col-span-2">
            <div className="bg-surface border border-border2 rounded-2xl p-6 sticky top-6">
              <p className="text-xs uppercase tracking-widest text-muted mb-5">주문 요약</p>

              <div className="flex items-center justify-between pb-5 mb-5 border-b border-border">
                <div>
                  <div className="font-serif text-xl text-white">{plan.name} 플랜</div>
                  <div className="text-muted text-sm mt-1">{plan.credits.toLocaleString()} 크레딧</div>
                </div>
                <div className="font-serif text-2xl text-white">₩{plan.price.toLocaleString()}</div>
              </div>

              <ul className="space-y-3 mb-5">
                {[
                  `조회 ${plan.credits.toLocaleString()}건 포함`,
                  'TikTok · Instagram · YouTube',
                  '팔로워 · 조회수 · 이메일 · 지역',
                  planKey === 'business' ? 'API 직접 연동 포함' : 'CSV 내보내기',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-muted">
                    <div className="w-4 h-4 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center flex-shrink-0">
                      <svg width="8" height="8" fill="none" stroke="#6C63FF" strokeWidth="2.5" viewBox="0 0 10 10">
                        <path d="M2 5l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-border flex justify-between items-center">
                <span className="text-muted text-sm">부가세 포함 총액</span>
                <span className="font-serif text-lg text-white">₩{plan.price.toLocaleString()}</span>
              </div>

              <p className="text-xs text-muted mt-4 leading-relaxed">
                충전 후 12개월 유효 · 미사용 크레딧 7일 이내 전액 환불 가능
              </p>
            </div>
          </div>

          {/* Payment form */}
          <div className="md:col-span-3">
            <div className="flex gap-2 mb-5">
              {([
                { id: 'card',  label: '신용카드',   icon: '💳' },
                { id: 'kakao', label: '카카오페이', icon: '💛' },
                { id: 'naver', label: '네이버페이', icon: '💚' },
              ] as const).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border transition-all ${
                    method === m.id
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-border text-muted hover:text-white'
                  }`}
                >
                  <span>{m.icon}</span>{m.label}
                </button>
              ))}
            </div>

            <form onSubmit={handlePay} className="bg-surface border border-border2 rounded-2xl p-8">
              {method === 'card' ? (
                <div className="space-y-5">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-muted block mb-2">카드 번호</label>
                    <input
                      value={cardNum}
                      onChange={(e) => setCardNum(fmtCard(e.target.value))}
                      placeholder="1234 5678 9012 3456"
                      className="w-full bg-surface2 border border-border rounded-xl px-4 py-3.5 text-sm text-white placeholder-muted outline-none focus:border-accent transition-colors font-mono tracking-widest"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-widest text-muted block mb-2">유효기간</label>
                      <input
                        value={expiry}
                        onChange={(e) => setExpiry(fmtExpiry(e.target.value))}
                        placeholder="MM / YY"
                        className="w-full bg-surface2 border border-border rounded-xl px-4 py-3.5 text-sm text-white placeholder-muted outline-none focus:border-accent transition-colors font-mono"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-widest text-muted block mb-2">CVC</label>
                      <input
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        placeholder="123"
                        type="password"
                        className="w-full bg-surface2 border border-border rounded-xl px-4 py-3.5 text-sm text-white placeholder-muted outline-none focus:border-accent transition-colors font-mono"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-muted block mb-2">카드 소유자명</label>
                    <input
                      placeholder="홍길동"
                      className="w-full bg-surface2 border border-border rounded-xl px-4 py-3.5 text-sm text-white placeholder-muted outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>
              ) : (
                <div className="text-center py-14">
                  <div className="text-6xl mb-4">{method === 'kakao' ? '💛' : '💚'}</div>
                  <p className="text-white font-medium mb-2 font-serif text-lg">
                    {method === 'kakao' ? '카카오페이' : '네이버페이'}로 결제
                  </p>
                  <p className="text-muted text-sm">결제하기 버튼을 누르면 앱으로 연결됩니다.</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-8 bg-accent hover:bg-accent2 disabled:opacity-60 text-white font-medium py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-base"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/>
                      <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    결제 처리 중...
                  </>
                ) : (
                  `₩${plan.price.toLocaleString()} 결제하기`
                )}
              </button>

              <p className="text-center text-xs text-muted mt-4">
                🔒 SSL 암호화 보안 결제 · 토스페이먼츠 제공
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense>
      <CheckoutContent />
    </Suspense>
  )
}
