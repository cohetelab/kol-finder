export interface Session {
  name: string
  email: string
  credits: number
  plan: 'free' | 'starter' | 'pro' | 'business'
  isAdmin?: boolean
}

export function getSession(): Session | null {
  if (typeof window === 'undefined') return null
  try {
    const s = localStorage.getItem('kf_session')
    return s ? JSON.parse(s) : null
  } catch {
    return null
  }
}

export function setSession(session: Session) {
  localStorage.setItem('kf_session', JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem('kf_session')
}

export function deductCredit(session: Session): Session {
  const updated = { ...session, credits: Math.max(0, session.credits - 1) }
  setSession(updated)
  return updated
}

export function addCredits(session: Session, amount: number): Session {
  const updated = { ...session, credits: session.credits + amount }
  setSession(updated)
  return updated
}
