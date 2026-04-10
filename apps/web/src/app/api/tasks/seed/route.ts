import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase/admin'
import { getSessionUser } from '@/lib/firebase/session'
import type { Task } from '@launchkit/shared'

export async function POST(request: NextRequest) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { tasks }: { tasks: Omit<Task, 'id' | 'createdAt'>[] } = await request.json()
  const db = getAdminDb()

  const batch = db.batch()
  const created: Task[] = []

  for (const task of tasks) {
    const ref = db.collection('tasks').doc()
    const now = new Date().toISOString()
    const full: Task = { ...task, id: ref.id, createdAt: now }
    batch.set(ref, full)
    created.push(full)
  }

  await batch.commit()
  return NextResponse.json({ count: created.length }, { status: 201 })
}
