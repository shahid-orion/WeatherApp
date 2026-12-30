'use client'

import React from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatHour } from '@/lib/formatHour'

type Props = {
  results: Root
}

const TempChart = ({ results }: Props) => {
  const data = results.hourly.time.slice(0, 24).map((time, i) => ({
    time: formatHour(time),
    temperature: results.hourly.temperature_2m[i],
    feelsLike: results.hourly.apparent_temperature[i],
  }))

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-800">Temperature (°C)</h3>
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#64748b' }} />
            <YAxis
              unit="°C"
              tick={{ fontSize: 12, fill: '#64748b' }}
              width={48}
            />
            <Tooltip formatter={(value) => [`${value} °C`]} />
            <Legend />
            <Area
              type="monotone"
              dataKey="temperature"
              name="Temperature (°C)"
              stroke="#eab308"
              fill="#fef08a"
              fillOpacity={0.5}
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="feelsLike"
              name="Feels Like (°C)"
              stroke="#f97316"
              fill="#fed7aa"
              fillOpacity={0.4}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default TempChart
