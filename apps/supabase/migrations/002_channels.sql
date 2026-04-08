-- Distribution channels with curated metadata
CREATE TABLE public.channels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('reddit', 'forum', 'twitter', 'hn', 'community', 'other')),
  url TEXT NOT NULL,
  post_url TEXT, -- direct link to posting destination
  community_size INTEGER,
  posting_rules TEXT,
  self_promo_policy TEXT,
  best_time_to_post TEXT,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  account_requirements TEXT,
  last_verified TIMESTAMPTZ DEFAULT NOW(),
  source TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'automated')),
  verification_status TEXT NOT NULL DEFAULT 'verified' CHECK (verification_status IN ('verified', 'ai_suggested', 'rejected')),
  niche_tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.channels ENABLE ROW LEVEL SECURITY;

-- Channels are readable by everyone (public data)
CREATE POLICY "Channels are publicly readable" ON public.channels
  FOR SELECT USING (true);

-- Only service role can insert/update/delete channels
-- (no user-facing write policies needed)
