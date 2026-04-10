import { describe, it, expect, vi, beforeEach } from 'vitest'

const mockRunTransaction = vi.fn()

vi.mock('@/lib/firebase/admin', () => ({
  getAdminDb: () => ({
    collection: vi.fn().mockReturnValue({
      doc: vi.fn().mockReturnValue({}),
    }),
    runTransaction: mockRunTransaction,
  }),
}))

describe('POST /api/waitlist', () => {
  let POST: (request: Request) => Promise<Response>

  beforeEach(async () => {
    vi.clearAllMocks()
    const mod = await import('./route')
    POST = mod.POST
  })

  it('returns 400 for invalid email', async () => {
    const req = new Request('http://localhost/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'not-an-email' }),
    })

    const res = await POST(req)
    expect(res.status).toBe(400)
    const body = await res.json()
    expect(body.error).toMatch(/valid email/)
  })

  it('returns 200 for new email', async () => {
    mockRunTransaction.mockResolvedValue(true)

    const req = new Request('http://localhost/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com' }),
    })

    const res = await POST(req)
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body.message).toMatch(/on the list/)
  })

  it('returns 409 for duplicate email', async () => {
    mockRunTransaction.mockResolvedValue(false)

    const req = new Request('http://localhost/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'existing@example.com' }),
    })

    const res = await POST(req)
    expect(res.status).toBe(409)
    const body = await res.json()
    expect(body.error).toMatch(/already/)
  })

  it('returns 500 on Firestore error', async () => {
    mockRunTransaction.mockRejectedValue(new Error('Firestore unavailable'))

    const req = new Request('http://localhost/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com' }),
    })

    const res = await POST(req)
    expect(res.status).toBe(500)
    const body = await res.json()
    expect(body.error).toMatch(/went wrong/)
  })
})
