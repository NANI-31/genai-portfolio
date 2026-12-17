import { Trash2 } from 'lucide-react'
import { AiChatPanelBody } from '@/components/ai/AiChatPanelBody'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { getProjectBySlug } from '@/data/projects'
import { useAiChat } from '@/hooks/useAiChat'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'

export function AiChatDrawer() {
  const {
    isDrawerOpen,
    activeProjectSlug,
    messages,
    serverStatus,
    closeChatDrawer,
    resetHistory,
  } = useAiChat()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const contextProject = activeProjectSlug ? getProjectBySlug(activeProjectSlug) : null

  return (
    <Dialog
      open={isDrawerOpen}
      onOpenChange={(open) => {
        if (!open) closeChatDrawer()
      }}
    >
      <DialogContent
        className={cn(
          'flex flex-col gap-4 overflow-hidden bg-sage p-5 sm:p-6',
          isDesktop
            ? 'bottom-5 left-auto right-5 top-auto h-[84vh] max-h-[700px] w-full max-w-[440px] rounded-3xl'
            : 'bottom-0 left-0 right-0 top-auto h-[90svh] w-full rounded-t-3xl rounded-b-none',
        )}
      >
        <DialogHeader className="border-b border-sage-border pb-3.5">
          <div className="flex items-center justify-between gap-2 pr-9">
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-forest/25 bg-white font-serif text-xs font-bold text-forest-deep">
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
                  <DialogTitle className="text-base">Siva AI</DialogTitle>
                  <span className="rounded-full bg-forest/10 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-forest">
                    {serverStatus === 'online' ? 'Live SSE' : 'Demo Mode'}
                  </span>
                </div>
                <DialogDescription className="text-xs">
                  {contextProject
                    ? `Context: ${contextProject.title}`
                    : 'Gen AI & Full-Stack Copilot'}
                </DialogDescription>
              </div>
            </div>

            {messages.length > 0 ? (
              <button
                type="button"
                onClick={resetHistory}
                aria-label="Clear chat history"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-sage-border bg-white text-forest-deep transition hover:bg-forest hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </DialogHeader>

        <AiChatPanelBody
          transcriptHeightClass="min-h-0"
          onCitationNavigate={closeChatDrawer}
          preventLenis
        />
      </DialogContent>
    </Dialog>
  )
}
