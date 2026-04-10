import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/firebase/session'
import { getAdminDb } from '@/lib/firebase/admin'
import type { Task } from '@launchkit/shared'
import { TaskList } from './task-list'

export default async function DashboardPage() {
  const user = await getSessionUser()
  if (!user) redirect('/')

  const db = getAdminDb()
  const today = new Date().toISOString().split('T')[0]!

  const [todoSnapshot, recentDoneSnapshot] = await Promise.all([
    db.collection('tasks').where('status', '==', 'todo').orderBy('date', 'asc').orderBy('client', 'asc').get(),
    db
      .collection('tasks')
      .where('status', '==', 'done')
      .orderBy('completedAt', 'desc')
      .limit(20)
      .get(),
  ])

  const todoTasks: Task[] = todoSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Task)
  const doneTasks: Task[] = recentDoneSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Task)

  const todayTasks = todoTasks.filter((t) => t.date === today)
  const upcomingTasks = todoTasks.filter((t) => t.date > today)
  const overdueTasks = todoTasks.filter((t) => t.date < today)

  return (
    <main className="mx-auto max-w-5xl p-6 pb-20">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Ops Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {today} &middot; {user.email}
        </p>
      </div>

      {todoTasks.length === 0 && doneTasks.length === 0 ? (
        <div className="rounded-lg border border-border p-12 text-center">
          <p className="text-muted-foreground">No tasks yet. Kit will push tasks here as they come up.</p>
        </div>
      ) : (
        <div className="space-y-10">
          {overdueTasks.length > 0 && (
            <section>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-destructive">Overdue</h2>
              <TaskList tasks={overdueTasks} />
            </section>
          )}

          {todayTasks.length > 0 && (
            <section>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">Today</h2>
              <TaskList tasks={todayTasks} />
            </section>
          )}

          {upcomingTasks.length > 0 && (
            <section>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Upcoming</h2>
              <TaskList tasks={upcomingTasks} />
            </section>
          )}

          {doneTasks.length > 0 && (
            <section>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Recently Done</h2>
              <TaskList tasks={doneTasks} />
            </section>
          )}
        </div>
      )}
    </main>
  )
}
