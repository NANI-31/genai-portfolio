import { AlertTriangle, WifiOff } from 'lucide-react'

export function AiStatusBanner({ status, errorInfo }) {
  if (status === 'streaming') {
    return (
      <div
        role="status"
        className="flex items-center gap-2 rounded-xl border border-forest/25 bg-forest/10 px-3 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-forest"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-forest" aria-hidden="true" />
        <span>Streaming response...</span>
      </div>
    )
  }

  if (status === 'error' && errorInfo) {
    return (
      <div
        role="alert"
        className="flex items-start gap-2 rounded-xl border border-rose/40 bg-rose/10 px-3 py-2 font-sans text-xs text-burgundy"
      >
        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <span>{errorInfo.message}</span>
      </div>
    )
  }

  if (status === 'offline') {
    return (
      <div
        role="status"
        className="flex items-center gap-2 rounded-xl border border-sage-border bg-white px-3 py-1.5 font-sans text-[11px] text-forest-deep/80"
      >
        <WifiOff className="h-3 w-3 shrink-0 text-burgundy" />
        <span>Live backend offline — showing verified resume highlights.</span>
      </div>
    )
  }

  return null
}
