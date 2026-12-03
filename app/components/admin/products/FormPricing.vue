<script setup>
/** AdminProductsFormPricing — MRP, discount, selling price, cost, GST/HSN and an optional linked coupon. */
const form = defineModel({ type: Object, required: true })
defineProps({ sellingPrice: { type: Number, default: 0 } })

// Optional coupon link (products.couponId) — loaded from the real coupon API.
const { data: couponData } = useFetch('/api/coupon/coupon', { query: { limit: 100 }, lazy: true, default: () => ({ data: [] }) })
const couponItems = computed(() => (Array.isArray(couponData.value?.data) ? couponData.value.data : []).map((c) => ({ label: `${c.code} · ${c.discount}% off`, value: c.id })))
const gstItems = [0, 5, 12, 18].map((r) => ({ label: `${r}% GST`, value: r }))
const margin = computed(() => (form.value.costPrice && form.value.price ? Math.round(((sellingFor(form.value) - form.value.costPrice) / sellingFor(form.value)) * 100) : null))
const sellingFor = (f) => Math.round(f.price - (f.price * (f.discount || 0)) / 100)
</script>

<template>
  <AdminFormCard id="sec-pricing" class="scroll-mt-4" title="Pricing & tax" description="Selling price is calculated from the MRP and discount.">
    <div class="grid gap-4 sm:grid-cols-3">
      <UFormField label="MRP (₹)" required><UInputNumber v-model="form.price" :min="0" class="w-full" /></UFormField>
      <UFormField label="Discount (%)"><UInputNumber v-model="form.discount" :min="0" :max="100" class="w-full" /></UFormField>
      <UFormField label="Selling price"><UInput :model-value="formatCurrency(sellingPrice)" readonly class="w-full" /></UFormField>
    </div>
    <div class="grid gap-4 sm:grid-cols-3">
      <UFormField label="Cost price (₹)" :help="margin !== null ? `Margin ${margin}% · internal only` : 'Internal only — never shown to customers'">
        <UInputNumber v-model="form.costPrice" :min="0" class="w-full" />
      </UFormField>
      <UFormField label="GST rate"><USelect v-model="form.gstRate" :items="gstItems" class="w-full" /></UFormField>
      <UFormField label="HSN code"><UInput v-model="form.hsnCode" placeholder="6104" class="w-full" /></UFormField>
    </div>
    <UFormField label="Linked coupon" help="Optional. Offer a specific code on this product.">
      <USelect v-model="form.couponId" :items="couponItems" placeholder="No coupon" class="w-full sm:w-80" />
    </UFormField>
  </AdminFormCard>
</template>
