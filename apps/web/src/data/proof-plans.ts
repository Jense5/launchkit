export type ProofChannel = {
  name: string
  rank: number
  rankLabel: string
  difficulty: 'easy' | 'medium' | 'hard'
  detail: string
  effortMinutes: number
  reachEstimate: string
  signupLikelihood: 'low' | 'medium' | 'high'
  draftPost: string
  postUrl: string
}

export type ProofPlan = {
  niche: string
  url: string
  totalChannels: number
  totalActions: number
  totalEffort: string
  estimatedReach: string
  channels: ProofChannel[]
}

export const proofPlans: ProofPlan[] = [
  {
    niche: 'Chess Education',
    url: 'openingcoach.org',
    totalChannels: 7,
    totalActions: 14,
    totalEffort: '~4h',
    estimatedReach: '~2.4K',
    channels: [
      {
        name: 'r/chess',
        rank: 1,
        rankLabel: 'Best fit',
        difficulty: 'easy',
        detail: '876K members · Self-promo OK in weekly thread (Tuesdays) · High engagement on educational content',
        effortMinutes: 20,
        reachEstimate: '800–1.2K',
        signupLikelihood: 'high',
        draftPost:
          'I built a free tool that analyzes your chess openings and suggests personalized study plans based on your playing style. It uses your recent games to find where you\'re losing the most material in the opening. Would love feedback from the community.',
        postUrl: 'https://www.reddit.com/r/chess/',
      },
      {
        name: 'Lichess Forums — General',
        rank: 2,
        rankLabel: 'Niche match',
        difficulty: 'medium',
        detail: 'Core chess community · Technical audience · Need Lichess account with 10+ games',
        effortMinutes: 15,
        reachEstimate: '300–500',
        signupLikelihood: 'high',
        draftPost:
          'Fellow chess nerds: I analyzed 10,000 games at the 1200–1600 rating level and found the 5 openings where players lose the most material in the first 15 moves. Built a free coach that gives you a personalized plan.',
        postUrl: 'https://lichess.org/forum/general-chess-discussion',
      },
    ],
  },
  {
    niche: 'SaaS Tool',
    url: 'invoiceflow.io',
    totalChannels: 6,
    totalActions: 12,
    totalEffort: '~3.5h',
    estimatedReach: '~1.8K',
    channels: [
      {
        name: 'r/SaaS',
        rank: 1,
        rankLabel: 'Best fit',
        difficulty: 'easy',
        detail: '45K members · Weekly "Share your startup" thread · Founder-friendly community',
        effortMinutes: 15,
        reachEstimate: '400–600',
        signupLikelihood: 'high',
        draftPost:
          'I was spending 3 hours a week chasing unpaid invoices. Built a tool that auto-sends payment reminders with escalating urgency. 47% of overdue invoices get paid within 24 hours of the first reminder. Free for up to 10 clients.',
        postUrl: 'https://www.reddit.com/r/SaaS/',
      },
      {
        name: 'Indie Hackers',
        rank: 2,
        rankLabel: 'High engagement',
        difficulty: 'easy',
        detail: 'Active founder community · Product launches get good traction · Show revenue numbers for engagement',
        effortMinutes: 25,
        reachEstimate: '500–800',
        signupLikelihood: 'medium',
        draftPost:
          'I built InvoiceFlow because I was tired of manually following up on late payments. It auto-sends reminders that escalate from friendly to firm. Currently at $0 MRR but 12 beta users. Here\'s what I learned building it.',
        postUrl: 'https://www.indiehackers.com/',
      },
    ],
  },
  {
    niche: 'Dev Tool',
    url: 'devmetrics.app',
    totalChannels: 5,
    totalActions: 10,
    totalEffort: '~3h',
    estimatedReach: '~3.2K',
    channels: [
      {
        name: 'Hacker News — Show HN',
        rank: 1,
        rankLabel: 'Highest reach',
        difficulty: 'hard',
        detail: 'Massive reach but unpredictable · Need established HN account · Best posted 9-11am ET weekdays',
        effortMinutes: 30,
        reachEstimate: '1.5K–3K',
        signupLikelihood: 'medium',
        draftPost:
          'Show HN: DevMetrics — See which pull requests actually ship value. We track cycle time, review bottlenecks, and deploy frequency across your team. Connects to GitHub in 30 seconds. Free for teams under 10.',
        postUrl: 'https://news.ycombinator.com/submit',
      },
      {
        name: 'r/programming',
        rank: 2,
        rankLabel: 'Large audience',
        difficulty: 'hard',
        detail: '6.2M members · Strict rules against self-promo · Frame as technical insight, not product',
        effortMinutes: 20,
        reachEstimate: '800–1.5K',
        signupLikelihood: 'low',
        draftPost:
          'We analyzed 50,000 pull requests and found that PRs with more than 400 changed lines take 3x longer to merge and are 2x more likely to cause production incidents. Here\'s what the data says about optimal PR size.',
        postUrl: 'https://www.reddit.com/r/programming/',
      },
    ],
  },
  {
    niche: 'Design',
    url: 'designtokens.io',
    totalChannels: 6,
    totalActions: 11,
    totalEffort: '~3h',
    estimatedReach: '~1.5K',
    channels: [
      {
        name: 'r/UI_Design',
        rank: 1,
        rankLabel: 'Best fit',
        difficulty: 'easy',
        detail: '120K members · Show your work posts do well · Active design discussion',
        effortMinutes: 15,
        reachEstimate: '300–500',
        signupLikelihood: 'high',
        draftPost:
          'I built a tool that extracts design tokens from any Figma file and generates a CSS/Tailwind theme file in one click. No more manually copying hex codes and spacing values. Would love feedback from designers who work with developers.',
        postUrl: 'https://www.reddit.com/r/UI_Design/',
      },
      {
        name: 'Designer News',
        rank: 2,
        rankLabel: 'Niche match',
        difficulty: 'medium',
        detail: 'Curated design community · Higher quality bar · Need account with some history',
        effortMinutes: 20,
        reachEstimate: '200–400',
        signupLikelihood: 'medium',
        draftPost:
          'The gap between design and development is still mostly manual. I built DesignTokens to bridge it — extract tokens from Figma, output CSS variables or Tailwind config. Curious if other designers have found better workflows.',
        postUrl: 'https://www.designernews.co/',
      },
    ],
  },
]
