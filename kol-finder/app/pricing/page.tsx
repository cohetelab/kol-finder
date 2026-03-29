import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'

const PLANS = [
  {
    name: '스타터',
    credits: 100,
    price: 9900,
    perUnit: 99,
    desc: '소규모 캠페인, 1인 마케터에게 적합합니다.',
    highlight: false,
    features: ['조회 100건', '3개 플랫폼 지원', '기본 CSV 내보내기', '이메일 지원'],
  },
  {
    name: '프로',
    credits: 500,
    price: 39000,
    perUnit: 78,
    desc: '중소 마케팅 대행사에게 가장 인기 있는 플랜입니다.',
    highlight: true,
    features: ['조회 500건', '3개 플랫폼 지원', 'CSV / Excel 내보내기', '대량 조회 (최대 50건)', '우선 지원'],
  },
  {
    name: '비즈니스',
    credits: 2000,
    price: 129000,
    perUnit: 64,
    desc: '대형 에이전시와 기업 마케팅팀을 위한 플랜입니다.',
    highlight: false,
    features: ['조회 2,000건', '3개 플랫폼 지원', 'CSV / Excel / API 내보내기', '대량 조회 (최대 200건)', '전용 슬랙 지원', 'API 직접 연동'],
  },
]

const FAQ = [
  { q: '크레딧은 언제 차감되나요?', a: '조회 1건 당 1크레딧이 차감됩니다. 조회 실패 시에는 차감되지 않습니다.' },
  { q: '크레딧 유효기간이 있나요?', a: '충전 후 12개월 내에 사용하시면 됩니다. 기간 내 사용하지 않은 크레딧은 소멸됩니다.' },
  { q: '환불이 가능한가요?', a: '미사용 크레딧에 한해 충전 후 7일 이내 전액 환불이 가능합니다.' },
  { q: '어떤 플랫폼을 지원하나요?', a: 'TikTok, Instagram, YouTube를 지원합니다. 추후 X(트위터), 네이버 블로그도 추가 예정입니다.' },
]

function formatPrice(n: number) {
  return n.toLocaleString('ko-KR')
}

export default function PricingPage() {
  return (
    <div className="glow-bg min-h-screen">
      <Navbar />

      <div className="relative z-10 pt-36 pb-28 px-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-xs font-medium tracking-[3px] uppercase text-accent2 mb-4">요금제</p>
          <h1 className="font-serif text-5xl text-white mb-4">
            사용한 만큼만 <em className="text-accent2 not-italic">결제</em>하세요
          </h1>
          <p className="text-muted text-lg">월정액 없이, 필요할 때 충전하는 크레딧 방식입니다.</p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.highlight
                  ? 'bg-surface border-2 border-accent'
                  : 'bg-surface border border-border'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-white text-xs font-medium px-4 py-1 rounded-full tracking-wide">
                    가장 인기
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h2 className="font-serif text-2xl text-white mb-1">{plan.name}</h2>
                <p className="text-sm text-muted leading-relaxed">{plan.desc}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="font-serif text-4xl text-white">₩{formatPrice(plan.price)}</span>
                </div>
                <div className="text-sm text-muted mt-1">
                  {plan.credits}크레딧 · 건당 ₩{plan.perUnit}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-muted">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" stroke="#6C63FF" strokeWidth="1"/>
                      <path d="M5 8l2 2 4-4" stroke="#6C63FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/login"
                className={`text-center py-3 rounded-xl text-sm font-medium transition-all ${
                  plan.highlight
                    ? 'bg-accent hover:bg-accent2 text-white'
                    : 'border border-border2 hover:border-white/20 text-white'
                }`}
              >
                시작하기
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl text-white text-center mb-10">자주 묻는 질문</h2>
          <div className="space-y-4">
            {FAQ.map((item) => (
              <div key={item.q} className="bg-surface border border-border rounded-xl p-6">
                <h3 className="text-white font-medium mb-2">{item.q}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
