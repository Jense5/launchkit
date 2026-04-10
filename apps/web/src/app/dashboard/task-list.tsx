'use client'

import type { Task } from '@launchkit/shared'
import { TaskCard } from './task-card'

export function TaskList({ tasks }: { tasks: Task[] }) {
  const grouped = tasks.reduce<Record<string, Task[]>>((acc, task) => {
    const key = task.clientName || task.client
    if (!acc[key]) acc[key] = []
    acc[key].push(task)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([clientName, clientTasks]) => (
        <div key={clientName}>
          <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">{clientName}</h3>
          <div className="space-y-2">
            {clientTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
