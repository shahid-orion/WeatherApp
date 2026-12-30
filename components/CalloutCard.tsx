import { AlertCircle, CheckCircle2 } from 'lucide-react'

type Props = {
  message: string
  warning?: boolean
}

const CalloutCard = ({ message, warning }: Props) => {
  const styles = warning
    ? 'border-l-4 border-rose-500 bg-rose-50 text-rose-800'
    : 'border-l-4 border-teal-500 bg-teal-50 text-teal-900'

  const Icon = warning ? AlertCircle : CheckCircle2
  const iconColor = warning ? 'text-rose-500' : 'text-teal-600'

  return (
    <div
      className={`mt-4 flex items-start gap-3 rounded-lg p-4 shadow-sm ${styles}`}
      role={warning ? 'alert' : 'status'}
    >
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} />
      <p className="text-sm font-medium leading-relaxed whitespace-pre-line">
        {message}
      </p>
    </div>
  )
}

export default CalloutCard
