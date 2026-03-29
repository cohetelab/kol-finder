# KOL Finder

TikTok, Instagram, YouTube KOL 정보 조회 SaaS 서비스

## 프로젝트 구조

```
kol-finder/
├── app/
│   ├── page.tsx              # 랜딩 페이지
│   ├── pricing/page.tsx      # 요금제 페이지
│   ├── dashboard/page.tsx    # KOL 조회 화면
│   ├── login/page.tsx        # 로그인 / 회원가입
│   └── api/kol/route.ts      # KOL API 프록시 (핵심!)
├── components/
│   └── layout/Navbar.tsx     # 공통 네비게이션
└── .env.local.example        # 환경변수 예시
```

## 시작하기

```bash
# 패키지 설치
npm install

# 환경변수 설정
cp .env.local.example .env.local
# .env.local 파일에서 API 키 입력

# 개발 서버 실행
npm run dev
```

## 다음 개발 단계

1. **인증 (Auth)** — NextAuth.js 또는 Supabase Auth 연결
2. **DB** — PostgreSQL + Prisma로 유저/크레딧 테이블 설계
3. **크레딧 로직** — `/api/kol/route.ts`의 TODO 주석 부분 구현
4. **결제** — 토스페이먼츠 연동 (`/app/api/payment/`)
5. **관리자 대시보드** — 유저 관리, 수익 현황

## 핵심 API

| 경로 | 설명 |
|------|------|
| `GET /api/kol?url=...` | KOL 정보 조회 (talent-marketing API 프록시) |

## 환경변수

| 키 | 설명 |
|----|------|
| `TALENT_API_KEY` | talent-marketing API 키 (WeChat 630443747 문의) |
| `TALENT_API_EMAIL` | 계정 이메일 |
| `DATABASE_URL` | PostgreSQL 연결 URL |
| `JWT_SECRET` | JWT 시크릿 키 |
