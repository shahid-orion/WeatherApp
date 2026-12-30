const OPEN_METEO_FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

const DAILY_PARAMS = [
  'weathercode',
  'temperature_2m_max',
  'temperature_2m_min',
  'apparent_temperature_max',
  'apparent_temperature_min',
  'sunrise',
  'sunset',
  'uv_index_max',
  'uv_index_clear_sky_max',
].join(',')

const HOURLY_PARAMS = [
  'temperature_2m',
  'relativehumidity_2m',
  'apparent_temperature',
  'precipitation_probability',
  'precipitation',
  'rain',
  'showers',
  'snow_depth',
  'snowfall',
  'uv_index',
  'uv_index_clear_sky',
  'windgusts_10m',
].join(',')

export class InvalidCoordinatesError extends Error {
  constructor(lat: string, long: string) {
    super(`Invalid coordinates: latitude="${lat}", longitude="${long}"`)
    this.name = 'InvalidCoordinatesError'
  }
}

export async function fetchWeather(
  lat: string,
  long: string,
  timezone = 'auto'
): Promise<Root> {
  const latNum = Number(lat)
  const lonNum = Number(long)

  if (
    lat.trim() === '' ||
    long.trim() === '' ||
    !Number.isFinite(latNum) ||
    !Number.isFinite(lonNum) ||
    latNum < -90 ||
    latNum > 90 ||
    lonNum < -180 ||
    lonNum > 180
  ) {
    throw new InvalidCoordinatesError(lat, long)
  }

  const url = new URL(OPEN_METEO_FORECAST_URL)
  url.search = new URLSearchParams({
    latitude: String(latNum),
    longitude: String(lonNum),
    current_weather: 'true',
    daily: DAILY_PARAMS,
    hourly: HOURLY_PARAMS,
    timezone,
  }).toString()

  const res = await fetch(url.toString(), {
    next: { revalidate: 1800 },
  })

  if (!res.ok) {
    const errorBody = await res.text().catch(() => '')
    throw new Error(
      `Open-Meteo request failed (HTTP ${res.status}): ${errorBody || res.statusText}`
    )
  }

  return (await res.json()) as Root
}
