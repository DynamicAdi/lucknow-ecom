<script setup>
import { ref } from "vue";
import Testimonials from "./testimonials.vue";

const showPassword = ref(false);
const rememberMe = ref(false);
const errorMessage = ref(false);

const email = ref("")
const pass = ref("")
const loading = ref(false);

const error = ref({
  error: false,
  message: ""
})


async function checkDetails() {
    try {
        await $fetch("/api/user/user", {
            method: "GET",
            query: {
                email: email.value
            }
        });

        // User exists
        return true;

    } catch (error) {

        if (error.statusCode === 404) {
            console.log(error.statusMessage); // User Not Found
            return false;
        }

        console.log("Something went wrong");
        return false;
    }
}

let emailTimeout = null;

function checkEmail() {
  clearTimeout(emailTimeout);

  emailTimeout = setTimeout(async () => {
    const success = await checkDetails();

    if (!success) {
      error.value = {
        error: true,
        message: "Email doesn't already exists",
      }
      return true;
    }
  }, 1000);
}

const {
  loggedIn,
  user,
  fetch: fetchSession
} = useUserSession()

async function handleLogin() {
  try {
    loading.value = true
    const {success} = await $fetch("/api/auth/login", {
      method: "POST",
      body: {
        email: email.value,
        pass: pass.value,
      },
    })


    if (success) {      
      await fetchSession()
      console.log(user);
      
      if (loggedIn.value) {
        await navigateTo("/")
      }
    }
    // Refresh client-side session
  } catch (error) {
    errorMessage.value =
      error?.data?.message ||
      "Unable to login. Please try again."
  }
  finally {
    loading.value = false
  }
}


</script>

<template>
  <div
    class="w-1/2 h-full flex flex-col items-center justify-center rounded-xl px-8 sm:px-14 lg:px-20 bg-[#fffcf5]"
    style="background-image: repeating-linear-gradient(45deg, rgba(166,132,46, 0.05) 0 1px, transparent 1px 40px), repeating-linear-gradient(-45deg, rgba(166,132,46, 0.05) 0 1px, transparent 1px 40px)"
  >
    <div class="w-full max-w-xl px-9 sm:px-10 py-10">
      <!-- brand mark -->
      <div class="flex items-center gap-2 mb-9">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M4 20v-7c0-5.5 3.5-9.5 8-9.5s8 4 8 9.5v7" stroke="#1C1A17" stroke-width="1.5" />
          <path d="M8 20v-6c0-3.3 1.8-5.8 4-5.8s4 2.5 4 5.8v6" stroke="#A6842E" stroke-width="1.5" />
        </svg>
        <span class="font-display text-lg tracking-tight text-[#1C1A17]">Chikankari</span>
      </div>

      <h1 class="font-display text-3xl mb-2 text-[#1C1A17] tracking-tight">Welcome back</h1>
      <p class="text-sm mb-8 text-[#8A8478]">Sign in to view your orders, saved pieces, and wishlist.</p>

      <form class="flex flex-col gap-5" @submit.prevent>
        <label class="flex flex-col gap-1.5">
          <span class="text-xs font-medium text-[#5B564C]">Email</span>
          <div class="relative group">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A19B8C" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 6-10 7L2 6" />
            </svg>
            <input
              type="email"
              v-model="email"
              @blur="checkEmail"
              placeholder="you@email.com"
              :class="error.error ? 'border-red-200 bg-red-50' : 'bg-white border-[#E4DFD1]'"
              class="h-12 backdrop-blur-sm  w-full rounded-lg border pl-10 pr-3.5 text-sm text-[#1C1A17] placeholder-[#B7AF9C] outline-none transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15"
            />
          </div>
              <p v-if="error.error" class="text-xs text-red-400 mt-1">{{ error.message }}</p>
        </label>

        <label class="flex flex-col gap-1.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-[#5B564C]">Password</span>
          </div>
              <div class="relative">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A19B8C" stroke-width="1.6"
                  stroke-linecap="round" stroke-linejoin="round"
                  class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>

                <input v-model="pass" :type="showPassword ? 'text' : 'password'" placeholder="••••••••"
                  class="h-12 w-full rounded-lg border border-[#E4DFD1] bg-white/70 pl-10 pr-12 text-sm text-[#1C1A17] placeholder-[#B7AF9C] outline-none backdrop-blur-sm transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15" />

                <button type="button" @click="showPassword = !showPassword"
                  class="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#A19B8C] transition-colors hover:text-[#5B564C]"
                  :aria-label="showPassword
                      ? 'Hide password'
                      : 'Show password'
                    ">
                  <svg v-if="showPassword" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 11s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                    <line x1="2" y1="2" x2="22" y2="22" />
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  </svg>

                  <svg v-else width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
        </label>

        <label class="flex items-center justify-between -mt-2 cursor-pointer select-none">
            <div class="flex items-center gap-2">
                <input type="checkbox" v-model="rememberMe" class="w-3.5 h-3.5 rounded accent-[#00573D]" />
                <span class="text-xs text-[#5B564C]">Keep me signed in on this device</span>
            </div>
            <NuxtLink href="/auth/forgot-password" class="text-xs text-[#00573D] hover:underline">Forgot password?</NuxtLink>
        </label>

              <p v-if="errorMessage" class="text-xs text-red-400 mt-1">{{ errorMessage }}</p>
      
<button
  type="submit"
  @click="handleLogin"
  :disabled="error.error || loading || !email  || !pass"
  class="disabled:opacity-50 group cursor-pointer relative mt-1 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-lg text-sm font-medium tracking-wide text-white
         transition-all duration-200
         shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-2px_4px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,87,61,0.15),0_4px_12px_rgba(0,87,61,0.18)]
         hover:-translate-y-px
         hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-2px_5px_rgba(0,0,0,0.15),0_2px_4px_rgba(0,87,61,0.2),0_8px_20px_rgba(0,87,61,0.25)]
         active:translate-y-0
         active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.18),0_1px_2px_rgba(0,87,61,0.15)]"
  style="background: linear-gradient(180deg, #087652 0%, #00573D 100%)"
>
  <span class="relative z-10">
    Sign in
  </span>

  <!-- Arrow icon -->
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>

  <!-- Subtle top highlight -->
  <span
    class="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20"
  />
</button>

        <p class="flex items-center justify-center gap-1.5 text-xs text-[#A19B8C] mt-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Your details are encrypted and secure
        </p>
      </form>

      <div class="flex items-center gap-3 my-7">
        <div class="h-px flex-1 bg-[#ECE4D3]"></div>
        <span class="text-xs text-[#A19B8C]">or continue with</span>
        <div class="h-px flex-1 bg-[#ECE4D3]"></div>
      </div>

      <div class="flex gap-3">
        <button type="button" class="flex-1 h-12 rounded-lg cursor-pointer bg-white border border-[#E4DFD1] flex items-center justify-center gap-2 text-sm text-[#1C1A17] hover:bg-[#FAF7F0] hover:border-[#D9D0B8] transition-colors">
          <svg width="16" height="16" viewBox="0 0 18 18">
            <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" />
            <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" />
            <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" />
            <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z" />
          </svg>
          <span class="hidden lg:inline">Google</span>
        </button>
        <button type="button" class="flex-1 h-12 rounded-lg cursor-pointer bg-white border border-[#E4DFD1] flex items-center justify-center gap-2 text-sm text-[#1C1A17] hover:bg-[#FAF7F0] hover:border-[#D9D0B8] transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2">
            <path d="M22 12a10 10 0 1 0-11.5 9.95v-7.04H7.9V12h2.6V9.8c0-2.57 1.53-4 3.87-4 1.12 0 2.3.2 2.3.2v2.5h-1.3c-1.28 0-1.68.8-1.68 1.62V12h2.86l-.46 2.91h-2.4v7.04A10 10 0 0 0 22 12z" />
          </svg>
          <span class="hidden lg:inline">Facebook</span>
        </button>
      </div>

      <p class="text-center text-sm mt-7 text-[#8A8478]">
        New to Chikankari? <LazyNuxtLink href="/auth/signup" class="font-semibold text-[#00573D] hover:underline">Create an account</LazyNuxtLink>
      </p>
    </div>

    <Testimonials />
  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap");
.font-display {
  font-family: "Fraunces", serif;
}
</style>