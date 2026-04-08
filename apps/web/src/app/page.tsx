import { ProofSection } from '@/components/ProofSection'
import { Testimonials } from '@/components/Testimonials'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-[720px] px-6 pt-20 pb-16 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-light bg-accent-light px-3.5 py-1.5 text-[13px] font-medium text-accent">
          New — Now with curated channel intelligence
        </div>

        <h1 className="font-serif text-[56px] leading-[1.08] tracking-tight">
          Get your first
          <br />
          <em className="text-accent">100 users</em>
        </h1>

        <p className="mx-auto mt-5 max-w-[480px] text-lg leading-relaxed text-muted-foreground">
          Paste your product URL. Get a 2-week distribution plan with specific channels, draft posts, and effort
          scores.
        </p>

        {/* URL Input */}
        <div className="mx-auto mt-10 flex max-w-[520px] overflow-hidden rounded-[10px] border border-border shadow-sm transition-shadow focus-within:border-accent focus-within:shadow-[0_0_0_3px_rgba(22,163,74,0.1)]">
          <input
            type="url"
            placeholder="https://yourproduct.com"
            className="flex-1 bg-background px-5 py-4 text-[15px] outline-none placeholder:text-muted-foreground/50"
            aria-label="Your product URL"
          />
          <Link
            href="/diagnose"
            className="flex items-center gap-2 bg-accent px-7 py-4 text-[15px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-accent/90"
          >
            Diagnose
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-5 text-[13px] text-muted-foreground">
          <span className="font-medium text-foreground">142 founders</span> diagnosed this week · Avg. time to first
          user: <span className="font-medium text-foreground">4.2 days</span>
        </p>
      </section>

      {/* Proof */}
      <ProofSection />

      {/* Testimonials */}
      <Testimonials />

      {/* CTA */}
      <section className="border-t border-border px-6 py-20 text-center">
        <h2 className="font-serif text-[40px] tracking-tight">Stop building in silence</h2>
        <p className="mt-4 text-base text-muted-foreground">Your product deserves users. Get your plan in 30 seconds.</p>
        <Link
          href="/diagnose"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-foreground px-8 py-3.5 text-base font-medium text-background transition-colors hover:bg-foreground/90"
        >
          Get started free
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </main>
  )
}
