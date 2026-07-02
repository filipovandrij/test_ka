import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import {
  FAVORITES_STORAGE_KEY,
  MAX_FAVORITES,
} from '../../shared/config/constants'
import type { City, FavoriteCity } from '../../shared/types/weather'
import { cityKey, generateId } from '../../shared/utils/weatherHelpers'
import { loadFromStorage, saveToStorage } from '../../shared/utils/storage'

interface FavoritesState {
  items: FavoriteCity[]
}

const initialState: FavoritesState = {
  items: loadFromStorage<FavoriteCity[]>(FAVORITES_STORAGE_KEY, []),
}

function persist(items: FavoriteCity[]) {
  saveToStorage(FAVORITES_STORAGE_KEY, items)
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<City>) {
      const key = cityKey(action.payload)
      const exists = state.items.some((item) => cityKey(item) === key)
      if (exists || state.items.length >= MAX_FAVORITES) return

      state.items.push({ ...action.payload, id: generateId() })
      persist(state.items)
    },
    removeFavorite(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload)
      persist(state.items)
    },
    removeFavoriteByCity(state, action: PayloadAction<City>) {
      const key = cityKey(action.payload)
      state.items = state.items.filter((item) => cityKey(item) !== key)
      persist(state.items)
    },
  },
})

export const { addFavorite, removeFavorite, removeFavoriteByCity } = favoritesSlice.actions
export default favoritesSlice.reducer

export function isFavorite(items: FavoriteCity[], city: City | null): boolean {
  if (!city) return false
  const key = cityKey(city)
  return items.some((item) => cityKey(item) === key)
}

export function canAddFavorite(items: FavoriteCity[]): boolean {
  return items.length < MAX_FAVORITES
}
