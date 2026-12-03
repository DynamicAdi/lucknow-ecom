<script setup>
const toast = useToast()
const { form, dirty, saving, save, reset } = useSettingsForm({ twoFactor: false, loginAlerts: true, sessionMinutes: 60, minLength: 10 })
const pw = reactive({ current: '', next: '', confirm: '' })
const pwValid = computed(() => pw.current && pw.next.length >= form.minLength && pw.next === pw.confirm)
function changePassword() {
  // TODO: PUT /api/user/user with { id, email, password } (the handler hashes it)
  toast.add({ title: 'Password updated', description: 'Demo only.', color: 'success' })
  Object.assign(pw, { current: '', next: '', confirm: '' })
}
</script>

<template>
  <AdminPageWrapper title="Security" description="Protect the admin area." width="wide">
    <AdminFormCard title="Change password">
      <UFormField label="Current password"><UInput v-model="pw.current" type="password" class="w-full" autocomplete="current-password" /></UFormField>
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="New password" :help="`At least ${form.minLength} characters`"><UInput v-model="pw.next" type="password" class="w-full" autocomplete="new-password" /></UFormField>
        <UFormField label="Confirm new password"><UInput v-model="pw.confirm" type="password" class="w-full" autocomplete="new-password" /></UFormField>
      </div>
      <template #footer><UButton :disabled="!pwValid" @click="changePassword">Update password</UButton></template>
    </AdminFormCard>
    <AdminFormCard title="Sign-in protection">
      <AdminFormToggleRow v-model="form.twoFactor" label="Two-factor authentication" description="Ask for a code from an authenticator app." />
      <AdminFormToggleRow v-model="form.loginAlerts" label="Email me about new sign-ins" />
    </AdminFormCard>
    <AdminFormCard title="Sessions & passwords">
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Sign out after (minutes)"><UInputNumber v-model="form.sessionMinutes" :min="5" class="w-full" /></UFormField>
        <UFormField label="Minimum password length"><UInputNumber v-model="form.minLength" :min="8" :max="64" class="w-full" /></UFormField>
      </div>
    </AdminFormCard>
    <template #footer><AdminFormActions :dirty="dirty" :loading="saving" @save="save" @cancel="reset" /></template>
  </AdminPageWrapper>
</template>
