// State, validation and saving for "Add product", "Edit product" and the customisable-product builder.
// There is no products API yet: save() stores the product in the session store (useMockData('products')),
// so it appears in every list. Replace the TODO in save() with a real $fetch when the endpoint exists.
// Field names follow the Prisma `products` model (the form uses `sizes`, Prisma calls it `size`).
const clone = (v) => JSON.parse(JSON.stringify(v))

export function useProductForm(product = null, { type = 'READYMADE' } = {}) {
  const toast = useToast()
  const products = useMockData('products')

  const blank = () => ({
    // identity
    title: '', slug: '', sku: '', shortDescription: '', description: '', images: [], videoUrl: '', sizeChart: '', tags: [],
    type: 'READYMADE', status: 'DRAFT', featured: false, category: null, subCategory: null, brand: null, couponId: null,
    // pricing & tax
    price: null, discount: 0, costPrice: null, gstRate: 5, hsnCode: '',
    // inventory
    trackInventory: true, stock: 0, lowStockThreshold: 10, allowBackorder: false, variants: [],
    // attributes
    sizes: [], colors: [], material: '', pattern: '', work: '', occasion: [], neckline: null, sleeveType: null, length: null, fit: null, highlights: [],
    // details
    careInstructions: [], specifications: [], fitInstructions: [],
    // shipping & returns
    weightGrams: null, lengthCm: null, widthCm: null, heightCm: null, shipsInDays: 2, freeShipping: false, codAvailable: true, returnable: true, returnWindowDays: 7,
    // SEO
    seoTitle: '', seoDescription: '',
    // customisable
    leadTimeDays: null, minQuantity: 1, maxQuantity: null, allowReferenceUpload: false, madeToOrderNote: '', customizations: []
  })

  const initial = product ? { ...blank(), ...clone(product) } : { ...blank(), type }
  const form = reactive(clone(initial))
  const saving = ref(false)
  const isCustom = computed(() => form.type === 'CUSTOM')

  // Prisma: price = MRP, disCountPrice = selling price, discount = % off
  const disCountPrice = computed(() => (form.price ? Math.round(form.price - (form.price * (form.discount || 0)) / 100) : 0))
  const dirty = computed(() => JSON.stringify(form) !== JSON.stringify(initial))

  // What still needs doing — drives the checklist in the sidebar.
  const checklist = computed(() => {
    const items = [
      { key: 'basics', target: 'sec-basics', label: 'Title & description', done: !!form.title.trim() && form.description.trim().length >= 20 },
      { key: 'media', target: 'sec-media', label: 'At least one image', done: form.images.length > 0 },
      { key: 'pricing', target: 'sec-pricing', label: 'Price', done: form.price > 0 }
    ]
    if (isCustom.value) {
      items.push(
        { key: 'options', target: 'sec-options', label: 'Customisation options', done: form.customizations.length > 0 && form.customizations.every((g) => g.options.length) },
        { key: 'settings', target: 'sec-settings', label: 'Lead time', done: form.leadTimeDays > 0 }
      )
    } else {
      items.push(
        { key: 'inventory', target: 'sec-inventory', label: 'Stock', done: form.stock > 0 || form.variants.some((v) => v.stock > 0) },
        { key: 'attributes', target: 'sec-attributes', label: 'Material, sizes & colours', done: !!form.material && form.sizes.length > 0 && form.colors.length > 0 },
        { key: 'details', target: 'sec-details', label: 'Specifications & care', done: form.specifications.length > 0 && form.careInstructions.length > 0 },
        { key: 'shipping', target: 'sec-shipping', label: 'Weight for shipping', done: form.weightGrams > 0 }
      )
    }
    items.push({ key: 'seo', target: 'sec-seo', label: 'Search listing', done: !!form.seoTitle && !!form.seoDescription })
    return items
  })
  const progress = computed(() => Math.round((checklist.value.filter((i) => i.done).length / checklist.value.length) * 100))

  const required = computed(() => [
    [!form.title.trim(), 'a title', 'sec-basics'],
    [form.description.trim().length < 20, 'a description (20+ characters)', 'sec-basics'],
    [!(form.price > 0), 'a price', 'sec-pricing'],
    [!form.category, 'a category', 'sec-organization'],
    [isCustom.value && !form.customizations.length, 'at least one customisation option', 'sec-options']
  ])
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  async function save(status) {
    const problem = required.value.find(([bad]) => bad)
    if (problem) {
      toast.add({ title: `Please add ${problem[1]}`, color: 'warning', icon: 'i-lucide-circle-alert' })
      scrollTo(problem[2])
      return
    }
    if (status) form.status = status
    saving.value = true
    // TODO: await $fetch('/api/products', { method: product ? 'PUT' : 'POST', body: payload })
    await new Promise((resolve) => setTimeout(resolve, 400))
    const payload = {
      ...clone(form),
      slug: form.slug || form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      disCountPrice: disCountPrice.value,
      stock: isCustom.value ? 999 : form.variants.length ? form.variants.reduce((s, v) => s + (Number(v.stock) || 0), 0) : Number(form.stock) || 0
    }
    if (product) products.value = products.value.map((p) => (p.id === product.id ? { ...p, ...payload, id: p.id } : p))
    else products.value = [{ ...payload, id: newId('p'), sales: 0, rating: 0, createdAt: new Date().toISOString() }, ...products.value]
    saving.value = false
    toast.add({ title: product ? 'Product updated' : 'Product created', description: `“${payload.title}” is ${humanize(payload.status).toLowerCase()}.`, color: 'success', icon: 'i-lucide-check' })
    await navigateTo(isCustom.value ? '/admin/products/customizable' : '/admin/products')
  }

  return { form, saving, dirty, isCustom, disCountPrice, checklist, progress, save, scrollTo }
}
