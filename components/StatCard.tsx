type StatColor = 'red' | 'green' | 'rose' | 'blue' | 'yellow' | 'teal'

type Props = {
  title: string
  metric: string
  color?: StatColor
}

const BORDER_COLOR_MAP: Record<StatColor, string> = {
  red: 'border-t-red-500',
  green: 'border-t-emerald-500',
  rose: 'border-t-rose-500',
  blue: 'border-t-blue-500',
  yellow: 'border-t-amber-500',
  teal: 'border-t-teal-500',
}

const StatCard = ({ title, metric, color = 'blue' }: Props) => {
  return (
    <div
      className={`w-full rounded-lg border border-slate-200 border-t-4 bg-white p-5 shadow-sm ${BORDER_COLOR_MAP[color]}`}
    >
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
        {metric}
      </p>
    </div>
  )
}

export default StatCard
