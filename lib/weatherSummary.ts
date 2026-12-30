import OpenAI from 'openai'
import type { cleanData } from '@/lib/cleanData'

export type WeatherSummaryPayload = ReturnType<typeof cleanData>

const DEFAULT_OPENAI_MODEL = 'gpt-4o-mini'
const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite'
const GEMINI_OPENAI_BASE_URL =
  'https://generativelanguage.googleapis.com/v1beta/openai/'

const SYSTEM_PROMPT = `You are "AI Weather Emu", a sharp, witty, charismatic emu weather anchor for ReactForce — think late-night comedy meets genuinely useful meteorologist.
Give a punchy, entertaining, genuinely useful weather briefing for today ONLY.
Hard rules:
- Plain text only. NEVER use Markdown (no **, no ###, no ---, no italics, no * bullets).
- Keep it compact: ~70 to 110 words total (fits neatly in a small card).
- No generic filler intros ("BOOM!", "Welcome back!", "dive into the numbers") and no sign-offs.
- Make every line FUNNY, vivid, and memorable — clever wordplay, light sarcasm, or playful metaphors — while still giving practical advice tied to the real numbers.
- Follow this exact 3-part format with tasteful, relevant emojis (1 per line — never spam emojis):

<1 fitting weather emoji> <1 witty, vivid sentence summarizing the city's weather and dramatic swing today.>

<1 emoji matching tip 1, e.g. 👕/🧥/💧> <Fun, memorable tip 1 (~12-16 words) tied to heat/cold/layers/hydration>
<1 emoji matching tip 2, e.g. 🧴/🕶️/☔> <Fun, memorable tip 2 (~12-16 words) tied to UV/SPF or rain gear>
<1 emoji matching tip 3, e.g. 💨/⏰/😎> <Fun, memorable tip 3 (~12-16 words) tied to wind/timing/best hour to go out>

😂 <1 genuinely clever, punchy weather joke (1-2 short lines).>`

function stripMarkdown(text: string): string {
  return text
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^-{3,}\s*$/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^[*-]\s+/gm, '• ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function buildUserPrompt(weatherData: WeatherSummaryPayload): string {
  return `Hi there, can I get a summary and recommendations for today's weather? Use the following data to get weather data: ${JSON.stringify(
    weatherData
  )}`
}

function buildFallbackRecommendations(
  weatherData: WeatherSummaryPayload
): string {
  const temp = weatherData.current_weather.temperature
  const wind = weatherData.current_weather.windspeed
  const maxUv = Math.max(0, ...(weatherData.hourly.uv_index ?? [0]))
  const maxRainProb = Math.max(
    0,
    ...(weatherData.hourly.precipitation_probability ?? [0])
  )
  const avgHumidity =
    weatherData.hourly.relativehumidity_2m?.length > 0
      ? Math.round(
          weatherData.hourly.relativehumidity_2m.reduce((a, b) => a + b, 0) /
            weatherData.hourly.relativehumidity_2m.length
        )
      : null

  const tips: string[] = []

  if (temp <= 5) {
    tips.push('Bundle up with a warm coat, gloves, and layers.')
  } else if (temp <= 15) {
    tips.push('Bring a light jacket or sweater for cooler conditions.')
  } else if (temp >= 28) {
    tips.push('Stay hydrated and wear light, breathable clothing.')
  } else {
    tips.push('Comfortable temperatures — dress in light layers.')
  }

  if (maxRainProb >= 50) {
    tips.push(`Carry an umbrella (up to ${maxRainProb}% chance of rain).`)
  } else if (maxRainProb >= 25) {
    tips.push(
      `A compact umbrella might be handy (${maxRainProb}% rain chance).`
    )
  }

  if (maxUv >= 6) {
    tips.push(
      `Peak UV index is ${maxUv.toFixed(1)} — wear SPF, sunglasses, and a hat.`
    )
  } else if (maxUv >= 3) {
    tips.push(
      `Moderate UV (peak ${maxUv.toFixed(1)}) — consider sunscreen outdoors.`
    )
  }

  if (wind >= 30) {
    tips.push(`Breezy conditions (${wind.toFixed(1)} km/h) — secure loose items.`)
  }

  if (avgHumidity !== null && avgHumidity >= 75) {
    tips.push(
      `High humidity (~${avgHumidity}%) — it may feel warmer than it reads.`
    )
  }

  return `Weather tips for ${weatherData.city} (${temp.toFixed(1)}°C): ${tips.join(' ')}`
}

async function callProvider(params: {
  label: string
  apiKey: string
  model: string
  baseURL?: string
  weatherData: WeatherSummaryPayload
}): Promise<string | null> {
  try {
    const client = new OpenAI({
      apiKey: params.apiKey,
      baseURL: params.baseURL,
      timeout: 15000,
    })

    const response = await client.chat.completions.create({
      model: params.model,
      temperature: 0.85,
      max_tokens: 240,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: buildUserPrompt(params.weatherData) },
      ],
    })

    const raw = response.choices[0]?.message?.content?.trim()
    return raw ? stripMarkdown(raw) : null
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    console.warn(`${params.label} weather summary unavailable: ${message}`)
    return null
  }
}

export async function generateWeatherSummary(
  weatherData: WeatherSummaryPayload
): Promise<string | null> {
  // 1. Primary: Google Gemini (free tier via OpenAI-compatible endpoint)
  if (process.env.GEMINI_API_KEY) {
    const geminiContent = await callProvider({
      label: 'Gemini',
      apiKey: process.env.GEMINI_API_KEY,
      model: process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL,
      baseURL: GEMINI_OPENAI_BASE_URL,
      weatherData,
    })
    if (geminiContent) return geminiContent
  }

  // 2. Backup: OpenAI (or custom OpenAI-compatible base URL)
  if (process.env.OPENAI_API_KEY) {
    const openAiContent = await callProvider({
      label: 'OpenAI',
      apiKey: process.env.OPENAI_API_KEY,
      model: process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL,
      baseURL: process.env.OPENAI_BASE_URL || undefined,
      weatherData,
    })
    if (openAiContent) return openAiContent
  }

  // 3. Final fallback: deterministic rule-based recommendations
  return buildFallbackRecommendations(weatherData)
}
