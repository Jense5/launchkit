import { createClient } from '@supabase/supabase-js'

if (!process.env.SUPABASE_URL) {
  console.warn('SUPABASE_URL is not set — server routes that need the database will fail')
}
if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('SUPABASE_SERVICE_ROLE_KEY is not set — server routes that need the database will fail')
}

export const supabase = createClient(
  process.env.SUPABASE_URL || 'http://localhost:54321',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder',
)
