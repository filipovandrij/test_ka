import type { DailyPoint, HourlyPoint } from '../types/weather'

interface ForecastItem {
  dt: number
  main: { temp: number }
  weather: Array<{ description: string; icon: string }>
}

export function formatHour(timestamp: number, lang: string): string {
  return new Date(timestamp * 1000).toLocaleTimeString(lang === 'uk' ? 'uk-UA' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDay(timestamp: number, lang: string): string {
  return new Date(timestamp * 1000).toLocaleDateString(lang === 'uk' ? 'uk-UA' : 'en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

export function isDaytimeHour(timestamp: number): boolean {
  const hour = new Date(timestamp * 1000).getHours()
  return hour >= 6 && hour < 21
}

export function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

export function parseHourlyForecast(
  list: ForecastItem[],
  lang: string,
  displayMode: 'day' | 'night',
): HourlyPoint[] {
  const today = getTodayKey()

  return list
    .filter((item) => {
      const dateKey = new Date(item.dt * 1000).toISOString().slice(0, 10)
      if (dateKey !== today) return false
      return displayMode === 'day' ? isDaytimeHour(item.dt) : !isDaytimeHour(item.dt)
    })
    .map((item) => ({
      label: formatHour(item.dt, lang),
      temp: Math.round(item.main.temp),
      timestamp: item.dt,
    }))
}

export function parseDailyForecast(list: ForecastItem[], lang: string): DailyPoint[] {
  const grouped = new Map<string, ForecastItem[]>()

  for (const item of list) {
    const dateKey = new Date(item.dt * 1000).toISOString().slice(0, 10)
    const existing = grouped.get(dateKey) ?? []
    existing.push(item)
    grouped.set(dateKey, existing)
  }

  return Array.from(grouped.entries())
    .slice(0, 5)
    .map(([date, items]) => {
      const avgTemp =
        items.reduce((sum, item) => sum + item.main.temp, 0) / items.length
      const mid = items[Math.floor(items.length / 2)]

      return {
        label: formatDay(mid.dt, lang),
        date,
        temp: Math.round(avgTemp),
        icon: mid.weather[0]?.icon ?? '01d',
        description: mid.weather[0]?.description ?? '',
      }
    })
}

export function getPeriodStats(
  list: ForecastItem[],
  displayMode: 'day' | 'night',
): { temp: number; description: string; icon: string } | null {
  const today = getTodayKey()
  const items = list.filter((item) => {
    const dateKey = new Date(item.dt * 1000).toISOString().slice(0, 10)
    if (dateKey !== today) return false
    return displayMode === 'day' ? isDaytimeHour(item.dt) : !isDaytimeHour(item.dt)
  })

  if (items.length === 0) return null

  const avgTemp = items.reduce((sum, item) => sum + item.main.temp, 0) / items.length
  const mid = items[Math.floor(items.length / 2)]
  const weather = mid.weather[0]

  return {
    temp: Math.round(avgTemp),
    description: weather?.description ?? '',
    icon: weather?.icon ?? '01d',
  }
}

export function getWeatherIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`
}

export function cityKey(city: { lat: number; lon: number }): string {
  return `${city.lat.toFixed(2)}_${city.lon.toFixed(2)}`
}

export function generateId(): string {
  return crypto.randomUUID()
}
