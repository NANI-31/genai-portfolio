import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { TarotSigilArtwork } from '@/components/common/EditorialOrnaments'
import { PROJECTS } from '@/data/projects'
import { cn } from '@/lib/cn'
import { sanitizeUrl } from '@/lib/formatters'

const SLICE_PALETTE = [
  'bg-[#48755c] text-blush-soft',
  'bg-[#cc6176] text-blush-soft',
  'bg-[#e6ede8] text-forest-deep',
  'bg-[#506694] text-blush-soft',
  'bg-[#a16c3f] text-blush-soft',
  'bg-[#a35968] text-blush-soft',
]

export function OurWorkGallerySection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="relative bg-blush pt-10 pb-20 lg:pb-28">
      <div className="sonder-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="sonder-eyebrow text-burgundy">Project Archive</p>
            <h2 className="mt-2 font-serif text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-forest-deep sm:text-6xl">
              Four End-to-End Gen AI, Agentic &amp; ML Systems.
            </h2>
          </div>
          <p className="sonder-eyebrow text-forest-deep/65">
            Select a panel to inspect specs &amp; links
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:h-[470px] lg:flex-row">
          {PROJECTS.map((project, index) => {
            const isExpanded = activeIndex === index
            const indexLabel = String(index + 1).padStart(3, '0')
            const variantClass = SLICE_PALETTE[index % SLICE_PALETTE.length]
            const githubUrl = sanitizeUrl(project.links?.github)
            const liveUrl = sanitizeUrl(project.links?.live)
            const isLightSlice = variantClass.includes('text-forest-deep')
            const pillClass = isLightSlice ? 'bg-forest/12 text-forest-deep' : 'bg-white/18'
            const dividerClass = isLightSlice ? 'border-forest-deep/15' : 'border-white/20'

            return (
              <div
                key={project.slug}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'group relative flex min-h-[220px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-sage-border p-4 transition-[flex-grow,filter,box-shadow] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] xl:p-5 lg:min-h-0',
                  variantClass,
                  isExpanded
                    ? 'lg:flex-[2.6] brightness-105 shadow-lg'
                    : 'lg:flex-1 lg:brightness-100 lg:hover:brightness-105',
                )}
              >
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider',
                      pillClass,
                    )}
                  >
                    {project.category}
                  </span>
                  <span className="font-mono text-xs opacity-75">{indexLabel}</span>
                </div>

                <div
                  className={cn(
                    'pointer-events-none absolute inset-x-0 flex justify-center transition-all duration-500 ease-out',
                    isExpanded
                      ? 'top-12 scale-100 opacity-26'
                      : 'top-16 scale-75 opacity-20',
                  )}
                >
                  <TarotSigilArtwork
                    variant={
                      project.category === 'ml'
                        ? 'ml'
                        : project.category === 'fullstack'
                          ? 'backend'
                          : 'genai'
                    }
                    className="h-24 w-24 xl:h-28 xl:w-28"
                  />
                </div>

                <div className="relative z-10 mt-auto pt-24">
                  <h3
                    className={cn(
                      'font-serif font-bold uppercase tracking-tight transition-all duration-300',
                      isExpanded
                        ? 'text-xl leading-tight sm:text-2xl'
                        : 'text-xl leading-[1.15] lg:text-[0.95rem] xl:text-[1.12rem] 2xl:text-[1.28rem]',
                    )}
                  >
                    {project.title}
                  </h3>

                  <div
                    className={cn(
                      'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={cn(
                          'w-full space-y-3 pt-2.5 transition-opacity lg:w-[275px] xl:w-[350px] 2xl:w-[400px]',
                          isExpanded
                            ? 'opacity-100 duration-300 delay-150'
                            : 'pointer-events-none opacity-0 duration-100 delay-0',
                        )}
                      >
                        <p className="line-clamp-2 text-xs leading-relaxed opacity-90 sm:text-sm">
                          {project.tagline}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className={cn(
                                'whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider',
                                pillClass,
                              )}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div
                          className={cn(
                            'flex flex-wrap items-center gap-4 border-t pt-2.5',
                            dividerClass,
                          )}
                        >
                          <Link
                            to={`/projects/${project.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 font-serif text-sm font-bold underline underline-offset-4"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                          {githubUrl ? (
                            <a
                              href={githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 font-mono text-xs opacity-85 hover:underline"
                            >
                              <span>Repo</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : null}
                          {liveUrl ? (
                            <a
                              href={liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 font-mono text-xs opacity-85 hover:underline"
                            >
                              <span>Live</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
