<script setup>
// TODO: replace with useFetch('/api/storefront/navigation')
const toast = useToast()
const menu = useMockData('navigation')
const open = ref(false)
const confirmOpen = ref(false)
const target = ref(null) // { id, parentId } being edited / deleted
const form = reactive({ label: '', link: '', parentId: null })
const parents = computed(() => menu.value.map((m) => ({ label: m.label, value: m.id })))
const parentItems = computed(() => [{ label: 'Top level', value: '__top' }, ...parents.value])

function openAdd(parentId = null) { target.value = null; Object.assign(form, { label: '', link: '', parentId: parentId ?? '__top' }); open.value = true }
function openEditItem(item, parentId = null) { target.value = { id: item.id, parentId, edit: true }; Object.assign(form, { label: item.label, link: item.link, parentId: parentId ?? '__top' }); open.value = true }
function save() {
  if (!form.label.trim() || !form.link.trim()) return toast.add({ title: 'Please fill in the label and link', color: 'warning' })
  const item = { id: target.value?.id ?? newId('nv'), label: form.label.trim(), link: form.link.trim() }
  let list = JSON.parse(JSON.stringify(menu.value))
  const find = (id) => { for (const top of list) { if (top.id === id) return [top, null]; const c = top.children.find((x) => x.id === id); if (c) return [c, top] } return [null, null] }
  if (target.value?.edit) {
    const [existing, parent] = find(target.value.id)
    const kids = existing.children ?? []
    // remove from where it was, then re-insert under the chosen parent
    if (parent) parent.children = parent.children.filter((c) => c.id !== existing.id)
    else list = list.filter((t) => t.id !== existing.id)
    insert({ ...item, ...(form.parentId === '__top' ? { children: kids } : {}) })
  } else insert(form.parentId === '__top' ? { ...item, children: [] } : item)
  function insert(node) {
    if (form.parentId === '__top') list.push(node)
    else list.find((t) => t.id === form.parentId)?.children.push(node)
  }
  menu.value = list
  toast.add({ title: target.value?.edit ? 'Menu item updated' : 'Menu item added', color: 'success' })
  open.value = false
}
function askDelete(item, parentId = null) { target.value = { id: item.id, parentId, label: item.label }; confirmOpen.value = true }
function remove() {
  menu.value = target.value.parentId
    ? menu.value.map((t) => (t.id === target.value.parentId ? { ...t, children: t.children.filter((c) => c.id !== target.value.id) } : t))
    : menu.value.filter((t) => t.id !== target.value.id)
  toast.add({ title: 'Menu item deleted', color: 'success' })
  confirmOpen.value = false
}
function move(i, step) {
  const t = i + step
  if (t < 0 || t >= menu.value.length) return
  const list = [...menu.value]
  ;[list[i], list[t]] = [list[t], list[i]]
  menu.value = list
}
</script>

<template>
  <AdminPageWrapper title="Navigation menus" description="The links in your store's main menu." width="wide">
    <template #actions><UButton icon="i-lucide-plus" @click="openAdd()">Add menu item</UButton></template>
    <AdminPageSection title="Main menu" flush>
      <ul v-if="menu.length" class="divide-y divide-default">
        <li v-for="(item, i) in menu" :key="item.id" class="px-4 py-3 sm:px-5">
          <div class="flex items-center gap-2">
            <div class="min-w-0 flex-1"><p class="truncate text-sm font-medium text-highlighted">{{ item.label }}</p><p class="text-xs text-muted">{{ item.link }}</p></div>
            <UButton icon="i-lucide-arrow-up" color="neutral" variant="ghost" size="sm" :disabled="i === 0" aria-label="Move up" @click="move(i, -1)" />
            <UButton icon="i-lucide-arrow-down" color="neutral" variant="ghost" size="sm" :disabled="i === menu.length - 1" aria-label="Move down" @click="move(i, 1)" />
            <UButton size="sm" color="neutral" variant="ghost" icon="i-lucide-corner-down-right" aria-label="Add sub-link" @click="openAdd(item.id)" />
            <UButton icon="i-lucide-pencil" color="neutral" variant="ghost" size="sm" :aria-label="`Edit ${item.label}`" @click="openEditItem(item)" />
            <UButton icon="i-lucide-trash-2" color="error" variant="ghost" size="sm" :aria-label="`Delete ${item.label}`" @click="askDelete(item)" />
          </div>
          <ul v-if="item.children.length" class="ml-4 mt-2 space-y-1 border-l border-default pl-4">
            <li v-for="c in item.children" :key="c.id" class="flex items-center justify-between gap-3 py-1 text-sm">
              <span class="min-w-0 truncate text-default">{{ c.label }} <span class="text-xs text-muted">{{ c.link }}</span></span>
              <span class="flex">
                <UButton icon="i-lucide-pencil" color="neutral" variant="ghost" size="xs" :aria-label="`Edit ${c.label}`" @click="openEditItem(c, item.id)" />
                <UButton icon="i-lucide-trash-2" color="error" variant="ghost" size="xs" :aria-label="`Delete ${c.label}`" @click="askDelete(c, item.id)" />
              </span>
            </li>
          </ul>
        </li>
      </ul>
      <AdminFeedbackEmptyState v-else title="The menu is empty" icon="i-lucide-menu"><UButton @click="openAdd()">Add menu item</UButton></AdminFeedbackEmptyState>
    </AdminPageSection>

    <AdminFormModal v-model:open="open" :title="target?.edit ? 'Edit menu item' : 'Add menu item'" :submit-label="target?.edit ? 'Save changes' : 'Add item'" @submit="save">
      <UFormField label="Label" required><UInput v-model="form.label" placeholder="Women" class="w-full" autofocus /></UFormField>
      <UFormField label="Link" required><UInput v-model="form.link" placeholder="/women" class="w-full" /></UFormField>
      <UFormField label="Sits under"><USelect v-model="form.parentId" :items="parentItems.filter((p) => p.value !== target?.id)" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this menu item?" :description="`“${target?.label}” and any links under it will be removed.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
