'use client'

import { useState } from 'react'
import { proofPlans } from '@/data/proof-plans'
import { ChannelCard } from './ChannelCard'

export function ProofSection() {
  const [activeNiche, setActiveNiche] = useState(0)
  const plan = proofPlans[activeNiche]

  return (
    <section id="proof" className="mx-auto max-w-[1100px] px-6 pt-10 pb-20">
      <p className="mb-8 text-center text-[13px] font-medium uppercase tracking-[1.5px] text-muted-foreground">
        See a real plan
      </p>

      {/* Niche tabs */}
      <div className="mb-8 flex justify-center">
        <div className="inline-flex overflow-hidden rounded-lg border border-border">
          {proofPlans.map((p, i) => (
            <button
              key={p.niche}
              onClick={() => setActiveNiche(i)}
              className={`border-r border-border px-6 py-2.5 text-[14px] font-medium transition-colors last:border-r-0 ${
                i === activeNiche ? 'bg-foreground text-background' : 'bg-background text-muted-foreground hover:text-foreground'
              }`}
            >
              {p.niche}
            </button>
          ))}
        </div>
      </div>

      {/* Plan preview */}
      <div className="rounded-xl border border-border bg-muted p-8">
        {/* Meta */}
        <div className="mb-6 flex items-baseline justify-between border-b border-border pb-4">
          <h3 className="text-lg font-semibold">Distribution Plan</h3>
          <span className="text-[13px] text-muted-foreground">{plan.url}</span>
        </div>

        {/* Stats */}
        <div className="mb-6 flex gap-8">
          {[
            { value: plan.totalChannels, label: 'Channels' },
            { value: plan.totalActions, label: 'Actions' },
            { value: plan.totalEffort, label: 'Total effort' },
            { value: plan.estimatedReach, label: 'Est. reach' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-[28px] font-bold leading-none">{stat.value}</div>
              <div className="mt-1 text-[12px] uppercase tracking-wide text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Channels */}
        <div className="space-y-3">
          {plan.channels.map((channel) => (
            <ChannelCard key={channel.name} channel={channel} />
          ))}
        </div>
      </div>
    </section>
  )
}
