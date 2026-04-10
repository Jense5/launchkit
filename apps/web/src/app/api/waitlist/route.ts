import { NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase/admin'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const email = body.email?.trim()

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }

    const db = getAdminDb()
    const docRef = db.collection('waitlist').doc(email)
    const added = await db.runTransaction(async (tx) => {
      const doc = await tx.get(docRef)
      if (doc.exists) return false
      tx.set(docRef, { email, createdAt: new Date().toISOString() })
      return true
    })

    if (!added) {
      return NextResponse.json({ error: "You're already on the list!" }, { status: 409 })
    }

    return NextResponse.json({ message: "You're on the list!" })
  } catch {
    return NextResponse.json({ error: 'Something went wrong. Try again later.' }, { status: 500 })
  }
}
