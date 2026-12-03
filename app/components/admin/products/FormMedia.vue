<script setup>
/** AdminProductsFormMedia — images (first one is the cover), video and size chart. */
const form = defineModel({ type: Object, required: true })
const imageUrl = ref('')
function addImage() {
  const url = imageUrl.value.trim()
  if (url && !form.value.images.includes(url)) form.value.images.push(url)
  imageUrl.value = ''
}
const makeCover = (i) => form.value.images.unshift(...form.value.images.splice(i, 1))
</script>

<template>
  <AdminFormCard id="sec-media" class="scroll-mt-4" title="Media" description="The first image is the cover. Add 4–6 for the best results.">
    <UFormField label="Images" help="Paste an image URL. File upload needs an upload endpoint.">
      <div class="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
        <div v-for="(src, i) in form.images" :key="src + i" class="group relative aspect-square overflow-hidden rounded-lg border border-default">
          <img :src="src" alt="" class="size-full object-cover" />
          <span v-if="i === 0" class="absolute left-1 top-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-medium text-inverted">Cover</span>
          <div class="absolute inset-x-1 bottom-1 hidden justify-between gap-1 group-hover:flex">
            <UButton v-if="i !== 0" size="xs" color="neutral" variant="solid" @click="makeCover(i)">Make cover</UButton>
            <UButton class="ml-auto" size="xs" color="error" icon="i-lucide-x" aria-label="Remove image" @click="form.images.splice(i, 1)" />
          </div>
        </div>
        <div class="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-accented text-muted">
          <UIcon name="i-lucide-image-plus" class="size-6" />
          <span class="text-xs">{{ form.images.length ? 'Add more' : 'No images' }}</span>
        </div>
      </div>
      <div class="mt-3 flex gap-2">
        <UInput v-model="imageUrl" placeholder="https://…" class="flex-1" @keydown.enter.prevent="addImage" />
        <UButton color="neutral" variant="outline" @click="addImage">Add</UButton>
      </div>
    </UFormField>
    <div class="grid gap-4 sm:grid-cols-2">
      <UFormField label="Video URL" help="YouTube / Vimeo / MP4"><UInput v-model="form.videoUrl" placeholder="https://…" class="w-full" /></UFormField>
      <UFormField label="Size chart image URL"><UInput v-model="form.sizeChart" placeholder="https://…" class="w-full" /></UFormField>
    </div>
  </AdminFormCard>
</template>
