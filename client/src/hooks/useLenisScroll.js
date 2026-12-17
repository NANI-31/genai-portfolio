import { useContext } from 'react'
import { LenisContext } from '@/animations/lenis/lenisContext'

/**
 * Access smooth-scroll controls and the 60fps `scrollProgressRef` without re-renders.
 */
export function useLenisScroll() {
  return useContext(LenisContext)
}
