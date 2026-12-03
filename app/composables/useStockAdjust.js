// Applies a stock adjustment to a product and records it in the adjustments log (session store until an inventory API exists).
export function useStockAdjust() {
  const toast = useToast()
  const products = useMockData('products')
  const adjustments = useMockData('adjustments')

  function apply({ productId, mode, quantity, reason, note }) {
    const product = products.value.find((p) => p.id === productId)
    if (!product) return false
    const current = Number(product.stock) || 0
    const q = Number(quantity) || 0
    const next = mode === 'add' ? current + q : mode === 'remove' ? Math.max(0, current - q) : q
    products.value = products.value.map((p) => (p.id === productId ? { ...p, stock: next } : p))
    adjustments.value = [
      { id: newId('adj'), sku: product.sku, product: product.title, change: next - current, reason: note ? `${reason} — ${note}` : reason, by: 'Super Admin', createdAt: new Date().toISOString() },
      ...adjustments.value
    ]
    toast.add({ title: 'Stock updated', description: `${product.title}: ${current} → ${next}`, color: 'success', icon: 'i-lucide-check' })
    return true
  }
  return { apply }
}
