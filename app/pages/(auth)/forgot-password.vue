<script setup>
import { ref } from "vue";
import Login from "~/components/auth/login.vue";
import image from "~/assets/images/login.png"
import ForgetPassForm from "~/components/auth/forget-pass-form.vue";

const tilt = ref({ x: 0, y: 0 });

function handleMouseMove(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  const px = ((e.clientX - rect.left) / rect.width) * 100;
  const py = ((e.clientY - rect.top) / rect.height) * 100;
  spotlight.value = { x: px, y: py };
  tilt.value = {
    x: ((py - 50) / 50) * -4,
    y: ((px - 50) / 50) * 4,
  };
}
function resetTilt() {
  tilt.value = { x: 0, y: 0 };
}
</script>

<template>
  <div class="w-full h-screen p-8 py-6 flex justify-between gap-4">
    <div
      class="w-1/2 h-full rounded-xl overflow-hidden relative p-6"
      style="perspective: 1000px"
      @mousemove="handleMouseMove"
      @mouseleave="resetTilt"
    >
      <img
        alt="Showcase"
        :src="image"
        class="w-full h-full object-cover absolute inset-0 -z-10 transition-transform duration-300 ease-out rounded-xl"
        :style="{ transform: `scale(1.08) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }"
      />

      <!-- legibility gradient for the text below -->
      <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent pointer-events-none"></div>

      <div class="relative z-10 h-full flex flex-col justify-between">
        <div class="flex items-center gap-2.5">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M4 12c0-3 2-5 5-5s4 3 4 5-2 5-5 5-4-3-4-5z" stroke="white" stroke-width="1.6" />
            <path d="M20 12c0-3-2-5-5-5s-4 3-4 5 2 5 5 5 4-3 4-5z" stroke="#8FA0FF" stroke-width="1.6" />
          </svg>
          <span class="font-display text-xl text-white">Chikankari</span>
        </div>
        <div class="max-w-md">
          <h2 class="font-display text-[2.25rem] leading-[1.15] mb-3 text-white">
            Every thread,<br />in one place.
          </h2>
          <p class="text-sm leading-relaxed text-white/75 max-w-sm">
            Chikankari brings your team's conversations, files, and tasks into a single canvas.
          </p>
        </div>
      </div>
    </div>

    <ForgetPassForm />
  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap");
.font-display {
  font-family: "Fraunces", serif;
}
</style>