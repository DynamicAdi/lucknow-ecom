// PLACEHOLDER DATA — wire these to real aggregate endpoints when they exist.
import { products } from './catalog.js'
import { formatCurrency } from '../utils/format.js'

export const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']
export const revenueByMonth = [412000, 468000, 441000, 536000, 689000, 742000]
export const ordersByMonth = [286, 322, 301, 377, 468, 512]
export const newCustomersByMonth = [92, 110, 98, 141, 188, 203]
export const returningCustomersByMonth = [64, 71, 80, 96, 121, 140]

export const weekdays = [
  { label: 'Mon', value: 62 }, { label: 'Tue', value: 71 }, { label: 'Wed', value: 68 }, { label: 'Thu', value: 83 },
  { label: 'Fri', value: 97 }, { label: 'Sat', value: 124 }, { label: 'Sun', value: 109 }
]

export const salesByCategory = [
  { label: 'Kurtis', value: 38 }, { label: 'Sarees', value: 21 }, { label: 'Kurta Sets', value: 17 },
  { label: 'Co-ord Sets', value: 12 }, { label: 'Lehengas', value: 8 }, { label: 'Dupattas', value: 4 }
]

export const topProducts = [...products]
  .sort((a, b) => b.sales * b.disCountPrice - a.sales * a.disCountPrice)
  .slice(0, 6)
  .map((p) => ({ label: p.title, sublabel: `${p.sales} sold`, value: p.sales * p.disCountPrice, display: formatCurrency(p.sales * p.disCountPrice) }))

export const topCities = [
  { label: 'Delhi NCR', value: 2140, display: '2,140' }, { label: 'Lucknow', value: 1760, display: '1,760' },
  { label: 'Mumbai', value: 1385, display: '1,385' }, { label: 'Bengaluru', value: 990, display: '990' },
  { label: 'Jaipur', value: 640, display: '640' }
]

export const paymentMix = [
  { label: 'UPI', value: 54 }, { label: 'Card', value: 24 }, { label: 'COD', value: 15 }, { label: 'Net banking', value: 7 }
]

export const dashboardActivity = [
  { icon: 'i-lucide-shopping-cart', tone: 'info', title: 'New order ORD-10426', description: 'Dev Malhotra · ₹3,198', time: '12 minutes ago' },
  { icon: 'i-lucide-user-plus', tone: 'success', title: '14 new customers signed up', description: 'Most from Instagram', time: '1 hour ago' },
  { icon: 'i-lucide-triangle-alert', tone: 'warning', title: 'Low stock: Hand-embroidered Dupatta — Ivory', description: '7 units left', time: '3 hours ago' },
  { icon: 'i-lucide-undo-2', tone: 'error', title: 'Return requested for ORD-10419', description: 'Size too small', time: 'Yesterday' },
  { icon: 'i-lucide-clipboard-list', tone: 'primary', title: 'New product request', description: '“Chikankari jacket in tussar silk”', time: 'Yesterday' }
]
