import React from 'react'
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react'
import CityPicker from './CityPicker'
import {
  getWeatherInfo,
  type WeatherIconName,
} from '@/lib/weatherCodeToString'

type Props = {
  city: string
  results: Root
  lat: string
  long: string
}

const WEATHER_ICON_MAP: Record<WeatherIconName, typeof Sun> = {
  sun: Sun,
  'cloud-sun': CloudSun,
  cloud: Cloud,
  fog: CloudFog,
  drizzle: CloudDrizzle,
  rain: CloudRain,
  snow: CloudSnow,
  thunder: CloudLightning,
}

function safeDecodeCity(city: string): string {
  try {
    return decodeURIComponent(city)
  } catch {
    return city
  }
}

function formatIsoTime(isoDateTime: string): string {
  const timePart = isoDateTime.split('T')[1]
  if (!timePart) return isoDateTime
  const [hourStr, minuteStr] = timePart.split(':')
  const hour24 = Number(hourStr)
  if (!Number.isFinite(hour24)) return timePart
  const period = hour24 >= 12 ? 'pm' : 'am'
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12
  return `${hour12}:${minuteStr ?? '00'} ${period}`
}

function formatDateInTimezone(timezone: string): string {
  try {
    return new Date().toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: timezone,
    })
  } catch {
    return new Date().toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }
}

function formatTimeInTimezone(timezone: string): string {
  try {
    return new Date().toLocaleTimeString('en-GB', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
      timeZone: timezone,
    })
  } catch {
    return ''
  }
}

const InformationPanel = ({ city, results, lat, long }: Props) => {
  const weatherInfo = getWeatherInfo(results.current_weather.weathercode)
  const WeatherIcon = WEATHER_ICON_MAP[weatherInfo.icon]
  const displayCity = safeDecodeCity(city)
  const cityTimezone = results.timezone || 'UTC'

  return (
    <div className="bg-gradient-to-br from-[#394F68] to-[#183B7E] text-white p-10 md:w-[420px] md:shrink-0">
      <div className="pb-5">
        <h1 className="text-5xl font-bold break-words">{displayCity}</h1>
        <p className="mt-1 text-xs text-slate-300">
          Long/Lat: {long}, {lat}
        </p>
      </div>

      <CityPicker />

      <hr className="my-10 border-white/20" />

      <div className="mt-5 flex items-center justify-between gap-4 mb-5">
        <div>
          <p className="text-lg">{formatDateInTimezone(cityTimezone)}</p>
          <p className="font-extralight text-slate-200">
            Timezone: {cityTimezone}
          </p>
        </div>

        <p className="text-xl font-bold uppercase shrink-0">
          {formatTimeInTimezone(cityTimezone)}
        </p>
      </div>

      <hr className="mt-10 mb-5 border-white/20" />

      <div className="flex items-center justify-between py-2">
        <div className="w-full">
          <WeatherIcon
            className="h-16 w-16 text-amber-300 mb-3"
            aria-label={weatherInfo.label}
          />
          <div className="flex items-center justify-between gap-6">
            <p className="text-6xl font-semibold">
              {results.current_weather.temperature.toFixed(1)}°C
            </p>
            <p className="text-right font-extralight text-lg">
              {weatherInfo.label}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2 py-5">
        <div className="flex items-center space-x-2 px-4 py-3 border border-[#6F90CD] rounded-md bg-[#405885]">
          <Sun className="h-10 w-10 text-amber-200 shrink-0" />
          <div className="flex-1 flex justify-between items-center">
            <p className="font-extralight">Sunrise</p>
            <p className="uppercase text-2xl">
              {formatIsoTime(results.daily.sunrise[0])}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 px-4 py-3 border border-[#6F90CD] rounded-md bg-[#405885]">
          <Moon className="h-10 w-10 text-slate-200 shrink-0" />
          <div className="flex-1 flex justify-between items-center">
            <p className="font-extralight">Sunset</p>
            <p className="uppercase text-2xl">
              {formatIsoTime(results.daily.sunset[0])}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InformationPanel
