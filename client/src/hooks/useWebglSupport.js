import { useMemo } from 'react'

function detectWebglTier() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, tier: 'none' }
  }

  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')

    if (!gl) {
      return { supported: false, tier: 'none' }
    }

    const cores = navigator.hardwareConcurrency || 4
    const isNarrow = window.innerWidth < 768
    const tier = cores <= 4 || isNarrow ? 'low' : 'high'
    return { supported: true, tier }
  } catch {
    return { supported: false, tier: 'none' }
  }
}

/**
 * Evaluates WebGL availability and an approximate GPU/CPU tier once per mount.
 * @returns {{ supported: boolean, tier: 'high' | 'low' | 'none' }}
 */
export function useWebglSupport() {
  return useMemo(() => detectWebglTier(), [])
}
