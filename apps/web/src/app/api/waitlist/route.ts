import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const email = body.email?.trim()

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({ error: 'Server configuration error.' }, { status: 500 })
    }

    const supabase = createClient(supabaseUrl, supabaseKey)
    const { error } = await supabase.from('waitlist').insert({ email })

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json({ error: "You're already on the list!" }, { status: 409 })
      }
      return NextResponse.json({ error: 'Something went wrong. Try again later.' }, { status: 500 })
    }

    return NextResponse.json({ message: "You're on the list!" })
  } catch {
    return NextResponse.json({ error: 'Something went wrong. Try again later.' }, { status: 500 })
  }
}
