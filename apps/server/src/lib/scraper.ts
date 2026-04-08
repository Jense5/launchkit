import * as cheerio from 'cheerio'

export type ScrapeResult =
  | { ok: true; content: string; title: string }
  | { ok: false; error: string }

export async function scrapeUrl(url: string): Promise<ScrapeResult> {
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000)

    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'LaunchKit/1.0 (distribution diagnosis tool)',
        Accept: 'text/html',
      },
    })

    clearTimeout(timeout)

    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}` }
    }

    const html = await response.text()
    const $ = cheerio.load(html)

    // Remove scripts, styles, nav, footer
    $('script, style, nav, footer, header, iframe, noscript').remove()

    const title = $('title').text().trim() || $('h1').first().text().trim() || ''
    const metaDescription = $('meta[name="description"]').attr('content') || ''
    const ogDescription = $('meta[property="og:description"]').attr('content') || ''

    // Get body text, clean up whitespace
    const bodyText = $('body')
      .text()
      .replace(/\s+/g, ' ')
      .trim()

    // Combine: title + meta + body, limit to 5000 chars
    const content = [
      title && `Title: ${title}`,
      metaDescription && `Description: ${metaDescription}`,
      ogDescription && ogDescription !== metaDescription && `OG Description: ${ogDescription}`,
      bodyText,
    ]
      .filter(Boolean)
      .join('\n\n')
      .slice(0, 5000)

    if (content.length < 50) {
      return { ok: false, error: 'Page content too thin' }
    }

    return { ok: true, content, title }
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return { ok: false, error: 'Timeout' }
    }
    return { ok: false, error: err instanceof Error ? err.message : 'Unknown error' }
  }
}
