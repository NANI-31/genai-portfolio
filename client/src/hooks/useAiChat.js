import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLenisScroll } from '@/hooks/useLenisScroll'
import {
  checkBackendHealth,
  clearHistory,
  closeDrawer,
  openDrawer,
  sendChatMessage,
  setActiveProjectContext,
} from '@/store/slices/chatSlice'

let activeStreamPromise = null

export function useAiChat() {
  const dispatch = useDispatch()
  const chat = useSelector((state) => state.chat)
  const { stop, start } = useLenisScroll()

  useEffect(() => {
    if (chat.serverStatus === 'unknown') {
      dispatch(checkBackendHealth())
    }
  }, [chat.serverStatus, dispatch])

  const openChatDrawer = useCallback(
    (projectSlug) => {
      stop()
      dispatch(openDrawer(projectSlug !== undefined ? { projectSlug } : undefined))
    },
    [dispatch, stop],
  )

  const closeChatDrawer = useCallback(() => {
    dispatch(closeDrawer())
    start()
  }, [dispatch, start])

  const setProjectContext = useCallback(
    (slug) => {
      dispatch(setActiveProjectContext(slug))
    },
    [dispatch],
  )

  const sendMessage = useCallback(
    (prompt, projectSlug) => {
      if (chat.status === 'streaming') return null
      const thunkPromise = dispatch(sendChatMessage({ prompt, projectSlug }))
      activeStreamPromise = thunkPromise
      thunkPromise.finally(() => {
        if (activeStreamPromise === thunkPromise) {
          activeStreamPromise = null
        }
      })
      return thunkPromise
    },
    [chat.status, dispatch],
  )

  const stopStreaming = useCallback(() => {
    activeStreamPromise?.abort()
    activeStreamPromise = null
  }, [])

  const resetHistory = useCallback(() => {
    activeStreamPromise?.abort()
    activeStreamPromise = null
    dispatch(clearHistory())
  }, [dispatch])

  return {
    ...chat,
    isStreaming: chat.status === 'streaming',
    openChatDrawer,
    closeChatDrawer,
    setProjectContext,
    sendMessage,
    stopStreaming,
    resetHistory,
  }
}
