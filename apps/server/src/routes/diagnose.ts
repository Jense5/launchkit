import { Router } from 'express'
import { nanoid } from 'nanoid'
import type { DiagnosisEvent } from '@launchkit/shared'
import { supabase } from '../lib/supabase'
import { scrapeUrl } from '../lib/scraper'
import { generateDiagnosisPlan } from '../lib/claude'
import { getVerifiedChannels } from '../lib/channels'

export const diagnoseRouter = Router()

function sendSSE(res: Express.Response, event: DiagnosisEvent) {
  // @ts-expect-error Express Response typing
  res.write(`data: ${JSON.stringify(event)}\n\n`)
}

diagnoseRouter.post('/', async (req, res) => {
  const { url, pastedText } = req.body as { url?: string; pastedText?: string }

  if (!url && !pastedText) {
    res.status(400).json({ error: 'url or pastedText is required' })
    return
  }

  // TODO: Add JWT auth check and rate limiting once auth is wired up
  // For now, diagnoses work without auth for development

  // Set up SSE
  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  res.flushHeaders()

  try {
    // Step 1: Scrape (or use pasted text)
    let content: string
    let title = ''

    if (pastedText) {
      sendSSE(res, { type: 'progress', step: 'scraping', message: 'Using your pasted text' })
      content = pastedText.slice(0, 5000)
    } else {
      sendSSE(res, { type: 'progress', step: 'scraping', message: 'Scraping your landing page...' })
      const scrapeResult = await scrapeUrl(url!)

      if (!scrapeResult.ok) {
        sendSSE(res, {
          type: 'error',
          message: `Couldn't read your page: ${scrapeResult.error}. Try pasting your landing page text instead.`,
          recoverable: true,
        })
        res.end()
        return
      }

      content = scrapeResult.content
      title = scrapeResult.title
    }

    // Step 2: Get channels from DB
    sendSSE(res, { type: 'progress', step: 'matching', message: 'Matching channels from our database...' })
    const channels = await getVerifiedChannels()

    if (channels.length === 0) {
      sendSSE(res, {
        type: 'error',
        message: 'No channels in the database yet. Seed the channel database first.',
        recoverable: false,
      })
      res.end()
      return
    }

    // Step 3: Generate plan with Claude
    sendSSE(res, { type: 'progress', step: 'analyzing', message: 'Identifying your audience...' })

    let analysis
    try {
      analysis = await generateDiagnosisPlan(content, channels)
    } catch (err) {
      // Retry once
      sendSSE(res, { type: 'progress', step: 'generating', message: 'Retrying analysis...' })
      try {
        analysis = await generateDiagnosisPlan(content, channels)
      } catch {
        const message =
          err instanceof Error && err.message === 'AI returned invalid JSON'
            ? 'Analysis produced unexpected results. Try again or paste your page text instead.'
            : 'Analysis failed. Please try again.'
        sendSSE(res, { type: 'error', message, recoverable: true })
        res.end()
        return
      }
    }

    if (!analysis.channels || analysis.channels.length === 0) {
      sendSSE(res, {
        type: 'error',
        message: 'No distribution channels found for your niche. Try adding more detail about your product.',
        recoverable: true,
      })
      res.end()
      return
    }

    sendSSE(res, { type: 'progress', step: 'generating', message: 'Generating your distribution plan...' })

    // Step 4: Store in database
    const slug = nanoid(10)
    const { data: diagnosis, error: dbError } = await supabase
      .from('diagnoses')
      .insert({
        url: url || 'pasted-text',
        slug,
        scraped_content: content,
        ai_analysis: analysis,
        plan: analysis.channels,
        // user_id will be set when auth is wired up
      })
      .select()
      .single()

    if (dbError) {
      console.error('DB error storing diagnosis:', dbError)
      // Still return the plan even if storage fails
      sendSSE(res, {
        type: 'complete',
        diagnosis: {
          id: 'temp-' + nanoid(6),
          user_id: '',
          url: url || 'pasted-text',
          slug,
          scraped_content: content,
          ai_analysis: analysis,
          plan: analysis.channels,
          created_at: new Date().toISOString(),
        },
      })
    } else {
      sendSSE(res, { type: 'complete', diagnosis })
    }
  } catch (err) {
    console.error('Diagnosis error:', err)
    sendSSE(res, {
      type: 'error',
      message: 'Something went wrong. Please try again in a moment.',
      recoverable: true,
    })
  }

  res.end()
})
