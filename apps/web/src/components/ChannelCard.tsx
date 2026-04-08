'use client'

import { useState } from 'react'
import { Copy, Check, ExternalLink } from 'lucide-react'
import type { ProofChannel } from '@/data/proof-plans'

const difficultyStyles = {
  easy: 'bg-accent-light text-green-700',
  medium: 'bg-amber-50 text-amber-700',
  hard: 'bg-red-50 text-red-700',
} as const

export function ChannelCard({ channel }: { channel: ProofChannel }) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(channel.draftPost)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-lg border border-border bg-background p-5">
      {/* Top row */}
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-[15px] font-semibold">{channel.name}</span>
        <div className="flex gap-2">
          <span className="rounded bg-accent-light px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-accent">
            #{channel.rank} {channel.rankLabel}
          </span>
          <span
            className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${difficultyStyles[channel.difficulty]}`}
          >
            {channel.difficulty}
          </span>
        </div>
      </div>

      {/* Detail */}
      <p className="mb-3 text-[13px] text-muted-foreground">{channel.detail}</p>

      {/* Scores */}
      <div className="mb-3 flex gap-6 text-[12px] text-muted-foreground">
        <span>
          Effort: <strong className="text-foreground">{channel.effortMinutes} min</strong>
        </span>
        <span>
          Est. reach: <strong className="text-foreground">{channel.reachEstimate}</strong>
        </span>
        <span>
          Signup likelihood:{' '}
          <strong className="text-foreground capitalize">{channel.signupLikelihood}</strong>
        </span>
      </div>

      {/* Draft */}
      <div className="relative rounded-md border border-border bg-muted p-3 pr-24">
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Ready-to-post draft
        </p>
        <p className="text-[13px] leading-relaxed text-foreground/80">{channel.draftPost}</p>

        <div className="absolute top-3 right-3 flex gap-1.5">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 rounded border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            aria-label="Copy draft post"
          >
            {copied ? <Check className="h-3 w-3 text-accent" /> : <Copy className="h-3 w-3" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <a
            href={channel.postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 rounded border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            <ExternalLink className="h-3 w-3" />
            Post
          </a>
        </div>
      </div>
    </div>
  )
}
