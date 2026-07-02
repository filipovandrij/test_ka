import { OPENWEATHER_API_KEY, OPENWEATHER_BASE } from '../shared/config/constants'
import type {
  BlockWeatherData,
  City,
  CurrentWeather,
  Language,
} from '../shared/types/weather'
import {
  getPeriodStats,
  parseDailyForecast,
  parseHourlyForecast,
} from '../shared/utils/weatherHelpers'

interface GeoResponse {
  name: string
  lat: number
  lon: number
  country: string
  state?: string
}

interface WeatherResponse {
  name: string
  sys: { country: string }
  main: {
    temp: number
    feels_like: number
    humidity: number
    pressure: number
  }
  wind: { speed: number }
  weather: Array<{ description: string; icon: string }>
}

interface ForecastResponse {
  list: Array<{
    dt: number
    main: { temp: number }
    weather: Array<{ description: string; icon: string }>
  }>
}

function ensureApiKey(): string {
  if (!OPENWEATHER_API_KEY) {
    throw new Error('API_KEY_MISSING')
  }
  return OPENWEATHER_API_KEY
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`)
  }
  return response.json() as Promise<T>
}

export async function searchCities(query: string, lang: Language): Promise<City[]> {
  if (query.trim().length < 2) return []

  const key = ensureApiKey()
  const url = `${OPENWEATHER_BASE}/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${key}&lang=${lang}`

  const data = await fetchJson<GeoResponse[]>(url)

  return data.map((item) => ({
    name: item.name,
    country: item.country,
    lat: item.lat,
    lon: item.lon,
    state: item.state,
  }))
}

export async function fetchWeatherData(
  city: City,
  lang: Language,
  displayMode: 'day' | 'night',
): Promise<BlockWeatherData> {
  const key = ensureApiKey()
  const coords = `lat=${city.lat}&lon=${city.lon}`

  const [currentRaw, forecastRaw] = await Promise.all([
    fetchJson<WeatherResponse>(
      `${OPENWEATHER_BASE}/data/2.5/weather?${coords}&appid=${key}&units=metric&lang=${lang}`,
    ),
    fetchJson<ForecastResponse>(
      `${OPENWEATHER_BASE}/data/2.5/forecast?${coords}&appid=${key}&units=metric&lang=${lang}`,
    ),
  ])

  const current: CurrentWeather = {
    temp: Math.round(currentRaw.main.temp),
    feelsLike: Math.round(currentRaw.main.feels_like),
    humidity: currentRaw.main.humidity,
    pressure: currentRaw.main.pressure,
    windSpeed: currentRaw.wind.speed,
    description: currentRaw.weather[0]?.description ?? '',
    icon: currentRaw.weather[0]?.icon ?? '01d',
    cityName: currentRaw.name,
    country: currentRaw.sys.country,
  }

  const list = forecastRaw.list

  return {
    current,
    hourly: parseHourlyForecast(list, lang, displayMode),
    daily: parseDailyForecast(list, lang),
    dayStats: getPeriodStats(list, 'day'),
    nightStats: getPeriodStats(list, 'night'),
  }
}
