import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { matchOfflineFaq } from '@/data/assistantPrompts'
import { checkChatHealth, normalizeApiError } from '@/lib/apiClient'
import { streamChatResponse } from '@/lib/chatClient'

function createId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export const checkBackendHealth = createAsyncThunk(
  'chat/checkHealth',
  async (_, thunkAPI) => {
    try {
      return await checkChatHealth(thunkAPI.signal)
    } catch (error) {
      return thunkAPI.rejectWithValue(normalizeApiError(error))
    }
  },
)

export const sendChatMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ prompt, projectSlug = null }, thunkAPI) => {
    const trimmed = String(prompt || '').trim()
    if (!trimmed) {
      return thunkAPI.rejectWithValue({
        code: 'VALIDATION_ERROR',
        message: 'Please enter a question first.',
      })
    }

    const state = thunkAPI.getState().chat
    const contextSlug = projectSlug ?? state.activeProjectSlug ?? null
    const recentHistory = state.messages
      .filter((msg) => msg.content && (msg.role === 'user' || msg.role === 'assistant'))
      .slice(-9)
      .map((msg) => ({ role: msg.role, content: msg.content }))

    const userMsgId = createId('usr')
    const assistantMsgId = createId('ast')

    thunkAPI.dispatch(addUserMessage({ id: userMsgId, content: trimmed }))
    thunkAPI.dispatch(startAssistantMessage({ id: assistantMsgId }))

    const payload = {
      sessionId: state.sessionId,
      activeProjectSlug: contextSlug,
      messages: [...recentHistory, { role: 'user', content: trimmed }],
    }

    let finalLatencyMs = null

    try {
      await streamChatResponse({
        payload,
        signal: thunkAPI.signal,
        onToken: (delta) => {
          thunkAPI.dispatch(appendStreamToken({ id: assistantMsgId, delta }))
        },
        onCitations: (sources) => {
          thunkAPI.dispatch(attachMessageCitations({ id: assistantMsgId, sources }))
        },
        onDone: (meta) => {
          if (typeof meta?.latencyMs === 'number') {
            finalLatencyMs = meta.latencyMs
          }
        },
      })

      thunkAPI.dispatch(
        finishStreaming({
          id: assistantMsgId,
          latencyMs: finalLatencyMs,
          isOfflineDemo: false,
        }),
      )

      return { id: assistantMsgId, offline: false }
    } catch (err) {
      const normalized = err?.code ? err : normalizeApiError(err)

      if (normalized.code === 'ABORTED') {
        thunkAPI.dispatch(
          finishStreaming({
            id: assistantMsgId,
            latencyMs: null,
            isOfflineDemo: false,
          }),
        )
        return thunkAPI.rejectWithValue(normalized)
      }

      if (normalized.code === 'BACKEND_OFFLINE') {
        const fallback = matchOfflineFaq(trimmed)
        thunkAPI.dispatch(
          appendStreamToken({ id: assistantMsgId, delta: fallback.reply }),
        )
        thunkAPI.dispatch(
          attachMessageCitations({
            id: assistantMsgId,
            sources: fallback.citations || [],
          }),
        )
        thunkAPI.dispatch(
          finishStreaming({
            id: assistantMsgId,
            latencyMs: null,
            isOfflineDemo: true,
          }),
        )
        return { id: assistantMsgId, offline: true }
      }

      thunkAPI.dispatch(
        setChatError({
          id: assistantMsgId,
          errorInfo: normalized,
        }),
      )
      return thunkAPI.rejectWithValue(normalized)
    }
  },
)

const initialState = {
  sessionId: createId('session'),
  messages: [],
  status: 'idle',
  serverStatus: 'unknown',
  errorInfo: null,
  isDrawerOpen: false,
  activeProjectSlug: null,
}

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    openDrawer(state, action) {
      state.isDrawerOpen = true
      if (action.payload?.projectSlug !== undefined) {
        state.activeProjectSlug = action.payload.projectSlug
      }
    },
    closeDrawer(state) {
      state.isDrawerOpen = false
    },
    setActiveProjectContext(state, action) {
      state.activeProjectSlug = action.payload || null
    },
    addUserMessage(state, action) {
      state.messages.push({
        id: action.payload.id,
        role: 'user',
        content: action.payload.content,
        citations: [],
        latencyMs: null,
        isOfflineDemo: false,
        createdAt: new Date().toISOString(),
      })
    },
    startAssistantMessage(state, action) {
      state.status = 'streaming'
      state.errorInfo = null
      state.messages.push({
        id: action.payload.id,
        role: 'assistant',
        content: '',
        citations: [],
        latencyMs: null,
        isOfflineDemo: false,
        createdAt: new Date().toISOString(),
      })
    },
    appendStreamToken(state, action) {
      const target = state.messages.find((msg) => msg.id === action.payload.id)
      if (target) {
        target.content += action.payload.delta
      }
    },
    attachMessageCitations(state, action) {
      const target = state.messages.find((msg) => msg.id === action.payload.id)
      if (target) {
        target.citations = action.payload.sources || []
      }
    },
    finishStreaming(state, action) {
      const target = state.messages.find((msg) => msg.id === action.payload.id)
      if (target) {
        target.latencyMs = action.payload.latencyMs ?? target.latencyMs
        target.isOfflineDemo = Boolean(action.payload.isOfflineDemo)
        if (!target.content.trim()) {
          target.content = 'Generation stopped.'
        }
      }
      if (action.payload.isOfflineDemo) {
        state.status = 'offline'
        state.serverStatus = 'offline'
      } else {
        state.status = 'idle'
        state.serverStatus = 'online'
      }
    },
    setChatError(state, action) {
      const target = state.messages.find((msg) => msg.id === action.payload.id)
      if (target && !target.content.trim()) {
        state.messages = state.messages.filter((msg) => msg.id !== action.payload.id)
      }
      state.status = 'error'
      state.errorInfo = action.payload.errorInfo
    },
    clearHistory(state) {
      state.messages = []
      state.status = 'idle'
      state.errorInfo = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkBackendHealth.fulfilled, (state) => {
        state.serverStatus = 'online'
      })
      .addCase(checkBackendHealth.rejected, (state, action) => {
        if (action.payload?.code === 'BACKEND_OFFLINE') {
          state.serverStatus = 'offline'
        }
      })
  },
})

export const {
  openDrawer,
  closeDrawer,
  setActiveProjectContext,
  addUserMessage,
  startAssistantMessage,
  appendStreamToken,
  attachMessageCitations,
  finishStreaming,
  setChatError,
  clearHistory,
} = chatSlice.actions

export default chatSlice.reducer
