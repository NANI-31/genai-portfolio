import { motion } from 'motion/react'
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { refreshScrollTriggers } from '@/animations/gsap/scrollPresets'
import { useLenisScroll } from '@/hooks/useLenisScroll'

export function PageTransition({ children }) {
  const location = useLocation()
  const { scrollTo } = useLenisScroll()

  useEffect(() => {
    if (!location.state?.scrollTo) {
      scrollTo(0, { immediate: true })
    }
    const rafId = refreshScrollTriggers()
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [location.pathname, location.state, scrollTo])

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
