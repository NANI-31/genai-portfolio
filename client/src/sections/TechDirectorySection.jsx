import gsap from 'gsap'
import { useCallback, useEffect, useRef, useState } from 'react'
import { TarotDomainIllustration } from '@/components/common/EditorialOrnaments'
import { SKILL_DOMAINS } from '@/data/skills'
import { DOMAIN_SPEC_CARDS } from '@/data/sonderMappings'
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref'
import { cn } from '@/lib/cn'

const TILE_STROKE_PATH =
  'M3.08 544.12C3.08 544.12 482.78 535.12 473.03 468.01C463.29 400.91 185.83 458.66 212.75 428.04C239.67 397.41 677.18 342.62 435.51 264.22C193.84 185.82 91.7 484.11 56.61 323.11C21.53 162.11 521.61 192.43 482.95 73.99C444.29-44.45 83.41 37.69-.09 99.67'

function StackFloatingCard({ domainId, label, eyebrow, skills, footerText }) {
  return (
    <div className="styles_item_img_inner">
      <div className="styles_card_art relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-forest-deep/25 bg-[#e6ece8] p-3.5 text-left text-forest-deep shadow-[0_20px_40px_-14px_rgba(32,50,40,0.42)]">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <TarotDomainIllustration variant={domainId} className="h-full w-full" />
        </div>
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-forest">
            {eyebrow}
          </span>
          <span className="font-serif text-xs italic text-forest-deep/70">{label}</span>
        </div>
        <div className="relative z-10 my-auto space-y-2 py-2">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-lg border border-forest-deep/12 bg-white/70 px-2.5 py-1.5 backdrop-blur-xs"
            >
              <p className="font-serif text-sm font-bold leading-tight text-forest-deep">
                {skill.name}
              </p>
              <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-forest-deep/75">
                {skill.note}
              </p>
            </div>
          ))}
        </div>
        <div className="relative z-10 border-t border-forest-deep/15 pt-1.5 font-mono text-[9px] uppercase tracking-wider text-forest-deep/70">
          {footerText}
        </div>
      </div>
    </div>
  )
}

export function TechDirectorySection() {
  const listRef = useRef(null)
  const itemRefs = useRef([])
  const stylesWrapRef = useRef(null)
  const stylesListRef = useRef(null)
  const [inkedId, setInkedId] = useState(null)
  const [dealState, setDealState] = useState(() =>
    typeof IntersectionObserver === 'undefined' ? 'idle' : 'pending',
  )
  const reducedMotion = useReducedMotionPref()

  const applyFanAngles = useCallback(() => {
    const isWide = typeof window !== 'undefined' && window.matchMedia('(min-width: 992px)').matches
    const mid = (DOMAIN_SPEC_CARDS.length - 1) / 2
    itemRefs.current.forEach((node, index) => {
      if (!node) return
      const offset = isWide && !reducedMotion ? index - mid : 0
      node.style.setProperty('--r0', `${offset * 7}deg`)
      node.style.setProperty('--y0', `${offset * offset * 0.9}rem`)
    })
  }, [reducedMotion])

  const measurePileOffsets = useCallback(() => {
    const list = listRef.current
    if (!list) return
    const isWide = typeof window !== 'undefined' && window.matchMedia('(min-width: 992px)').matches
    const listCenter = list.offsetLeft + list.clientWidth / 2
    itemRefs.current.forEach((node, index) => {
      if (!node) return
      node.style.setProperty('--i', String(index))
      const dx = isWide ? `${(listCenter - node.offsetLeft - node.offsetWidth / 2).toFixed(1)}px` : '0px'
      node.style.setProperty('--dx', dx)
    })
  }, [])

  useEffect(() => {
    applyFanAngles()
    measurePileOffsets()

    const handleResize = () => {
      applyFanAngles()
      measurePileOffsets()
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [applyFanAngles, measurePileOffsets])

  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const list = listRef.current
    if (!list) return undefined

    let cleanupTimer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        measurePileOffsets()
        requestAnimationFrame(() => {
          setDealState('dealt')
        })
        cleanupTimer = window.setTimeout(
          () => setDealState('idle'),
          1100 + DOMAIN_SPEC_CARDS.length * 90 + 100,
        )
      },
      { threshold: 0.35 },
    )

    observer.observe(list)
    return () => {
      observer.disconnect()
      if (cleanupTimer) window.clearTimeout(cleanupTimer)
    }
  }, [measurePileOffsets, reducedMotion])

  useEffect(() => {
    const sec = stylesWrapRef.current
    const area = stylesListRef.current
    if (!sec || !area || typeof window === 'undefined') return undefined

    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1001px)')
    const items = Array.from(area.querySelectorAll('.styles_item')).filter((it) =>
      it.querySelector('.styles_item_image_wrap'),
    )
    const bands = items.map((it) => it.querySelector('.styles_item_band') || it)
    const wraps = items.map((it) => it.querySelector('.styles_item_image_wrap'))
    if (!items.length) return undefined

    const M = {
      live: false,
      vis: false,
      x: -1,
      y: -1,
      focus: null,
      target: -1,
      t: 0,
      b: 0,
      clip: items.map(() => ''),
      raf: 0,
      prev: 0,
    }
    const P = { item: null, tx: 0, ty: 0, cx: 0, cy: 0, amount: 26 }
    const D = { current: null, pop: 1.15, fall: 0.75, drift: 70, tilt: 16 }

    const getCards = (it) =>
      Array.from(it.querySelectorAll('.styles_item_media .styles_item_img_inner'))
    const allCards = () => items.flatMap(getCards)
    const yOffset = (i) => (i ? 12 : -12)

    const stopItem = (it) => {
      if (it._dt) {
        it._dt.forEach((tw) => tw.kill())
        it._dt = null
      }
    }

    const showItem = (it) => {
      const cards = getCards(it)
      if (!cards.length) return
      stopItem(it)
      gsap.killTweensOf(cards)
      it.style.zIndex = '10'
      gsap.set(cards, { autoAlpha: 1 })
      if (reducedMotion) {
        gsap.set(cards, { scale: 1, rotate: 0, x: 0, y: yOffset })
        return
      }
      it._dt = [
        gsap.fromTo(
          cards,
          { scale: 0.5, rotate: (i) => (i ? 7 : -7), x: 0, y: yOffset },
          {
            scale: 1,
            rotate: 0,
            x: 0,
            y: yOffset,
            duration: D.pop,
            ease: 'elastic.out(1,0.7)',
            stagger: 0.05,
          },
        ),
      ]
    }

    const hideItem = (it) => {
      const cards = getCards(it)
      if (!cards.length) return
      stopItem(it)
      gsap.killTweensOf(cards)
      if (reducedMotion) {
        gsap.set(cards, { autoAlpha: 0 })
        return
      }
      it.style.zIndex = '7'
      it._dt = [
        gsap.to(cards, {
          x: (i) => (i ? D.drift : -D.drift),
          y: (i, el) => yOffset(i) + el.offsetHeight * 1.15,
          rotate: (i) => (i ? D.tilt : -D.tilt),
          duration: D.fall,
          ease: 'power2.in',
          stagger: 0.04,
          onComplete: () => {
            if (D.current !== it) it.style.zIndex = ''
          },
        }),
        gsap.to(cards, {
          autoAlpha: 0,
          duration: 0.2,
          ease: 'none',
          delay: D.fall * 0.7,
          stagger: 0.04,
        }),
      ]
    }

    const selectItem = (it) => {
      if (it === D.current) return
      if (D.current) hideItem(D.current)
      if (it) showItem(it)
      D.current = it
    }

    const setClip = (j, mt, mb) => {
      const key = `${mt}|${mb}`
      if (M.clip[j] === key) return
      M.clip[j] = key
      wraps[j].style.setProperty('--mt', mt)
      wraps[j].style.setProperty('--mb', mb)
    }

    const setParallax = (it, x, y) => {
      it.style.setProperty('--px', `${x.toFixed(2)}px`)
      it.style.setProperty('--py', `${y.toFixed(2)}px`)
    }

    const geo = () => {
      const lr = area.getBoundingClientRect()
      return {
        lr,
        rs: bands.map((b) => {
          const r = b.getBoundingClientRect()
          return {
            top: r.top - lr.top,
            bottom: r.bottom - lr.top,
            vt: r.top,
            vb: r.bottom,
            h: r.height,
          }
        }),
      }
    }

    const pick = (g) => {
      if (M.focus) return items.indexOf(M.focus)
      if (M.x < g.lr.left || M.x > g.lr.right || M.y < g.lr.top || M.y >= g.lr.bottom) {
        return -1
      }
      const y = M.y - g.lr.top
      for (let i = 0; i < g.rs.length; i += 1) {
        if (y >= g.rs[i].top && y < g.rs[i].bottom) return i
      }
      return -1
    }

    let kick
    const frame = (now) => {
      M.raf = 0
      const dt = M.prev ? Math.min(64, now - M.prev) : 16.67
      M.prev = now
      const g = geo()
      const { rs } = g
      const n = rs.length
      if (!n) return

      const target = pick(g)
      let tt
      let tb
      let busy = false

      if (target >= 0) {
        const r = rs[target]
        if (M.target < 0 && M.b - M.t < 1) {
          M.t = M.b = M.focus
            ? (r.top + r.bottom) / 2
            : M.y - g.lr.top < (r.top + r.bottom) / 2
              ? r.top
              : r.bottom
        }
        tt = r.top
        tb = r.bottom
      } else {
        const edge =
          M.y < g.lr.top
            ? rs[0].top
            : M.y > g.lr.bottom
              ? rs[n - 1].bottom
              : (M.t + M.b) / 2
        tt = tb = edge
      }

      M.target = target
      selectItem(target >= 0 ? items[target] : null)

      const a = reducedMotion ? 1 : 1 - Math.pow(0.84, dt / 16.667)
      M.t += (tt - M.t) * a
      M.b += (tb - M.b) * a
      if (Math.abs(tt - M.t) < 0.2) M.t = tt
      else busy = true
      if (Math.abs(tb - M.b) < 0.2) M.b = tb
      else busy = true

      for (let j = 0; j < n; j += 1) {
        const q = rs[j]
        const top = Math.max(M.t, q.top)
        const bot = Math.min(M.b, q.bottom)
        if (bot - top <= 0.5) setClip(j, '50%', '50%')
        else setClip(j, `${(top - q.top).toFixed(1)}px`, `${(bot - q.top).toFixed(1)}px`)
      }

      if (!reducedMotion) {
        if (target >= 0 && !M.focus) {
          const it = items[target]
          if (P.item && P.item !== it) setParallax(P.item, 0, 0)
          P.item = it
          P.tx = ((M.x - g.lr.left) / (g.lr.width || 1) - 0.5) * 2 * P.amount
          P.ty = ((M.y - rs[target].vt) / (rs[target].h || 1) - 0.5) * 2 * P.amount
        } else {
          P.tx = 0
          P.ty = 0
        }
        const k = 1 - Math.pow(0.88, dt / 16.667)
        P.cx += (P.tx - P.cx) * k
        P.cy += (P.ty - P.cy) * k
        if (Math.abs(P.tx - P.cx) > 0.05 || Math.abs(P.ty - P.cy) > 0.05) busy = true
        else {
          P.cx = P.tx
          P.cy = P.ty
        }
        if (P.item) {
          setParallax(P.item, P.cx, P.cy)
          if (!busy && P.tx === 0 && P.ty === 0) P.item = null
        }
      }

      if (busy) kick()
    }

    kick = () => {
      if (M.live && M.vis && !M.raf) {
        M.prev = 0
        M.raf = requestAnimationFrame(frame)
      }
    }

    const measure = () => {
      if (!M.live) return
      let maxCap = 0
      items.forEach((it) => {
        const cap = it.querySelector(
          '.styles_item_image_wrap .styles_item_img_caption .styles_caption_text',
        )
        if (cap) maxCap = Math.max(maxCap, cap.getBoundingClientRect().width)
      })
      if (maxCap) area.style.setProperty('--capmax', `${Math.ceil(maxCap)}px`)
    }

    let ro = null
    let seen = null

    const onSeen = (entries) => {
      M.vis = entries[entries.length - 1].isIntersecting
      if (M.vis) {
        kick()
        return
      }
      M.x = -1
      M.y = -1
      M.focus = null
      selectItem(null)
    }
    const onMove = (e) => {
      M.x = e.clientX
      M.y = e.clientY
      kick()
    }
    const onOut = (e) => {
      if (!e.relatedTarget) {
        M.x = -1
        M.y = -1
        kick()
      }
    }
    const onFocusIn = (e) => {
      const it = e.target.closest?.('.styles_item')
      M.focus = it || null
      kick()
    }
    const onFocusOut = () => {
      M.focus = null
      kick()
    }
    const onResize = () => {
      measure()
      kick()
    }

    const sync = () => {
      const on = mq.matches
      if (on === M.live) return
      M.live = on
      sec.classList.toggle('is-mask', on)
      sec.classList.toggle('is-parallax', on && !reducedMotion)
      sec.classList.toggle('is-drop', on)
      items.forEach(stopItem)
      gsap.killTweensOf(allCards())
      D.current = null

      if (on) {
        gsap.set(allCards(), { autoAlpha: 0 })
        M.t = 0
        M.b = 0
        M.target = -1
        window.addEventListener('pointermove', onMove, { passive: true })
        window.addEventListener('scroll', kick, { passive: true })
        window.addEventListener('resize', onResize)
        document.addEventListener('pointerout', onOut)
        area.addEventListener('focusin', onFocusIn)
        area.addEventListener('focusout', onFocusOut)
        measure()
        if (typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver(measure)
          ro.observe(area)
        }
        document.fonts?.ready?.then(measure)
        if (typeof IntersectionObserver !== 'undefined') {
          seen = new IntersectionObserver(onSeen, { rootMargin: '200px 0px' })
          seen.observe(sec)
        } else {
          M.vis = true
        }
        kick()
      } else {
        gsap.set(allCards(), { clearProps: 'transform,opacity,visibility' })
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('scroll', kick)
        window.removeEventListener('resize', onResize)
        document.removeEventListener('pointerout', onOut)
        area.removeEventListener('focusin', onFocusIn)
        area.removeEventListener('focusout', onFocusOut)
        ro?.disconnect()
        ro = null
        seen?.disconnect()
        seen = null
        M.vis = false
        area.style.removeProperty('--capmax')
        if (M.raf) {
          cancelAnimationFrame(M.raf)
          M.raf = 0
        }
        P.item = null
        P.tx = P.ty = P.cx = P.cy = 0
        items.forEach((it, j) => {
          wraps[j].style.removeProperty('--mt')
          wraps[j].style.removeProperty('--mb')
          it.style.removeProperty('--px')
          it.style.removeProperty('--py')
          it.style.zIndex = ''
          M.clip[j] = ''
        })
      }
    }

    mq.addEventListener('change', sync)
    sync()

    return () => {
      mq.removeEventListener('change', sync)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('pointerout', onOut)
      area.removeEventListener('focusin', onFocusIn)
      area.removeEventListener('focusout', onFocusOut)
      ro?.disconnect()
      seen?.disconnect()
      if (M.raf) cancelAnimationFrame(M.raf)
      items.forEach(stopItem)
      gsap.killTweensOf(allCards())
    }
  }, [reducedMotion])

  const handleCardSelect = (domainId) => {
    setInkedId(domainId)
    const row = document.getElementById(`domain-row-${domainId}`)
    if (row) {
      row.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' })
    }
  }

  return (
    <section id="tech-stack" className="relative bg-blush py-20 lg:py-28">
      <div className="sonder-container mb-20 lg:mb-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="sonder-eyebrow text-burgundy">Engineering Capabilities</p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-forest-deep sm:text-5xl">
              Four Domains, One Full-Stack Pipeline.
            </h2>
          </div>
          <p className="sonder-eyebrow text-forest-deep/65">Hover cards to inspect</p>
        </div>

        <div
          ref={listRef}
          role="list"
          className={cn(
            'tarot_spread_list',
            !reducedMotion && dealState === 'pending' && 'is-deal',
            !reducedMotion && dealState === 'dealt' && 'is-deal is-dealt',
          )}
        >
          {DOMAIN_SPEC_CARDS.map((card, index) => {
            const isInked = inkedId === card.id
            const offset = index - (DOMAIN_SPEC_CARDS.length - 1) / 2

            return (
              <div
                key={card.id}
                ref={(el) => {
                  itemRefs.current[index] = el
                }}
                role="listitem"
                className="tarot_spread_item"
                style={{
                  '--i': index,
                  '--r0': `${offset * 7}deg`,
                  '--y0': `${offset * offset * 0.9}rem`,
                }}
              >
                <button
                  type="button"
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setInkedId(card.id)
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === 'mouse') {
                      setInkedId((prev) => (prev === card.id ? null : prev))
                    }
                  }}
                  onFocus={() => setInkedId(card.id)}
                  onBlur={() => setInkedId((prev) => (prev === card.id ? null : prev))}
                  onClick={() => handleCardSelect(card.id)}
                  style={{ '--artist-c': card.accentColor }}
                  aria-label={`${card.label}, explore stack`}
                  className={cn('tarot_spread_tile cursor-pointer', isInked && 'is-inked')}
                >
                  <div className="tarot_card">
                    <svg
                      className="tile_stroke"
                      viewBox="0 0 512 543.875"
                      preserveAspectRatio="xMidYMid slice"
                      aria-hidden="true"
                      focusable="false"
                      fill="none"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        pathLength="100"
                        d={TILE_STROKE_PATH}
                      />
                    </svg>

                    <div className="tarot_card_inner" data-num={card.indexCode}>
                      <div className="tarot_card_img">
                        <TarotDomainIllustration
                          variant={card.id}
                          className="h-[94%] w-full max-w-[235px]"
                        />
                      </div>

                      <div className="tarot_card_title">
                        <p className="tarot_card_name">{card.label}</p>
                        <p className="tarot_card_meta">{card.subtitle}</p>
                      </div>
                    </div>

                    <div className="tarot_card_sheen" aria-hidden="true" />
                  </div>
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <div className="sonder-container mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="sonder-eyebrow text-burgundy">Technical Directory</p>
          <h3 className="mt-2 font-serif text-4xl font-bold tracking-tight text-forest-deep sm:text-6xl">
            Every Layer of the Stack.
          </h3>
        </div>
        <p className="max-w-sm text-sm text-forest-deep/75">
          Hover any domain row to preview its core modules, libraries, and design patterns.
        </p>
      </div>

      <div ref={stylesWrapRef} className="styles_wrap">
        <div className="styles_header_wrap">
          <div className="grid grid-cols-4 items-end gap-4 text-forest-deep/75">
            <p className="sonder-eyebrow text-[11px]">Core Stack</p>
            <p className="sonder-eyebrow col-span-2 text-center text-xs text-forest-deep">
              What I build, end to end
            </p>
            <p className="sonder-eyebrow text-right text-[11px]">Capabilities</p>
          </div>
        </div>

        <div ref={stylesListRef} role="list" className="styles_list">
          {SKILL_DOMAINS.map((domain, index) => {
            const leftPills = domain.skills.slice(0, 3)
            const leftCardSkills = domain.skills.slice(3, 5)
            const rightCardSkills = domain.skills.slice(5, 7)

            return (
              <div
                key={domain.id}
                id={`domain-row-${domain.id}`}
                role="listitem"
                className="styles_item text-forest-deep"
              >
                <div className="styles_item_band relative">
                  <div className="styles_item_inner_wrap">
                    <div className="styles_item_content_row">
                      <div className="styles_item_traits_wrap">
                        <div className="styles_item_traits_list">
                          {leftPills.map((skill) => (
                            <span key={skill.name} className="info_tag_wrap">
                              <span className="font-sans text-[11px] font-semibold uppercase tracking-wider">
                                {skill.name}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="styles_item_name_wrap">
                        <h4 className="font-serif text-3xl font-normal leading-none tracking-[-0.03em] text-forest-deep sm:text-5xl lg:text-6xl">
                          {domain.label}
                        </h4>
                      </div>

                      <div className="styles_item_artists_wrap">
                        <div className="styles_item_artists_list">
                          <span className="sonder-eyebrow text-[11px] text-forest-deep/65">
                            {domain.skills.length} Technologies
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="styles_item_image_wrap" aria-hidden="true">
                    <div className="styles_item_img_row">
                      <div className="styles_item_img_caption">
                        <p className="styles_caption_text font-serif text-3xl font-bold italic uppercase leading-none tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                          {domain.label}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="styles_item_media" aria-hidden="true">
                    <div className="styles_item_img_row">
                      <div className="styles_item_img_col">
                        <StackFloatingCard
                          domainId={domain.id}
                          eyebrow={`0${index + 1} / CORE`}
                          label="Module A"
                          skills={leftCardSkills}
                          footerText={domain.skills[0]?.name || domain.label}
                        />
                      </div>

                      <div className="styles_item_img_caption">
                        <p className="styles_caption_text font-serif text-3xl font-bold italic uppercase leading-none tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                          {domain.label}
                        </p>
                      </div>

                      <div className="styles_item_img_col">
                        <StackFloatingCard
                          domainId={domain.id}
                          eyebrow="SYSTEMS"
                          label="Module B"
                          skills={rightCardSkills}
                          footerText={`${domain.skills.length} Technologies`}
                        />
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
