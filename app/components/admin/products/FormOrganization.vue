<script setup>
/** AdminProductsFormOrganization — status, type, category, subcategory, brand, featured. Built for the #aside slot. */
defineProps({ lockType: { type: Boolean, default: false } })
const form = defineModel({ type: Object, required: true })
const categories = useCategoryOptions()
const subCategories = useMockData('subCategories')
const brands = useMockData('brands')

const subItems = computed(() => subCategories.value.filter((s) => !form.value.category || s.parent === form.value.category).map((s) => s.name))
watch(() => form.value.category, () => { if (form.value.subCategory && !subItems.value.includes(form.value.subCategory)) form.value.subCategory = null })

const statusItems = [{ label: 'Active — visible on store', value: 'ACTIVE' }, { label: 'Draft — hidden', value: 'DRAFT' }, { label: 'Archived — hidden', value: 'ARCHIVED' }]
const typeItems = [{ label: 'Ready-made', value: 'READYMADE' }, { label: 'Customisable (made to order)', value: 'CUSTOM' }]
</script>

<template>
  <AdminFormCard id="sec-organization" class="scroll-mt-4" title="Organisation" stacked>
    <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
    <UFormField label="Product type">
      <USelect v-model="form.type" :items="typeItems" :disabled="lockType" class="w-full" />
      <template v-if="form.type === 'CUSTOM' && !lockType" #help>
        Customers choose design, colour, text and more. <NuxtLink class="text-primary hover:underline" to="/admin/products/customizable/new">Use the customisable builder →</NuxtLink>
      </template>
    </UFormField>
    <UFormField label="Category" required><USelect v-model="form.category" :items="categories" placeholder="Choose category" class="w-full" /></UFormField>
    <UFormField label="Subcategory"><USelect v-model="form.subCategory" :items="subItems" placeholder="None" class="w-full" /></UFormField>
    <UFormField label="Brand"><USelect v-model="form.brand" :items="brands.map((b) => b.name)" placeholder="Choose brand" class="w-full" /></UFormField>
    <AdminFormToggleRow v-model="form.featured" label="Featured" description="Show on the storefront homepage." />
  </AdminFormCard>
</template>
