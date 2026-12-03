// Small formatting helpers. Auto-imported everywhere in the app (Nuxt scans app/utils).

export const formatCurrency = (value, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(Number(value) || 0)

export const formatNumber = (value) => new Intl.NumberFormat('en-IN').format(Number(value) || 0)

// 1250 -> "1.3K", 2400000 -> "2.4M"
export const formatCompact = (value) =>
  new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 }).format(Number(value) || 0)

export const formatDate = (value, options = {}) => {
  if (!value) return '—'
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric', ...options }).format(new Date(value))
}

export const formatDateTime = (value) =>
  formatDate(value, { hour: '2-digit', minute: '2-digit' })

export const initials = (name = '') =>
  String(name).trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('') || '?'

// "ORD_1234" / "low_stock" -> "Low stock"
export const humanize = (value = '') => {
  const text = String(value).replace(/[_-]+/g, ' ').toLowerCase().trim()
  return text.charAt(0).toUpperCase() + text.slice(1)
}
