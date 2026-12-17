import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { normalizeApiError, submitContactForm } from '@/lib/apiClient'

export const submitContactInquiry = createAsyncThunk(
  'contact/submitInquiry',
  async (payload, thunkAPI) => {
    try {
      return await submitContactForm(payload, thunkAPI.signal)
    } catch (error) {
      return thunkAPI.rejectWithValue(normalizeApiError(error))
    }
  },
)

const initialState = {
  status: 'idle',
  error: null,
  lastSubmittedAt: null,
}

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    resetContactState(state) {
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContactInquiry.pending, (state) => {
        state.status = 'submitting'
        state.error = null
      })
      .addCase(submitContactInquiry.fulfilled, (state) => {
        state.status = 'succeeded'
        state.error = null
        state.lastSubmittedAt = new Date().toISOString()
      })
      .addCase(submitContactInquiry.rejected, (state, action) => {
        if (action.payload?.code === 'ABORTED') {
          state.status = 'idle'
          return
        }
        state.status = 'failed'
        state.error = action.payload || {
          code: 'SERVER_ERROR',
          message: 'Unable to send message right now.',
        }
      })
  },
})

export const { resetContactState } = contactSlice.actions

export default contactSlice.reducer
