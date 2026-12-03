// State + Save/Cancel behaviour shared by every page under /admin/settings.
// There is no settings API yet; save() simulates a request. Replace the TODO with a real $fetch.
export function useSettingsForm(initial, endpoint = '') {
  const toast = useToast()
  const original = structuredClone(initial)
  const form = reactive(structuredClone(initial))
  const saving = ref(false)
  const dirty = computed(() => JSON.stringify(form) !== JSON.stringify(original))

  async function save() {
    saving.value = true
    // TODO: await $fetch(endpoint, { method: 'PUT', body: form })
    await new Promise((resolve) => setTimeout(resolve, 500))
    Object.assign(original, structuredClone(toRaw(form)))
    saving.value = false
    toast.add({ title: 'Settings saved', description: 'Demo only — connect the settings API to persist.', color: 'success', icon: 'i-lucide-check' })
  }
  function reset() {
    Object.assign(form, structuredClone(original))
  }
  return { form, dirty, saving, save, reset }
}
