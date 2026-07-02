export type Language = 'en' | 'uk'
export type ViewMode = 'day' | 'week'
export type DisplayMode = 'day' | 'night'
export type AppTab = 'main' | 'favorites'

export interface City {
  name: string
  country: string
  lat: number
  lon: number
  state?: string
}

export interface FavoriteCity extends City {
  id: string
}

export interface WeatherBlock {
  id: string
  city: City | null
  viewMode: ViewMode
  displayMode: DisplayMode
}

export interface CurrentWeather {
  temp: number
  feelsLike: number
  humidity: number
  pressure: number
  windSpeed: number
  description: string
  icon: string
  cityName: string
  country: string
}

export interface HourlyPoint {
  label: string
  temp: number
  timestamp: number
}

export interface DailyPoint {
  label: string
  date: string
  temp: number
  icon: string
  description: string
}

export interface BlockWeatherData {
  current: CurrentWeather
  hourly: HourlyPoint[]
  daily: DailyPoint[]
  dayStats: { temp: number; description: string; icon: string } | null
  nightStats: { temp: number; description: string; icon: string } | null
}

export type ModalType =
  | 'confirm-delete-block'
  | 'favorites-limit'
  | null

export interface ModalState {
  type: ModalType
  blockId?: string
  cityName?: string
}
