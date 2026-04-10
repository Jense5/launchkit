'use client'

import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '@/lib/firebase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function SignInButton() {
  const router = useRouter()
  const [error, setError] = useState('')

  async function handleSignIn() {
    setError('')
    try {
      const result = await signInWithPopup(auth, googleProvider)

      if (!result.user.email?.endsWith('@jbcapital.be')) {
        await auth.signOut()
        setError('Only @jbcapital.be accounts are allowed.')
        return
      }

      const idToken = await result.user.getIdToken()
      const res = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      })

      if (!res.ok) {
        setError('Failed to create session. Try again.')
        return
      }

      router.push('/dashboard')
      router.refresh()
    } catch {
      // Sign-in cancelled or failed — silent
    }
  }

  return (
    <div>
      <button
        onClick={handleSignIn}
        className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
      >
        Sign In
      </button>
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  )
}
