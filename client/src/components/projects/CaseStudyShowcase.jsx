import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { TarotSigilArtwork } from "@/components/common/EditorialOrnaments";
import { cn } from "@/lib/cn";

const SLIDE_DEFS = [
  { id: "overview", index: "01", label: "Overview & KPIs", icon: Sparkles },
  { id: "pipeline", index: "02", label: "Execution Flow", icon: Cpu },
  {
    id: "architecture",
    index: "03",
    label: "Problem & Solution",
    icon: Layers,
  },
  { id: "guardrails", index: "04", label: "Guardrails", icon: ShieldCheck },
  { id: "highlights", index: "05", label: "Benchmarks", icon: Activity },
  { id: "stack", index: "06", label: "Stack Matrix", icon: Globe },
];

function SlideStageBody({ slideId, project, liveUrl, compact = false }) {
  const shortHost = liveUrl
    ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.slug}.siva.dev`;

  switch (slideId) {
    case "overview":
      return (
        <div
          className={cn(
            "relative flex h-full flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#203228_0%,#0c1f15_100%)] text-blush",
            compact ? "p-2.5" : "p-6 sm:p-8",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "rounded-full border border-white/15 bg-white/10 font-mono uppercase tracking-wider text-blush/90",
                compact ? "px-1.5 py-0.5 text-[7px]" : "px-3 py-1 text-[10px]",
              )}
            >
              {project.category} · {project.status}
            </span>
            <span
              className={cn(
                "font-mono text-rose-soft",
                compact ? "text-[7px]" : "text-xs",
              )}
            >
              {project.timeframe}
            </span>
          </div>

          <div
            className={cn(
              "my-auto flex items-center justify-between gap-4",
              compact ? "py-1" : "py-4",
            )}
          >
            <div
              className={cn(
                "space-y-1.5",
                compact ? "max-w-[72%]" : "max-w-lg space-y-3",
              )}
            >
              <p
                className={cn(
                  "font-serif font-bold leading-tight text-white",
                  compact ? "line-clamp-2 text-[10px]" : "text-2xl sm:text-3xl",
                )}
              >
                {project.title.split("—")[0].trim()}
              </p>
              {!compact ? (
                <p className="text-xs leading-relaxed text-blush/80 sm:text-sm">
                  {project.tagline}
                </p>
              ) : null}
            </div>

            <div
              className={cn(
                "flex shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5",
                compact ? "h-8 w-8" : "h-20 w-20 sm:h-24 sm:w-24",
              )}
            >
              <TarotSigilArtwork
                variant={project.category === "ml" ? "ml" : "genai"}
                className={
                  compact
                    ? "h-5 w-5 text-rose-soft"
                    : "h-12 w-12 text-rose-soft sm:h-14 sm:w-14"
                }
              />
            </div>
          </div>

          <div
            className={cn("grid grid-cols-3", compact ? "gap-1" : "gap-2.5")}
          >
            {project.metrics.slice(0, 3).map((metric) => (
              <div
                key={metric.label}
                className={cn(
                  "rounded-lg border border-white/12 bg-white/6",
                  compact ? "p-1" : "p-3",
                )}
              >
                <p
                  className={cn(
                    "truncate font-mono uppercase tracking-wider text-blush/60",
                    compact ? "text-[5px]" : "text-[10px]",
                  )}
                >
                  {metric.label}
                </p>
                <p
                  className={cn(
                    "mt-0.5 truncate font-serif font-bold text-white",
                    compact ? "text-[7px]" : "text-sm sm:text-base",
                  )}
                >
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "pipeline":
      return (
        <div
          className={cn(
            "flex h-full flex-col justify-between bg-[linear-gradient(145deg,#1d2738_0%,#111827_100%)] text-blush",
            compact ? "p-2.5" : "p-6 sm:p-8",
          )}
        >
          <div className="flex items-center justify-between">
            <span
              className={cn(
                "font-mono uppercase tracking-widest text-rose-soft",
                compact ? "text-[6px]" : "text-[11px]",
              )}
            >
              Runtime Pipeline
            </span>
            <span
              className={cn(
                "font-mono text-blush/60",
                compact ? "text-[6px]" : "text-xs",
              )}
            >
              {project.architecture.pipelineSteps.length} Stages
            </span>
          </div>

          <div
            className={cn(
              "grid",
              compact ? "gap-1" : "gap-2.5 sm:grid-cols-2 sm:gap-3",
            )}
          >
            {project.architecture.pipelineSteps.map((step, idx) => (
              <div
                key={idx}
                className={cn(
                  "rounded-lg border border-white/12 bg-white/6",
                  compact ? "flex items-center gap-1.5 px-1.5 py-0.5" : "p-3.5",
                )}
              >
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center justify-center rounded-full bg-rose text-white font-mono font-bold",
                    compact
                      ? "h-3 w-3 text-[6px]"
                      : "mb-1.5 h-6 w-6 text-[11px]",
                  )}
                >
                  {idx + 1}
                </span>
                <p
                  className={cn(
                    "text-blush/90",
                    compact
                      ? "truncate text-[6.5px]"
                      : "line-clamp-3 text-xs leading-relaxed",
                  )}
                >
                  {step}
                </p>
              </div>
            ))}
          </div>

          {!compact ? (
            <p className="font-mono text-[11px] text-blush/60">
              End-to-end traced execution path · {shortHost}
            </p>
          ) : null}
        </div>
      );

    case "architecture":
      return (
        <div
          className={cn(
            "flex h-full flex-col justify-between bg-[linear-gradient(135deg,#2d1d24_0%,#191015_100%)] text-blush",
            compact ? "p-2.5" : "p-6 sm:p-8",
          )}
        >
          <span
            className={cn(
              "font-mono uppercase tracking-widest text-rose-soft",
              compact ? "text-[6px]" : "text-[11px]",
            )}
          >
            System Blueprint
          </span>

          <div
            className={cn(
              "grid flex-1 items-stretch",
              compact ? "mt-1 grid-cols-2 gap-1.5" : "my-4 grid-cols-2 gap-4",
            )}
          >
            <div
              className={cn(
                "flex flex-col justify-between rounded-xl border border-white/12 bg-black/25",
                compact ? "p-1.5" : "p-4 sm:p-5",
              )}
            >
              <span
                className={cn(
                  "font-mono uppercase tracking-wider text-rose-soft",
                  compact ? "text-[5.5px]" : "text-[10px]",
                )}
              >
                Problem
              </span>
              <p
                className={cn(
                  "font-serif text-white",
                  compact
                    ? "line-clamp-4 text-[6.5px] leading-tight"
                    : "mt-2 text-xs leading-relaxed sm:text-sm",
                )}
              >
                {project.architecture.problem}
              </p>
            </div>

            <div
              className={cn(
                "flex flex-col justify-between rounded-xl border border-white/20 bg-forest/45",
                compact ? "p-1.5" : "p-4 sm:p-5",
              )}
            >
              <span
                className={cn(
                  "font-mono uppercase tracking-wider text-sage",
                  compact ? "text-[5.5px]" : "text-[10px]",
                )}
              >
                Solution
              </span>
              <p
                className={cn(
                  "font-serif text-white",
                  compact
                    ? "line-clamp-4 text-[6.5px] leading-tight"
                    : "mt-2 text-xs leading-relaxed sm:text-sm",
                )}
              >
                {project.architecture.solution}
              </p>
            </div>
          </div>

          {!compact ? (
            <p className="font-mono text-[11px] text-blush/60">
              Isolated multi-layer boundary design
            </p>
          ) : null}
        </div>
      );

    case "guardrails":
      return (
        <div
          className={cn(
            "flex h-full flex-col justify-between bg-[linear-gradient(135deg,#1f3529_0%,#0b1c13_100%)] text-blush",
            compact ? "p-2.5" : "p-6 sm:p-8",
          )}
        >
          <div className="flex items-center justify-between">
            <span
              className={cn(
                "font-mono uppercase tracking-widest text-sage",
                compact ? "text-[6px]" : "text-[11px]",
              )}
            >
              Reliability &amp; Guardrails
            </span>
            <ShieldCheck
              className={cn("text-rose-soft", compact ? "h-3 w-3" : "h-4 w-4")}
            />
          </div>

          <div
            className={cn(
              "my-auto flex flex-col",
              compact ? "gap-1" : "gap-2.5",
            )}
          >
            {project.architecture.guardrailsOrReliability.map((item, idx) => (
              <div
                key={idx}
                className={cn(
                  "flex items-start rounded-lg border border-white/12 bg-white/6",
                  compact ? "gap-1 px-1.5 py-0.5" : "gap-3 p-3",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 shrink-0 rounded-full bg-rose-soft",
                    compact ? "h-1.5 w-1.5" : "mt-1.5 h-2 w-2",
                  )}
                />
                <p
                  className={cn(
                    "text-blush/90",
                    compact
                      ? "line-clamp-1 text-[6.5px]"
                      : "text-xs leading-relaxed sm:text-sm",
                  )}
                >
                  {item}
                </p>
              </div>
            ))}
          </div>

          {!compact ? (
            <p className="font-mono text-[11px] text-blush/60">
              Deterministic validation &amp; tenant isolation
            </p>
          ) : null}
        </div>
      );

    case "highlights":
      return (
        <div
          className={cn(
            "flex h-full flex-col justify-between bg-[linear-gradient(135deg,#3b2e21_0%,#1c140d_100%)] text-blush",
            compact ? "p-2.5" : "p-6 sm:p-8",
          )}
        >
          <span
            className={cn(
              "font-mono uppercase tracking-widest text-rose-soft",
              compact ? "text-[6px]" : "text-[11px]",
            )}
          >
            Evaluated Outcomes
          </span>

          <div
            className={cn("my-auto flex flex-col", compact ? "gap-1" : "gap-3")}
          >
            {project.highlights.map((item, idx) => (
              <div
                key={idx}
                className={cn(
                  "rounded-lg border border-white/12 bg-white/6",
                  compact ? "px-1.5 py-0.5" : "p-3.5",
                )}
              >
                <p
                  className={cn(
                    "text-white/95",
                    compact
                      ? "line-clamp-1 text-[6.5px]"
                      : "text-xs leading-relaxed sm:text-sm",
                  )}
                >
                  <span className="mr-1.5 font-mono text-rose-soft">
                    0{idx + 1}.
                  </span>
                  {item}
                </p>
              </div>
            ))}
          </div>

          {!compact ? (
            <p className="font-mono text-[11px] text-blush/60">
              Measured metrics &amp; test suite verification
            </p>
          ) : null}
        </div>
      );

    case "stack":
    default:
      return (
        <div
          className={cn(
            "flex h-full flex-col justify-between bg-[linear-gradient(135deg,#252d3d_0%,#101521_100%)] text-blush",
            compact ? "p-2.5" : "p-6 sm:p-8",
          )}
        >
          <div className="flex items-center justify-between">
            <span
              className={cn(
                "font-mono uppercase tracking-widest text-sage",
                compact ? "text-[6px]" : "text-[11px]",
              )}
            >
              Production Stack Matrix
            </span>
            <span
              className={cn(
                "font-mono text-blush/60",
                compact ? "text-[6px]" : "text-xs",
              )}
            >
              {project.stack.length} Technologies
            </span>
          </div>

          <div
            className={cn(
              "my-auto grid",
              compact
                ? "grid-cols-2 gap-1"
                : "grid-cols-2 gap-2.5 sm:grid-cols-3",
            )}
          >
            {project.stack
              .slice(0, compact ? 6 : project.stack.length)
              .map((tech) => (
                <div
                  key={tech}
                  className={cn(
                    "rounded-lg border border-white/14 bg-white/7 text-center font-mono font-semibold text-white",
                    compact
                      ? "truncate px-1 py-0.5 text-[6px]"
                      : "px-3 py-2.5 text-xs",
                  )}
                >
                  {tech}
                </div>
              ))}
          </div>

          {!compact ? (
            <p className="font-mono text-[11px] text-blush/60">
              Endpoint &amp; client architecture · {shortHost}
            </p>
          ) : null}
        </div>
      );
  }
}

export function CaseStudyShowcase({ project, liveUrl, githubUrl, onAskAi }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shots = project.screenshots || [];
  const hasScreenshots = shots.length > 0;
  const slideCount = hasScreenshots ? shots.length : SLIDE_DEFS.length;
  const activeShot = hasScreenshots ? shots[activeIndex] || shots[0] : null;
  const activeSlide = SLIDE_DEFS[activeIndex] || SLIDE_DEFS[0];
  const hostDisplay = liveUrl
    ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.slug}.portfolio.local`;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-6 xl:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-sage-border bg-forest-deep shadow-[0_24px_60px_rgba(32,50,40,0.16)]">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#16231c] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-blush/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-sage/50" />
              </div>

              <div className="max-w-[65%] truncate rounded-full border border-white/10 bg-white/5 px-3 py-0.5 font-mono text-[11px] text-blush/80">
                {hostDisplay}
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous preview view"
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-blush/70 transition hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next preview view"
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-blush/70 transition hover:bg-white/10 hover:text-white"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="aspect-[16/10] w-full bg-[#0f1713]">
              {activeShot ? (
                <img
                  src={activeShot.src}
                  alt={`${project.title} — ${activeShot.label}`}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <SlideStageBody
                  slideId={activeSlide.id}
                  project={project}
                  liveUrl={liveUrl}
                />
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6 xl:col-span-5">
          <div className="space-y-2.5">
            <p className="sonder-eyebrow text-burgundy">
              {project.category} · {project.status} · {project.timeframe}
            </p>
            <h1 className="font-serif text-3xl font-bold leading-[1.06] tracking-tight text-forest-deep sm:text-5xl">
              {project.title}
            </h1>
            <p className="text-sm leading-relaxed text-forest-deep/75 sm:text-base">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-2" aria-label="Technology Stack">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-sage-border bg-sage/70 px-3.5 py-1.5 font-mono text-xs font-medium text-forest-deep transition hover:border-forest"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-forest bg-forest px-4 font-sans text-xs font-semibold tracking-wide text-white transition hover:bg-forest-deep"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Live URL</span>
              </a>
            ) : null}

            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#24292f] bg-[#353535] px-4 font-sans text-xs font-semibold tracking-wide text-white transition hover:border-[#1b1f23] hover:bg-[#1b1f23]"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="currentColor"
                  className="h-3.5 w-3.5 shrink-0"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>GitHub</span>
              </a>
            ) : null}

            <button
              type="button"
              onClick={onAskAi}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-burgundy/35 bg-burgundy/10 px-4 font-sans text-xs font-semibold tracking-wide text-burgundy transition hover:bg-burgundy hover:text-blush"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ask AI Copilot</span>
            </button>
          </div>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Case study preview slides"
        className={cn(
          "grid grid-cols-2 gap-3 sm:grid-cols-3",
          slideCount === 5 ? "lg:grid-cols-5" : "lg:grid-cols-6",
        )}
      >
        {hasScreenshots
          ? shots.map((shot, idx) => {
              const isSelected = idx === activeIndex;
              const numLabel = String(idx + 1).padStart(2, "0");
              return (
                <button
                  key={shot.src}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "group cursor-pointer overflow-hidden rounded-xl border text-left transition-all",
                    isSelected
                      ? "border-forest bg-sage ring-2 ring-forest/35 shadow-md"
                      : "border-sage-border bg-sage/55 opacity-80 hover:border-forest/55 hover:opacity-100",
                  )}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-sage-border/60 bg-[#0f1713]">
                    <img
                      src={shot.src}
                      alt={shot.label}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-1.5 px-2.5 py-2">
                    <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-forest-deep">
                      {numLabel} {shot.label}
                    </span>
                  </div>
                </button>
              );
            })
          : SLIDE_DEFS.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              const Icon = slide.icon;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "group cursor-pointer overflow-hidden rounded-xl border text-left transition-all",
                    isSelected
                      ? "border-forest bg-sage ring-2 ring-forest/35 shadow-md"
                      : "border-sage-border bg-sage/55 opacity-80 hover:border-forest/55 hover:opacity-100",
                  )}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-sage-border/60">
                    <SlideStageBody
                      slideId={slide.id}
                      project={project}
                      liveUrl={liveUrl}
                      compact
                    />
                  </div>
                  <div className="flex items-center justify-between gap-1.5 px-2.5 py-2">
                    <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-forest-deep">
                      {slide.index} {slide.label}
                    </span>
                    <Icon className="h-3 w-3 shrink-0 text-burgundy" />
                  </div>
                </button>
              );
            })}
      </div>
    </div>
  );
}
