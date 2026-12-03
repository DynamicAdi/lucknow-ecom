<script setup>
const { form, dirty, saving, save, reset } = useSettingsForm({ title: 'Chikankari Co. — Handcrafted Lucknowi Chikankari', description: 'Shop chikankari kurtis, sarees and sets, made by artisans in Lucknow.', ogImage: '', sitemap: true, indexing: true })
</script>

<template>
  <AdminPageWrapper title="SEO settings" description="How your store appears in search results." width="wide">
    <AdminFormCard title="Homepage" description="Title and description shown on Google.">
      <UFormField label="Page title" :help="`${form.title.length} / 60 characters`"><UInput v-model="form.title" class="w-full" /></UFormField>
      <UFormField label="Meta description" :help="`${form.description.length} / 160 characters`"><UTextarea v-model="form.description" :rows="3" class="w-full" /></UFormField>
      <div class="rounded-lg border border-default bg-elevated/30 p-4">
        <p class="truncate text-sm text-info">{{ form.title || 'Page title' }}</p>
        <p class="text-xs text-success">yourstore.com</p>
        <p class="line-clamp-2 text-xs text-muted">{{ form.description || 'Meta description appears here.' }}</p>
      </div>
    </AdminFormCard>
    <AdminFormCard title="Social sharing"><UFormField label="Share image URL"><UInput v-model="form.ogImage" placeholder="https://…" class="w-full" /></UFormField></AdminFormCard>
    <AdminFormCard title="Crawling">
      <AdminFormToggleRow v-model="form.sitemap" label="Generate sitemap.xml" />
      <AdminFormToggleRow v-model="form.indexing" label="Allow search engines to index the store" />
    </AdminFormCard>
    <template #footer><AdminFormActions :dirty="dirty" :loading="saving" @save="save" @cancel="reset" /></template>
  </AdminPageWrapper>
</template>
