import { ScrollTrigger, SplitText, gsap } from '@/animations/gsap/registerGsap'

export function refreshScrollTriggers() {
  if (typeof window === 'undefined') return null
  return window.requestAnimationFrame(() => {
    ScrollTrigger.refresh()
  })
}

export function animateWordBlurScrub(target, scope, reducedMotion = false) {
  if (!target || !scope) return null
  if (reducedMotion) {
    gsap.set(target, { opacity: 1, filter: 'blur(0px)' })
    return null
  }

  const split = new SplitText(target, { type: 'words' })
  gsap.set(split.words, { opacity: 0.16, filter: 'blur(6px)' })

  const tween = gsap.to(split.words, {
    opacity: 1,
    filter: 'blur(0px)',
    stagger: 0.04,
    ease: 'none',
    scrollTrigger: {
      trigger: scope,
      start: 'top 78%',
      end: 'bottom 68%',
      scrub: 0.75,
    },
  })

  return () => {
    tween.kill()
    split.revert()
  }
}

export function animateParallaxElement(
  target,
  { fromYPercent = 18, toYPercent = -18, trigger, minWidth = 768 } = {},
  reducedMotion = false,
) {
  if (!target || reducedMotion) return null

  const run = () =>
    gsap.fromTo(
      target,
      { yPercent: fromYPercent },
      {
        yPercent: toYPercent,
        ease: 'none',
        scrollTrigger: {
          trigger: trigger || target,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      },
    )

  if (minWidth > 0) {
    const mm = gsap.matchMedia()
    mm.add(`(min-width: ${minWidth}px)`, run)
    return mm
  }

  return run()
}

export function animateStackingCards(selector, scope, reducedMotion = false) {
  if (!selector || !scope || reducedMotion) return null

  const mm = gsap.matchMedia()
  mm.add('(min-width: 992px)', () => {
    const cards = gsap.utils.toArray(selector, scope)
    cards.forEach((card, index) => {
      if (index === cards.length - 1) return
      const nextCard = cards[index + 1]

      gsap.fromTo(
        card,
        { scale: 1, yPercent: 0, filter: 'brightness(1)' },
        {
          scale: 0.92,
          yPercent: 18,
          filter: 'brightness(0.72)',
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top bottom-=60',
            end: 'top top+=90',
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        },
      )
    })
  })

  return mm
}

export function animateDirectionMarquee(
  { track, scope, duration = 22 } = {},
  reducedMotion = false,
) {
  if (!track || !scope || reducedMotion) return () => {}

  const anim = gsap.to(track, {
    xPercent: -50,
    duration,
    ease: 'none',
    repeat: -1,
  })

  let lastDirection = 1
  const st = ScrollTrigger.create({
    trigger: scope,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate(self) {
      if (self.direction !== lastDirection) {
        lastDirection = self.direction
        gsap.to(anim, {
          timeScale: self.direction === -1 ? -1.35 : 1.35,
          duration: 0.45,
          ease: 'ink',
          overwrite: true,
          onComplete: () => {
            gsap.to(anim, {
              timeScale: self.direction === -1 ? -1 : 1,
              duration: 0.6,
              ease: 'power2.out',
            })
          },
        })
      }
    },
  })

  return () => {
    st.kill()
    anim.kill()
  }
}

export function animateFooterCurtain(innerEl, veilEl, triggerEl, reducedMotion = false) {
  if (!innerEl || !triggerEl || reducedMotion) return null

  const mm = gsap.matchMedia()
  mm.add('(min-width: 768px)', () => {
    gsap.fromTo(
      innerEl,
      { yPercent: -14 },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top bottom',
          end: 'top 35%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    )

    if (veilEl) {
      gsap.fromTo(
        veilEl,
        { opacity: 0.45 },
        {
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top bottom',
            end: 'top 35%',
            scrub: true,
          },
        },
      )
    }
  })

  return mm
}
