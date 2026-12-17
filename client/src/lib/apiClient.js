import axios from 'axios'
import { ENV } from '@/config/env'

function getClientSessionId() {
  if (typeof window === 'undefined') return 'ssr-session'
  try {
    const existing = window.sessionStorage.getItem('portfolio_session_id')
    if (existing) return existing
    const created =
      typeof window.crypto?.randomUUID === 'function'
        ? window.crypto.randomUUID()
        : `sess-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    window.sessionStorage.setItem('portfolio_session_id', created)
    return created
  } catch {
    return `sess-${Date.now()}`
  }
}

export const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  config.headers = config.headers || {}
  config.headers['X-Session-Id'] = getClientSessionId()
  return config
})

export function normalizeApiError(error) {
  if (axios.isCancel(error) || error?.code === 'ERR_CANCELED') {
    return { code: 'ABORTED', message: 'Request was canceled.' }
  }

  const status = error?.response?.status
  if (status === 429) {
    const retryHeader = error.response?.headers?.['retry-after']
    const retryAfterSec = Number(retryHeader) || 30
    return {
      code: 'RATE_LIMITED',
      retryAfterSec,
      message: `Too many requests. Please try again in ${retryAfterSec}s.`,
    }
  }

  if (!error?.response || status === 502 || status === 503 || status === 504) {
    return {
      code: 'BACKEND_OFFLINE',
      message: 'Backend service is currently unreachable.',
    }
  }

  if (status === 400 || status === 422) {
    return {
      code: 'VALIDATION_ERROR',
      message: error.response?.data?.message || 'Please check your input and try again.',
    }
  }

  return {
    code: 'SERVER_ERROR',
    message: error.response?.data?.message || 'Unexpected server error occurred.',
  }
}

export async function checkChatHealth(signal) {
  const response = await apiClient.get('/health', { timeout: 4000, signal })
  return response.data
}

export async function submitContactForm(payload, signal) {
  const response = await apiClient.post('/contact', payload, { signal })
  return response.data
}

export async function sendChatFeedback(payload, signal) {
  const response = await apiClient.post('/chat/feedback', payload, { signal })
  return response.data
}
