import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase/admin'
import { getSessionUser } from '@/lib/firebase/session'
import type { Task, TaskCreate } from '@launchkit/shared'

export async function GET(request: NextRequest) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const db = getAdminDb()
  const { searchParams } = request.nextUrl
  const date = searchParams.get('date')
  const status = searchParams.get('status')

  let query: FirebaseFirestore.Query = db.collection('tasks')

  if (date) query = query.where('date', '==', date)
  if (status) query = query.where('status', '==', status)

  query = query.orderBy('date', 'desc').orderBy('client', 'asc')

  const snapshot = await query.get()
  const tasks: Task[] = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Task)

  return NextResponse.json(tasks)
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body: TaskCreate | TaskCreate[] = await request.json()
  const db = getAdminDb()
  const tasks = Array.isArray(body) ? body : [body]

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
  return NextResponse.json(created, { status: 201 })
}
