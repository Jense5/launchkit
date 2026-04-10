import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/firebase/session'

export default async function DashboardPage() {
  const user = await getSessionUser()

  if (!user) {
    redirect('/')
  }

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-4 text-muted-foreground">Welcome, {user.email}</p>
      <div className="mt-8 rounded-lg border border-border p-12 text-center">
        <p className="text-muted-foreground">Agency dashboard coming soon.</p>
      </div>
    </main>
  )
}
