import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { LANGUAGE_STORAGE_KEY, THEME_STORAGE_KEY } from '../../shared/config/constants'
import type { AppTab, Language, ModalState, WeatherBlock } from '../../shared/types/weather'
import { loadFromStorage } from '../../shared/utils/storage'

type Theme = 'day' | 'night'

interface UiState {
  activeTab: AppTab
  language: Language
  theme: Theme
  modal: ModalState
  savedMainBlocks: WeatherBlock[] | null
}

const initialState: UiState = {
  activeTab: 'main',
  language: loadFromStorage<Language>(LANGUAGE_STORAGE_KEY, 'uk'),
  theme: loadFromStorage<Theme>(THEME_STORAGE_KEY, 'day'),
  modal: { type: null },
  savedMainBlocks: null,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveTab(state, action: PayloadAction<AppTab>) {
      state.activeTab = action.payload
    },
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload
      localStorage.setItem(LANGUAGE_STORAGE_KEY, action.payload)
    },
    setTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload
      localStorage.setItem(THEME_STORAGE_KEY, action.payload)
    },
    openModal(state, action: PayloadAction<ModalState>) {
      state.modal = action.payload
    },
    closeModal(state) {
      state.modal = { type: null }
    },
    saveMainBlocks(state, action: PayloadAction<WeatherBlock[]>) {
      state.savedMainBlocks = action.payload
    },
    clearSavedMainBlocks(state) {
      state.savedMainBlocks = null
    },
  },
})

export const {
  setActiveTab,
  setLanguage,
  setTheme,
  openModal,
  closeModal,
  saveMainBlocks,
  clearSavedMainBlocks,
} = uiSlice.actions

export default uiSlice.reducer
