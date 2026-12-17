import { configureStore } from '@reduxjs/toolkit'
import chatReducer from '@/store/slices/chatSlice'
import contactReducer from '@/store/slices/contactSlice'
import uiReducer from '@/store/slices/uiSlice'

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    contact: contactReducer,
    chat: chatReducer,
  },
})
