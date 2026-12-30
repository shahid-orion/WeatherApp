import { describe, expect, it } from 'vitest'
import {
  DEFAULT_WEATHER_INFO,
  getWeatherInfo,
} from '@/lib/weatherCodeToString'

describe('getWeatherInfo', () => {
  it('returns expected info for known WMO weather codes', () => {
    expect(getWeatherInfo(0)).toEqual({ icon: 'sun', label: 'Clear Sky' })
    expect(getWeatherInfo(67)).toEqual({
      icon: 'rain',
      label: 'Heavy Freezing Rain',
    })
    expect(getWeatherInfo(81)).toEqual({
      icon: 'rain',
      label: 'Moderate Rain Showers',
    })
    expect(getWeatherInfo(95)).toEqual({
      icon: 'thunder',
      label: 'Thunderstorm',
    })
  })

  it('returns DEFAULT_WEATHER_INFO for unknown codes', () => {
    expect(getWeatherInfo(999)).toEqual(DEFAULT_WEATHER_INFO)
  })
})
