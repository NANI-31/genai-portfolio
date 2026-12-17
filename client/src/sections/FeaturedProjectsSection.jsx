import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { useGSAP } from '@/animations/gsap/registerGsap'
import {
  animateDirectionMarquee,
  animateStackingCards,
} from '@/animations/gsap/scrollPresets'
import { TarotSigilArtwork } from '@/components/common/EditorialOrnaments'
import { FLAGSHIP_STACK_CARDS } from '@/data/sonderMappings'
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref'
import { sanitizeUrl } from '@/lib/formatters'

export function FeaturedProjectsSection() {
  const sectionRef = useRef(null)
  const marqueeTrackRef = useRef(null)
  const reducedMotion = useReducedMotionPref()

  useGSAP(
    () => {
      const cleanupMarquee = animateDirectionMarquee(
        { track: marqueeTrackRef.current, scope: sectionRef.current, duration: 24 },
        reducedMotion,
      )
      const stackMm = animateStackingCards(
        '.sonder-stack-card',
        sectionRef.current,
        reducedMotion,
      )

      return () => {
        cleanupMarquee()
        stackMm?.revert?.()
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <section id="projects" ref={sectionRef} className="relative bg-blush pt-10 pb-20">
      <div className="overflow-hidden border-y border-sage-border py-5">
        <div ref={marqueeTrackRef} className="animate-sonder-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
              <span className="sonder-display text-6xl font-bold italic uppercase text-burgundy sm:text-8xl lg:text-[9rem]">
                APPLIED GEN AI
              </span>
              <span className="h-3 w-3 rounded-full bg-forest" aria-hidden="true" />
              <span className="sonder-display text-6xl font-bold italic uppercase text-forest sm:text-8xl lg:text-[9rem]">
                RAG · LANGGRAPH · ML
              </span>
              <span className="h-3 w-3 rounded-full bg-rose" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      <div className="sonder-container mt-12 space-y-8 lg:space-y-12">
        {FLAGSHIP_STACK_CARDS.map((project, index) => (
          <article
            key={project.slug}
            data-dark-surface="true"
            data-cta-slug={project.slug}
            data-cta-label={`Inspect ${project.title.split(' ')[0]}`}
            className="sonder-stack-card relative origin-top overflow-hidden rounded-2xl p-6 shadow-[0_24px_70px_rgba(15,23,42,0.22)] sm:p-10 lg:sticky lg:top-20 lg:p-12"
            style={{
              backgroundColor: project.accentBg,
              color: project.inkColor,
              zIndex: index + 1,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
              <span className="sonder-eyebrow">{project.eyebrowLeft}</span>
              <span className="sonder-eyebrow opacity-80">{project.eyebrowRight}</span>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider"
                  style={{ backgroundColor: project.badgeBg }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="relative my-8 flex flex-col items-center text-center sm:my-12">
              <h3 className="sonder-display max-w-5xl text-4xl font-bold uppercase sm:text-6xl lg:text-8xl">
                {project.title}
              </h3>

              <div className="mt-6 flex h-28 w-28 items-center justify-center rounded-full border border-white/20">
                <TarotSigilArtwork
                  variant={index === 0 ? 'genai' : 'frontend'}
                  className="h-20 w-20"
                />
              </div>
            </div>

            <div className="grid gap-8 border-t border-white/15 pt-8 lg:grid-cols-12 lg:items-end">
              <div className="space-y-4 lg:col-span-6">
                <p className="text-base leading-relaxed opacity-90 sm:text-lg">
                  {project.summary}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/35 px-5 py-2.5 font-serif text-sm font-bold transition hover:bg-white hover:text-forest-deep"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  {sanitizeUrl(project.links?.github) ? (
                    <a
                      href={sanitizeUrl(project.links.github)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition hover:bg-white/15"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {sanitizeUrl(project.links?.live) ? (
                    <a
                      href={sanitizeUrl(project.links.live)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-blush px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-forest-deep transition hover:bg-white"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="lg:col-span-6">
                <blockquote className="font-serif text-xl italic leading-snug sm:text-2xl">
                  &ldquo;{project.pullQuote}&rdquo;
                </blockquote>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
