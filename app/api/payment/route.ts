import { NextRequest, NextResponse } from 'next/server'

const PLANS = {
  starter:  { credits: 100,  price: 9900 },
  pro:      { credits: 500,  price: 39000 },
  business: { credits: 2000, price: 129000 },
} as const

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  const { plan, amount } = body

  if (!plan || !(plan in PLANS)) {
    return NextResponse.json({ success: false, message: '잘못된 플랜입니다.' }, { status: 400 })
  }

  const selected = PLANS[plan as keyof typeof PLANS]

  if (amount !== selected.price) {
    return NextResponse.json({ success: false, message: '금액이 일치하지 않습니다.' }, { status: 400 })
  }

  // TODO: 토스페이먼츠 실제 승인 요청
  // const tossRes = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
  //   method: 'POST',
  //   headers: {
  //     Authorization: `Basic ${Buffer.from(process.env.TOSS_SECRET_KEY + ':').toString('base64')}`,
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({ paymentKey: body.paymentKey, orderId: body.orderId, amount }),
  // })

  // TODO: DB 크레딧 충전
  // await db.user.update({ where: { id: body.userId }, data: { credits: { increment: selected.credits } } })
  // await db.payment.create({ data: { userId: body.userId, plan, amount, credits: selected.credits } })

  return NextResponse.json({
    success: true,
    credits: selected.credits,
    message: `${selected.credits.toLocaleString()}크레딧이 충전되었습니다.`,
  })
}
