import { configureStore } from '@reduxjs/toolkit'
import blocksReducer from '../features/blocks/blocksSlice'
import favoritesReducer from '../features/favorites/favoritesSlice'
import uiReducer from '../features/ui/uiSlice'
import weatherReducer from '../features/weather/weatherSlice'

export const store = configureStore({
  reducer: {
    blocks: blocksReducer,
    favorites: favoritesReducer,
    weather: weatherReducer,
    ui: uiReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
