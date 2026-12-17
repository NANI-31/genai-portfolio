import { useRef, useState } from 'react'
import { ScrollTrigger, useGSAP } from '@/animations/gsap/registerGsap'
import { TarotSigilArtwork } from '@/components/common/EditorialOrnaments'
import { VALUES_WHEEL_ITEMS } from '@/data/sonderMappings'
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref'
import { cn } from '@/lib/cn'

const SIGIL_ORDER = ['genai', 'frontend', 'ml', 'backend', 'genai']

export function ValuesWheelSection() {
  const sectionRef = useRef(null)
  const slotRefs = useRef([])
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = useReducedMotionPref()

  useGSAP(
    () => {
      const updateWheelPositions = (progress) => {
        const count = VALUES_WHEEL_ITEMS.length
        const centerIndex = progress * (count - 1)
        const nearest = Math.round(centerIndex)
        setActiveIndex((prev) => (prev === nearest ? prev : nearest))

        const angleStepRad = (22 * Math.PI) / 180
        const radius = 195

        slotRefs.current.forEach((slotEl, idx) => {
          if (!slotEl) return
          const delta = idx - centerIndex
          const theta = delta * angleStepRad
          const clampedTheta = Math.max(Math.min(theta, Math.PI / 2), -Math.PI / 2)
          const y = radius * Math.sin(clampedTheta)
          const cos = Math.max(Math.cos(clampedTheta), 0.28)
          const scaleX = 0.88 + cos * 0.12
          const opacity = Math.max(0.24, Math.pow(cos, 2.1))

          slotEl.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scaleX.toFixed(3)}, ${cos.toFixed(3)})`
          slotEl.style.opacity = opacity.toFixed(3)
        })
      }

      updateWheelPositions(0)

      if (reducedMotion) return undefined

      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate(self) {
          updateWheelPositions(self.progress)
        },
      })

      return () => trigger.kill()
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  const current = VALUES_WHEEL_ITEMS[activeIndex] || VALUES_WHEEL_ITEMS[0]

  return (
    <section ref={sectionRef} className="relative bg-blush lg:min-h-[160vh]">
      <div className="sonder-container flex flex-col justify-between py-16 lg:sticky lg:top-0 lg:h-[100svh] lg:py-24">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sage-border pb-4">
          <p className="sonder-eyebrow text-burgundy">How I Engineer Systems</p>
          <p className="sonder-eyebrow text-forest">{current.eyebrow}</p>
        </div>

        <div className="relative my-10 grid flex-1 items-center gap-8 lg:grid-cols-12">
          <div className="hidden justify-center lg:col-span-3 lg:flex">
            <div
              key={`left-${activeIndex}`}
              className="flex h-44 w-44 items-center justify-center rounded-full border border-sage-border bg-sage/60 text-forest transition-all duration-500"
            >
              <TarotSigilArtwork
                variant={SIGIL_ORDER[activeIndex]}
                className="h-28 w-28"
              />
            </div>
          </div>

          <div className="relative flex h-[300px] items-center justify-center overflow-hidden lg:col-span-6">
            {VALUES_WHEEL_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  slotRefs.current[idx] = el
                }}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'absolute cursor-pointer select-none whitespace-nowrap font-serif2 text-4xl font-bold uppercase tracking-[-0.03em] transition-colors sm:text-5xl xl:text-5xl',
                  idx === activeIndex ? 'text-burgundy' : 'text-forest-deep/45',
                )}
              >
                {item.label}
              </div>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-3">
            <p className="font-serif text-lg leading-relaxed text-forest-deep sm:text-xl">
              {current.statement}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-forest/8 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-forest"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-sage-border pt-4">
          <span className="sonder-eyebrow text-forest-deep/60">
            0{activeIndex + 1} / 0{VALUES_WHEEL_ITEMS.length}
          </span>
          <div className="flex gap-2">
            {VALUES_WHEEL_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Select ${item.label}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'h-2 w-8 cursor-pointer rounded-full transition-colors',
                  idx === activeIndex ? 'bg-forest' : 'bg-sage-border',
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
