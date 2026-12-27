import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  killBrushTweens,
  startBrushEnter,
  startBrushLeave,
} from "@/animations/gsap/brushDraw";
import { gsap, useGSAP } from "@/animations/gsap/registerGsap";
import { animateFooterCurtain } from "@/animations/gsap/scrollPresets";
import { NAV_ITEMS, ROUTE_PATHS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { SKILL_DOMAINS } from "@/data/skills";
import { useLenisScroll } from "@/hooks/useLenisScroll";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

const FooterPortalWordmark = lazy(
  () => import("@/three/FooterPortalWordmark"),
);
const SUBLOGO_WORDS = ["Gen", "AI", "&", "Full-Stack", "Engineer"];
const SUBLOGO_LABEL = "Gen AI & Full-Stack Engineer";
const CURRENT_YEAR = new Date().getFullYear();

function getIstTimeLabel() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "IST";
  }
}

function FooterDrawLink({ item, onClick, nextPathIndexRef }) {
  const boxRef = useRef(null);
  const enterTweenRef = useRef(null);
  const leaveTweenRef = useRef(null);
  const reducedMotion = useReducedMotionPref();

  const handleMouseEnter = () => {
    startBrushEnter({
      box: boxRef.current,
      enterTweenRef,
      leaveTweenRef,
      nextPathIndexRef,
      reducedMotion,
      strokeWidth: 8,
    });
  };

  const handleMouseLeave = () => {
    startBrushLeave({
      box: boxRef.current,
      enterTweenRef,
      leaveTweenRef,
      reducedMotion,
    });
  };

  useEffect(() => {
    const box = boxRef.current;
    return () => {
      killBrushTweens(box);
    };
  }, []);

  return (
    <div role="listitem" className="footer_group_item">
      <a
        href={item.path}
        onClick={(e) => onClick(e, item.targetId)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="footer_link_wrap"
      >
        <span className="footer_link_text">{item.label}</span>
        <span ref={boxRef} className="text-draw__box" aria-hidden="true" />
      </a>
    </div>
  );
}

export function Footer() {
  const footerRef = useRef(null);
  const innerRef = useRef(null);
  const veilRef = useRef(null);
  const statusRef = useRef(null);
  const wmBoxRef = useRef(null);
  const sublogoRef = useRef(null);
  const portalPointerRef = useRef({ x: 0, y: 0 });
  const nextPathIndexRef = useRef(0);

  const [istClock, setIstClock] = useState(getIstTimeLabel);
  const [statusLive, setStatusLive] = useState(false);
  const [wordmarkRevealed, setWordmarkRevealed] = useState(false);
  const reducedMotion = useReducedMotionPref();
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useLenisScroll();

  useEffect(() => {
    const statusEl = statusRef.current;
    if (!statusEl || typeof IntersectionObserver === "undefined")
      return undefined;

    let clockTimer = null;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries[0]?.isIntersecting ?? false;
      setStatusLive(visible && !reducedMotion);
      if (visible && !clockTimer) {
        setIstClock(getIstTimeLabel());
        clockTimer = window.setInterval(() => {
          setIstClock(getIstTimeLabel());
        }, 20000);
      } else if (!visible && clockTimer) {
        window.clearInterval(clockTimer);
        clockTimer = null;
      }
    });

    observer.observe(statusEl);
    return () => {
      observer.disconnect();
      if (clockTimer) window.clearInterval(clockTimer);
    };
  }, [reducedMotion]);

  useGSAP(
    () => {
      return animateFooterCurtain(
        innerRef.current,
        veilRef.current,
        footerRef.current,
        reducedMotion,
      );
    },
    { scope: footerRef, dependencies: [reducedMotion] },
  );

  useEffect(() => {
    const wmBox = wmBoxRef.current;
    if (!wmBox || reducedMotion || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    let wmPlayed = false;
    const wmObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.25 &&
          !wmPlayed
        ) {
          wmPlayed = true;
          setWordmarkRevealed(true);
        } else if (
          !entry.isIntersecting &&
          entry.boundingClientRect.top > window.innerHeight &&
          wmPlayed
        ) {
          wmPlayed = false;
          setWordmarkRevealed(false);
        }
      },
      { threshold: [0, 0.25] },
    );

    wmObserver.observe(wmBox);
    return () => wmObserver.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    const sublogo = sublogoRef.current;
    if (!sublogo) return undefined;

    const words = Array.from(
      sublogo.querySelectorAll("[data-footer-sublogo-word]"),
    );
    if (!words.length) return undefined;

    if (reducedMotion) {
      gsap.set(words, { yPercent: 0 });
      return undefined;
    }

    const hideWords = () => {
      gsap.killTweensOf(words);
      gsap.set(words, { yPercent: 135 });
    };

    const playWords = (delaySeconds = 0.2) => {
      gsap.killTweensOf(words);
      gsap.fromTo(
        words,
        { yPercent: 135 },
        {
          yPercent: 0,
          duration: 1.05,
          ease: "sonder",
          stagger: 0.08,
          delay: delaySeconds,
        },
      );
    };

    hideWords();
    let wordsPlayed = false;

    const subObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.3 &&
          !wordsPlayed
        ) {
          wordsPlayed = true;
          playWords(0.2);
        } else if (
          !entry.isIntersecting &&
          entry.boundingClientRect.top > window.innerHeight &&
          wordsPlayed
        ) {
          wordsPlayed = false;
          hideWords();
        }
      },
      { threshold: [0, 0.3] },
    );

    subObserver.observe(sublogo);
    return () => {
      subObserver.disconnect();
      gsap.killTweensOf(words);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl || reducedMotion || typeof window === "undefined") {
      portalPointerRef.current = { x: 0, y: 0 };
      return undefined;
    }
    if (window.matchMedia?.("(hover: none)")?.matches) {
      portalPointerRef.current = { x: 0, y: 0 };
      return undefined;
    }

    const handlePointerMove = (event) => {
      const rect = footerEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(
        -1,
        Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2),
      );
      const ny = Math.max(
        -1,
        Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2),
      );
      portalPointerRef.current.x = nx;
      portalPointerRef.current.y = ny;
    };

    const handlePointerLeave = () => {
      portalPointerRef.current.x = 0;
      portalPointerRef.current.y = 0;
    };

    footerEl.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    footerEl.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });

    return () => {
      footerEl.removeEventListener("pointermove", handlePointerMove);
      footerEl.removeEventListener("pointerleave", handlePointerLeave);
      portalPointerRef.current = { x: 0, y: 0 };
    };
  }, [reducedMotion]);

  const handleLink = (event, targetId) => {
    event.preventDefault();
    if (location.pathname !== ROUTE_PATHS.HOME) {
      navigate(ROUTE_PATHS.HOME, { state: { scrollTo: targetId } });
      return;
    }
    scrollTo(`#${targetId}`, { offset: -72 });
  };

  return (
    <div
      id="footer-curtain"
      ref={footerRef}
      data-dark-surface="true"
      data-nav-theme="dark"
      className="footer_wrap"
    >
      <div
        ref={veilRef}
        aria-hidden="true"
        className="footer_overlay"
        style={{ opacity: 0 }}
      />

      <footer ref={innerRef} className="footer_main">
        <h2 className="sr-only">Site footer</h2>

        <div className="footer_top_layout">
          <div className="footer_col">
            <p className="sonder-eyebrow text-blush/65">( Pages )</p>
            <nav aria-label="Footer navigation">
              <div role="list" className="footer_group_list">
                {NAV_ITEMS.map((item) => (
                  <FooterDrawLink
                    key={item.targetId}
                    item={item}
                    onClick={handleLink}
                    nextPathIndexRef={nextPathIndexRef}
                  />
                ))}
              </div>
            </nav>
          </div>

          <div className="footer_col">
            <p className="sonder-eyebrow text-blush/65">( Stack )</p>
            <ul className="footer_styles">
              {SKILL_DOMAINS.map((domain) => (
                <li
                  key={domain.id}
                  className="font-mono text-xs uppercase tracking-[0.06em] sm:text-sm"
                >
                  <span className="text-blush">{domain.label}</span>
                  <span className="text-blush/60">
                    {" "}
                    · {domain.skills.length} tools
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer_col">
            <p className="sonder-eyebrow text-blush/65">( Contact )</p>
            <div className="space-y-2.5">
              <p
                ref={statusRef}
                data-studio-status=""
                className={`font-mono text-xs uppercase tracking-[0.05em] is-open ${
                  statusLive ? "is-live" : ""
                }`}
              >
                <span className="footer_dot" aria-hidden="true" />
                <span>Open to AI/ML &amp; Full-Stack Roles</span>
                <span className="footer_clock">IST {istClock}</span>
              </p>

              <p className="max-w-sm font-sans text-sm leading-snug text-blush/95 sm:text-base">
                2025 B.Tech CSE Graduate · Building Production Gen AI Workflows,
                Guardrailed RAG &amp; Full-Stack Systems.
              </p>

              <p className="text-xs text-blush/75 sm:text-sm">
                {SITE_CONFIG.location}
              </p>

              <div className="footer_socials text-xs text-blush/90 sm:text-sm">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="footer_social_link"
                >
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="footer_social_link font-mono text-xs"
                >
                  {SITE_CONFIG.phone}
                </a>
                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer_social_link"
                >
                  GitHub
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer_social_link"
                >
                  LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer_social_link"
                >
                  Resume PDF
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer_logo_layout">
          <div className="footer_wordmark_wrap">
            <div ref={wmBoxRef} className="footer_wm-box">
              <span className="sr-only">{SITE_CONFIG.shortName}</span>
              <Suspense
                fallback={
                  <p className="footer_wm-fallback" aria-hidden="true">
                    {SITE_CONFIG.shortName}
                  </p>
                }
              >
                <FooterPortalWordmark
                  pointerRef={portalPointerRef}
                  reducedMotion={reducedMotion}
                  isRevealed={reducedMotion || wordmarkRevealed}
                />
              </Suspense>
            </div>

            <div ref={sublogoRef} className="footer_sublogo is-split">
              <p className="footer_sublogo-text" aria-label={SUBLOGO_LABEL}>
                {SUBLOGO_WORDS.map((word) => (
                  <span
                    key={word}
                    className="footer_sublogo-clip"
                    aria-hidden="true"
                  >
                    <span
                      data-footer-sublogo-word=""
                      className="footer_sublogo-w"
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        <div className="footer_bottom_layout text-xs text-blush/70">
          <div>
            <span>
              &copy; {CURRENT_YEAR} {SITE_CONFIG.name}. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
