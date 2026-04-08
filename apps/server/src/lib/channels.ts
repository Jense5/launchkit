import type { Channel } from '@launchkit/shared'
import { supabase } from './supabase'

export async function getVerifiedChannels(): Promise<Channel[]> {
  const { data, error } = await supabase
    .from('channels')
    .select('*')
    .eq('verification_status', 'verified')
    .order('name')

  if (error) throw error
  return (data || []) as Channel[]
}

export async function getChannelsForNiche(nicheTags: string[]): Promise<Channel[]> {
  const allChannels = await getVerifiedChannels()

  // Filter channels whose niche_tags overlap with the requested tags
  // If no tags match, return all verified channels (let the AI decide)
  const matched = allChannels.filter((c) => {
    const tags = c.niche_tags as string[]
    return tags.some((t) => nicheTags.includes(t)) || tags.includes('general')
  })

  return matched.length > 0 ? matched : allChannels
}
