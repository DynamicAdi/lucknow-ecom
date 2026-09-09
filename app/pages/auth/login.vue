<template>
  <Base>
    <template #image>
      <Image />
    </template>

    <template #main>
      <Login />
    </template>
  </Base>
</template>

<script setup>
import Base from '~/components/auth/Base.vue'
import Image from '~/components/auth/image.vue'
import Login from '~/components/auth/login.vue'
</script>