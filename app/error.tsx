'use client'

import Link from 'next/link'
import { CloudLightning, Home, RotateCcw } from 'lucide-react'

type Props = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ error, reset }: Props) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#394F68] via-[#274673] to-[#183B7E] px-6 py-12 flex items-center justify-center relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-300/15 blur-3xl"
      />

      <div className="relative z-10 max-w-md w-full rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 shadow-2xl p-8 md:p-10 text-center">
        <div className="mx-auto mb-5 inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#394F68] to-[#183B7E] p-4 shadow-lg">
          <CloudLightning className="h-10 w-10 text-amber-300" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183B7E]">
          Something went wrong
        </p>
        <h1 className="mt-2 text-2xl md:text-3xl font-bold text-slate-800">
          Unexpected storm ahead
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          {error.message ||
            'An unexpected error occurred while loading the page.'}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-[#394F68] to-[#183B7E] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-95 transition"
          >
            <RotateCcw className="h-4 w-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
