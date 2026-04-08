import { redirect } from 'next/navigation'
import { isSupabaseConfigured, createClient } from '@/lib/supabase/server'

export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    redirect('/')
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-2xl font-bold">My Plans</h1>
      <p className="mt-4 text-muted-foreground">Welcome, {user.email}</p>
      <div className="mt-8 rounded-lg border border-border p-12 text-center">
        <p className="text-muted-foreground">No plans yet. Diagnose your first product.</p>
        <a
          href="/diagnose"
          className="mt-4 inline-block rounded-md bg-foreground px-6 py-2.5 text-sm font-medium text-background"
        >
          Get started
        </a>
      </div>
    </main>
  )
}
