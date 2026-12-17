import { useEffect, useRef } from "react";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

const RADIAL_ANGLES = Array.from({ length: 16 }, (_, i) => i * 22.5);
const INNER_GARLAND_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30);

export function HeroAnimalStage() {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let animId = null;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 700),
      r: 0.7 + Math.random() * 1.5,
      vy: -(0.12 + Math.random() * 0.28),
      vx: (Math.random() - 0.5) * 0.14,
      alpha: 0.1 + Math.random() * 0.2,
      forestTone: Math.random() > 0.45,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.forestTone
          ? `rgba(53, 83, 66, ${p.alpha})`
          : `rgba(82, 88, 102, ${p.alpha})`;
        ctx.fill();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute left-1/2 top-[48%] h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(53, 83, 66, 0.09) 0%, rgba(82, 88, 102, 0.06) 52%, transparent 74%)",
        }}
      />

      <svg
        viewBox="0 0 1200 780"
        fill="none"
        className="absolute left-1/2 top-[47%] h-[78vh] w-auto min-w-[540px] -translate-x-1/2 -translate-y-1/2 select-none sm:h-[86vh]"
      >
        <g
          className={
            !reducedMotion
              ? "origin-[600px_390px] animate-[spin_95s_linear_infinite]"
              : ""
          }
        >
          {RADIAL_ANGLES.map((angle, idx) => {
            const isCardinal = idx % 4 === 0;
            return (
              <g key={angle} transform={`rotate(${angle} 600 390)`}>
                <path
                  d={
                    isCardinal
                      ? "M600 144 C590 118 576 112 582 94 C586 82 598 76 600 58 C602 76 614 82 618 94 C624 112 610 118 600 144 Z"
                      : "M600 148 C592 126 582 122 586 106 C589 96 597 92 600 80 C603 92 611 96 614 106 C618 122 608 126 600 148 Z"
                  }
                  fill="#525866"
                  fillOpacity={isCardinal ? 0.16 : 0.11}
                  stroke="#3f4654"
                  strokeOpacity={isCardinal ? 0.28 : 0.22}
                  strokeWidth="1.2"
                />
                <path
                  d="M600 146 C586 134 574 134 570 118 M600 146 C614 134 626 134 630 118"
                  stroke="#355342"
                  strokeOpacity="0.24"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <circle
                  cx="570"
                  cy="115"
                  r="2.4"
                  fill="#355342"
                  fillOpacity="0.28"
                />
                <circle
                  cx="630"
                  cy="115"
                  r="2.4"
                  fill="#355342"
                  fillOpacity="0.28"
                />
                {isCardinal ? (
                  <circle
                    cx="600"
                    cy="48"
                    r="3.2"
                    fill="#3f4654"
                    fillOpacity="0.3"
                  />
                ) : null}
              </g>
            );
          })}
        </g>

        <circle
          cx="600"
          cy="390"
          r="244"
          stroke="#3f4654"
          strokeOpacity="0.28"
          strokeWidth="2.2"
        />
        <circle
          cx="600"
          cy="390"
          r="232"
          stroke="#355342"
          strokeOpacity="0.24"
          strokeWidth="1.25"
        />

        {/* Innermost sinuous vine garland & tri-petal rosette — counter-rotates against outer wreath */}
        <g
          data-hero-inner-ring=""
          style={{ transformOrigin: "600px 390px" }}
          className={
            !reducedMotion
              ? "origin-[600px_390px] animate-[spin_68s_linear_infinite_reverse]"
              : ""
          }
        >
          <circle
            cx="600"
            cy="390"
            r="182"
            stroke="#525866"
            strokeOpacity="0.24"
            strokeWidth="1.35"
          />
          <circle
            cx="600"
            cy="390"
            r="164"
            stroke="#355342"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="6 6"
          />

          {INNER_GARLAND_ANGLES.map((angle, idx) => {
            const isMajor = idx % 2 === 0;
            return (
              <g
                key={`garland-${angle}`}
                transform={`rotate(${angle} 600 390)`}
              >
                {/* Continuous sinusoidal vine wave weaving across r=182 */}
                <path
                  d="M600 208 C618 190 634 192 647.1 214.2 C660 232 676 238 691 232.4"
                  stroke="#355342"
                  strokeOpacity="0.25"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
                {/* Tri-petal fanned blossom blooming into the orbital band */}
                <path
                  d={
                    isMajor
                      ? "M600 206 C595 191 596 180 600 172 C604 180 605 191 600 206 Z"
                      : "M600 206 C596 195 597 186 600 180 C603 186 604 195 600 206 Z"
                  }
                  fill="#525866"
                  fillOpacity={isMajor ? 0.15 : 0.1}
                  stroke="#3f4654"
                  strokeOpacity={isMajor ? 0.28 : 0.22}
                  strokeWidth="1.05"
                />
                <path
                  d="M598 205 C589 197 583 190 581 184 C588 188 594 195 598 205 Z"
                  fill="#355342"
                  fillOpacity="0.11"
                  stroke="#355342"
                  strokeOpacity="0.24"
                  strokeWidth="0.95"
                />
                <path
                  d="M602 205 C611 197 617 190 619 184 C612 188 606 195 602 205 Z"
                  fill="#355342"
                  fillOpacity="0.11"
                  stroke="#355342"
                  strokeOpacity="0.24"
                  strokeWidth="0.95"
                />
                {/* Delicate inner scalloped crescent & bud */}
                <path
                  d="M578 216 Q600 232 622 216"
                  stroke="#3f4654"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <circle
                  cx="600"
                  cy={isMajor ? "166" : "229"}
                  r={isMajor ? "2.3" : "1.8"}
                  fill="#3f4654"
                  fillOpacity="0.28"
                />
              </g>
            );
          })}
        </g>
      </svg>

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
