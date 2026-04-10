import { describe, it, expect, vi } from 'vitest'

vi.mock('@/lib/firebase/session', () => ({
  getSessionUser: vi.fn().mockResolvedValue(null),
}))

vi.mock('./sign-in-button', () => ({
  SignInButton: () => 'SignInButton',
}))

describe('Header', () => {
  it('module can be imported', async () => {
    const mod = await import('./Header')
    expect(mod.Header).toBeDefined()
  })
})
