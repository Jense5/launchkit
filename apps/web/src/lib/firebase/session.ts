import { cookies } from 'next/headers'
import { getAdminAuth } from './admin'

export const SESSION_COOKIE_NAME = '__session'
export const SESSION_EXPIRY_MS = 14 * 24 * 60 * 60 * 1000 // 14 days

export async function createSessionCookie(idToken: string): Promise<string> {
  return getAdminAuth().createSessionCookie(idToken, { expiresIn: SESSION_EXPIRY_MS })
}

export async function getSessionUser() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value
  if (!sessionCookie) return null

  try {
    const decoded = await getAdminAuth().verifySessionCookie(sessionCookie, true)
    if (!decoded.email?.endsWith('@jbcapital.be')) return null
    return decoded
  } catch {
    return null
  }
}
