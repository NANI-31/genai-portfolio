import { ArrowUpRight, Sparkles } from 'lucide-react'
import { STARTER_PROMPTS } from '@/data/assistantPrompts'

export function AiPromptChips({
  onSelectPrompt,
  disabled = false,
  compact = false,
}) {
  if (compact) {
    return (
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {STARTER_PROMPTS.map((item) => (
          <button
            key={item.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelectPrompt(item.prompt)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-forest/20 bg-white px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-forest-deep transition hover:border-forest hover:bg-forest hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles className="h-3 w-3 text-rose" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {STARTER_PROMPTS.map((item) => (
        <button
          key={item.id}
          type="button"
          disabled={disabled}
          onClick={() => onSelectPrompt(item.prompt)}
          className="group flex cursor-pointer items-start justify-between gap-2 rounded-xl border border-sage-border bg-white/95 p-3 text-left transition hover:border-forest hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <div className="space-y-1">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-forest">
              {item.label}
            </p>
            <p className="line-clamp-2 text-xs leading-relaxed text-forest-deep/75">
              {item.prompt}
            </p>
          </div>
          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-burgundy transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      ))}
    </div>
  )
}
