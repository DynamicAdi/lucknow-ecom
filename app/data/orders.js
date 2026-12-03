// PLACEHOLDER DATA — there is no orders API yet. Shapes follow the Prisma `Order` / `Payment` models,
// with `user` and `product` already joined (what an `include` would return).
import { daysAgo, pick, seeded } from './_seed.js'
import { products } from './catalog.js'

const people = [
  ['Aarav Mehta', 'aarav.mehta@example.com'], ['Isha Kapoor', 'isha.kapoor@example.com'], ['Rohan Verma', 'rohan.verma@example.com'],
  ['Sana Qureshi', 'sana.qureshi@example.com'], ['Meera Nair', 'meera.nair@example.com'], ['Kabir Singh', 'kabir.singh@example.com'],
  ['Ananya Iyer', 'ananya.iyer@example.com'], ['Zoya Khan', 'zoya.khan@example.com'], ['Dev Malhotra', 'dev.malhotra@example.com'],
  ['Tanvi Joshi', 'tanvi.joshi@example.com']
]
const statuses = ['PENDING', 'PENDING', 'PROCESSING', 'PROCESSING', 'COMPLETED', 'COMPLETED', 'COMPLETED', 'CANCELLED']
const methods = ['UPI', 'Card', 'COD', 'Net banking']

export const orders = (() => {
  const rand = seeded(23)
  return Array.from({ length: 26 }, (_, i) => {
    const product = pick(rand, products.filter((p) => p.status === 'ACTIVE'))
    const [name, email] = pick(rand, people)
    const quantity = 1 + Math.floor(rand() * 3)
    const status = statuses[i % statuses.length]
    const total = product.disCountPrice * quantity
    const method = pick(rand, methods)
    const paid = status === 'COMPLETED' || (status === 'PROCESSING' && method !== 'COD')
    return {
      id: `ORD-${(10426 - i).toString()}`,
      quantity,
      total,
      status,
      createdAt: daysAgo(Math.floor(i / 2), i * 3),
      user: { name, email },
      product: { id: product.id, title: product.title, sku: product.sku },
      payments: [{ id: `PAY-${9000 - i}`, amount: total, method, status: status === 'CANCELLED' ? 'REFUNDED' : paid ? 'PAID' : 'PENDING' }]
    }
  })
})()

export const getOrder = (id) => orders.find((o) => o.id === id) ?? null
export const ordersByStatus = (status) => (status ? orders.filter((o) => o.status === status) : orders)

const carriers = ['Delhivery', 'Bluedart', 'India Post', 'Ecom Express']
const shipStates = ['PACKED', 'SHIPPED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED']
export const shipments = orders
  .filter((o) => ['PROCESSING', 'COMPLETED'].includes(o.status))
  .map((o, i) => ({
    id: `SHP-${5500 + i}`,
    order: o.id,
    customer: o.user.name,
    carrier: carriers[i % carriers.length],
    tracking: `${carriers[i % carriers.length].slice(0, 3).toUpperCase()}${7731000 + i * 37}`,
    status: o.status === 'COMPLETED' ? 'DELIVERED' : shipStates[i % 4],
    city: ['Lucknow', 'Delhi', 'Mumbai', 'Bengaluru', 'Pune', 'Jaipur'][i % 6],
    eta: daysAgo(-(1 + (i % 4)))
  }))

export const returns = [
  { id: 'RET-301', order: 'ORD-10419', customer: 'Isha Kapoor', type: 'Return', reason: 'Size too small', amount: 1999, status: 'PENDING', createdAt: daysAgo(1) },
  { id: 'RET-300', order: 'ORD-10412', customer: 'Rohan Verma', type: 'Cancellation', reason: 'Ordered by mistake', amount: 4799, status: 'REFUND_INITIATED', createdAt: daysAgo(2) },
  { id: 'RET-299', order: 'ORD-10398', customer: 'Sana Qureshi', type: 'Return', reason: 'Colour differs from photo', amount: 6299, status: 'APPROVED', createdAt: daysAgo(4) },
  { id: 'RET-298', order: 'ORD-10391', customer: 'Meera Nair', type: 'Return', reason: 'Received damaged', amount: 1499, status: 'REFUNDED', createdAt: daysAgo(6) },
  { id: 'RET-297', order: 'ORD-10377', customer: 'Kabir Singh', type: 'Cancellation', reason: 'Delivery too slow', amount: 3199, status: 'REFUNDED', createdAt: daysAgo(8) },
  { id: 'RET-296', order: 'ORD-10360', customer: 'Zoya Khan', type: 'Return', reason: 'Changed my mind', amount: 1199, status: 'REJECTED', createdAt: daysAgo(11) }
]
