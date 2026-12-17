import Lenis from 'lenis'
import { useCallback, useEffect, useMemo, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/animations/gsap/registerGsap'
import { LenisContext } from '@/animations/lenis/lenisContext'
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref'

export function LenisProvider({ children }) {
  const reducedMotion = useReducedMotionPref()
  const lenisRef = useRef(null)
  const scrollProgressRef = useRef(0)

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    if (reducedMotion) {
      lenisRef.current = null
      const updateNativeProgress = () => {
        const doc = document.documentElement
        const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1)
        scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
        ScrollTrigger.update()
      }

      updateNativeProgress()
      window.addEventListener('scroll', updateNativeProgress, { passive: true })
      return () => window.removeEventListener('scroll', updateNativeProgress)
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.85,
    })

    lenisRef.current = lenis

    const handleLenisScroll = ({ progress }) => {
      scrollProgressRef.current = Number.isFinite(progress) ? progress : 0
      ScrollTrigger.update()
    }

    lenis.on('scroll', handleLenisScroll)

    const updateTicker = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateTicker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateTicker)
      lenis.off('scroll', handleLenisScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  const scrollTo = useCallback(
    (target, options = {}) => {
      if (typeof window === 'undefined') return
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, options)
        return
      }
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: options.immediate ? 'auto' : 'smooth' })
        return
      }
      if (typeof target === 'string') {
        const element = document.querySelector(target)
        if (!element) return
        const top = element.getBoundingClientRect().top + window.scrollY + (options.offset || 0)
        window.scrollTo({ top, behavior: options.immediate ? 'auto' : 'smooth' })
      }
    },
    [reducedMotion],
  )

  const stop = useCallback(() => lenisRef.current?.stop(), [])
  const start = useCallback(() => lenisRef.current?.start(), [])
  const refresh = useCallback(() => ScrollTrigger.refresh(), [])

  const value = useMemo(
    () => ({ scrollProgressRef, scrollTo, stop, start, refresh }),
    [scrollTo, stop, start, refresh],
  )

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
}
