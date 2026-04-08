import Link from 'next/link'
import { isSupabaseConfigured, createClient } from '@/lib/supabase/server'

export async function Header() {
  let user = null

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient()
      const { data } = await supabase.auth.getUser()
      user = data.user
    } catch {
      // Supabase unavailable — render unauthenticated header
    }
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-border px-6">
      <Link href="/" className="text-lg font-bold tracking-tight">
        LaunchKit
      </Link>
      <nav className="flex items-center gap-6">
        <Link href="#proof" className="text-sm text-muted-foreground hover:text-foreground">
          Examples
        </Link>
        {user ? (
          <>
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
              My Plans
            </Link>
            <form action="/auth/signout" method="post">
              <button type="submit" className="text-sm text-muted-foreground hover:text-foreground">
                Sign Out
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/auth/login" className="text-sm text-muted-foreground hover:text-foreground">
              Sign in
            </Link>
            <Link
              href="/diagnose"
              className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Get started
            </Link>
          </>
        )}
      </nav>
    </header>
  )
}
