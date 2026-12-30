import { NextResponse } from 'next/server'
import {
  generateWeatherSummary,
  type WeatherSummaryPayload,
} from '@/lib/weatherSummary'

export async function POST(request: Request) {
  let body: { weatherData?: WeatherSummaryPayload }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  if (!body?.weatherData) {
    return NextResponse.json(
      { error: 'Missing weatherData payload' },
      { status: 400 }
    )
  }

  const content = await generateWeatherSummary(body.weatherData)
  return NextResponse.json({ content })
}
