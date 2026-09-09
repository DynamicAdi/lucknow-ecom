<script setup lang="ts">
const step = ref(1)

const email = ref('')
const otp = ref(['', '', '', '', '', ''])

const newPassword = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)

const passwordRequirements = computed(() => ({
  length: newPassword.value.length >= 8,
  uppercase: /[A-Z]/.test(newPassword.value),
  number: /[0-9]/.test(newPassword.value),
}))

const nextStep = () => {
  if (step.value < 3) {
    step.value++
  }
}

const previousStep = () => {
  if (step.value > 1) {
    step.value--
  }
}

const handleBack = () => {
  if (step.value === 1) {
    // UI only
    navigateTo('/auth/login')
    return
  }

  previousStep()
}

const handleOtpInput = (index: number, event: Event) => {
  const input = event.target as HTMLInputElement

  otp.value[index] = input.value.replace(/\D/g, '').slice(-1)

  if (otp.value[index] && index < 5) {
    const next = document.querySelector(
      `[data-otp="${index + 1}"]`
    ) as HTMLInputElement

    next?.focus()
  }
}

const handleOtpKeydown = (
  index: number,
  event: KeyboardEvent
) => {
  if (
    event.key === 'Backspace' &&
    !otp.value[index] &&
    index > 0
  ) {
    const previous = document.querySelector(
      `[data-otp="${index - 1}"]`
    ) as HTMLInputElement

    previous?.focus()
  }
}

const resetPassword = () => {
  // UI only
  console.log('Reset password')
}
</script>

<template>
  <main
    class="min-h-screen w-1/2 bg-[#fffcf5] px-5 py-8 text-[#1C1A17]"
    style="
      background-image:
        repeating-linear-gradient(
          45deg,
          rgba(166,132,46,0.035) 0 1px,
          transparent 1px 40px
        ),
        repeating-linear-gradient(
          -45deg,
          rgba(166,132,46,0.035) 0 1px,
          transparent 1px 40px
        );
    "
  >
    <div
      class="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-xl items-center"
    >
      <div class="w-full px-4 py-8 sm:px-8 sm:py-10">

        <!-- Back -->
        <button
          type="button"
          @click="handleBack"
          class="group mb-8 flex cursor-pointer items-center gap-2 text-xs font-medium text-[#8A8478] transition-colors hover:text-[#00573D]"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="transition-transform duration-200 group-hover:-translate-x-0.5"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>

          <span>
            {{ step === 1 ? 'Back to sign in' : 'Back' }}
          </span>
        </button>

        <!-- Brand -->
        <div class="mb-8 flex items-center gap-2">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M4 20v-7c0-5.5 3.5-9.5 8-9.5s8 4 8 9.5v7"
              stroke="#1C1A17"
              stroke-width="1.5"
            />

            <path
              d="M8 20v-6c0-3.3 1.8-5.8 4-5.8s4 2.5 4 5.8v6"
              stroke="#A6842E"
              stroke-width="1.5"
            />
          </svg>

          <span
            class="font-display text-lg tracking-tight text-[#1C1A17]"
          >
            Chikankari
          </span>
        </div>

        <!-- Step indicator -->
        <div class="mb-9 flex items-center">
          <template v-for="item in 3" :key="item">
            <div class="flex items-center">
              <div
                class="flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-medium transition-all duration-300"
                :class="
                  step >= item
                    ? 'border-[#00573D] bg-[#00573D] text-white'
                    : 'border-[#E4DFD1] bg-white text-[#A19B8C]'
                "
              >
                <svg
                  v-if="step > item"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>

                <span v-else>
                  {{ item }}
                </span>
              </div>

              <div
                v-if="item < 3"
                class="mx-2 h-px w-10 sm:w-16"
                :class="
                  step > item
                    ? 'bg-[#00573D]'
                    : 'bg-[#ECE4D3]'
                "
              />
            </div>
          </template>
        </div>

        <!-- ================================= -->
        <!-- STEP 1 — EMAIL                    -->
        <!-- ================================= -->

        <div
          v-if="step === 1"
          key="email"
          class="animate-[fadeIn_220ms_ease-out]"
        >
          <p
            class="mb-2 text-[10px] font-medium tracking-[0.18em] text-[#00573D]"
          >
            ACCOUNT RECOVERY
          </p>

          <h1
            class="font-display text-3xl tracking-tight text-[#1C1A17] sm:text-4xl"
          >
            Forgot your password?
          </h1>

          <p
            class="mb-8 mt-2 max-w-md text-sm leading-6 text-[#8A8478]"
          >
            Enter your email address and we'll send you a
            verification code to continue.
          </p>

          <form
            class="flex flex-col gap-5"
            @submit.prevent="nextStep"
          >
            <!-- Email -->
            <label class="flex flex-col gap-1.5">
              <span
                class="text-xs font-medium text-[#5B564C]"
              >
                Email
              </span>

              <div class="relative">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A19B8C"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="absolute left-3.5 top-1/2 -translate-y-1/2"
                >
                  <rect
                    x="2"
                    y="4"
                    width="20"
                    height="16"
                    rx="2"
                  />
                  <path d="m22 6-10 7L2 6" />
                </svg>

                <input
                  v-model="email"
                  type="email"
                  placeholder="you@email.com"
                  class="h-12 w-full rounded-lg border border-[#E4DFD1] bg-white/70 pl-4 pr-3.5 text-sm text-[#1C1A17] placeholder-[#B7AF9C] outline-none backdrop-blur-sm transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15"
                />
              </div>
            </label>

            <!-- CTA -->
            <button
              type="submit"
              class="group relative mt-1 flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg text-sm font-medium tracking-wide text-white transition-all duration-200 hover:-translate-y-px"
              style="
                background: linear-gradient(
                  180deg,
                  #087652 0%,
                  #00573D 100%
                );
                box-shadow:
                  inset 0 1px 0 rgba(255,255,255,0.16),
                  inset 0 -2px 4px rgba(0,0,0,0.12),
                  0 1px 2px rgba(0,87,61,0.15),
                  0 4px 12px rgba(0,87,61,0.18);
              "
            >
              <span class="relative z-10">
                Send verification code
              </span>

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
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>

              <span
                class="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20"
              />
            </button>
          </form>

          <p
            class="mt-5 flex items-center justify-center gap-1.5 text-xs text-[#A19B8C]"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect
                x="3"
                y="11"
                width="18"
                height="11"
                rx="2"
              />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>

            Your details are encrypted and secure
          </p>
        </div>

        <!-- ================================= -->
        <!-- STEP 2 — OTP                      -->
        <!-- ================================= -->

        <div
          v-else-if="step === 2"
          key="otp"
          class="animate-[fadeIn_220ms_ease-out]"
        >
          <p
            class="mb-2 text-[10px] font-medium tracking-[0.18em] text-[#00573D]"
          >
            VERIFICATION
          </p>

          <h1
            class="font-display text-3xl tracking-tight text-[#1C1A17] sm:text-4xl"
          >
            Enter verification code
          </h1>

          <p
            class="mb-8 mt-2 max-w-md text-sm leading-6 text-[#8A8478]"
          >
            We sent a six-digit verification code to
            <span class="font-medium text-[#5B564C]">
              {{ email || 'your email' }}
            </span>
          </p>

          <!-- OTP -->
          <div class="flex gap-2 sm:gap-3">
            <input
              v-for="(_, index) in 6"
              :key="index"
              :data-otp="index"
              :value="otp[index]"
              maxlength="1"
              inputmode="numeric"
              autocomplete="one-time-code"
              class="h-12 min-w-0 flex-1 rounded-lg border border-[#E4DFD1] bg-white text-center text-lg font-medium text-[#1C1A17] outline-none transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15 sm:h-16 sm:text-xl"
              @input="handleOtpInput(index, $event)"
              @keydown="handleOtpKeydown(index, $event)"
            />
          </div>

          <!-- Resend -->
          <p
            class="mt-5 text-center text-xs text-[#A19B8C]"
          >
            Didn't receive the code?

            <button
              type="button"
              class="ml-1 cursor-pointer font-medium text-[#00573D] hover:underline"
            >
              Resend code
            </button>
          </p>

          <!-- CTA -->
          <button
            type="button"
            @click="nextStep"
            class="group relative mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg text-sm font-medium tracking-wide text-white transition-all duration-200 hover:-translate-y-px"
            style="
              background: linear-gradient(
                180deg,
                #087652 0%,
                #00573D 100%
              );
              box-shadow:
                inset 0 1px 0 rgba(255,255,255,0.16),
                inset 0 -2px 4px rgba(0,0,0,0.12),
                0 1px 2px rgba(0,87,61,0.15),
                0 4px 12px rgba(0,87,61,0.18);
            "
          >
            Verify code

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </button>

          <button
            type="button"
            @click="step = 1"
            class="mt-2 h-12 w-full cursor-pointer rounded-lg border border-[#E4DFD1] bg-white text-xs font-medium text-[#5B564C] transition-colors hover:border-[#D9D0B8] hover:bg-[#FAF7F0]"
          >
            Change email
          </button>
        </div>

        <!-- ================================= -->
        <!-- STEP 3 — NEW PASSWORD              -->
        <!-- ================================= -->

        <div
          v-else
          key="password"
          class="animate-[fadeIn_220ms_ease-out]"
        >
          <p
            class="mb-2 text-[10px] font-medium tracking-[0.18em] text-[#00573D]"
          >
            NEW PASSWORD
          </p>

          <h1
            class="font-display text-3xl tracking-tight text-[#1C1A17] sm:text-4xl"
          >
            Create a new password
          </h1>

          <p
            class="mb-8 mt-2 max-w-md text-sm leading-6 text-[#8A8478]"
          >
            Choose a strong password that you haven't used
            before.
          </p>

          <form
            class="flex flex-col gap-5"
            @submit.prevent="resetPassword"
          >
            <!-- New password -->
            <label class="flex flex-col gap-1.5">
              <span
                class="text-xs font-medium text-[#5B564C]"
              >
                New password
              </span>

              <div class="relative">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A19B8C"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2"
                >
                  <rect
                    x="3"
                    y="11"
                    width="18"
                    height="11"
                    rx="2"
                  />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>

                <input
                  v-model="newPassword"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="••••••••"
                  class="h-12 w-full rounded-lg border border-[#E4DFD1] bg-white/70 pl-10 pr-12 text-sm text-[#1C1A17] placeholder-[#B7AF9C] outline-none backdrop-blur-sm transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15"
                />

                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#A19B8C] transition-colors hover:text-[#5B564C]"
                  :aria-label="
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  "
                >
                  <svg
                    v-if="showPassword"
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M9.9 4.24A10.94 10.94 0 0 1 12 4c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"
                    />
                    <path
                      d="M6.61 6.61A13.526 13.526 0 0 0 2 11s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"
                    />
                    <line
                      x1="2"
                      y1="2"
                      x2="22"
                      y2="22"
                    />
                    <path
                      d="M9.88 9.88a3 3 0 1 0 4.24 4.24"
                    />
                  </svg>

                  <svg
                    v-else
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                    />
                  </svg>
                </button>
              </div>
            </label>

            <!-- Confirm password -->
            <label class="flex flex-col gap-1.5">
              <span
                class="text-xs font-medium text-[#5B564C]"
              >
                Confirm new password
              </span>

              <div class="relative">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A19B8C"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2"
                >
                  <rect
                    x="3"
                    y="11"
                    width="18"
                    height="11"
                    rx="2"
                  />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>

                <input
                  v-model="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  class="h-12 w-full rounded-lg border border-[#E4DFD1] bg-white/70 pl-10 pr-3.5 text-sm text-[#1C1A17] placeholder-[#B7AF9C] outline-none backdrop-blur-sm transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15"
                />
              </div>
            </label>

            <!-- Password requirements -->
            <div
              class=""
            >
              <p
                class="mb-2 text-[11px] font-medium text-[#5B564C]"
              >
                Password requirements
              </p>

              <div
                class="flex items-center gap-2 py-1 text-xs"
                :class="
                  passwordRequirements.length
                    ? 'text-[#00573D]'
                    : 'text-[#A19B8C]'
                "
              >
                <span
                  class="flex h-4 w-4 items-center justify-center rounded-full"
                  :class="
                    passwordRequirements.length
                      ? 'bg-[#00573D] text-white'
                      : 'border border-[#D9D0B8] text-transparent'
                  "
                >
                  ✓
                </span>

                At least 8 characters
              </div>

              <div
                class="flex items-center gap-2 py-1 text-xs"
                :class="
                  passwordRequirements.uppercase
                    ? 'text-[#00573D]'
                    : 'text-[#A19B8C]'
                "
              >
                <span
                  class="flex h-4 w-4 items-center justify-center rounded-full"
                  :class="
                    passwordRequirements.uppercase
                      ? 'bg-[#00573D] text-white'
                      : 'border border-[#D9D0B8] text-transparent'
                  "
                >
                  ✓
                </span>

                One uppercase letter
              </div>

              <div
                class="flex items-center gap-2 py-1 text-xs"
                :class="
                  passwordRequirements.number
                    ? 'text-[#00573D]'
                    : 'text-[#A19B8C]'
                "
              >
                <span
                  class="flex h-4 w-4 items-center justify-center rounded-full"
                  :class="
                    passwordRequirements.number
                      ? 'bg-[#00573D] text-white'
                      : 'border border-[#D9D0B8] text-transparent'
                  "
                >
                  ✓
                </span>

                One number
              </div>
            </div>

            <!-- CTA -->
            <button
              type="submit"
              class="group relative mt-1 flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg text-sm font-medium tracking-wide text-white transition-all duration-200 hover:-translate-y-px"
              style="
                background: linear-gradient(
                  180deg,
                  #087652 0%,
                  #00573D 100%
                );
                box-shadow:
                  inset 0 1px 0 rgba(255,255,255,0.16),
                  inset 0 -2px 4px rgba(0,0,0,0.12),
                  0 1px 2px rgba(0,87,61,0.15),
                  0 4px 12px rgba(0,87,61,0.18);
              "
            >
              Reset password

              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>

              <span
                class="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20"
              />
            </button>
          </form>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
@import url(
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap"
);

.font-display {
  font-family: "Fraunces", serif;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>