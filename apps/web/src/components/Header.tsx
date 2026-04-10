import Link from 'next/link'
import { getSessionUser } from '@/lib/firebase/session'
import { SignInButton } from './sign-in-button'

export async function Header() {
  const user = await getSessionUser()

  return (
    <header className="flex h-16 items-center justify-between border-b border-border px-6">
      <Link href="/" className="text-lg font-bold tracking-tight">
        LaunchKit
      </Link>
      <nav className="flex items-center gap-6">
        <Link href="#how" className="text-sm text-muted-foreground hover:text-foreground">
          How it works
        </Link>
        <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground">
          About
        </Link>
        {user ? (
          <>
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
              Dashboard
            </Link>
            <form action="/api/auth/signout" method="post">
              <button type="submit" className="text-sm text-muted-foreground hover:text-foreground">
                Sign Out
              </button>
            </form>
          </>
        ) : (
          <SignInButton />
        )}
      </nav>
    </header>
  )
}
