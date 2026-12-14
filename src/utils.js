const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

export function formatMonth(iso) {
  if (!iso) return 'actualidad'
  const d = new Date(iso + 'T00:00:00')
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

export function monthsBetween(start, end) {
  const a = new Date(start + 'T00:00:00')
  const b = end ? new Date(end + 'T00:00:00') : new Date()
  return Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + 1)
}

export function formatDuration(months) {
  const y = Math.floor(months / 12)
  const m = months % 12
  const parts = []
  if (y) parts.push(`${y} ${y === 1 ? 'año' : 'años'}`)
  if (m) parts.push(`${m} ${m === 1 ? 'mes' : 'meses'}`)
  return parts.join(' ')
}

// Hash corto y estable para el estilo "git log".
export function shortHash(text) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7)
}
