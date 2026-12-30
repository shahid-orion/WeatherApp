import Image from 'next/image'
import { Sparkles } from 'lucide-react'

type Props = {
  message: string
}

const AiWeatherAssistant = ({ message }: Props) => {
  const lines = message
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const summary = lines[0] ?? message
  const tips = lines.slice(1, lines.length > 2 ? -1 : undefined)
  const joke = lines.length > 2 ? lines[lines.length - 1] : null

  return (
    <div className="flex flex-col sm:flex-row items-start gap-4">
      {/* Hovering AI Weather Emu Mascot */}
      <div className="relative shrink-0 animate-ai-float">
        <div className="relative h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-2xl bg-gradient-to-br from-[#394F68] to-[#183B7E] shadow-lg ring-2 ring-teal-300/70">
          <Image
            src="/weather-emu.jpg"
            alt="AI Weather Emu"
            fill
            sizes="128px"
            className="object-cover"
            priority
          />
        </div>
        {/* Live speaking indicator */}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow"
        >
          <span className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
        </span>
      </div>

      {/* Speech Bubble Card */}
      <div className="relative flex-1 w-full rounded-2xl border border-teal-200 border-l-4 border-l-teal-500 bg-teal-50 p-5 shadow-md">
        {/* Speech bubble pointer tail (desktop) */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -left-2.5 top-6 h-4 w-4 rotate-45 border-l border-b border-teal-500 bg-teal-50"
        />

        {/* Header badge + subtle talking wave */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#394F68] to-[#183B7E] px-3 py-1 text-xs font-semibold text-white shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            AI Weather Emu
          </div>

          <div
            aria-hidden="true"
            className="flex items-center gap-0.5 h-4 px-1"
            title="Live AI briefing"
          >
            <span
              className="w-1 h-3 rounded-full bg-sky-500 animate-ai-wave"
              style={{ animationDelay: '0ms' }}
            />
            <span
              className="w-1 h-4 rounded-full bg-[#183B7E] animate-ai-wave"
              style={{ animationDelay: '150ms' }}
            />
            <span
              className="w-1 h-2.5 rounded-full bg-sky-400 animate-ai-wave"
              style={{ animationDelay: '300ms' }}
            />
            <span
              className="w-1 h-3.5 rounded-full bg-[#394F68] animate-ai-wave"
              style={{ animationDelay: '450ms' }}
            />
          </div>
        </div>

        {/* Summary line */}
        <p className="text-sm md:text-base font-semibold text-teal-900 leading-snug">
          {summary}
        </p>

        {/* Bullet tips */}
        {tips.length > 0 && (
          <ul className="mt-3 space-y-1.5 text-sm font-medium text-teal-900">
            {tips.map((tip, index) => (
              <li key={index} className="leading-snug">
                {tip}
              </li>
            ))}
          </ul>
        )}

        {/* Joke footer */}
        {joke && (
          <p className="mt-3 pt-2.5 border-t border-teal-200/80 text-sm font-medium italic text-teal-800">
            {joke}
          </p>
        )}
      </div>
    </div>
  )
}

export default AiWeatherAssistant
