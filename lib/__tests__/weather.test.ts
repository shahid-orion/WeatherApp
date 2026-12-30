import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchWeather, InvalidCoordinatesError } from '@/lib/weather'

describe('fetchWeather', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('rejects out-of-range latitude and longitude', async () => {
    await expect(fetchWeather('999', '0')).rejects.toThrow(
      InvalidCoordinatesError
    )
    await expect(fetchWeather('0', '-200')).rejects.toThrow(
      InvalidCoordinatesError
    )
  })

  it('rejects non-numeric and blank coordinates', async () => {
    await expect(fetchWeather('abc', '10')).rejects.toThrow(
      InvalidCoordinatesError
    )
    await expect(fetchWeather('', '10')).rejects.toThrow(
      InvalidCoordinatesError
    )
  })

  it('builds a clean Open-Meteo URL with no double commas and timezone=auto', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ latitude: 51.51, longitude: -0.13 }),
    } as Response)

    await fetchWeather('51.51', '-0.13')

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const calledUrl = new URL(String(fetchMock.mock.calls[0][0]))
    expect(calledUrl.origin + calledUrl.pathname).toBe(
      'https://api.open-meteo.com/v1/forecast'
    )
    expect(calledUrl.searchParams.get('timezone')).toBe('auto')
    expect(calledUrl.searchParams.get('hourly')).not.toContain(',,')
    expect(calledUrl.searchParams.get('daily')).not.toContain(',,')
  })

  it('throws on non-OK HTTP responses', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
      text: async () => 'upstream error',
    } as Response)

    await expect(fetchWeather('51.51', '-0.13')).rejects.toThrow(
      'Open-Meteo request failed (HTTP 500)'
    )
  })
})
