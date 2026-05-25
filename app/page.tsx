import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'

const PLATFORMS = [
  { name: 'TikTok', color: '#ff2d55', icon: '🎵' },
  { name: 'Instagram', color: '#e1306c', icon: '📸' },
  { name: 'YouTube', color: '#ff0000', icon: '▶' },
]

const STATS = [
  { num: '3', label: '지원 플랫폼' },
  { num: '100+', label: '요청/분' },
  { num: '99.9%', label: '업타임' },
  { num: '5초', label: '평균 조회 속도' },
]

const FEATURES = [
  {
    title: '즉시 조회',
    desc: 'URL 하나로 팔로워 수, 평균 조회수, 이메일, 지역 정보를 5초 안에 확인합니다.',
    icon: '⚡',
  },
  {
    title: '3개 플랫폼 지원',
    desc: 'TikTok, Instagram, YouTube를 하나의 API로 통합 조회합니다.',
    icon: '🔗',
  },
  {
    title: '크레딧 방식',
    desc: '사용한 만큼만 결제합니다. 월정액 부담 없이 필요할 때 충전하세요.',
    icon: '💳',
  },
  {
    title: '대량 조회',
    desc: '여러 KOL을 한 번에 조회하고 CSV로 내보낼 수 있습니다.',
    icon: '📊',
  },
]

export default function HomePage() {
  return (
    <div className="glow-bg min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative z-10 pt-40 pb-28 px-6 text-center max-w-5xl mx-auto">
        <p className="fade-up fade-up-1 inline-block text-xs font-medium tracking-[3px] uppercase text-accent2 mb-6">
          ✦ talent-marketing API powered
        </p>
        <h1 className="fade-up fade-up-2 font-serif text-5xl md:text-7xl leading-[1.08] tracking-tight text-white mb-6">
          KOL 정보를<br />
          <em className="text-accent2 not-italic">5초</em>에 조회하세요
        </h1>
        <p className="fade-up fade-up-3 text-muted text-lg leading-relaxed max-w-lg mx-auto mb-10">
          TikTok, Instagram, YouTube 링크만 입력하면<br />
          팔로워, 조회수, 이메일 정보를 즉시 확인합니다.
        </p>
        <div className="fade-up fade-up-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/dashboard"
            className="bg-accent hover:bg-accent2 text-white font-medium px-8 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
          >
            무료로 시작하기
          </Link>
          <Link
            href="/pricing"
            className="border border-border2 hover:border-white/20 text-white px-8 py-3.5 rounded-xl transition-all"
          >
            요금제 보기
          </Link>
        </div>

        {/* Platform badges */}
        <div className="fade-up fade-up-4 flex gap-3 justify-center mt-12">
          {PLATFORMS.map((p) => (
            <span
              key={p.name}
              className="flex items-center gap-2 text-sm px-4 py-2 rounded-full border border-border2 text-muted"
            >
              <span>{p.icon}</span>
              {p.name}
            </span>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 py-16 border-y border-border">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-serif text-4xl text-white mb-1">{s.num}</div>
              <div className="text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-28 px-6 max-w-5xl mx-auto">
        <h2 className="font-serif text-4xl text-white text-center mb-16">
          왜 KOL Finder인가요?
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-surface border border-border rounded-2xl p-8 hover:border-border2 transition-colors"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-serif text-xl text-white mb-2">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto text-center bg-surface border border-border2 rounded-3xl p-16">
          <h2 className="font-serif text-4xl text-white mb-4">
            지금 바로 시작하세요
          </h2>
          <p className="text-muted mb-8">첫 10크레딧은 무료로 드립니다.</p>
          <Link
            href="/pricing"
            className="inline-block bg-accent hover:bg-accent2 text-white font-medium px-10 py-4 rounded-xl transition-all hover:-translate-y-0.5"
          >
            크레딧 충전하기
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border py-10 text-center text-sm text-muted">
        © 2025 KOL Finder &nbsp;·&nbsp; talent-marketing API &nbsp;·&nbsp; 문의: WeChat 630443747
      </footer>
    </div>
  )
}
