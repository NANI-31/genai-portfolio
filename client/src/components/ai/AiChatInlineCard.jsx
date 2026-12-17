import { Maximize2, Trash2 } from 'lucide-react'
import { AiChatPanelBody } from '@/components/ai/AiChatPanelBody'
import { EditorialButton } from '@/components/ui/button'
import { useAiChat } from '@/hooks/useAiChat'
import { cn } from '@/lib/cn'

export function AiChatInlineCard() {
  const { messages, serverStatus, openChatDrawer, resetHistory } = useAiChat()

  return (
    <div className="sonder-tarot-card relative p-6 shadow-[0_20px_60px_rgba(32,50,40,0.12)] sm:p-8">
      <div className="relative z-10 border-b border-sage-border pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-forest/25 bg-white font-serif text-sm font-bold text-forest-deep">
              SC
              <span
                aria-hidden="true"
                className={cn(
                  'absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-sage',
                  serverStatus === 'online' ? 'bg-forest' : 'bg-rose',
                )}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-lg font-bold text-forest-deep">
                  Siva AI Copilot
                </h3>
                <span className="rounded-full bg-forest/10 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-forest">
                  {serverStatus === 'online' ? 'Live SSE' : 'Offline FAQ Fallback'}
                </span>
              </div>
              <p className="text-xs text-forest-deep/70">
                SSE stream client via /api/chat · Ctrl+K synced drawer
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {messages.length > 0 ? (
              <button
                type="button"
                onClick={resetHistory}
                aria-label="Clear conversation"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-sage-border bg-white text-forest-deep transition hover:bg-forest hover:text-white"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            ) : null}

            <EditorialButton
              variant="outline"
              size="sm"
              onClick={() => openChatDrawer()}
              aria-label="Expand AI Assistant drawer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Expand</span>
            </EditorialButton>
          </div>
        </div>
      </div>

      <div className="relative z-10 pt-5">
        <AiChatPanelBody transcriptHeightClass="h-[340px]" />
      </div>
    </div>
  )
}
