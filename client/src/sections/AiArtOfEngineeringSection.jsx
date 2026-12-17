import { Star } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { gsap, useGSAP } from '@/animations/gsap/registerGsap'
import { AiChatInlineCard } from '@/components/ai/AiChatInlineCard'
import { TarotSigilArtwork } from '@/components/common/EditorialOrnaments'
import { FRESHER_PROOF_CARDS } from '@/data/sonderMappings'
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref'

const DESKTOP_DRIFT_CONFIG = [
  { y: [35, -20], rot: [-2, -1], scrub: 1.2 },
  { y: [55, -30], rot: [2, 1], scrub: 1.6 },
  { y: [25, -15], rot: [-1.5, -0.5], scrub: 1 },
  { y: [45, -25], rot: [1.5, 0.5], scrub: 1.4 },
  { y: [55, -30], rot: [-2, -1], scrub: 1.6 },
  { y: [40, -20], rot: [2, 1], scrub: 1.3 },
]

const SIGIL_VARIANTS = ['genai', 'frontend', 'backend', 'ml', 'genai', 'ml']

export function AiArtOfEngineeringSection() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const textRef = useRef(null)
  const fitTitleRef = useRef(null)
  const reducedMotion = useReducedMotionPref()

  useEffect(() => {
    const el = fitTitleRef.current
    const parent = el?.parentElement
    if (!el || !parent || typeof window === 'undefined') return undefined

    let rafId = 0
    const fitToWidth = () => {
      rafId = 0
      const cs = window.getComputedStyle(parent)
      const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      if (avail <= 0) return
      let size = parseFloat(window.getComputedStyle(el).fontSize) || 16
      for (let i = 0; i < 5; i += 1) {
        const w = el.getBoundingClientRect().width
        if (w <= 0) break
        const ratio = avail / w
        if (Math.abs(ratio - 1) < 0.002) break
        size *= ratio
        el.style.fontSize = `${size}px`
      }
    }

    const scheduleFit = () => {
      if (!rafId) rafId = requestAnimationFrame(fitToWidth)
    }

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleFit) : null
    ro?.observe(parent)
    window.addEventListener('resize', scheduleFit)
    fitToWidth()
    document.fonts?.ready?.then(fitToWidth)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      ro?.disconnect()
      window.removeEventListener('resize', scheduleFit)
      el.style.fontSize = ''
    }
  }, [])

  useGSAP(
    () => {
      const stage = stageRef.current
      const text = textRef.current
      const cards = gsap.utils.toArray('[data-love-card]', stage)
      if (!stage || !cards.length || !text) return undefined

      const mm = gsap.matchMedia()
      mm.add(
        {
          desk: '(min-width: 992px)',
          tab: '(min-width: 768px) and (max-width: 991px)',
          phone: '(max-width: 767px)',
        },
        (ctx) => {
          const { desk, tab, phone } = ctx.conditions

          if (phone) {
            cards.forEach((card, i) => {
              const dir = i % 2 ? 1 : -1
              if (reducedMotion) {
                gsap.set(card, { rotation: 0.5 * dir })
                return
              }
              gsap.fromTo(
                card,
                { y: 24, rotation: 1.25 * dir },
                {
                  y: -24,
                  rotation: 0.5 * dir,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: card,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                },
              )
            })
            return undefined
          }

          if (desk) {
            cards.forEach((card, i) => {
              const cfg = DESKTOP_DRIFT_CONFIG[i]
              if (!cfg) return
              if (reducedMotion) {
                gsap.set(card, { rotation: cfg.rot[1] })
                return
              }
              gsap.fromTo(
                card,
                { yPercent: cfg.y[0], rotation: cfg.rot[0] },
                {
                  yPercent: cfg.y[1],
                  rotation: cfg.rot[1],
                  ease: 'none',
                  scrollTrigger: {
                    trigger: card,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: cfg.scrub,
                  },
                },
              )
            })

            if (!reducedMotion) {
              gsap.fromTo(
                text,
                { y: '8%' },
                {
                  y: '-8%',
                  ease: 'none',
                  scrollTrigger: {
                    trigger: stage,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 6,
                  },
                },
              )
            }
          }

          if (tab && !reducedMotion) {
            cards.forEach((card, i) => {
              gsap.fromTo(
                card,
                { y: i % 2 ? 60 : 30, rotation: i % 2 ? 1.5 : -1.5 },
                {
                  y: i % 2 ? -60 : -30,
                  rotation: 0,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: card,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                },
              )
            })
          }

          return undefined
        },
      )

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <section
      id="ai-assistant"
      ref={sectionRef}
      data-love-wrap=""
      className="love_wrap bg-blush pt-24 pb-24 lg:pt-32 lg:pb-32"
    >
      <div className="sonder-container relative z-10 mb-10">
        <div className="max-w-2xl">
          <p className="sonder-eyebrow text-burgundy">Credentials &amp; Interactive Copilot</p>
          <h2 className="mt-2 font-serif text-4xl font-bold tracking-tight text-forest-deep sm:text-6xl">
            Ask About My Projects, Stack &amp; Readiness.
          </h2>
        </div>
      </div>

      <div ref={stageRef} className="love_stage">
        <div className="love_lines" aria-hidden="true">
          <div className="love_line" />
          <div className="love_line" />
          <div className="love_line" />
          <div className="love_line" />
          <div className="love_line" />
        </div>

        <div ref={textRef} className="love_title_wrap" aria-hidden="true">
          <div className="love_title_inner">
            <p ref={fitTitleRef} className="love_title">
              RAG
              <br />
              <span className="italic">&amp;</span>
              <br />
              PROOF
            </p>
          </div>
        </div>

        <div role="list" className="love_list">
          {FRESHER_PROOF_CARDS.map((card, index) => (
            <div key={card.id} data-love-card="" role="listitem" className="love_card">
              <figure className="testimonial_card" aria-labelledby={`proof-name-${index + 1}`}>
                <div className="testimonial_card_inner">
                  <div className="testimonial_card_text">
                    <p className="sonder-eyebrow mb-1 text-[10px] text-burgundy">
                      {card.eyebrow}
                    </p>
                    <blockquote>
                      <p>{card.quote}</p>
                    </blockquote>
                    <TarotSigilArtwork
                      variant={SIGIL_VARIANTS[index % SIGIL_VARIANTS.length]}
                      className="testimonial_img"
                    />
                  </div>

                  <div className="testimonial_title" id={`proof-name-${index + 1}`}>
                    <p>{card.title}</p>
                  </div>
                  <div className="testimonial_card_top">
                    <div className="rating_stars" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star key={star} className="h-2.5 w-2.5 fill-current" />
                      ))}
                    </div>
                    <strong className="font-sans text-[11px] font-bold text-forest-deep/80">
                      {card.metric}
                    </strong>
                  </div>
                </div>
                <div className="testimonial_card_sheen" aria-hidden="true" />
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="sonder-container relative z-10 mt-14 lg:mt-20">
        <div className="mx-auto max-w-4xl">
          <AiChatInlineCard />
        </div>
      </div>
    </section>
  )
}
