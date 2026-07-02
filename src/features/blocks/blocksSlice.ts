import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { MAX_BLOCKS } from '../../shared/config/constants'
import type { City, DisplayMode, ViewMode, WeatherBlock } from '../../shared/types/weather'
import { generateId } from '../../shared/utils/weatherHelpers'

function createBlock(city: City | null = null): WeatherBlock {
  return {
    id: generateId(),
    city,
    viewMode: 'day',
    displayMode: 'day',
  }
}

interface BlocksState {
  items: WeatherBlock[]
}

const initialState: BlocksState = {
  items: [createBlock()],
}

const blocksSlice = createSlice({
  name: 'blocks',
  initialState,
  reducers: {
    addBlock(state) {
      if (state.items.length >= MAX_BLOCKS) return
      state.items.push(createBlock())
    },
    removeBlock(state, action: PayloadAction<string>) {
      if (state.items.length <= 1) return
      state.items = state.items.filter((block) => block.id !== action.payload)
    },
    setBlockCity(state, action: PayloadAction<{ blockId: string; city: City }>) {
      const block = state.items.find((item) => item.id === action.payload.blockId)
      if (block) block.city = action.payload.city
    },
    setBlockViewMode(
      state,
      action: PayloadAction<{ blockId: string; viewMode: ViewMode }>,
    ) {
      const block = state.items.find((item) => item.id === action.payload.blockId)
      if (block) block.viewMode = action.payload.viewMode
    },
    setBlockDisplayMode(
      state,
      action: PayloadAction<{ blockId: string; displayMode: DisplayMode }>,
    ) {
      const block = state.items.find((item) => item.id === action.payload.blockId)
      if (block) block.displayMode = action.payload.displayMode
    },
    setInitialBlockCity(state, action: PayloadAction<City>) {
      const first = state.items[0]
      if (first && !first.city) {
        first.city = action.payload
      }
    },
    setBlocksFromFavorites(state, action: PayloadAction<City[]>) {
      state.items = action.payload.map((city) => createBlock(city))
      if (state.items.length === 0) {
        state.items = [createBlock()]
      }
    },
    restoreMainBlocks(state, action: PayloadAction<WeatherBlock[]>) {
      state.items = action.payload.length > 0 ? action.payload : [createBlock()]
    },
  },
})

export const {
  addBlock,
  removeBlock,
  setBlockCity,
  setBlockViewMode,
  setBlockDisplayMode,
  setInitialBlockCity,
  setBlocksFromFavorites,
  restoreMainBlocks,
} = blocksSlice.actions

export default blocksSlice.reducer
