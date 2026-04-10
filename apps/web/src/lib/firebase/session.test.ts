import { describe, it, expect, vi, beforeEach } from 'vitest'

const mockVerifySessionCookie = vi.fn()
const mockCreateSessionCookie = vi.fn().mockResolvedValue('mock-session-cookie')
const mockGet = vi.fn()

vi.mock('next/headers', () => ({
  cookies: vi.fn().mockResolvedValue({
    get: mockGet,
  }),
}))

vi.mock('./admin', () => ({
  getAdminAuth: () => ({
    verifySessionCookie: mockVerifySessionCookie,
    createSessionCookie: mockCreateSessionCookie,
  }),
}))

describe('getSessionUser', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns null when no session cookie exists', async () => {
    mockGet.mockReturnValue(undefined)

    const { getSessionUser } = await import('./session')
    const user = await getSessionUser()
    expect(user).toBeNull()
    expect(mockVerifySessionCookie).not.toHaveBeenCalled()
  })

  it('returns decoded user for valid @jbcapital.be session', async () => {
    const decoded = { email: 'jensen@jbcapital.be', uid: 'abc123' }
    mockGet.mockReturnValue({ value: 'valid-cookie' })
    mockVerifySessionCookie.mockResolvedValue(decoded)

    const { getSessionUser } = await import('./session')
    const user = await getSessionUser()
    expect(user).toEqual(decoded)
    expect(mockVerifySessionCookie).toHaveBeenCalledWith('valid-cookie', true)
  })

  it('returns null for expired or invalid session cookie', async () => {
    mockGet.mockReturnValue({ value: 'expired-cookie' })
    mockVerifySessionCookie.mockRejectedValue(new Error('Session cookie has been revoked'))

    const { getSessionUser } = await import('./session')
    const user = await getSessionUser()
    expect(user).toBeNull()
  })

  it('returns null for valid cookie with non-@jbcapital.be email', async () => {
    const decoded = { email: 'hacker@gmail.com', uid: 'xyz789' }
    mockGet.mockReturnValue({ value: 'valid-cookie' })
    mockVerifySessionCookie.mockResolvedValue(decoded)

    const { getSessionUser } = await import('./session')
    const user = await getSessionUser()
    expect(user).toBeNull()
  })
})

describe('createSessionCookie', () => {
  it('wraps adminAuth.createSessionCookie with expiry', async () => {
    const { createSessionCookie } = await import('./session')
    const result = await createSessionCookie('test-id-token')
    expect(result).toBe('mock-session-cookie')
  })
})
