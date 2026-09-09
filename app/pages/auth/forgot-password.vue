<template>
  <Base>
    <template #image>
      <Image />
    </template>

    <template #main>
      <ForgetPassForm />
    </template>
  </Base>
</template>

<script setup>
import Base from '~/components/auth/Base.vue'
import ForgetPassForm from '~/components/auth/forget-pass-form.vue';
import Image from '~/components/auth/image.vue'
</script>