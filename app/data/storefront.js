// PLACEHOLDER DATA — no storefront/CMS API yet.
import { daysAgo, daysAhead } from './_seed.js'

export const banners = [
  { id: 'bn_1', title: 'Wedding Season — Up to 25% off', placement: 'Hero', link: '/collections/wedding-season', status: 'LIVE', order: 1, tone: 'from-rose-500/20 to-amber-500/20', clicks: 4210 },
  { id: 'bn_2', title: 'New: Pastel Edit', placement: 'Hero', link: '/collections/pastel-edit', status: 'SCHEDULED', order: 2, tone: 'from-sky-500/20 to-emerald-500/20', clicks: 0 },
  { id: 'bn_3', title: 'Free shipping over ₹1,999', placement: 'Top bar', link: '/shipping', status: 'LIVE', order: 3, tone: 'from-violet-500/20 to-fuchsia-500/20', clicks: 880 },
  { id: 'bn_4', title: 'Made-to-measure kurtas', placement: 'Mid-page', link: '/custom', status: 'DRAFT', order: 4, tone: 'from-amber-500/20 to-orange-500/20', clicks: 0 }
]

export const sections = [
  { id: 'sec_1', title: 'Hero carousel', type: 'Banners', visible: true },
  { id: 'sec_2', title: 'Shop by category', type: 'Categories', visible: true },
  { id: 'sec_3', title: 'New arrivals', type: 'Product row', visible: true },
  { id: 'sec_4', title: 'Best sellers', type: 'Product row', visible: true },
  { id: 'sec_5', title: 'Made to measure', type: 'Feature block', visible: true },
  { id: 'sec_6', title: 'Customer reviews', type: 'Testimonials', visible: false },
  { id: 'sec_7', title: 'Instagram feed', type: 'Social', visible: false }
]

export const deals = [
  { id: 'dl_1', title: 'Deal of the day — Chikankari Kurti', price: 1499, mrp: 2499, endsAt: daysAhead(1), claimed: 62, limit: 100, status: 'LIVE' },
  { id: 'dl_2', title: 'Flash sale — Dupattas', price: 999, mrp: 1799, endsAt: daysAhead(3), claimed: 18, limit: 60, status: 'LIVE' },
  { id: 'dl_3', title: 'Weekend co-ord offer', price: 2799, mrp: 3999, endsAt: daysAhead(6), claimed: 0, limit: 40, status: 'SCHEDULED' },
  { id: 'dl_4', title: 'Clearance — Summer styles', price: 799, mrp: 1599, endsAt: daysAgo(10), claimed: 120, limit: 120, status: 'ENDED' }
]

export const landingPages = [
  { id: 'lp_1', title: 'Wedding Season', slug: '/l/wedding-season', visits: 12400, conversion: 4.2, status: 'PUBLISHED', updatedAt: daysAgo(2) },
  { id: 'lp_2', title: 'Pastel Edit', slug: '/l/pastel-edit', visits: 0, conversion: 0, status: 'DRAFT', updatedAt: daysAgo(1) },
  { id: 'lp_3', title: 'Made to measure', slug: '/l/custom', visits: 3100, conversion: 6.8, status: 'PUBLISHED', updatedAt: daysAgo(14) },
  { id: 'lp_4', title: 'Influencer: @kavya.styles', slug: '/l/kavya', visits: 5800, conversion: 3.1, status: 'PUBLISHED', updatedAt: daysAgo(5) }
]

export const navigation = [
  { id: 'nv_1', label: 'Women', link: '/women', children: [{ id: 'nv_1a', label: 'Kurtis', link: '/women/kurtis' }, { id: 'nv_1b', label: 'Sarees', link: '/women/sarees' }, { id: 'nv_1c', label: 'Co-ord Sets', link: '/women/co-ord-sets' }] },
  { id: 'nv_2', label: 'Wedding', link: '/wedding', children: [{ id: 'nv_2a', label: 'Lehengas', link: '/wedding/lehengas' }, { id: 'nv_2b', label: 'Anarkali Sets', link: '/wedding/anarkali' }] },
  { id: 'nv_3', label: 'Made to measure', link: '/custom', children: [] },
  { id: 'nv_4', label: 'Sale', link: '/sale', children: [] }
]

export const contentPages = [
  { id: 'cp_1', title: 'About us', slug: '/about', status: 'PUBLISHED', updatedAt: daysAgo(40) },
  { id: 'cp_2', title: 'Shipping & delivery', slug: '/shipping', status: 'PUBLISHED', updatedAt: daysAgo(18) },
  { id: 'cp_3', title: 'Returns & refunds', slug: '/returns', status: 'PUBLISHED', updatedAt: daysAgo(18) },
  { id: 'cp_4', title: 'Size guide', slug: '/size-guide', status: 'PUBLISHED', updatedAt: daysAgo(60) },
  { id: 'cp_5', title: 'Care instructions', slug: '/care', status: 'DRAFT', updatedAt: daysAgo(4) },
  { id: 'cp_6', title: 'Privacy policy', slug: '/privacy', status: 'PUBLISHED', updatedAt: daysAgo(120) }
]
