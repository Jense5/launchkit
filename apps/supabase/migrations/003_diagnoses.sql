-- User diagnosis results
CREATE TABLE public.diagnoses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  scraped_content TEXT,
  ai_analysis JSONB,
  plan JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.diagnoses ENABLE ROW LEVEL SECURITY;

-- Users can view their own diagnoses
CREATE POLICY "Users can view own diagnoses" ON public.diagnoses
  FOR SELECT USING (auth.uid() = user_id);

-- Users can insert their own diagnoses
CREATE POLICY "Users can insert own diagnoses" ON public.diagnoses
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Public access to diagnoses by slug (shareable plans)
CREATE POLICY "Anyone can view diagnoses by slug" ON public.diagnoses
  FOR SELECT USING (true);

-- Index for slug lookups (shareable URLs)
CREATE INDEX idx_diagnoses_slug ON public.diagnoses(slug);

-- Index for user's diagnoses
CREATE INDEX idx_diagnoses_user_id ON public.diagnoses(user_id);

-- Index for duplicate URL detection per user
CREATE INDEX idx_diagnoses_user_url ON public.diagnoses(user_id, url);
