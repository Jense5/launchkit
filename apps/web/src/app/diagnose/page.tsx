'use client'

import { useState, useRef } from 'react'
import { ArrowRight, Loader2, CheckCircle2, Circle, AlertCircle } from 'lucide-react'
import { ChannelCard } from '@/components/ChannelCard'
import type { DiagnosisEvent, DiagnosisPlanChannel } from '@launchkit/shared'

type Step = 'scraping' | 'analyzing' | 'matching' | 'generating'
const STEPS: { key: Step; label: string }[] = [
  { key: 'scraping', label: 'Scraping your landing page' },
  { key: 'matching', label: 'Matching channels from our database' },
  { key: 'analyzing', label: 'Identifying your audience' },
  { key: 'generating', label: 'Generating your distribution plan' },
]

export default function DiagnosePage() {
  const [url, setUrl] = useState('')
  const [pastedText, setPastedText] = useState('')
  const [showPasteBox, setShowPasteBox] = useState(false)
  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState<Step | null>(null)
  const [completedSteps, setCompletedSteps] = useState<Set<Step>>(new Set())
  const [error, setError] = useState<string | null>(null)
  const [plan, setPlan] = useState<DiagnosisPlanChannel[] | null>(null)
  const [slug, setSlug] = useState<string | null>(null)
  const [diagnosisUrl, setDiagnosisUrl] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  async function handleDiagnose() {
    if (!url && !pastedText) return

    setLoading(true)
    setError(null)
    setPlan(null)
    setCurrentStep(null)
    setCompletedSteps(new Set())

    abortRef.current = new AbortController()

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001'
      const response = await fetch(`${backendUrl}/diagnose`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pastedText ? { pastedText } : { url }),
        signal: abortRef.current.signal,
      })

      if (!response.ok || !response.body) {
        throw new Error('Failed to connect to diagnosis server')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const event = JSON.parse(line.slice(6)) as DiagnosisEvent

          if (event.type === 'progress') {
            if (currentStep) {
              setCompletedSteps((prev) => new Set([...prev, currentStep]))
            }
            setCurrentStep(event.step)
          } else if (event.type === 'complete') {
            setCompletedSteps(new Set(STEPS.map((s) => s.key)))
            setPlan(event.diagnosis.plan)
            setSlug(event.diagnosis.slug)
            setDiagnosisUrl(event.diagnosis.url)
          } else if (event.type === 'error') {
            setError(event.message)
            if (event.recoverable) {
              setShowPasteBox(true)
            }
          }
        }
      }
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setError('Could not connect to the diagnosis server. Make sure the Express server is running on port 3001.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Plan view
  if (plan && plan.length > 0) {
    const totalEffort = plan.reduce((sum, c) => sum + c.effort_minutes, 0)
    return (
      <main className="mx-auto max-w-[800px] px-6 py-12">
        <div className="mb-2 flex items-baseline justify-between">
          <h1 className="font-serif text-[28px]">Your Distribution Plan</h1>
          <span className="text-[13px] text-muted-foreground">{diagnosisUrl}</span>
        </div>

        {/* Actions */}
        <div className="mb-6 flex gap-2">
          {slug && (
            <button
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/plan/${slug}`)
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-[13px] font-medium transition-colors hover:border-foreground/30"
            >
              Share link
            </button>
          )}
          <button className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-[13px] font-medium transition-colors hover:border-foreground/30">
            Email to me
          </button>
          <button
            onClick={() => {
              setPlan(null)
              setSlug(null)
              setError(null)
              setCompletedSteps(new Set())
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-[13px] font-medium transition-colors hover:border-foreground/30"
          >
            Regenerate
          </button>
        </div>

        {/* Stats */}
        <div className="mb-6 flex gap-8">
          <div className="text-center">
            <div className="text-[28px] font-bold leading-none">{plan.length}</div>
            <div className="mt-1 text-[12px] uppercase tracking-wide text-muted-foreground">Channels</div>
          </div>
          <div className="text-center">
            <div className="text-[28px] font-bold leading-none">~{totalEffort}m</div>
            <div className="mt-1 text-[12px] uppercase tracking-wide text-muted-foreground">Total effort</div>
          </div>
        </div>

        {/* Channel cards */}
        <div className="space-y-3">
          {plan.map((channel, i) => (
            <ChannelCard
              key={channel.name}
              channel={{
                ...channel,
                rank: i + 1,
                rankLabel: i === 0 ? 'Best fit' : `#${i + 1}`,
                effortMinutes: channel.effort_minutes,
                reachEstimate: channel.reach_estimate,
                signupLikelihood: channel.signup_likelihood,
                draftPost: channel.draft_post,
                postUrl: channel.post_url || '',
                detail: channel.why,
              }}
            />
          ))}
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-[520px] px-6 py-20">
      <h1 className="text-center font-serif text-[36px] tracking-tight">Diagnose your product</h1>
      <p className="mt-3 text-center text-base text-muted-foreground">
        Paste your URL and get a specific distribution plan in under 30 seconds.
      </p>

      {/* URL Input */}
      {!loading && (
        <div className="mt-10">
          <div className="flex overflow-hidden rounded-[10px] border border-border shadow-sm transition-shadow focus-within:border-accent focus-within:shadow-[0_0_0_3px_rgba(22,163,74,0.1)]">
            <input
              type="url"
              placeholder="https://yourproduct.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleDiagnose()}
              className="flex-1 bg-background px-5 py-4 text-[15px] outline-none placeholder:text-muted-foreground/50"
              aria-label="Your product URL"
              disabled={loading}
            />
            <button
              onClick={handleDiagnose}
              disabled={!url && !pastedText}
              className="flex items-center gap-2 bg-accent px-7 py-4 text-[15px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-accent/90 disabled:opacity-50"
            >
              Diagnose
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Paste fallback */}
          {!showPasteBox && (
            <button
              onClick={() => setShowPasteBox(true)}
              className="mt-3 text-[13px] text-muted-foreground hover:text-foreground"
            >
              Can&apos;t scrape your site? Paste text instead
            </button>
          )}

          {showPasteBox && (
            <div className="mt-4">
              <textarea
                placeholder="Paste your landing page text here..."
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                className="w-full rounded-lg border border-border bg-background p-3 text-[14px] outline-none placeholder:text-muted-foreground/50 focus:border-accent"
                rows={6}
              />
              <button
                onClick={handleDiagnose}
                disabled={!pastedText}
                className="mt-2 w-full rounded-md bg-accent py-3 text-[15px] font-semibold text-white transition-colors hover:bg-accent/90 disabled:opacity-50"
              >
                Analyze text
              </button>
            </div>
          )}
        </div>
      )}

      {/* Loading steps */}
      {loading && (
        <div className="mt-12">
          <div className="space-y-4">
            {STEPS.map((step) => {
              const isDone = completedSteps.has(step.key)
              const isActive = currentStep === step.key
              return (
                <div key={step.key} className="flex items-center gap-3">
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                  ) : isActive ? (
                    <Loader2 className="h-4 w-4 animate-spin text-accent" />
                  ) : (
                    <Circle className="h-4 w-4 text-border" />
                  )}
                  <span
                    className={`text-[14px] ${isDone ? 'text-accent' : isActive ? 'font-medium text-foreground' : 'text-muted-foreground'}`}
                  >
                    {step.label}
                  </span>
                </div>
              )
            })}
          </div>
          <div className="mt-6 h-0.5 overflow-hidden rounded-full bg-border">
            <div
              className="h-full bg-accent transition-all duration-500"
              style={{ width: `${((completedSteps.size + (currentStep ? 0.5 : 0)) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-8 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-4 w-4 text-destructive" />
            <p className="text-[14px] text-destructive">{error}</p>
          </div>
        </div>
      )}
    </main>
  )
}
