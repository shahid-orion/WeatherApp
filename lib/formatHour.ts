export function formatHour(isoDateTime: string): string {
  const timePart = isoDateTime.split('T')[1]
  if (timePart && timePart.length >= 5) {
    return timePart.slice(0, 5)
  }
  const date = new Date(isoDateTime)
  if (Number.isNaN(date.getTime())) {
    return isoDateTime
  }
  return date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
}
