// Session-persistent placeholder data.
//
// Features with no API yet read their rows from here instead of importing app/data/* directly.
// Because it's built on useState(), anything you add / edit / delete in one page shows up in every other
// page (e.g. a new brand appears in the product form) until the browser is refreshed.
//
// When a real endpoint exists, replace the useMockData('<key>') call in that page with useFetch('/api/...').
import { products, brands, subCategories, attributes, collections } from '~/data/catalog'
import { orders, returns } from '~/data/orders'
import { adjustments } from '~/data/inventory'
import { automaticDiscounts, offers, campaigns, usageLimits } from '~/data/marketing'
import { banners, sections, deals, landingPages, navigation, contentPages } from '~/data/storefront'
import { customizationTemplates } from '~/data/customizable'

const SEEDS = {
  products, brands, subCategories, attributes, collections, orders, returns, adjustments,
  automaticDiscounts, offers, campaigns, usageLimits, banners, sections, deals, landingPages, navigation, contentPages,
  customizationTemplates
}

export const newId = (prefix = 'id') => `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
const clone = (value) => JSON.parse(JSON.stringify(value))

export function useMockData(key) {
  return useState(`mock:${key}`, () => clone(SEEDS[key] ?? []))
}

/**
 * CRUD with a modal, for a mock collection.
 *
 *   const crud = useMockCrud('brands', () => ({ name: '', origin: '', status: 'ACTIVE' }), { label: 'Brand', required: ['name'] })
 *   crud.items            the rows (ref)
 *   crud.form             reactive form state bound to the modal fields
 *   crud.openCreate()     open empty modal         crud.openEdit(row)   open filled modal
 *   crud.save()           validate + create/update crud.duplicate(row)  copy a row
 *   crud.askDelete(row)   open the confirm dialog  crud.remove()        delete after confirm
 */
export function useMockCrud(key, blank, { label = 'Item', required = [], prepend = true } = {}) {
  const toast = useToast()
  const items = useMockData(key)
  const open = ref(false)
  const editingId = ref(null)
  const form = reactive(blank())
  const isEdit = computed(() => !!editingId.value)

  const reset = (values = {}) => {
    for (const k of Object.keys(form)) delete form[k]
    Object.assign(form, blank(), values)
  }
  function openCreate(defaults = {}) {
    reset(defaults)
    editingId.value = null
    open.value = true
  }
  function openEdit(row) {
    reset(clone(row))
    editingId.value = row.id
    open.value = true
  }
  const isEmpty = (v) => v === '' || v === null || v === undefined || (Array.isArray(v) && !v.length)

  function save() {
    const missing = required.filter((k) => isEmpty(form[k]))
    if (missing.length) {
      toast.add({ title: `Please fill in: ${missing.map((k) => humanize(k.replace(/([A-Z])/g, ' $1'))).join(', ')}`, color: 'warning', icon: 'i-lucide-circle-alert' })
      return false
    }
    const data = clone(form)
    if (editingId.value) {
      items.value = items.value.map((r) => (r.id === editingId.value ? { ...r, ...data, id: r.id } : r))
    } else {
      const row = { ...data, id: newId(key) }
      items.value = prepend ? [row, ...items.value] : [...items.value, row]
    }
    toast.add({ title: `${label} ${isEdit.value ? 'updated' : 'created'}`, color: 'success', icon: 'i-lucide-check' })
    open.value = false
    return true
  }

  function duplicate(row) {
    const copy = { ...clone(row), id: newId(key) }
    for (const field of ['name', 'title', 'code']) if (copy[field]) { copy[field] = `${copy[field]} (copy)`; break }
    items.value = [copy, ...items.value]
    toast.add({ title: `${label} duplicated`, color: 'success' })
  }

  const toDelete = ref(null)
  const confirmOpen = computed({ get: () => !!toDelete.value, set: (v) => { if (!v) toDelete.value = null } })
  const askDelete = (row) => (toDelete.value = row)
  function remove() {
    items.value = items.value.filter((r) => r.id !== toDelete.value.id)
    toast.add({ title: `${label} deleted`, color: 'success' })
    toDelete.value = null
  }
  const patch = (id, changes) => (items.value = items.value.map((r) => (r.id === id ? { ...r, ...changes } : r)))

  return { items, open, form, isEdit, openCreate, openEdit, save, duplicate, toDelete, confirmOpen, askDelete, remove, patch }
}
