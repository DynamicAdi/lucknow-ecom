// PLACEHOLDER DATA — there is no products API yet. When it exists, replace the imports of this file
// with useFetch('/api/products/...') (see GUIDE.md → "Swapping mock data for a real API").
import { daysAgo, seeded } from './_seed.js'
import { kurtaCustomizations, lehengaCustomizations } from './customizable.js'

export const productCategories = ['Kurtis', 'Sarees', 'Co-ord Sets', 'Dupattas', 'Kurta Sets', 'Lehengas']

// price = MRP, disCountPrice = selling price, discount = % off  (same names as the Prisma `products` model)
export const products = [
  { id: 'p_001', slug: 'lucknowi-chikankari-kurti-white', title: 'Lucknowi Chikankari Kurti — Ivory', sku: 'CK-KRT-001', category: 'Kurtis', brand: 'Nawab Threads', price: 2499, disCountPrice: 1999, discount: 20, stock: 84, status: 'ACTIVE', type: 'READYMADE', featured: true, sizes: ['S', 'M', 'L', 'XL'], colors: ['Ivory', 'Peach'], material: 'Cotton', rating: 4.7, sales: 312, createdAt: daysAgo(120), shortDescription: 'Hand-embroidered Lucknowi kurti in breathable cotton.', description: 'A classic everyday kurti with tepchi and bakhiya chikankari work around the yoke and hem, hand-embroidered by artisans in Lucknow.', work: 'Chikankari', pattern: 'Floral', occasion: ['Casual', 'Office'], neckline: 'Round', sleeveType: 'Three-quarter', length: 'Knee', fit: 'Regular', highlights: ['Hand-embroidered', 'Pre-washed cotton', 'Side pockets'], careInstructions: ['Hand wash cold', 'Do not wring', 'Dry in shade'], specifications: [{ label: 'Fabric', value: '100% cotton' }, { label: 'Work', value: 'Tepchi, Bakhiya' }], fitInstructions: [{ label: 'Model height', value: "5'7\"" }, { label: 'Model wears', value: 'M' }], tags: ['chikankari', 'kurti', 'cotton'], gstRate: 5, hsnCode: '6104', weightGrams: 350, shipsInDays: 2 },
  { id: 'p_002', slug: 'georgette-chikankari-anarkali-set', title: 'Georgette Anarkali Set — Powder Blue', sku: 'CK-KSET-002', category: 'Kurta Sets', brand: 'Nawab Threads', price: 5999, disCountPrice: 4799, discount: 20, stock: 31, status: 'ACTIVE', type: 'READYMADE', featured: true, sizes: ['S', 'M', 'L'], colors: ['Powder Blue'], material: 'Georgette', rating: 4.8, sales: 198, createdAt: daysAgo(96) },
  { id: 'p_003', slug: 'mulmul-chikankari-saree-peach', title: 'Mulmul Chikankari Saree — Peach', sku: 'CK-SAR-003', category: 'Sarees', brand: 'Awadh Atelier', price: 7499, disCountPrice: 6299, discount: 16, stock: 12, status: 'ACTIVE', type: 'READYMADE', featured: false, sizes: ['Free'], colors: ['Peach', 'Mint'], material: 'Mulmul', rating: 4.6, sales: 87, createdAt: daysAgo(88) },
  { id: 'p_004', slug: 'chikankari-co-ord-set-mint', title: 'Chikankari Co-ord Set — Mint', sku: 'CK-COR-004', category: 'Co-ord Sets', brand: 'Awadh Atelier', price: 3999, disCountPrice: 3199, discount: 20, stock: 0, status: 'ACTIVE', type: 'READYMADE', featured: false, sizes: ['S', 'M', 'L', 'XL'], colors: ['Mint'], material: 'Rayon', rating: 4.4, sales: 143, createdAt: daysAgo(75) },
  { id: 'p_005', slug: 'hand-embroidered-dupatta-ivory', title: 'Hand-embroidered Dupatta — Ivory', sku: 'CK-DUP-005', category: 'Dupattas', brand: 'Nawab Threads', price: 1799, disCountPrice: 1499, discount: 17, stock: 7, status: 'ACTIVE', type: 'READYMADE', featured: false, sizes: ['Free'], colors: ['Ivory', 'Pink'], material: 'Chiffon', rating: 4.5, sales: 221, createdAt: daysAgo(70) },
  { id: 'p_006', slug: 'made-to-measure-chikankari-kurta', title: 'Made-to-measure Chikankari Kurta', sku: 'CK-CUS-006', category: 'Kurtis', brand: 'Awadh Atelier', price: 3499, disCountPrice: 3499, discount: 0, stock: 999, status: 'ACTIVE', type: 'CUSTOM', featured: true, sizes: ['Custom'], colors: ['Any'], material: 'Cotton', rating: 4.9, sales: 64, createdAt: daysAgo(60), leadTimeDays: 14, minQuantity: 1, maxQuantity: 5, description: 'Choose your stitch, colour, fabric, neckline and sleeves — cut to your measurements and embroidered by hand.', customizations: kurtaCustomizations },
  { id: 'p_007', slug: 'chikankari-lehenga-blush', title: 'Chikankari Lehenga — Blush', sku: 'CK-LEH-007', category: 'Lehengas', brand: 'Zari & Co', price: 18999, disCountPrice: 15999, discount: 16, stock: 5, status: 'ACTIVE', type: 'READYMADE', featured: true, sizes: ['S', 'M', 'L'], colors: ['Blush'], material: 'Organza', rating: 4.9, sales: 22, createdAt: daysAgo(48) },
  { id: 'p_008', slug: 'cotton-straight-kurta-sage', title: 'Cotton Straight Kurta — Sage', sku: 'CK-KRT-008', category: 'Kurtis', brand: 'Nawab Threads', price: 1599, disCountPrice: 1199, discount: 25, stock: 142, status: 'ACTIVE', type: 'READYMADE', featured: false, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Sage', 'Black'], material: 'Cotton', rating: 4.3, sales: 405, createdAt: daysAgo(40) },
  { id: 'p_009', slug: 'organza-chikankari-saree-lilac', title: 'Organza Chikankari Saree — Lilac', sku: 'CK-SAR-009', category: 'Sarees', brand: 'Zari & Co', price: 9999, disCountPrice: 8499, discount: 15, stock: 0, status: 'ACTIVE', type: 'READYMADE', featured: false, sizes: ['Free'], colors: ['Lilac'], material: 'Organza', rating: 4.7, sales: 41, createdAt: daysAgo(33) },
  { id: 'p_010', slug: 'festive-kurta-set-maroon', title: 'Festive Kurta Set — Maroon', sku: 'CK-KSET-010', category: 'Kurta Sets', brand: 'Zari & Co', price: 6499, disCountPrice: 5199, discount: 20, stock: 26, status: 'DRAFT', type: 'READYMADE', featured: false, sizes: ['M', 'L', 'XL'], colors: ['Maroon'], material: 'Silk Blend', rating: 0, sales: 0, createdAt: daysAgo(9) },
  { id: 'p_011', slug: 'chikankari-short-kurti-yellow', title: 'Chikankari Short Kurti — Lemon', sku: 'CK-KRT-011', category: 'Kurtis', brand: 'Nawab Threads', price: 1999, disCountPrice: 1599, discount: 20, stock: 9, status: 'ACTIVE', type: 'READYMADE', featured: false, sizes: ['S', 'M', 'L'], colors: ['Lemon'], material: 'Cotton', rating: 4.2, sales: 118, createdAt: daysAgo(26) },
  { id: 'p_013', slug: 'custom-chikankari-lehenga', title: 'Custom Chikankari Lehenga', sku: 'CK-CUS-013', category: 'Lehengas', brand: 'Zari & Co', price: 24999, disCountPrice: 24999, discount: 0, stock: 999, status: 'ACTIVE', type: 'CUSTOM', featured: false, sizes: ['Custom'], colors: ['Any'], material: 'Organza', rating: 4.8, sales: 9, createdAt: daysAgo(20), leadTimeDays: 28, minQuantity: 1, maxQuantity: 2, description: 'A bridal-ready lehenga made to order. Pick colour, fabric, trims and add a stitched message.', customizations: lehengaCustomizations },
  { id: 'p_012', slug: 'summer-dupatta-pastel-pack', title: 'Summer Dupatta — Pastel (old design)', sku: 'CK-DUP-012', category: 'Dupattas', brand: 'Awadh Atelier', price: 999, disCountPrice: 799, discount: 20, stock: 18, status: 'ARCHIVED', type: 'READYMADE', featured: false, sizes: ['Free'], colors: ['Pastel'], material: 'Chiffon', rating: 4.0, sales: 260, createdAt: daysAgo(300) }
]

export const getProduct = (id) => products.find((p) => p.id === id) ?? null

// One row per product × size × colour
export const variants = (() => {
  const rand = seeded(11)
  return products
    .filter((p) => p.type === 'READYMADE')
    .flatMap((p) =>
      p.sizes.flatMap((size) =>
        p.colors.map((color) => ({
          id: `${p.id}-${size}-${color}`.toLowerCase().replace(/\s+/g, '-'),
          product: p.title,
          sku: `${p.sku}-${size}-${color.slice(0, 3).toUpperCase()}`,
          size,
          color,
          price: p.disCountPrice,
          stock: p.stock === 0 ? 0 : Math.floor(rand() * 30)
        }))
      )
    )
})()

export const subCategories = [
  { id: 'sc_1', name: 'Short Kurtis', parent: 'Kurtis', status: 'ACTIVE' },
  { id: 'sc_2', name: 'Long Kurtis', parent: 'Kurtis', status: 'ACTIVE' },
  { id: 'sc_3', name: 'Straight Kurtas', parent: 'Kurtis', status: 'ACTIVE' },
  { id: 'sc_4', name: 'Mulmul Sarees', parent: 'Sarees', status: 'ACTIVE' },
  { id: 'sc_5', name: 'Organza Sarees', parent: 'Sarees', status: 'ACTIVE' },
  { id: 'sc_6', name: 'Bridal Lehengas', parent: 'Lehengas', status: 'DRAFT' },
  { id: 'sc_7', name: 'Anarkali Sets', parent: 'Kurta Sets', status: 'ACTIVE' },
  { id: 'sc_8', name: 'Palazzo Sets', parent: 'Kurta Sets', status: 'ACTIVE' },
  { id: 'sc_9', name: 'Stoles', parent: 'Dupattas', status: 'INACTIVE' }
]

export const brands = [
  { id: 'b_1', name: 'Nawab Threads', origin: 'Lucknow', description: 'Everyday chikankari from family workshops.', status: 'ACTIVE' },
  { id: 'b_2', name: 'Awadh Atelier', origin: 'Lucknow', description: 'Contemporary silhouettes, traditional stitches.', status: 'ACTIVE' },
  { id: 'b_3', name: 'Zari & Co', origin: 'Varanasi', description: 'Festive and bridal wear.', status: 'ACTIVE' },
  { id: 'b_4', name: 'Kaarigar Collective', origin: 'Jaipur', description: 'Block prints and hand-dyed fabrics.', status: 'DRAFT' },
  { id: 'b_5', name: 'Mehrab', origin: 'Delhi', description: '', status: 'INACTIVE' }
]

export const attributes = [
  { id: 'a_1', name: 'Size', type: 'SIZE', input: 'Select', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free'], usedBy: 214 },
  { id: 'a_2', name: 'Colour', type: 'COLOR', input: 'Multi select', values: ['Ivory', 'Peach', 'Powder Blue', 'Mint', 'Blush', 'Lilac', 'Maroon', 'Sage'], usedBy: 214 },
  { id: 'a_3', name: 'Material', type: 'MATERIAL', input: 'Select', values: ['Cotton', 'Georgette', 'Mulmul', 'Organza', 'Rayon', 'Silk Blend'], usedBy: 198 },
  { id: 'a_4', name: 'Chikan style', type: 'DESIGN', input: 'Select', values: ['Tepchi', 'Bakhiya', 'Murri', 'Jaali', 'Phanda'], usedBy: 120 },
  { id: 'a_5', name: 'Bust / Chest (custom)', type: 'SIZE', input: 'Input', values: [], usedBy: 64 }
]

export const collections = [
  { id: 'c_1', name: 'Wedding Season', description: 'Lehengas, sarees and sets for the shaadi calendar.', productIds: ['p_002', 'p_003', 'p_007', 'p_009', 'p_010', 'p_013'], status: 'LIVE', updatedAt: daysAgo(2) },
  { id: 'c_2', name: 'Everyday Chikankari', description: 'Light cotton kurtis for the office and the market.', productIds: ['p_001', 'p_006', 'p_008', 'p_011'], status: 'LIVE', updatedAt: daysAgo(6) },
  { id: 'c_3', name: 'Pastel Edit', description: 'Mint, peach, lilac and powder blue.', productIds: ['p_001', 'p_002', 'p_004', 'p_005', 'p_009'], status: 'SCHEDULED', updatedAt: daysAgo(1) },
  { id: 'c_4', name: 'Under ₹1,999', description: 'Best value picks.', productIds: ['p_001', 'p_005', 'p_008', 'p_011', 'p_012'], status: 'LIVE', updatedAt: daysAgo(12) },
  { id: 'c_5', name: 'Winter Layers', description: 'Shawls and jackets — coming soon.', productIds: [], status: 'DRAFT', updatedAt: daysAgo(20) }
]
