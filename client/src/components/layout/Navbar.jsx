import gsap from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router";
import {
  killBrushTweens,
  startBrushEnter,
  startBrushLeave,
} from "@/animations/gsap/brushDraw";
import { NAV_ITEMS, ROUTE_PATHS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { useLenisScroll } from "@/hooks/useLenisScroll";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";
import { cn } from "@/lib/cn";

const LIGHT_TEXT = [255, 255, 255];
const DARK_TEXT = [0, 0, 0];

function parseRgba(str) {
  const nums = str.match(/[\d.]+/g);
  if (!nums) return null;
  if (str.startsWith("color(")) {
    return [
      Number(nums[0]) * 255,
      Number(nums[1]) * 255,
      Number(nums[2]) * 255,
      nums[3] == null ? 1 : Number(nums[3]),
    ];
  }
  return [
    Number(nums[0]),
    Number(nums[1]),
    Number(nums[2]),
    nums[3] == null ? 1 : Number(nums[3]),
  ];
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function NavDrawLink({ item, isActive, onClick, nextPathIndexRef }) {
  const boxRef = useRef(null);
  const enterTweenRef = useRef(null);
  const leaveTweenRef = useRef(null);
  const isHoveredRef = useRef(false);
  const reducedMotion = useReducedMotionPref();

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    const box = boxRef.current;
    if (
      isActive &&
      box?.querySelector("path") &&
      !leaveTweenRef.current?.isActive()
    ) {
      return;
    }
    startBrushEnter({
      box,
      enterTweenRef,
      leaveTweenRef,
      nextPathIndexRef,
      reducedMotion,
    });
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    if (isActive) return;
    startBrushLeave({
      box: boxRef.current,
      enterTweenRef,
      leaveTweenRef,
      reducedMotion,
    });
  };

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    if (isActive) {
      if (!box.querySelector("path") || leaveTweenRef.current?.isActive()) {
        startBrushEnter({
          box,
          enterTweenRef,
          leaveTweenRef,
          nextPathIndexRef,
          reducedMotion,
        });
      }
    } else if (!isHoveredRef.current && box.querySelector("path")) {
      startBrushLeave({
        box,
        enterTweenRef,
        leaveTweenRef,
        reducedMotion,
      });
    }
  }, [isActive, nextPathIndexRef, reducedMotion]);

  useEffect(() => {
    const box = boxRef.current;
    return () => {
      killBrushTweens(box);
    };
  }, []);

  return (
    <div role="listitem" className="nav_links_item">
      <a
        href={item.path}
        onClick={(e) => onClick(e, item.targetId)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "nav_links_link transition-opacity",
          isActive ? "opacity-100" : "opacity-80 hover:opacity-100",
        )}
      >
        <span className="nav_links_text">{item.label}</span>
        <span ref={boxRef} className="text-draw__box" aria-hidden="true" />
      </a>
    </div>
  );
}

export function Navbar() {
  const headerRef = useRef(null);
  const desktopBarRef = useRef(null);
  const mobileWrapRef = useRef(null);
  const mobileInnerRef = useRef(null);
  const mobileBarRef = useRef(null);
  const mobilePanelRef = useRef(null);
  const mobileToggleRef = useRef(null);
  const mobileDividerRef = useRef(null);
  const mobileTlRef = useRef(null);
  const mobileSizesRef = useRef({ closedW: 0, closedH: 0, openW: 0, openH: 0 });
  const pauseTimeRef = useRef(0);
  const mobileOpenRef = useRef(false);
  const nextPathIndexRef = useRef(0);

  const [desktopTheme, setDesktopTheme] = useState({
    isDark: false,
    isFooter: false,
  });
  const [mobileTheme, setMobileTheme] = useState({
    isDark: false,
    isFooter: false,
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSectionId = useSelector((state) => state.ui.activeSectionId);
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useLenisScroll();
  const reducedMotion = useReducedMotionPref();

  const leftItems = NAV_ITEMS.slice(0, 3);
  const rightItems = NAV_ITEMS.slice(3, 6);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined")
      return undefined;

    let rafId = 0;
    let settleTimer = 0;

    const probeBar = (bar, isMobilePill, header) => {
      if (!bar) return { isDark: false, isFooter: false };
      const r = bar.getBoundingClientRect();
      if (!r.width || !r.height) return null;

      const h = isMobilePill ? Math.min(r.height, 48) : r.height;
      const probeX = r.left + r.width / 2;
      const probeY = r.top + h / 2;
      let isDark = false;
      let isFooter = false;

      const stack = document.elementsFromPoint(probeX, probeY);
      for (const el of stack) {
        if (header.contains(el)) continue;
        const darkZone = el.closest?.(
          '[data-dark-surface="true"], [data-nav-theme]',
        );
        if (darkZone) {
          isDark = darkZone.getAttribute("data-nav-theme") !== "light";
          break;
        }
        const rgba = parseRgba(window.getComputedStyle(el).backgroundColor);
        if (rgba && rgba[3] >= 0.5) {
          isDark =
            contrastRatio(rgba, LIGHT_TEXT) > contrastRatio(rgba, DARK_TEXT);
          break;
        }
      }

      const footer = document.getElementById("footer-curtain");
      if (footer) {
        const f = footer.getBoundingClientRect();
        if (f.height && f.top <= r.top + h + 3 && f.bottom > r.top) {
          isDark = true;
          isFooter = true;
        }
      }

      return { isDark, isFooter };
    };

    const checkTheme = () => {
      rafId = 0;
      const header = headerRef.current;
      if (!header) return;

      const dTheme = probeBar(desktopBarRef.current, false, header);
      if (dTheme) {
        setDesktopTheme((prev) =>
          prev.isDark === dTheme.isDark && prev.isFooter === dTheme.isFooter
            ? prev
            : dTheme,
        );
      }

      const mTheme = probeBar(mobileInnerRef.current, true, header);
      if (mTheme) {
        setMobileTheme((prev) =>
          prev.isDark === mTheme.isDark && prev.isFooter === mTheme.isFooter
            ? prev
            : mTheme,
        );
      }
    };

    const queueCheck = () => {
      if (!rafId) rafId = requestAnimationFrame(checkTheme);
      clearTimeout(settleTimer);
      settleTimer = window.setTimeout(checkTheme, 140);
    };

    checkTheme();
    window.addEventListener("scroll", queueCheck, { passive: true });
    window.addEventListener("resize", queueCheck, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
      window.removeEventListener("scroll", queueCheck);
      window.removeEventListener("resize", queueCheck);
    };
  }, [location.pathname]);

  const setMobileState = useCallback((nextOpen) => {
    mobileOpenRef.current = nextOpen;
    setMobileOpen(nextOpen);
    if (mobilePanelRef.current) {
      mobilePanelRef.current.inert = !nextOpen;
    }
    const tl = mobileTlRef.current;
    if (!tl) return;
    if (nextOpen) {
      tl.invalidate();
      if (tl.time() >= pauseTimeRef.current) tl.timeScale(1).restart();
      else tl.timeScale(1).play();
    } else if (tl.time() < pauseTimeRef.current) {
      tl.timeScale(1).reverse();
    } else {
      tl.timeScale(1).play();
    }
  }, []);

  useEffect(() => {
    const wrap = mobileWrapRef.current;
    const inner = mobileInnerRef.current;
    const bar = mobileBarRef.current;
    const panel = mobilePanelRef.current;
    const toggle = mobileToggleRef.current;
    if (
      !wrap ||
      !inner ||
      !bar ||
      !panel ||
      !toggle ||
      typeof window === "undefined"
    ) {
      return undefined;
    }

    const measureSizes = () => {
      const prevW = inner.style.width;
      const prevH = inner.style.height;
      inner.style.width = "var(--open-width)";
      inner.style.height = "auto";
      const openW = inner.offsetWidth;
      const openH = inner.offsetHeight;
      inner.style.width = "var(--closed-width)";
      const closedW = inner.offsetWidth;
      inner.style.width = prevW;
      inner.style.height = prevH;
      return { closedW, closedH: bar.offsetHeight, openW, openH };
    };

    const reveals = panel.querySelectorAll("[data-bottom-nav-reveal]");
    const topBar = toggle.querySelector(".bottom-nav__toggle-bar.is--top");
    const btmBar = toggle.querySelector(".bottom-nav__toggle-bar.is--btm");
    const divider = mobileDividerRef.current;

    mobileSizesRef.current = measureSizes();
    gsap.set(inner, {
      width: mobileSizesRef.current.closedW,
      height: mobileSizesRef.current.closedH,
    });
    gsap.set(panel, { autoAlpha: 0 });
    panel.inert = true;

    const dur = reducedMotion ? 0.01 : 1;
    const tl = gsap.timeline({ paused: true });
    tl.to(
      inner,
      {
        width: () => mobileSizesRef.current.openW,
        height: () => mobileSizesRef.current.openH,
        duration: 0.65 * dur,
        ease: "power4.out",
      },
      0,
    )
      .to(
        topBar,
        { y: "0.2em", rotation: 45, duration: 0.4 * dur, ease: "power3.out" },
        0.05 * dur,
      )
      .to(
        btmBar,
        { y: "-0.2em", rotation: -45, duration: 0.4 * dur, ease: "power3.out" },
        0.05 * dur,
      )
      .set(panel, { autoAlpha: 1 }, 0.08 * dur)
      .fromTo(
        reveals,
        { autoAlpha: 0, yPercent: 100 },
        {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.55 * dur,
          stagger: 0.03 * dur,
          ease: "power4.out",
        },
        0.1 * dur,
      );

    if (divider) {
      tl.fromTo(
        divider,
        { scaleX: 0, autoAlpha: 0 },
        { scaleX: 1, autoAlpha: 1, duration: 0.9 * dur, ease: "power4.out" },
        0,
      );
    }

    const pauseAt = tl.duration();
    pauseTimeRef.current = pauseAt;
    tl.addPause();

    tl.to(reveals, {
      autoAlpha: 0,
      yPercent: 10,
      duration: 0.25 * dur,
      ease: "power2.in",
      stagger: { each: 0.01 * dur, from: "end" },
    })
      .to(
        inner,
        {
          width: () => mobileSizesRef.current.closedW,
          height: () => mobileSizesRef.current.closedH,
          duration: 0.45 * dur,
          ease: "power3.out",
        },
        "<",
      )
      .to(
        [topBar, btmBar],
        { y: 0, rotation: 0, duration: 0.3 * dur, ease: "power3.out" },
        "<",
      )
      .set(panel, { autoAlpha: 0 });

    mobileTlRef.current = tl;

    let resizeTimer = 0;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        mobileSizesRef.current = measureSizes();
        if (mobileOpenRef.current) {
          gsap.set(inner, {
            width: mobileSizesRef.current.openW,
            height: mobileSizesRef.current.openH,
          });
        } else {
          tl.invalidate();
          gsap.set(inner, {
            width: mobileSizesRef.current.closedW,
            height: mobileSizesRef.current.closedH,
          });
        }
      }, 150);
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileOpenRef.current) {
        setMobileState(false);
        toggle.focus();
      }
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("keydown", handleKeyDown);
      tl.kill();
      mobileTlRef.current = null;
    };
  }, [reducedMotion, setMobileState]);

  const handleNavClick = (event, targetId) => {
    event.preventDefault();
    if (mobileOpenRef.current) setMobileState(false);

    if (location.pathname !== ROUTE_PATHS.HOME) {
      navigate(ROUTE_PATHS.HOME, { state: { scrollTo: targetId } });
      return;
    }

    scrollTo(`#${targetId}`, { offset: -72 });
  };

  return (
    <header ref={headerRef} className="nav_component">
      <div className="nav_desktop_wrap">
        <div
          ref={desktopBarRef}
          className={cn(
            "nav_desktop_contain",
            desktopTheme.isDark && "is-dark",
            desktopTheme.isFooter && "is-footer",
          )}
        >
          <div className="nav_desktop_layout">
            <nav aria-label="Main" className="nav_links_component">
              <div role="list" className="nav_links_wrap">
                {leftItems.map((item) => (
                  <NavDrawLink
                    key={item.targetId}
                    item={item}
                    isActive={
                      location.pathname === ROUTE_PATHS.HOME &&
                      activeSectionId === item.targetId
                    }
                    onClick={handleNavClick}
                    nextPathIndexRef={nextPathIndexRef}
                  />
                ))}
              </div>

              <Link
                to={ROUTE_PATHS.HOME}
                onClick={() => {
                  if (mobileOpenRef.current) setMobileState(false);
                  if (location.pathname === ROUTE_PATHS.HOME) {
                    scrollTo(0);
                  }
                }}
                aria-label={`${SITE_CONFIG.shortName} home`}
                className="nav_desktop_logo font-serif text-2xl leading-none font-bold uppercase tracking-[0.2em] sm:text-3xl lg:text-[2.3rem]"
              >
                {SITE_CONFIG.shortName}
              </Link>

              <div role="list" className="nav_links_wrap">
                {rightItems.map((item) => (
                  <NavDrawLink
                    key={item.targetId}
                    item={item}
                    isActive={
                      location.pathname === ROUTE_PATHS.HOME &&
                      activeSectionId === item.targetId
                    }
                    onClick={handleNavClick}
                    nextPathIndexRef={nextPathIndexRef}
                  />
                ))}
              </div>
            </nav>
          </div>
        </div>
      </div>

      <nav
        ref={mobileWrapRef}
        aria-label="Main"
        data-bottom-nav-init=""
        data-bottom-nav-open={String(mobileOpen)}
        className="nav_mobile_wrap"
      >
        <div
          ref={mobileInnerRef}
          data-bottom-nav-inner=""
          className={cn(
            "bottom-nav__inner",
            mobileTheme.isDark && "is-dark",
            mobileTheme.isFooter && "is-footer",
          )}
        >
          <div
            ref={mobilePanelRef}
            aria-hidden={String(!mobileOpen)}
            data-bottom-nav-panel=""
            className="bottom-nav__panel"
          >
            <ul className="bottom-nav__list">
              {NAV_ITEMS.map((item) => {
                const isCta = item.targetId === "contact";
                return (
                  <li
                    key={item.targetId}
                    data-bottom-nav-reveal=""
                    className="bottom-nav__list-item"
                  >
                    <a
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.targetId)}
                      className={cn("bottom-nav__link", isCta && "is--cta")}
                    >
                      {isCta ? `${item.label} ↗` : item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div
              ref={mobileDividerRef}
              data-bottom-nav-divider=""
              className="bottom-nav__divider"
            />

            <div className="bottom-nav__secondary">
              <div className="bottom-nav__col">
                <span data-bottom-nav-reveal="" className="bottom-nav__label">
                  socials
                </span>
                <ul className="bottom-nav__list">
                  <li
                    data-bottom-nav-reveal=""
                    className="bottom-nav__list-item"
                  >
                    <a
                      href={SITE_CONFIG.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bottom-nav__sublink"
                    >
                      GitHub
                    </a>
                  </li>
                  <li
                    data-bottom-nav-reveal=""
                    className="bottom-nav__list-item"
                  >
                    <a
                      href={SITE_CONFIG.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bottom-nav__sublink"
                    >
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>

              <div className="bottom-nav__col">
                <span data-bottom-nav-reveal="" className="bottom-nav__label">
                  profile
                </span>
                <ul className="bottom-nav__list">
                  <li
                    data-bottom-nav-reveal=""
                    className="bottom-nav__list-item"
                  >
                    <span className="bottom-nav__sublink">
                      {SITE_CONFIG.location}
                    </span>
                  </li>
                  <li
                    data-bottom-nav-reveal=""
                    className="bottom-nav__list-item"
                  >
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="bottom-nav__sublink"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div
            ref={mobileBarRef}
            data-bottom-nav-bar=""
            className="bottom-nav__bar"
          >
            <Link
              to={ROUTE_PATHS.HOME}
              onClick={() => {
                if (mobileOpenRef.current) setMobileState(false);
                if (location.pathname === ROUTE_PATHS.HOME) {
                  scrollTo(0);
                }
              }}
              aria-label={`${SITE_CONFIG.shortName} home`}
              className="nav_mobile_logo font-serif text-xl leading-none font-bold uppercase tracking-[-0.03em]"
            >
              {SITE_CONFIG.shortName}
            </Link>

            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileState(!mobileOpenRef.current)}
              data-bottom-nav-toggle=""
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "close menu" : "open menu"}
              className="bottom-nav__toggle"
            >
              <span className="bottom-nav__toggle-bar is--top" />
              <span className="bottom-nav__toggle-bar is--btm" />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
