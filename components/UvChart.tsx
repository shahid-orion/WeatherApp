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

const UvChart = ({ results }: Props) => {
  const data = results.hourly.time.slice(0, 24).map((time, i) => ({
    time: formatHour(time),
    uvIndex: results.hourly.uv_index[i],
  }))

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-800">UV Index</h3>
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#64748b' }} />
            <YAxis
              domain={[0, 'auto']}
              tick={{ fontSize: 12, fill: '#64748b' }}
              width={40}
            />
            <Tooltip />
            <Legend />
            <Area
              type="monotone"
              dataKey="uvIndex"
              name="UV Index"
              stroke="#f43f5e"
              fill="#fecdd3"
              fillOpacity={0.5}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default UvChart
