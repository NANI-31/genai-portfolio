import { ArrowUp, Bot, Square } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { AiMessageBubble } from '@/components/ai/AiMessageBubble'
import { AiPromptChips } from '@/components/ai/AiPromptChips'
import { AiStatusBanner } from '@/components/ai/AiStatusBanner'
import { useAiChat } from '@/hooks/useAiChat'

export function AiChatPanelBody({
  transcriptHeightClass = 'h-80',
  onCitationNavigate,
  preventLenis = false,
}) {
  const {
    messages,
    status,
    errorInfo,
    isStreaming,
    sendMessage,
    stopStreaming,
  } = useAiChat()

  const [input, setInput] = useState('')
  const scrollContainerRef = useRef(null)
  const textareaRef = useRef(null)
  const nearBottomRef = useRef(true)

  const handleScroll = () => {
    const el = scrollContainerRef.current
    if (!el) return
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight
    nearBottomRef.current = distanceFromBottom < 48
  }

  const handleTranscriptWheel = (event) => {
    if (preventLenis) return
    const el = scrollContainerRef.current
    if (!el) return

    const canScrollInternally = el.scrollHeight > el.clientHeight + 1
    if (!canScrollInternally) return

    const scrollingUp = event.deltaY < 0
    const scrollingDown = event.deltaY > 0
    const canScrollUp = el.scrollTop > 0
    const canScrollDown = el.scrollTop + el.clientHeight < el.scrollHeight - 1

    if ((scrollingUp && canScrollUp) || (scrollingDown && canScrollDown)) {
      event.stopPropagation()
    }
  }

  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el || !nearBottomRef.current) return
    el.scrollTop = el.scrollHeight
  }, [messages])

  const resizeTextarea = (el) => {
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }

  const submitPrompt = (text) => {
    const trimmed = String(text || '').trim()
    if (!trimmed || isStreaming) return
    nearBottomRef.current = true
    setInput('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
    sendMessage(trimmed)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submitPrompt(input)
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        onWheel={handleTranscriptWheel}
        data-lenis-prevent={preventLenis ? '' : undefined}
        className={`flex-1 space-y-4 overflow-y-auto pr-1 [scrollbar-width:thin] ${transcriptHeightClass}`}
      >
        {!messages.length ? (
          <div className="flex h-full flex-col justify-between gap-5 py-2">
            <div className="space-y-3 pt-1">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-forest/25 bg-white text-forest">
                <Bot className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-xl font-bold text-forest-deep">
                  Explore Siva&apos;s Engineering Depth
                </h3>
                <p className="text-xs leading-relaxed text-forest-deep/75">
                  Ask about LangGraph workflows, FAISS RAG guardrails, Scikit-learn pipelines, or MERN deployments.
                </p>
              </div>
            </div>

            <AiPromptChips onSelectPrompt={submitPrompt} disabled={isStreaming} />
          </div>
        ) : (
          messages.map((msg, index) => (
            <AiMessageBubble
              key={msg.id}
              message={msg}
              isStreamingThis={
                isStreaming && index === messages.length - 1 && msg.role === 'assistant'
              }
              onCitationNavigate={onCitationNavigate}
            />
          ))
        )}
      </div>

      {messages.length > 0 ? (
        <AiPromptChips compact onSelectPrompt={submitPrompt} disabled={isStreaming} />
      ) : null}

      <AiStatusBanner status={status} errorInfo={errorInfo} />

      <form
        onSubmit={(event) => {
          event.preventDefault()
          submitPrompt(input)
        }}
        className="space-y-1.5"
      >
        <div className="flex items-end gap-2 rounded-2xl border border-sage-border bg-white px-3.5 py-2 transition focus-within:border-forest">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(event) => {
              setInput(event.target.value)
              resizeTextarea(event.target)
            }}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about Siva..."
            aria-label="Ask Siva's AI Assistant"
            className="max-h-[120px] flex-1 resize-none overflow-y-hidden bg-transparent py-1.5 text-sm leading-5 text-forest-deep placeholder:text-forest-deep/50 focus:outline-none"
          />

          {isStreaming ? (
            <button
              type="button"
              onClick={stopStreaming}
              aria-label="Stop generating response"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-rose bg-rose/15 text-burgundy transition hover:bg-rose/25"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-forest text-white transition hover:bg-forest-deep disabled:cursor-not-allowed disabled:bg-sage-border disabled:text-forest-deep/40"
            >
              <ArrowUp className="h-4 w-4 stroke-[2.25]" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between px-1 font-sans text-[10px] font-semibold uppercase tracking-wider text-forest-deep/55">
          <span>Enter to send · Shift+Enter for new line</span>
          <span>Ctrl+K</span>
        </div>
      </form>
    </div>
  )
}
