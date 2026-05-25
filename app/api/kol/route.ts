import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get('url')
  if (!url) {
    return NextResponse.json({ statusCode: 1400, message: 'url 파라미터가 필요합니다.' }, { status: 400 })
  }

  // TODO: 실제 환경에서는 DB에서 유저의 크레딧 확인 후 차감
  // const userId = getUserFromJWT(req.headers.get('authorization'))
  // const credits = await db.getCredits(userId)
  // if (credits < 1) return NextResponse.json({ statusCode: 402, message: '크레딧이 부족합니다.' })

  try {
    const apiKey = process.env.TALENT_API_KEY || req.headers.get('x-api-key') || ''
    const apiEmail = process.env.TALENT_API_EMAIL || req.headers.get('x-api-email') || ''

    const upstream = await fetch(
      `https://talent-marketing-api.aiwaifu.top/external/v1/kol?url=${encodeURIComponent(url)}`,
      {
        headers: {
          'ek-api-key': apiKey,
          'ek-api-email': apiEmail,
        },
        // 응답 캐싱: 동일 URL은 1시간 캐싱하여 API 비용 절감
        next: { revalidate: 3600 },
      }
    )

    const data = await upstream.json()

    // TODO: 성공 시 크레딧 차감 & 이력 저장
    // await db.deductCredit(userId)
    // await db.saveHistory(userId, url, data)

    return NextResponse.json(data)
  } catch (err) {
    return NextResponse.json(
      { statusCode: 500, message: '서버 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
