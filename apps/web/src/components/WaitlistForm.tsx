'use client'

import { useState } from 'react'

type FormState = 'idle' | 'loading' | 'success' | 'error'

export function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<FormState>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return

    setState('loading')
    setMessage('')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })

      const data = await res.json()

      if (res.ok) {
        setState('success')
        setMessage(data.message)
        setEmail('')
      } else {
        setState(res.status === 409 ? 'success' : 'error')
        setMessage(data.error)
      }
    } catch {
      setState('error')
      setMessage('Check your connection and try again.')
    }
  }

  if (state === 'success') {
    return (
      <div className="mx-auto max-w-[420px] rounded-lg border border-accent/30 bg-accent-light px-6 py-4 text-center text-[15px] text-accent">
        {message}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-[420px] gap-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        required
        className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-[14px] outline-none transition-colors focus:border-accent"
        disabled={state === 'loading'}
      />
      <button
        type="submit"
        disabled={state === 'loading'}
        className="whitespace-nowrap rounded-lg bg-accent px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-accent/90 disabled:opacity-50"
      >
        {state === 'loading' ? 'Joining...' : 'Join waitlist'}
      </button>
      {state === 'error' && <p className="mt-2 text-[13px] text-destructive">{message}</p>}
    </form>
  )
}
