// PLACEHOLDER DATA — coupons come from the real API (/api/coupon/coupon); the rest has no backend yet.
import { daysAgo, daysAhead } from './_seed.js'

export const automaticDiscounts = [
  { id: 'ad_1', name: 'Free shipping over ₹1,999', rule: 'Cart total ≥ ₹1,999', benefit: 'Free shipping', priority: 1, status: 'ACTIVE', used: 842 },
  { id: 'ad_2', name: '10% off 2+ kurtis', rule: 'Category Kurtis · quantity ≥ 2', benefit: '10% off', priority: 2, status: 'ACTIVE', used: 316 },
  { id: 'ad_3', name: 'First order ₹150 off', rule: 'Customer has 0 orders', benefit: '₹150 off', priority: 3, status: 'ACTIVE', used: 1204 },
  { id: 'ad_4', name: 'Festive bundle', rule: 'Kurta Set + Dupatta in cart', benefit: '₹500 off', priority: 4, status: 'SCHEDULED', used: 0 },
  { id: 'ad_5', name: 'Monsoon clearance', rule: 'Collection Monsoon · any', benefit: '30% off', priority: 5, status: 'EXPIRED', used: 593 }
]

export const offers = [
  { id: 'of_1', title: 'Wedding Season Sale', tagline: 'Up to 25% off lehengas & sarees', discount: '25%', starts: daysAgo(10), ends: daysAhead(12), status: 'LIVE', reach: 18400 },
  { id: 'of_2', title: 'Buy 2 Get 1', tagline: 'On everyday cotton kurtis', discount: 'B2G1', starts: daysAgo(3), ends: daysAhead(20), status: 'LIVE', reach: 9200 },
  { id: 'of_3', title: 'Diwali Early Access', tagline: 'For newsletter subscribers', discount: '15%', starts: daysAhead(15), ends: daysAhead(25), status: 'SCHEDULED', reach: 0 },
  { id: 'of_4', title: 'Summer Clearance', tagline: 'Last season styles', discount: '40%', starts: daysAgo(90), ends: daysAgo(60), status: 'ENDED', reach: 22100 }
]

export const campaigns = [
  { id: 'cm_1', name: 'Wedding Season push', channel: 'Email + WhatsApp', audience: 'All customers', starts: daysAgo(10), ends: daysAhead(12), status: 'LIVE' },
  { id: 'cm_2', name: 'Influencer launch — Pastel Edit', channel: 'Instagram', audience: 'Followers', starts: daysAhead(2), ends: daysAhead(9), status: 'SCHEDULED' },
  { id: 'cm_3', name: 'Abandoned cart nudge', channel: 'Email', audience: 'Cart abandoners', starts: daysAgo(60), ends: daysAhead(300), status: 'LIVE' },
  { id: 'cm_4', name: 'Diwali countdown', channel: 'Email + SMS', audience: 'Newsletter', starts: daysAhead(15), ends: daysAhead(25), status: 'DRAFT' },
  { id: 'cm_5', name: 'Summer clearance', channel: 'Email', audience: 'All customers', starts: daysAgo(90), ends: daysAgo(60), status: 'ENDED' }
]

export const usageLimits = [
  { id: 'ul_1', code: 'WELCOME150', perCustomer: 1, total: 5000, used: 1204, stackable: false },
  { id: 'ul_2', code: 'FESTIVE20', perCustomer: 2, total: 2000, used: 1760, stackable: false },
  { id: 'ul_3', code: 'KURTI10', perCustomer: 3, total: 10000, used: 3105, stackable: true },
  { id: 'ul_4', code: 'FREESHIP', perCustomer: 5, total: 0, used: 842, stackable: true }
]
