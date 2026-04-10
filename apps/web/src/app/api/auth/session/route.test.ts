import { describe, it, expect, vi, beforeEach } from 'vitest'

const mockCreateSessionCookie = vi.fn()
const mockSet = vi.fn()

vi.mock('@/lib/firebase/session', () => ({
  createSessionCookie: (...args: unknown[]) => mockCreateSessionCookie(...args),
  SESSION_COOKIE_NAME: '__session',
  SESSION_EXPIRY_MS: 14 * 24 * 60 * 60 * 1000,
}))

vi.mock('next/headers', () => ({
  cookies: vi.fn().mockResolvedValue({
    set: mockSet,
  }),
}))

describe('POST /api/auth/session', () => {
  let POST: (request: Request) => Promise<Response>

  beforeEach(async () => {
    vi.clearAllMocks()
    const mod = await import('./route')
    POST = mod.POST
  })

  it('returns 400 when idToken is missing', async () => {
    const req = new Request('http://localhost/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    })

    const res = await POST(req)
    expect(res.status).toBe(400)
  })

  it('returns 200 and sets cookie for valid idToken', async () => {
    mockCreateSessionCookie.mockResolvedValue('mock-session-cookie')

    const req = new Request('http://localhost/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: 'valid-token' }),
    })

    const res = await POST(req)
    expect(res.status).toBe(200)
    expect(mockCreateSessionCookie).toHaveBeenCalledWith('valid-token')
    expect(mockSet).toHaveBeenCalledWith('__session', 'mock-session-cookie', expect.objectContaining({ httpOnly: true }))
  })

  it('returns 401 for invalid idToken', async () => {
    mockCreateSessionCookie.mockRejectedValue(new Error('Invalid ID token'))

    const req = new Request('http://localhost/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: 'bad-token' }),
    })

    const res = await POST(req)
    expect(res.status).toBe(401)
  })
})
