<template>
  <Base>
    <template #image>
      <Image />
    </template>

    <template #main>
      <CreateAccount />
    </template>
  </Base>
</template>

<script setup>
import Base from '~/components/auth/Base.vue'
import CreateAccount from '~/components/auth/createAccount.vue';
import Image from '~/components/auth/image.vue'
</script>