<template>
  <div class="w-full h-screen p-8 py-6 flex justify-between gap-4">
    <slot name="image"></slot>
    <slot name="main"></slot>
  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap");
.font-display {
  font-family: "Fraunces", serif;
}
</style>