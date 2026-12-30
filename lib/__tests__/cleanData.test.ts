import { describe, expect, it } from 'vitest'
import { cleanData } from '@/lib/cleanData'

function makeSampleRoot(length = 30): Root {
  const nums = Array.from({ length }, (_, i) => i)
  const times = Array.from(
    { length },
    (_, i) => `2026-12-30T${String(i % 24).padStart(2, '0')}:00`
  )
  return {
    latitude: 40.71,
    longitude: -74.01,
    generationtime_ms: 0.5,
    utc_offset_seconds: -18000,
    timezone: 'America/New_York',
    timezone_abbreviation: 'EST',
    elevation: 10,
    current_weather: {
      temperature: 4.5,
      windspeed: 12,
      winddirection: 210,
      weathercode: 1,
      is_day: 1,
      time: '2026-12-30T12:00',
    },
    hourly_units: {
      time: 'iso8601',
      temperature_2m: '°C',
      relativehumidity_2m: '%',
      apparent_temperature: '°C',
      precipitation_probability: '%',
      precipitation: 'mm',
      rain: 'mm',
      showers: 'mm',
      snow_depth: 'm',
      snowfall: 'cm',
      uv_index: '',
      uv_index_clear_sky: '',
      windgusts_10m: 'km/h',
    },
    hourly: {
      time: times,
      temperature_2m: nums,
      relativehumidity_2m: nums.map((n) => n + 40),
      apparent_temperature: nums,
      precipitation_probability: nums,
      precipitation: nums,
      rain: nums,
      showers: nums,
      snow_depth: nums,
      snowfall: nums,
      uv_index: nums,
      uv_index_clear_sky: nums,
      windgusts_10m: nums,
    },
    daily_units: {
      time: 'iso8601',
      weathercode: 'wmo code',
      temperature_2m_max: '°C',
      temperature_2m_min: '°C',
      apparent_temperature_max: '°C',
      apparent_temperature_min: '°C',
      sunrise: 'iso8601',
      sunset: 'iso8601',
      uv_index_max: '',
      uv_index_clear_sky_max: '',
    },
    daily: {
      time: ['2026-12-30'],
      weathercode: [1],
      temperature_2m_max: [6],
      temperature_2m_min: [1],
      apparent_temperature_max: [4],
      apparent_temperature_min: [-2],
      sunrise: ['2026-12-30T07:20'],
      sunset: ['2026-12-30T16:38'],
      uv_index_max: [2.5],
      uv_index_clear_sky_max: [3.0],
    },
  }
}

describe('cleanData', () => {
  it('slices hourly arrays to 24 entries and includes relativehumidity_2m', () => {
    const result = cleanData(makeSampleRoot(36), 'New%20York')

    expect(result.city).toBe('New York')
    expect(result.hourly.temperature_2m).toHaveLength(24)
    expect(result.hourly.relativehumidity_2m).toHaveLength(24)
    expect(result.hourly.relativehumidity_2m[0]).toBe(40)
    expect(result.hourly.rain).toHaveLength(24)
    expect(result.hourly.uv_index).toHaveLength(24)
    expect(result.hourly.snowfall).toHaveLength(24)
    expect(result.hourly.precipitation_probability).toHaveLength(24)
  })
})
