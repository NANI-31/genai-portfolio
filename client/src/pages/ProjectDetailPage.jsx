import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { CaseStudyShowcase } from '@/components/projects/CaseStudyShowcase'
import { ROUTE_PATHS } from '@/config/navigation'
import { SITE_CONFIG } from '@/config/site'
import { getAdjacentProjects, getProjectBySlug } from '@/data/projects'
import { useAiChat } from '@/hooks/useAiChat'
import { sanitizeUrl } from '@/lib/formatters'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const { openChatDrawer } = useAiChat()

  useEffect(() => {
    document.title = project
      ? `${project.title} | ${SITE_CONFIG.shortName}`
      : `Case Study Not Found | ${SITE_CONFIG.shortName}`
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [project])

  if (!project) {
    return (
      <div className="sonder-container flex min-h-[75vh] flex-col items-center justify-center py-32 text-center">
        <p className="sonder-eyebrow text-burgundy">Case Study Unavailable</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-forest-deep sm:text-6xl">
          Project Not Found
        </h1>
        <Link
          to={ROUTE_PATHS.HOME}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 font-serif text-sm font-bold text-blush"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    )
  }

  const { prev, next } = getAdjacentProjects(project.slug)
  const githubUrl = sanitizeUrl(project.links?.github)
  const liveUrl = sanitizeUrl(project.links?.live)

  return (
    <article className="bg-blush pt-26 pb-24 sm:pt-30">
      <div className="sonder-container space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sage-border pb-4">
          <Link
            to={ROUTE_PATHS.HOME}
            state={{ scrollTo: 'projects' }}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-forest-deep hover:text-burgundy"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Projects</span>
          </Link>

          <span className="font-mono text-xs uppercase tracking-wider text-burgundy">
            Case Study · {project.timeframe}
          </span>
        </div>

        <CaseStudyShowcase
          key={project.slug}
          project={project}
          liveUrl={liveUrl}
          githubUrl={githubUrl}
          onAskAi={() => openChatDrawer(project.slug)}
        />

        <section className="space-y-4 border-t border-sage-border pt-8">
          <h2 className="font-serif text-2xl font-bold text-forest-deep sm:text-3xl">
            Description
          </h2>
          <p className="max-w-4xl text-base leading-relaxed text-forest-deep/85 sm:text-lg">
            {project.summary}
          </p>
        </section>

        <div className="grid gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="sonder-tarot-card p-5">
              <p className="sonder-eyebrow text-[10px] text-burgundy">{metric.label}</p>
              <p className="mt-2 font-serif text-2xl font-bold text-forest-deep">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-forest p-8 text-blush">
            <p className="sonder-eyebrow text-blush/70">Problem Context</p>
            <p className="mt-3 font-serif text-xl leading-relaxed text-white">
              {project.architecture.problem}
            </p>
          </div>

          <div className="sonder-tarot-card p-8">
            <p className="sonder-eyebrow text-burgundy">System Solution</p>
            <p className="mt-3 font-serif text-xl leading-relaxed text-forest-deep">
              {project.architecture.solution}
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="sonder-tarot-card p-7 lg:col-span-7">
            <p className="sonder-eyebrow text-burgundy">Execution Pipeline</p>
            <ol className="mt-5 space-y-4">
              {project.architecture.pipelineSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest font-mono text-xs font-semibold text-blush">
                    {idx + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-forest-deep/90 sm:text-base">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="sonder-tarot-card p-7">
              <div className="flex items-center gap-2 text-forest">
                <ShieldCheck className="h-4 w-4" />
                <p className="sonder-eyebrow">Guardrails &amp; Reliability</p>
              </div>
              <ul className="mt-4 space-y-3">
                {project.architecture.guardrailsOrReliability.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-forest-deep/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sonder-tarot-card p-7">
              <p className="sonder-eyebrow text-burgundy">Key Highlights</p>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="text-sm leading-relaxed text-forest-deep/85">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {prev && next ? (
          <nav
            aria-label="Adjacent Case Studies"
            className="grid gap-4 border-t border-sage-border pt-8 sm:grid-cols-2"
          >
            <Link
              to={`/projects/${prev.slug}`}
              className="sonder-tarot-card flex items-center justify-between p-5 transition hover:border-forest"
            >
              <div>
                <p className="sonder-eyebrow text-[10px] text-burgundy">Previous</p>
                <p className="mt-1 font-serif text-lg font-bold text-forest-deep">{prev.title}</p>
              </div>
              <ArrowLeft className="h-4 w-4 text-forest" />
            </Link>

            <Link
              to={`/projects/${next.slug}`}
              className="sonder-tarot-card flex items-center justify-between p-5 text-right transition hover:border-forest"
            >
              <ArrowRight className="h-4 w-4 text-forest" />
              <div>
                <p className="sonder-eyebrow text-[10px] text-burgundy">Next</p>
                <p className="mt-1 font-serif text-lg font-bold text-forest-deep">{next.title}</p>
              </div>
            </Link>
          </nav>
        ) : null}
      </div>
    </article>
  )
}
