import { CloudSun, Sparkles, BarChart3, Globe } from 'lucide-react'
import CityPicker from '@/components/CityPicker'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#394F68] via-[#274673] to-[#183B7E] px-6 py-12 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Subtle ambient glow accents matching the blue-slate palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-300/15 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto">
        <div className="rounded-2xl bg-white/95 backdrop-blur-md p-8 md:p-12 shadow-2xl border border-white/40">
          {/* Header */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-5 inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#394F68] to-[#183B7E] p-4 shadow-lg">
              <CloudSun className="h-12 w-12 text-amber-300" />
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-800">
              Weather AI
            </h1>
            <p className="mt-3 max-w-xl text-base md:text-lg text-slate-500">
              Real-time forecasts, interactive hourly charts, and smart daily
              recommendations for cities worldwide.
            </p>

            {/* Feature highlights */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs md:text-sm font-medium">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 text-slate-700 border border-slate-200">
                <Globe className="h-4 w-4 text-[#183B7E]" />
                Open-Meteo Live Data
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 text-slate-700 border border-slate-200">
                <Sparkles className="h-4 w-4 text-amber-500" />
                AI Recommendations
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 text-slate-700 border border-slate-200">
                <BarChart3 className="h-4 w-4 text-teal-600" />
                Interactive Charts
              </span>
            </div>
          </div>

          <hr className="my-8 border-slate-200" />

          {/* City picker panel */}
          <section
            aria-label="Choose a location"
            className="rounded-xl bg-gradient-to-br from-[#394F68] to-[#183B7E] p-6 md:p-8 shadow-inner border border-white/10"
          >
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-white">
                Explore any city
              </h2>
              <p className="text-sm text-slate-200/90">
                Select a country and city to view live conditions, UV risk,
                precipitation, humidity, and tailored advice.
              </p>
            </div>
            <CityPicker />
          </section>

          <p className="mt-6 text-center text-xs text-slate-400">
            Powered by Open-Meteo, OpenAI-compatible AI, Next.js 16, React 19,
            Tailwind CSS &amp; Recharts
          </p>
        </div>
      </div>
    </main>
  )
}
