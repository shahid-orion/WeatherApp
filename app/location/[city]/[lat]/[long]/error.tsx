'use client'

import Link from 'next/link'

type Props = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorBoundary({ error, reset }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#394F68] to-[#183B7E] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-800">
          Unable to load weather data
        </h1>
        <p className="text-sm text-slate-600">
          {error.message || 'Something went wrong while fetching the forecast.'}
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="px-4 py-2 rounded-md bg-[#183B7E] text-white text-sm font-medium hover:bg-[#234d9c] transition"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-4 py-2 rounded-md border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 transition"
          >
            Choose another city
          </Link>
        </div>
      </div>
    </div>
  )
}
