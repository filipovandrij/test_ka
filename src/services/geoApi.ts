import type { City } from '../shared/types/weather'

interface IpApiCoResponse {
  city?: string
  country_code?: string
  latitude?: number
  longitude?: number
  error?: boolean
  reason?: string
}

export async function fetchUserCityByIp(): Promise<City | null> {
  try {
    const response = await fetch('https://ipapi.co/json/')
    if (!response.ok) return null

    const data = (await response.json()) as IpApiCoResponse
    if (data.error || !data.city || data.latitude == null || data.longitude == null) {
      return null
    }

    return {
      name: data.city,
      country: data.country_code ?? '',
      lat: data.latitude,
      lon: data.longitude,
    }
  } catch {
    return null
  }
}
