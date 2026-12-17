import { apiClient, normalizeApiError } from '@/lib/apiClient'

function parseSseEventBlock(block) {
  const lines = block.split(/\r?\n/)
  let eventName = 'message'
  const dataLines = []

  for (const line of lines) {
    if (!line || line.startsWith(':')) continue
    if (line.startsWith('event:')) {
      eventName = line.slice(6).trim()
    } else if (line.startsWith('data:')) {
      dataLines.push(line.slice(5).trimStart())
    }
  }

  if (!dataLines.length) return null
  const rawData = dataLines.join('\n')
  if (rawData === '[DONE]') {
    return { eventName: 'done', data: {} }
  }

  try {
    return { eventName, data: JSON.parse(rawData) }
  } catch {
    return { eventName, data: { delta: rawData } }
  }
}

export async function streamChatResponse({
  payload,
  signal,
  onToken,
  onCitations,
  onDone,
}) {
  try {
    const response = await apiClient.post('/chat', payload, {
      adapter: 'fetch',
      responseType: 'stream',
      headers: {
        Accept: 'text/event-stream, application/json',
      },
      signal,
      timeout: 0,
    })

    const contentType = String(response.headers?.['content-type'] || '').toLowerCase()

    if (contentType.includes('application/json')) {
      let jsonBody = response.data
      if (response.data && typeof response.data.getReader === 'function') {
        jsonBody = await new Response(response.data).json()
      }
      if (jsonBody?.reply) {
        onToken?.(jsonBody.reply)
      }
      if (Array.isArray(jsonBody?.sources)) {
        onCitations?.(jsonBody.sources)
      }
      onDone?.({ latencyMs: jsonBody?.latencyMs ?? null })
      return
    }

    if (!response.data || typeof response.data.getReader !== 'function') {
      if (typeof response.data === 'string') {
        onToken?.(response.data)
      }
      onDone?.({ latencyMs: null })
      return
    }

    const reader = response.data.getReader()
    const decoder = new TextDecoder('utf-8')
    let buffer = ''

    while (true) {
      const { value, done } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const frames = buffer.split(/\r?\n\r?\n/)
      buffer = frames.pop() || ''

      for (const frame of frames) {
        const parsed = parseSseEventBlock(frame)
        if (!parsed) continue

        if (parsed.eventName === 'token' || (parsed.eventName === 'message' && parsed.data?.delta)) {
          if (parsed.data?.delta) {
            onToken?.(parsed.data.delta)
          }
        } else if (parsed.eventName === 'citations') {
          if (Array.isArray(parsed.data?.sources)) {
            onCitations?.(parsed.data.sources)
          }
        } else if (parsed.eventName === 'done') {
          onDone?.(parsed.data || {})
        } else if (parsed.eventName === 'error') {
          const streamErr = new Error(parsed.data?.message || 'Streaming error')
          streamErr.streamCode = parsed.data?.code || 'SERVER_ERROR'
          throw streamErr
        }
      }
    }

    if (buffer.trim()) {
      const trailing = parseSseEventBlock(buffer)
      if (trailing?.eventName === 'token' && trailing.data?.delta) {
        onToken?.(trailing.data.delta)
      } else if (trailing?.eventName === 'citations' && Array.isArray(trailing.data?.sources)) {
        onCitations?.(trailing.data.sources)
      }
    }

    onDone?.({ latencyMs: null })
  } catch (error) {
    if (error?.streamCode) {
      throw { code: error.streamCode, message: error.message }
    }
    throw normalizeApiError(error)
  }
}
