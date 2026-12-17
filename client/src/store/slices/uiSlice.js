import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  activeProjectCategory: 'all',
  quickViewProjectSlug: null,
  enable3DEffects: true,
  activeSectionId: 'hero',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setProjectCategory(state, action) {
      state.activeProjectCategory = action.payload
    },
    setQuickViewProjectSlug(state, action) {
      state.quickViewProjectSlug = action.payload
    },
    setEnable3DEffects(state, action) {
      state.enable3DEffects = Boolean(action.payload)
    },
    toggle3DEffects(state) {
      state.enable3DEffects = !state.enable3DEffects
    },
    setActiveSectionId(state, action) {
      state.activeSectionId = action.payload
    },
  },
})

export const {
  setProjectCategory,
  setQuickViewProjectSlug,
  setEnable3DEffects,
  toggle3DEffects,
  setActiveSectionId,
} = uiSlice.actions

export default uiSlice.reducer
