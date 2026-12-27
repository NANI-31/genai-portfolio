import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { useGSAP } from '@/animations/gsap/registerGsap'
import { animateWordBlurScrub } from '@/animations/gsap/scrollPresets'
import { SITE_CONFIG } from '@/config/site'
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref'

export function EthosSection() {
  const sectionRef = useRef(null)
  const manifestoRef = useRef(null)
  const reducedMotion = useReducedMotionPref()

  useGSAP(
    () => {
      return animateWordBlurScrub(manifestoRef.current, sectionRef.current, reducedMotion)
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <section
      id="about"
      ref={sectionRef}
      data-dark-surface="true"
      className="px-3 py-4 sm:px-5 sm:py-6"
    >
      <div className="relative overflow-hidden rounded-2xl bg-forest px-6 py-20 text-blush sm:px-12 sm:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-blush/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-blush/10"
        />

        <div className="sonder-container relative z-10 flex flex-col items-center text-center">
          <p className="sonder-eyebrow text-blush/75">My Engineering Approach</p>

          <h2
            ref={manifestoRef}
            className="mt-6 max-w-5xl font-serif text-3xl font-normal leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl xl:text-[4.1rem]"
          >
            As a 2025 CS graduate, I focus on engineering Generative AI workflows that remain inspectable: grounded by FAISS retrieval, typed with Pydantic v2 schemas, and served cleanly via FastAPI and React.
          </h2>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {[
              'B.Tech CSE (2021–2025) · CGPA 7.4/10',
              'IIT Patna AI & ML + UI Full-Stack Certs',
              'Open to Entry-Level AI/ML & SWE Roles',
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-blush/20 bg-white/10 px-4 py-1.5 font-mono text-xs text-blush/90"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-blush/30 px-6 font-serif text-sm font-bold text-blush transition hover:bg-blush hover:text-forest-deep"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-blush/30 px-6 font-serif text-sm font-bold text-blush transition hover:bg-blush hover:text-forest-deep"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
