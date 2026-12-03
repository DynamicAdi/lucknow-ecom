<script setup>
/** AdminProductsFormBasics — title, slug, SKU, summary, description, tags. v-model = form from useProductForm(). */
const form = defineModel({ type: Object, required: true })
const slugify = (text) => text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
watch(() => form.value.title, (title, old) => {
  // keep the slug in sync until the admin edits it by hand
  if (!form.value.slug || form.value.slug === slugify(old ?? '')) form.value.slug = slugify(title)
})
</script>

<template>
  <AdminFormCard id="sec-basics" class="scroll-mt-4" title="Basic information" description="What customers see first on the product page.">
    <UFormField label="Title" required>
      <UInput v-model="form.title" placeholder="e.g. Lucknowi Chikankari Kurti — Ivory" class="w-full" />
    </UFormField>
    <div class="grid gap-4 sm:grid-cols-2">
      <UFormField label="URL slug" help="Used in the product link."><UInput v-model="form.slug" class="w-full" /></UFormField>
      <UFormField label="SKU" help="Your internal stock code."><UInput v-model="form.sku" placeholder="CK-KRT-001" class="w-full" /></UFormField>
    </div>
    <UFormField label="Short description" :help="`${form.shortDescription.length} / 160 · shown in search results and cards`">
      <UInput v-model="form.shortDescription" :maxlength="160" class="w-full" />
    </UFormField>
    <UFormField label="Description" required :help="`${form.description.length} characters · fabric, work, occasion, story of the piece`">
      <UTextarea v-model="form.description" :rows="7" class="w-full" />
    </UFormField>
    <UFormField label="Tags" help="Press Enter after each tag. Used for search and filters.">
      <UInputTags v-model="form.tags" placeholder="chikankari, kurti, cotton" class="w-full" />
    </UFormField>
  </AdminFormCard>
</template>
