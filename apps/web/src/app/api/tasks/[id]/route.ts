import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase/admin'
import { getSessionUser } from '@/lib/firebase/session'

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const body = await request.json()
  const db = getAdminDb()
  const ref = db.collection('tasks').doc(id)
  const doc = await ref.get()

  if (!doc.exists) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const updates: Record<string, unknown> = {}
  if (body.status !== undefined) {
    updates.status = body.status
    updates.completedAt = body.status === 'done' ? new Date().toISOString() : null
  }
  if (body.title !== undefined) updates.title = body.title
  if (body.description !== undefined) updates.description = body.description

  await ref.update(updates)
  const updated = await ref.get()
  return NextResponse.json({ id: updated.id, ...updated.data() })
}
