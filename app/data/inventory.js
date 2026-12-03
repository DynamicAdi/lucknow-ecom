// PLACEHOLDER DATA — no inventory API yet. Stock is derived from the placeholder products.
import { daysAgo } from './_seed.js'
import { products } from './catalog.js'

export const LOW_STOCK_THRESHOLD = 10

export const stockRows = products
  .filter((p) => p.type === 'READYMADE')
  .map((p) => ({
    id: p.id,
    title: p.title,
    sku: p.sku,
    category: p.category,
    stock: p.stock,
    reserved: Math.min(p.stock, Math.round(p.sales / 40)),
    reorderAt: LOW_STOCK_THRESHOLD,
    status: p.stock === 0 ? 'OUT_OF_STOCK' : p.stock <= LOW_STOCK_THRESHOLD ? 'LOW_STOCK' : 'IN_STOCK'
  }))

export const adjustments = [
  { id: 'adj_6', sku: 'CK-KRT-001', product: 'Lucknowi Chikankari Kurti — Ivory', change: +40, reason: 'Restock', by: 'Super Admin', createdAt: daysAgo(1) },
  { id: 'adj_5', sku: 'CK-DUP-005', product: 'Hand-embroidered Dupatta — Ivory', change: -3, reason: 'Damaged in warehouse', by: 'Super Admin', createdAt: daysAgo(3) },
  { id: 'adj_4', sku: 'CK-LEH-007', product: 'Chikankari Lehenga — Blush', change: +5, reason: 'Restock', by: 'Super Admin', createdAt: daysAgo(5) },
  { id: 'adj_3', sku: 'CK-SAR-003', product: 'Mulmul Chikankari Saree — Peach', change: -2, reason: 'Sample sent to influencer', by: 'Super Admin', createdAt: daysAgo(8) },
  { id: 'adj_2', sku: 'CK-KRT-008', product: 'Cotton Straight Kurta — Sage', change: +60, reason: 'Restock', by: 'Super Admin', createdAt: daysAgo(12) }
]

export const history = [
  { id: 'h_1', type: 'sale', icon: 'i-lucide-shopping-bag', tone: 'info', title: 'ORD-10426 · −2 Cotton Straight Kurta — Sage', description: 'Stock 144 → 142', time: '2 hours ago' },
  { id: 'h_2', type: 'restock', icon: 'i-lucide-package-plus', tone: 'success', title: '+40 Lucknowi Chikankari Kurti — Ivory', description: 'Restock by Super Admin · Stock 44 → 84', time: 'Yesterday' },
  { id: 'h_3', type: 'sale', icon: 'i-lucide-shopping-bag', tone: 'info', title: 'ORD-10419 · −1 Chikankari Co-ord Set — Mint', description: 'Stock 1 → 0 · now out of stock', time: 'Yesterday' },
  { id: 'h_4', type: 'damage', icon: 'i-lucide-triangle-alert', tone: 'warning', title: '−3 Hand-embroidered Dupatta — Ivory', description: 'Damaged in warehouse · Stock 10 → 7', time: '3 days ago' },
  { id: 'h_5', type: 'return', icon: 'i-lucide-undo-2', tone: 'neutral', title: '+1 Georgette Anarkali Set — Powder Blue', description: 'Return RET-298 restocked', time: '6 days ago' },
  { id: 'h_6', type: 'restock', icon: 'i-lucide-package-plus', tone: 'success', title: '+5 Chikankari Lehenga — Blush', description: 'Restock by Super Admin · Stock 0 → 5', time: '5 days ago' }
]
