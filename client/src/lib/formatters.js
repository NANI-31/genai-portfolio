/**
 * Truncate text cleanly at word boundaries when exceeding maxLength.
 * @param {string} text
 * @param {number} [maxLength=140]
 * @returns {string}
 */
export function truncateText(text, maxLength = 140) {
  if (!text || text.length <= maxLength) {
    return text || ''
  }
  const clipped = text.slice(0, maxLength).trimEnd()
  const lastSpace = clipped.lastIndexOf(' ')
  return `${lastSpace > 40 ? clipped.slice(0, lastSpace) : clipped}...`
}

/**
 * Normalize free-form titles into URL-safe lowercase slugs.
 * @param {string} value
 * @returns {string}
 */
export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Allow only safe http(s) or relative root links for external anchors.
 * @param {string | undefined | null} url
 * @returns {string | null}
 */
export function sanitizeUrl(url) {
  if (!url || typeof url !== 'string') {
    return null
  }
  const trimmed = url.trim()
  if (trimmed.startsWith('/')) {
    return trimmed
  }
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : null
  } catch {
    return null
  }
}

/**
 * Format millisecond latency into a human-friendly mono badge string.
 * @param {number | undefined | null} ms
 * @returns {string}
 */
export function formatLatency(ms) {
  if (typeof ms !== 'number' || Number.isNaN(ms) || ms < 0) {
    return ''
  }
  return ms >= 1000 ? `${(ms / 1000).toFixed(2)}s` : `${Math.round(ms)}ms`
}

/**
 * Split safe markdown text into block segments (`paragraph`, `list`, `code`)
 * without using HTML injection.
 * @param {string} text
 * @returns {Array<{ type: 'paragraph' | 'list' | 'code', content?: string, items?: string[], lang?: string }>}
 */
export function parseSafeMarkdownBlocks(text) {
  if (!text) return []

  const blocks = []
  const lines = String(text).split(/\r?\n/)
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim()
      const codeLines = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i += 1
      }
      blocks.push({ type: 'code', lang, content: codeLines.join('\n') })
      i += 1
      continue
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, '').trim())
        i += 1
      }
      blocks.push({ type: 'list', items })
      continue
    }

    if (!line.trim()) {
      i += 1
      continue
    }

    const paragraphLines = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !/^\s*[-*]\s+/.test(lines[i])
    ) {
      paragraphLines.push(lines[i].trim())
      i += 1
    }
    blocks.push({ type: 'paragraph', content: paragraphLines.join(' ') })
  }

  return blocks
}
