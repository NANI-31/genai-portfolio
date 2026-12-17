import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useAiChat } from '@/hooks/useAiChat'
import { cn } from '@/lib/cn'

export function StickyCtaBar() {
  const { openChatDrawer, isDrawerOpen } = useAiChat()
  const [activeStackProject, setActiveStackProject] = useState(null)
  const [hideInExcludedZone, setHideInExcludedZone] = useState(true)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const stackObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible?.target) {
          setActiveStackProject({
            slug: visible.target.getAttribute('data-cta-slug'),
            label: visible.target.getAttribute('data-cta-label'),
          })
        } else {
          setActiveStackProject(null)
        }
      },
      { threshold: 0.45 },
    )

    const visibleExcludedIds = new Set(['hero'])
    const excludedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id
          if (!id) return
          if (entry.isIntersecting) visibleExcludedIds.add(id)
          else visibleExcludedIds.delete(id)
        })
        setHideInExcludedZone(visibleExcludedIds.size > 0)
      },
      { threshold: 0.15 },
    )

    document.querySelectorAll('[data-cta-slug]').forEach((el) => stackObserver.observe(el))
    document.querySelectorAll('#hero, #contact, #footer-curtain').forEach((el) => excludedObserver.observe(el))

    return () => {
      stackObserver.disconnect()
      excludedObserver.disconnect()
    }
  }, [])

  const isHidden = isDrawerOpen || hideInExcludedZone

  return (
    <div
      className={cn(
        'pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-4 transition-all duration-300',
        isHidden ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100',
      )}
    >
      <div
        className={cn(
          'shadow-[0_18px_48px_rgba(15,23,42,0.32)]',
          isHidden ? 'pointer-events-none' : 'pointer-events-auto',
        )}
      >
        {activeStackProject?.slug ? (
          <Link
            to={`/projects/${activeStackProject.slug}`}
            className="sonder-inset-btn"
          >
            <span className="sonder-inset-btn__frame font-serif text-base font-bold tracking-tight text-white sm:text-lg">
              <span className="sonder-inset-btn__dot" aria-hidden="true" />
              <span>{activeStackProject.label}</span>
              <span className="sonder-inset-btn__dot" aria-hidden="true" />
            </span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => openChatDrawer()}
            className="sonder-inset-btn"
          >
            <span className="sonder-inset-btn__frame font-serif text-base font-bold tracking-tight text-white sm:text-lg">
              <span className="sonder-inset-btn__dot" aria-hidden="true" />
              <span>Ask Siva&apos;s AI</span>
              <span className="sonder-inset-btn__dot" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
    </div>
  )
}
