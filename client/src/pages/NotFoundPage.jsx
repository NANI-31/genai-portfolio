import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router'
import { ROUTE_PATHS } from '@/config/navigation'

export default function NotFoundPage() {
  useEffect(() => {
    document.title = '404 — Page Not Found | Siva Chundu'
  }, [])

  return (
    <div className="sonder-container flex min-h-[75vh] flex-col items-center justify-center py-32 text-center">
      <p className="sonder-eyebrow text-burgundy">404 Error</p>
      <h1 className="sonder-display mt-3 text-6xl font-bold italic text-forest-deep sm:text-8xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm text-forest-deep/75">
        The route you requested is unavailable. Return to the main editorial showcase.
      </p>
      <Link
        to={ROUTE_PATHS.HOME}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 font-serif text-sm font-bold text-blush transition hover:bg-forest-deep"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </div>
  )
}
