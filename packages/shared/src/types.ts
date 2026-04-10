export interface Task {
  id: string
  client: string
  clientName: string
  title: string
  description?: string
  content?: string
  links?: { label: string; url: string }[]
  status: 'todo' | 'done'
  date: string
  category: 'warming' | 'post' | 'outreach' | 'fix' | 'other'
  createdAt: string
  completedAt?: string
}

export type TaskCreate = Omit<Task, 'id' | 'createdAt' | 'completedAt'>
