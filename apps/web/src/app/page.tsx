import { ArrowRight } from 'lucide-react'
import { WaitlistForm } from '@/components/WaitlistForm'

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-[720px] px-6 pt-20 pb-16 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-light bg-accent-light px-3.5 py-1.5 text-[13px] font-medium text-accent">
          Taking on 3–5 free projects
        </div>

        <h1 className="font-serif text-[56px] leading-[1.08] tracking-tight">
          You built it. Let&apos;s get
          <br />
          it to <em className="text-accent">100 users</em>
        </h1>

        <p className="mx-auto mt-5 max-w-[480px] text-lg leading-relaxed text-muted-foreground">
          You built something people need. I&apos;ll handle getting it in front of them — so you can keep shipping.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            href="#apply"
            className="inline-flex items-center gap-2 rounded-md bg-foreground px-8 py-3.5 text-base font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Apply for a free spot
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#how" className="text-sm text-muted-foreground hover:text-foreground">
            See how it works
          </a>
        </div>
      </section>

      {/* Problem */}
      <section className="border-t border-border px-6 py-20">
        <div className="mx-auto max-w-[720px]">
          <p className="mb-4 text-center text-[13px] font-medium uppercase tracking-[1.5px] text-muted-foreground">
            The problem
          </p>
          <h2 className="text-center font-serif text-[40px] tracking-tight">Great products die in silence</h2>
          <p className="mx-auto mt-4 max-w-[560px] text-center text-base leading-relaxed text-muted-foreground">
            You posted on Reddit. Wrote a blog post. Tweeted into the void. Maybe tried Product Hunt and got buried on
            page 3. You&apos;re not bad at marketing — you just don&apos;t have someone in your corner helping you
            execute, week after week.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t border-border px-6 py-20">
        <div className="mx-auto max-w-[720px]">
          <h2 className="mb-12 text-center font-serif text-[40px] tracking-tight">How it works</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                num: '1',
                title: 'Tell me about your product',
                description:
                  'Share your product link and what you\u2019ve tried. I read every application and respond within 48 hours.',
              },
              {
                num: '2',
                title: 'Get a distribution plan',
                description:
                  'I\u2019ll audit your positioning, find where your users hang out, and build a 2-week action plan.',
              },
              {
                num: '3',
                title: 'Launch together',
                description:
                  'I\u2019ll draft posts, refine your messaging, and adapt the plan as results come in. You focus on building.',
              },
            ].map((step) => (
              <div key={step.num} className="text-center">
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent-light text-[16px] font-bold text-accent">
                  {step.num}
                </div>
                <h3 className="text-[15px] font-semibold">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-border px-6 py-20">
        <div className="mx-auto flex max-w-[720px] flex-col items-start gap-8 md:flex-row">
          <div className="mx-auto flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-full bg-muted text-[13px] text-muted-foreground md:mx-0">
            Photo
          </div>
          <div>
            <h2 className="font-serif text-[28px] tracking-tight">Hey, I&apos;m Jensen</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              I run Oaklaunch, a one-man distribution studio. I realized most indie founders don&apos;t need another
              strategy deck — they need someone to actually do the distribution work with them.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              So I&apos;m personally helping a small number of builders get their first users. I do the research, write
              the posts, warm the communities, and adapt the plan as results come in. You focus on building.
            </p>
            <p className="mt-3 text-[13px] text-accent">
              No catch. I&apos;m building my playbook and case studies. Your success is my proof.
            </p>
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="border-t border-border bg-muted px-6 py-20 text-center">
        <h2 className="font-serif text-[40px] tracking-tight">Apply for a free spot</h2>
        <p className="mx-auto mt-4 max-w-[480px] text-base text-muted-foreground">
          Tell me about your product and what you&apos;ve tried so far. I review every application personally and
          respond within 48 hours.
        </p>
        <a
          href="mailto:jensen@oaklaunch.com?subject=Distribution%20Help%20Application&body=Hey%20Jensen%2C%0A%0AI%E2%80%99d%20like%20to%20apply%20for%20a%20free%20distribution%20spot.%0A%0AProduct%20URL%3A%20%0A%0AWhat%20I%E2%80%99ve%20tried%20so%20far%3A%20%0A%0AQuick%20description%3A%20"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-foreground px-8 py-3.5 text-base font-medium text-background transition-colors hover:bg-foreground/90"
        >
          Tell me what you&apos;re building
          <ArrowRight className="h-4 w-4" />
        </a>
        <p className="mt-3 text-[13px] text-muted-foreground">Free — no strings attached</p>
      </section>

      {/* Waitlist */}
      <section className="border-t border-border px-6 py-20 text-center">
        <h2 className="font-serif text-[28px] tracking-tight">Not ready yet? Get the playbook.</h2>
        <p className="mt-3 mb-6 text-[15px] text-muted-foreground">
          I&apos;ll send you what&apos;s working for the founders I&apos;m helping — real tactics, real results, no
          fluff.
        </p>
        <WaitlistForm />
      </section>
    </main>
  )
}
