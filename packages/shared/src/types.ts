export type { Database } from './database.types'

export type Channel = {
  id: string
  name: string
  type: 'reddit' | 'forum' | 'twitter' | 'hn' | 'community' | 'other'
  url: string
  post_url: string | null
  community_size: number | null
  posting_rules: string | null
  self_promo_policy: string | null
  best_time_to_post: string | null
  difficulty: 'easy' | 'medium' | 'hard'
  account_requirements: string | null
  last_verified: string
  source: 'manual' | 'automated'
  verification_status: 'verified' | 'ai_suggested' | 'rejected'
  niche_tags: string[]
  created_at: string
}

export type DiagnosisPlanChannel = {
  name: string
  type: string
  why: string
  effort_minutes: number
  reach_estimate: string
  reach_score: number
  signup_likelihood: 'low' | 'medium' | 'high'
  draft_post: string
  suggested_day: number
  difficulty: 'easy' | 'medium' | 'hard'
  post_url: string | null
}

export type DiagnosisAIAnalysis = {
  audience: string
  channels: DiagnosisPlanChannel[]
}

export type Diagnosis = {
  id: string
  user_id: string
  url: string
  slug: string
  scraped_content: string | null
  ai_analysis: DiagnosisAIAnalysis | null
  plan: DiagnosisPlanChannel[]
  created_at: string
}

// SSE event types for streaming diagnosis progress
export type DiagnosisEvent =
  | { type: 'progress'; step: 'scraping' | 'analyzing' | 'matching' | 'generating'; message: string }
  | { type: 'complete'; diagnosis: Diagnosis }
  | { type: 'error'; message: string; recoverable: boolean }
