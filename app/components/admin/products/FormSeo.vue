<script setup>
/** AdminProductsFormSeo — search listing title/description with a live preview. */
const form = defineModel({ type: Object, required: true })
const previewTitle = computed(() => form.value.seoTitle || form.value.title || 'Product title')
const previewText = computed(() => form.value.seoDescription || form.value.shortDescription || 'Description appears here.')
</script>

<template>
  <AdminFormCard id="sec-seo" class="scroll-mt-4" title="Search listing (SEO)" description="How the product appears on Google.">
    <UFormField label="Page title" :help="`${form.seoTitle.length} / 60`"><UInput v-model="form.seoTitle" :maxlength="70" class="w-full" /></UFormField>
    <UFormField label="Meta description" :help="`${form.seoDescription.length} / 160`"><UTextarea v-model="form.seoDescription" :rows="3" :maxlength="170" class="w-full" /></UFormField>
    <div class="rounded-lg border border-default bg-elevated/30 p-4">
      <p class="truncate text-sm text-info">{{ previewTitle }}</p>
      <p class="truncate text-xs text-success">yourstore.com/products/{{ form.slug || 'product-slug' }}</p>
      <p class="line-clamp-2 text-xs text-muted">{{ previewText }}</p>
    </div>
  </AdminFormCard>
</template>
