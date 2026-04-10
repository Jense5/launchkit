'use client'

import { useState } from 'react'
import type { Task } from '@launchkit/shared'
import { Check, ChevronDown, ChevronUp, Copy, ExternalLink } from 'lucide-react'

const categoryColors: Record<string, string> = {
  warming: 'bg-amber-100 text-amber-800',
  post: 'bg-blue-100 text-blue-800',
  outreach: 'bg-purple-100 text-purple-800',
  fix: 'bg-red-100 text-red-800',
  other: 'bg-gray-100 text-gray-800',
}

export function TaskCard({ task: initialTask }: { task: Task }) {
  const [task, setTask] = useState(initialTask)
  const [expanded, setExpanded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const isDone = task.status === 'done'
  const hasContent = task.content || (task.links && task.links.length > 0)

  async function toggleStatus() {
    setLoading(true)
    const newStatus = isDone ? 'todo' : 'done'
    const res = await fetch(`/api/tasks/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    })
    if (res.ok) {
      const updated = await res.json()
      setTask(updated)
    }
    setLoading(false)
  }

  async function copyContent() {
    if (!task.content) return
    await navigator.clipboard.writeText(task.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`rounded-lg border border-border transition-colors ${isDone ? 'bg-muted opacity-60' : 'bg-background'}`}>
      <div className="flex items-start gap-3 p-4">
        <button
          onClick={toggleStatus}
          disabled={loading}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
            isDone ? 'border-accent bg-accent text-accent-foreground' : 'border-border hover:border-accent'
          }`}
        >
          {isDone && <Check className="h-3 w-3" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${isDone ? 'line-through text-muted-foreground' : ''}`}>{task.title}</span>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${categoryColors[task.category] || categoryColors.other}`}>
              {task.category}
            </span>
          </div>
          {task.description && <p className="mt-1 text-sm text-muted-foreground">{task.description}</p>}
        </div>

        {hasContent && (
          <button onClick={() => setExpanded(!expanded)} className="mt-0.5 shrink-0 text-muted-foreground hover:text-foreground">
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        )}
      </div>

      {expanded && hasContent && (
        <div className="border-t border-border px-4 py-3">
          {task.content && (
            <div className="relative">
              <pre className="whitespace-pre-wrap rounded bg-muted p-3 text-sm leading-relaxed">{task.content}</pre>
              <button
                onClick={copyContent}
                className="absolute right-2 top-2 rounded bg-background p-1.5 text-muted-foreground shadow-sm hover:text-foreground"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>
          )}
          {task.links && task.links.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {task.links.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded bg-muted px-2.5 py-1 text-xs font-medium text-foreground hover:bg-border"
                >
                  {link.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
