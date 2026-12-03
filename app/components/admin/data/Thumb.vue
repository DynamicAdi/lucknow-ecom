<script setup>
/** AdminDataThumb — image thumbnail with an initials fallback. Props: src · name · size (px) · rounded ('lg' | 'full') */
const props = defineProps({
  src: { type: String, default: '' },
  name: { type: String, default: '' },
  size: { type: Number, default: 40 },
  rounded: { type: String, default: 'lg' }
})
const style = computed(() => ({ width: `${props.size}px`, height: `${props.size}px`, fontSize: `${Math.max(10, props.size / 3)}px` }))
</script>

<template>
  <img v-if="src" :src="src" :alt="name" :style="style" :class="['shrink-0 object-cover', rounded === 'full' ? 'rounded-full' : 'rounded-lg']" />
  <span
    v-else
    :style="style"
    :class="['flex shrink-0 items-center justify-center bg-primary/10 font-semibold text-primary', rounded === 'full' ? 'rounded-full' : 'rounded-lg']"
  >{{ initials(name) }}</span>
</template>
