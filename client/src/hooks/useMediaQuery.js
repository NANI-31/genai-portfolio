import { useCallback, useSyncExternalStore } from 'react'

/**
 * Subscribe reactively to a CSS media query using `useSyncExternalStore`
 * so updates never trigger synchronous setState-in-effect cascades.
 * @param {string} query
 * @returns {boolean}
 */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onStoreChange) => {
      if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return () => {}
      }
      const mediaQuery = window.matchMedia(query)
      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', onStoreChange)
        return () => mediaQuery.removeEventListener('change', onStoreChange)
      }
      mediaQuery.addListener(onStoreChange)
      return () => mediaQuery.removeListener(onStoreChange)
    },
    [query],
  )

  const getSnapshot = useCallback(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false
    }
    return window.matchMedia(query).matches
  }, [query])

  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
