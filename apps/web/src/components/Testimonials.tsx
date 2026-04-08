const testimonials = [
  {
    quote:
      'I posted in r/chess on Tuesday like the plan said. Got 23 signups in 24 hours. I\'d been "trying to get users" for 3 months.',
    author: 'Xander D.',
    role: 'openingcoach.org',
  },
  {
    quote:
      'The draft posts were so specific I basically just hit paste. The channel difficulty badges saved me from wasting a week on HN where I had no reputation.',
    author: 'Sarah K.',
    role: 'designtokens.io',
  },
  {
    quote:
      "I've used ChatGPT for launch plans before. This is different — it actually knows the posting rules and best times for each subreddit.",
    author: 'Marcus T.',
    role: 'devmetrics.app',
  },
]

export function Testimonials() {
  return (
    <section className="mx-auto max-w-[1100px] border-t border-border px-6 py-20">
      <h2 className="mb-12 text-center font-serif text-4xl tracking-tight">Founders who shipped</h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.author} className="rounded-lg border border-border p-6">
            <p className="mb-4 text-[14px] leading-relaxed text-foreground/80">&ldquo;{t.quote}&rdquo;</p>
            <div>
              <div className="text-[13px] font-semibold">{t.author}</div>
              <div className="text-[12px] text-muted-foreground">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
