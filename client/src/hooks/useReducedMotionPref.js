import { useMediaQuery } from '@/hooks/useMediaQuery'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Subscribe reactively to the OS/browser `prefers-reduced-motion` preference.
 * @returns {boolean}
 */
export function useReducedMotionPref() {
  return useMediaQuery(REDUCED_MOTION_QUERY)
}
