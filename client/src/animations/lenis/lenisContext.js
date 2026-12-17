import { createContext } from 'react'

export const LenisContext = createContext({
  scrollProgressRef: { current: 0 },
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
  refresh: () => {},
})
