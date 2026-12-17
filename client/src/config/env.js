/**
 * Client-safe runtime environment flags sourced from Vite `import.meta.env`.
 * Never store private API keys or backend secrets in `VITE_*` variables.
 */
export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api',
  ENABLE_3D: import.meta.env.VITE_ENABLE_3D !== 'false',
  SHOW_PERF_BADGE: import.meta.env.DEV,
}
