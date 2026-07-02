import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchWeatherData } from '../../services/weatherApi'
import type { BlockWeatherData, City, Language } from '../../shared/types/weather'

interface FetchWeatherParams {
  blockId: string
  city: City
  lang: Language
  displayMode: 'day' | 'night'
}

export const fetchBlockWeather = createAsyncThunk(
  'weather/fetchBlockWeather',
  async ({ city, lang, displayMode }: FetchWeatherParams) => {
    const data = await fetchWeatherData(city, lang, displayMode)
    return data
  },
)

interface WeatherState {
  byBlockId: Record<string, BlockWeatherData>
  loading: Record<string, boolean>
  error: Record<string, string | null>
}

const initialState: WeatherState = {
  byBlockId: {},
  loading: {},
  error: {},
}

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    clearBlockWeather(state, action: { payload: string }) {
      delete state.byBlockId[action.payload]
      delete state.loading[action.payload]
      delete state.error[action.payload]
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlockWeather.pending, (state, action) => {
        const blockId = action.meta.arg.blockId
        state.loading[blockId] = true
        state.error[blockId] = null
      })
      .addCase(fetchBlockWeather.fulfilled, (state, action) => {
        const blockId = action.meta.arg.blockId
        state.loading[blockId] = false
        state.byBlockId[blockId] = action.payload
      })
      .addCase(fetchBlockWeather.rejected, (state, action) => {
        const blockId = action.meta.arg.blockId
        state.loading[blockId] = false
        state.error[blockId] = action.error.message ?? 'ERROR'
      })
  },
})

export const { clearBlockWeather } = weatherSlice.actions
export default weatherSlice.reducer
