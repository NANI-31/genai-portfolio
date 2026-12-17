import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap/registerGsap";
import { WavyFlourish } from "@/components/common/EditorialOrnaments";
import { HeroAnimalStage } from "@/components/common/HeroAnimalStage";
import { SITE_CONFIG } from "@/config/site";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

const TRAIL_TOKENS = [
  "LangGraph",
  "FAISS RAG",
  "Pydantic v2",
  "Scikit-learn",
  "React 19",
  "FastAPI",
];

export function HeroSection() {
  const sectionRef = useRef(null);
  const trailLayerRef = useRef(null);
  const lastTrailPos = useRef({ x: 0, y: 0, time: 0, index: 0 });
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return undefined;
    const section = sectionRef.current;
    const layer = trailLayerRef.current;
    if (!section || !layer) return undefined;

    const handlePointerMove = (event) => {
      const now = performance.now();
      const dx = event.clientX - lastTrailPos.current.x;
      const dy = event.clientY - lastTrailPos.current.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 120 || now - lastTrailPos.current.time < 150) return;

      const rect = section.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const label =
        TRAIL_TOKENS[lastTrailPos.current.index % TRAIL_TOKENS.length];
      lastTrailPos.current = {
        x: event.clientX,
        y: event.clientY,
        time: now,
        index: lastTrailPos.current.index + 1,
      };

      const chip = document.createElement("div");
      chip.className =
        "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border border-sage-border bg-sage/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-forest-deep shadow-sm";
      chip.style.left = `${x}px`;
      chip.style.top = `${y}px`;
      chip.textContent = label;
      layer.appendChild(chip);

      const rot = (Math.random() - 0.5) * 10;
      gsap
        .timeline({
          onComplete: () => chip.remove(),
        })
        .fromTo(
          chip,
          { opacity: 0, scale: 0.78, rotation: rot - 4 },
          {
            opacity: 0.88,
            scale: 1,
            rotation: rot,
            duration: 0.28,
            ease: "ink",
          },
        )
        .to(chip, {
          opacity: 0,
          y: 18,
          scale: 0.9,
          duration: 0.55,
          delay: 0.24,
          ease: "exit",
        });
    };

    section.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => section.removeEventListener("pointermove", handlePointerMove);
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-blush pt-24 pb-8 text-forest-deep sm:pb-10"
    >
      <HeroAnimalStage />

      <div
        ref={trailLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      />

      <div className="sonder-container relative z-20 flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="sr-only">
          {SITE_CONFIG.name} — {SITE_CONFIG.headline}
        </h1>

        <div className="mb-4 flex items-center justify-center gap-3 sm:mb-6 sm:gap-5">
          <WavyFlourish />
          <p className="sonder-eyebrow text-burgundy">
            2025 B.TECH CSE GRADUATE · GEN AI &amp; FULL-STACK ENGINEER
          </p>
          <WavyFlourish flip />
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1500 330"
          className="w-full max-w-[1220px] select-none  border-0 border-black"
        >
          <text
            x="55.5%"
            y="315"
            textAnchor="middle"
            fill="#203228"
            fillOpacity="0.16"
            style={{
              fontFamily: "var(--font-serif2)",
              fontWeight: 900,
              fontSize: "350px",
              letterSpacing: "0.4em",
            }}
          >
            SIVA
          </text>
          <text
            x="55%"
            y="320"
            textAnchor="middle"
            fill="#824953"
            stroke="#f1f2f4"
            strokeWidth="2"
            paintOrder="stroke"
            style={{
              fontFamily: "var(--font-serif2)",
              fontWeight: 900,
              fontSize: "350px",
              letterSpacing: "0.4em",
            }}
          >
            SIVA
          </text>
        </svg>

        <p className="mt-6 max-w-2xl font-serif text-xl italic text-forest-deep/85 sm:text-2xl">
          I build guardrailed RAG pipelines, stateful LangGraph workflows,
          leakage-free ML suites, and React / FastAPI applications.
        </p>
      </div>

      <div className="sonder-container relative z-20 mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={SITE_CONFIG.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="sonder-inset-btn shadow-[0_12px_32px_rgba(32,50,40,0.18)]"
        >
          <span className="sonder-inset-btn__frame font-serif text-sm font-bold tracking-tight text-white sm:text-base">
            <span className="inline-flex items-center gap-2">
              <span>Resume PDF</span>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
