import { Router } from 'express'
import { Resend } from 'resend'
import { supabase } from '../lib/supabase'
import type { DiagnosisPlanChannel } from '@launchkit/shared'

export const emailPlanRouter = Router()

emailPlanRouter.post('/', async (req, res) => {
  const { diagnosisId, email } = req.body as { diagnosisId?: string; email?: string }

  if (!diagnosisId || !email) {
    res.status(400).json({ error: 'diagnosisId and email are required' })
    return
  }

  // Basic email validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: 'Invalid email address' })
    return
  }

  if (!process.env.RESEND_API_KEY) {
    res.status(503).json({ error: 'Email service not configured' })
    return
  }

  try {
    const { data: diagnosis, error } = await supabase
      .from('diagnoses')
      .select('*')
      .eq('id', diagnosisId)
      .single()

    if (error || !diagnosis) {
      res.status(404).json({ error: 'Plan not found' })
      return
    }

    const channels = diagnosis.plan as DiagnosisPlanChannel[]
    const channelList = channels
      .map(
        (ch, i) =>
          `${i + 1}. ${ch.name} (${ch.difficulty}) — ${ch.effort_minutes} min, reach: ${ch.reach_estimate}\n` +
          `   Draft: "${ch.draft_post.slice(0, 100)}..."`,
      )
      .join('\n\n')

    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error: sendError } = await resend.emails.send({
      from: 'LaunchKit <noreply@launchkit.dev>',
      to: email,
      subject: `Your distribution plan for ${diagnosis.url}`,
      text: `Your 2-Week Distribution Plan\n${diagnosis.url}\n\n${channels.length} channels · ${channels.reduce((sum, c) => sum + c.effort_minutes, 0)} min total effort\n\n${channelList}\n\nView full plan: ${process.env.SITE_URL || 'http://localhost:3000'}/plan/${diagnosis.slug}`,
    })

    if (sendError) {
      console.error('Resend error:', sendError)
      res.status(500).json({ error: 'Failed to send email. Your plan is saved — copy the shareable link instead.' })
      return
    }

    res.json({ ok: true })
  } catch (err) {
    console.error('Email error:', err)
    res.status(500).json({ error: 'Failed to send email' })
  }
})
