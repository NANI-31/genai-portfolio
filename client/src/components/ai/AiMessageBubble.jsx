import { Check, Copy, ExternalLink, FileText } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { getProjectBySlug } from '@/data/projects'
import { formatLatency, parseSafeMarkdownBlocks } from '@/lib/formatters'

function renderInlineFormatting(text, keyPrefix) {
  const segments = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return segments.map((segment, idx) => {
    if (segment.startsWith('**') && segment.endsWith('**')) {
      return (
        <strong key={`${keyPrefix}-${idx}`} className="font-semibold text-forest-deep">
          {segment.slice(2, -2)}
        </strong>
      )
    }
    if (segment.startsWith('`') && segment.endsWith('`')) {
      return (
        <code
          key={`${keyPrefix}-${idx}`}
          className="rounded bg-forest/10 px-1.5 py-0.5 font-mono text-xs text-forest"
        >
          {segment.slice(1, -1)}
        </code>
      )
    }
    return segment
  })
}

export function AiMessageBubble({ message, isStreamingThis = false, onCitationNavigate }) {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)
  const isUser = message.role === 'user'

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-sm border border-forest/20 bg-forest px-4 py-2.5 text-sm leading-relaxed text-white">
          {message.content}
        </div>
      </div>
    )
  }

  const blocks = parseSafeMarkdownBlocks(message.content)
  const latencyLabel = formatLatency(message.latencyMs)

  return (
    <div className="flex items-start gap-2.5">
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-forest/25 bg-white font-serif text-[11px] font-bold text-forest-deep">
        SC
      </div>

      <div className="min-w-0 flex-1 space-y-2">
        <div className="rounded-2xl rounded-tl-sm border border-sage-border bg-white px-4 py-3 text-sm leading-relaxed text-forest-deep/90">
          {!message.content && isStreamingThis ? (
            <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-forest">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-forest" />
              Thinking...
            </span>
          ) : (
            <div className="space-y-2">
              {blocks.map((block, index) => {
                if (block.type === 'code') {
                  return (
                    <pre
                      key={index}
                      className="overflow-x-auto rounded-xl border border-sage-border bg-forest-deep p-3 font-mono text-xs text-white"
                    >
                      <code>{block.content}</code>
                    </pre>
                  )
                }

                if (block.type === 'list') {
                  return (
                    <ul key={index} className="list-disc space-y-1 pl-5">
                      {block.items.map((item, itemIdx) => (
                        <li key={itemIdx}>
                          {renderInlineFormatting(item, `${index}-${itemIdx}`)}
                        </li>
                      ))}
                    </ul>
                  )
                }

                return (
                  <p key={index}>
                    {renderInlineFormatting(block.content, `p-${index}`)}
                  </p>
                )
              })}
              {isStreamingThis ? (
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-1.5 animate-pulse bg-forest align-middle"
                />
              ) : null}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {message.citations?.map((citation) => {
              const matchedProject = citation.slug ? getProjectBySlug(citation.slug) : null
              if (!matchedProject) {
                return (
                  <span
                    key={`${citation.title}-${citation.section}`}
                    className="inline-flex items-center gap-1 rounded-full border border-sage-border bg-white px-2.5 py-0.5 font-sans text-[11px] text-forest-deep/80"
                  >
                    <FileText className="h-3 w-3 text-burgundy" />
                    {citation.title}
                  </span>
                )
              }

              return (
                <Link
                  key={matchedProject.slug}
                  to={`/projects/${matchedProject.slug}`}
                  onClick={() => onCitationNavigate?.()}
                  className="inline-flex items-center gap-1 rounded-full border border-forest/25 bg-forest/8 px-2.5 py-0.5 font-sans text-[11px] font-medium text-forest transition hover:bg-forest hover:text-white"
                >
                  <FileText className="h-3 w-3" />
                  <span>{citation.title}</span>
                  <ExternalLink className="h-2.5 w-2.5" />
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            {latencyLabel ? (
              <span className="font-mono text-[11px] text-forest-deep/60">{latencyLabel}</span>
            ) : null}
            {message.content ? (
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy assistant response"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 font-sans text-[11px] text-forest-deep/70 transition hover:bg-forest/10 hover:text-forest-deep"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-forest" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
