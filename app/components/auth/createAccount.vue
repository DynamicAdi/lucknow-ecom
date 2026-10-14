<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from "vue";
import Testimonials from "./testimonials.vue";

/* ---------- step control ---------- */
const step = ref(1); // 1 = details + role, 2 = otp, 3 = password
const loading = ref(false);


/* ---------- step 1: basic details + role ---------- */
const accountType = ref("CUSTOMER");
const otpToVerify = ref("");
const form = ref({
    name: "",
    username: "",
    email: "",
    phone: "",
});

const detailsError = ref("");

const validateError = ref({
    error: false,
    message: "",
    type: ""
});

function validateDetails() {
    detailsError.value = "";
    if (!form.value.name.trim() || !form.value.username.trim() || !form.value.email.trim()) {
        detailsError.value = "Fill in your name, username, and email to continue.";
        return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.value.email)) {
        detailsError.value = "Enter a valid email address.";
        return false;
    }
    return true;
}


async function checkDetails(param) {
    if (!form.value[param]) return false;

    validateError.value = {
        error: false,
        message: "",
        type: ""
    }

    const { success } = await $fetch("/api/user/user", {
        method: "GET",
        params: {
            [param]: form.value[param],
        }
    });
    return success;
}

let emailTimeout = null;
let usernameTimeout = null;

function checkEmail() {
    clearTimeout(emailTimeout);

    emailTimeout = setTimeout(async () => {
        const success = await checkDetails("email");

        if (success) {
            validateError.value = {
                error: true,
                message: "Email already exists",
                type: "email"
            }
            return true;
        }
    }, 1000);
}


function checkUsername() {
    clearTimeout(usernameTimeout);

    usernameTimeout = setTimeout(async () => {
        const success = await checkDetails("username");

        if (success) {
            validateError.value = {
                error: true,
                message: "Username already exists",
                type: "username"
            }
            return true;
        }
    }, 1000);
}



async function SendOtp() {
    loading.value = true
    const { otp } = await $fetch("/email", {
        method: "POST",
        body: {
            why: "OTP",
            email: form.value.email,
            name: form.value.name
        }
    })
    otpToVerify.value = otp;
    loading.value = false
    return {
        success: true
    };
}

async function goToOtp() {
    if (!validateDetails()) return;
    const { success } = await SendOtp();
    if (!success) return;
    step.value = 2;
    startResendTimer();
    nextTick(() => otpInputs.value[0]?.focus());
}

/* ---------- step 2: otp ---------- */
const otpDigits = ref(["", "", "", "", "", ""]);
const otpInputs = ref([]);
const isVerifying = ref(false);
const otpError = ref("");

const maskedEmail = computed(() => {
    const [user, domain] = form.value.email.split("@");
    if (!user || !domain) return form.value.email;
    const visible = user.slice(0, 2);
    return `${visible}${"•".repeat(Math.max(user.length - 2, 1))}@${domain}`;
});

const otpComplete = computed(() => otpDigits.value.every((d) => d !== ""));

function onOtpInput(i, e) {
    const val = e.target.value.replace(/\D/g, "").slice(-1);
    otpDigits.value[i] = val;
    otpError.value = "";
    if (val && i < 5) otpInputs.value[i + 1]?.focus();
}

function onOtpKeydown(i, e) {
    if (e.key === "Backspace" && !otpDigits.value[i] && i > 0) {
        otpInputs.value[i - 1]?.focus();
    }
}

function onOtpPaste(e) {
    const pasted = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    pasted.split("").forEach((d, i) => (otpDigits.value[i] = d));
    nextTick(() => otpInputs.value[Math.min(pasted.length, 6) - 1]?.focus());
}

const resendSeconds = ref(30);
let resendHandle = null;

function startResendTimer() {
    resendSeconds.value = 30;
    clearInterval(resendHandle);
    resendHandle = setInterval(() => {
        if (resendSeconds.value > 0) resendSeconds.value -= 1;
        else clearInterval(resendHandle);
    }, 1000);
}

function resendOtp() {
    if (resendSeconds.value > 0) return;
    otpDigits.value = ["", "", "", "", "", ""];
    const { success } = SendOtp();
    if (!success) return;
    startResendTimer();
    loading.value = false
    nextTick(() => otpInputs.value[0]?.focus());

}

async function verifyOtp() {
    if (!otpComplete.value || isVerifying.value) return;
    isVerifying.value = true;
    otpError.value = "";
    try {
        if (otpDigits.value.join("") === otpToVerify.value) {
            await new Promise((resolve) => setTimeout(resolve, 500));
            clearInterval(resendHandle);
            step.value = 3;
        }
    } catch {
        otpError.value = "That code didn't work. Check it and try again.";
    } finally {
        isVerifying.value = false;
    }
}

function backToDetails() {
    clearInterval(resendHandle);
    step.value = 1;
}

/* ---------- step 3: password ---------- */
const password = ref("");
const confirmPassword = ref("");
const showPassword = ref(false);
const showConfirmPassword = ref(false);
const agreeToTerms = ref(false);

const passwordLongEnough = computed(() => password.value.length >= 8);
const passwordsMatch = computed(() => !confirmPassword.value || password.value === confirmPassword.value);
const canSubmit = computed(
    () => passwordLongEnough.value && password.value === confirmPassword.value && agreeToTerms.value
);


async function submit() {
    if (!canSubmit.value) return;

    loading.value = true;

    try {
        const { success, data } = await $fetch("/api/user/user", {
            method: "POST",
            body: {
                name: form.value.name,
                username: form.value.username,
                email: form.value.email,
                phone: form.value.phone,
                role: accountType.value,
                password: password.value
            }
        });

        if (!success) {
            console.log(data);
            alert(data?.message || "Something went wrong. Please try again.");
            return;
        }

        // Success
        console.log("User created successfully");

    } catch (error) {
        console.error("Signup error:", error);

        alert("Something went wrong. Please try again.");

    } finally {
        // This ALWAYS runs
        loading.value = false;
    }
}
onUnmounted(() => clearInterval(resendHandle));

/* ---------- decorative stat widget (unchanged) ---------- */
const stats = [
    { value: 15000, decimals: 0, suffix: "+", label: "customers across India and abroad" },
    { value: 4.9, decimals: 1, suffix: "", label: "average rating from customers" },
    { value: 92, decimals: 0, suffix: "%", label: "of pieces hand-embroidered to order" },
];


const index = ref(0);
const displayValue = ref(0);


function animateTo(target, decimals) {
    const from = displayValue.value;
    const start = performance.now();
    const duration = 650;
    function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        displayValue.value = +(from + (target - from) * eased).toFixed(decimals);
        if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}


watch(index, (i) => animateTo(stats[i].value, stats[i].decimals));

onMounted(() => {
    nextTick(() => animateTo(stats[0].value, stats[0].decimals));
});
</script>

<template>
    <div class="w-1/2 h-full flex flex-col items-center justify-center rounded-xl px-8 sm:px-14 lg:px-20 bg-[#fffcf5]"
        style="background-image: repeating-linear-gradient(45deg, rgba(166,132,46, 0.05) 0 1px, transparent 1px 40px), repeating-linear-gradient(-45deg, rgba(166,132,46, 0.05) 0 1px, transparent 1px 40px)">
        <div class="w-full max-w-xl px-9 sm:px-10 py-10">
            <!-- brand mark -->
            <div class="flex items-center gap-2 mb-8">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M4 20v-7c0-5.5 3.5-9.5 8-9.5s8 4 8 9.5v7" stroke="#1C1A17" stroke-width="1.5" />
                    <path d="M8 20v-6c0-3.3 1.8-5.8 4-5.8s4 2.5 4 5.8v6" stroke="#A6842E" stroke-width="1.5" />
                </svg>
                <span class="font-display text-lg tracking-tight text-[#1C1A17]">Chikankari</span>
            </div>

            <!-- step progress -->
            <div class="flex items-center gap-2 mb-7">
                <div v-for="n in 3" :key="n" class="h-1 flex-1 rounded-full transition-colors duration-300"
                    :class="n <= step ? 'bg-[#00573D]' : 'bg-[#ECE4D3]'" />
            </div>

            <Transition name="step" mode="out-in">
                <!-- ================= STEP 1 — DETAILS + ROLE ================= -->
                <div v-if="step === 1" key="details">
                    <h1 class="font-display text-3xl mb-2 text-[#1C1A17] tracking-tight">Create your account</h1>
                    <p class="text-sm mb-6 text-[#8A8478]">Join to track orders, save pieces, and build your wishlist.
                    </p>

                    <form class="flex flex-col gap-5" @submit.prevent="goToOtp">
                        <div class="flex gap-4">
                            <label class="flex flex-col gap-1.5 flex-1">
                                <span class="text-xs font-medium text-[#5B564C]">Full name</span>
                                <div class="relative group">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A19B8C"
                                        stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
                                        class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                    <input v-model="form.name" type="text" placeholder="Aisha Khan"
                                        class="h-12 backdrop-blur-sm w-full rounded-lg bg-white border border-[#E4DFD1] pl-10 pr-3.5 text-sm text-[#1C1A17] placeholder-[#B7AF9C] outline-none transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15" />
                                </div>
                            </label>

                            <label class="flex flex-col gap-1.5 flex-1">
                                <span class="text-xs font-medium text-[#5B564C]">Username</span>
                                <div class="relative group">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A19B8C"
                                        stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
                                        class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M22 8v6M19 11h6" />
                                    </svg>
                                    <input v-model="form.username" v-on:blur="checkUsername" type="text"
                                        :class="validateError.type === 'username' && validateError.error ? 'bg-red-50 border-red-400': 'bg-white border-[#E4DFD1]'"
                                        placeholder="aisha.k"
                                        class="h-12 backdrop-blur-sm w-full border rounded-lg pl-10 pr-3.5 text-sm text-[#1C1A17] placeholder-[#B7AF9C] outline-none transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15" />
                                </div>
                                <p v-if="validateError.type === 'username' && validateError.error"
                                    class="text-xs text-red-400 mt-1">{{ validateError.message }}</p>
                            </label>
                        </div>

                        <label class="flex flex-col gap-1.5">
                            <span class="text-xs font-medium text-[#5B564C]">Email</span>
                            <div class="relative group">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A19B8C"
                                    stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
                                    class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="m22 6-10 7L2 6" />
                                </svg>
                                <input v-model="form.email" @blur="checkEmail" type="email" placeholder="you@email.com"
                                    :class="validateError.type === 'email' && validateError.error
                                        ? 'bg-red-50 border-red-300'
                                        : 'bg-white border-[#E4DFD1]'"
                                    class="h-12 w-full rounded-lg border pl-10 pr-3.5 text-sm text-[#1C1A17] outline-none" />
                            </div>
                            <p v-if="validateError.type === 'email' && validateError.error"
                                class="text-xs text-red-400 mt-1">{{ validateError.message }}</p>
                        </label>

                        <label class="flex flex-col gap-1.5">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-medium text-[#5B564C]">Phone</span>
                                <span class="text-xs text-[#B7AF9C]">Optional</span>
                            </div>
                            <div class="relative group">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A19B8C"
                                    stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
                                    class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2">
                                    <path
                                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                <input v-model="form.phone" type="tel" placeholder="98765 43210"
                                    class="h-12 backdrop-blur-sm w-full rounded-lg bg-white border border-[#E4DFD1] pl-10 pr-3.5 text-sm text-[#1C1A17] placeholder-[#B7AF9C] outline-none transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15" />
                            </div>
                        </label>

                        <label class="flex flex-col gap-1.5">
                            <span class="text-xs font-medium text-[#5B564C]">Account type</span>
                            <div class="relative group">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A19B8C"
                                    stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
                                    class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2">
                                    <path
                                        d="m20.59 13.41-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" />
                                    <circle cx="7" cy="7" r="1" />
                                </svg>
                                <select v-model="accountType"
                                    class="h-12 w-full appearance-none cursor-pointer backdrop-blur-sm rounded-lg border border-[#E4DFD1] bg-white pl-10 pr-9 text-sm text-[#1C1A17] outline-none transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15">
                                    <option value="CUSTOMER">Customer — shop and collect pieces</option>
                                    <option value="INFLUENCER">Influencer — promote pieces and earn</option>
                                </select>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A19B8C"
                                    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
                                    class="pointer-events-none absolute z-50 right-3.5 top-1/2 -translate-y-1/2">
                                    <path d="m6 9 6 6 6-6" />
                                </svg>
                            </div>
                        </label>

                        <p v-if="detailsError" class="-mt-2 text-xs text-[#C0503F]">{{ detailsError }}</p>

                        <button type="submit" :disabled="loading" class="group disabled:opacity-50 cursor-pointer relative mt-1 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-lg text-sm font-medium tracking-wide text-white
                     transition-all duration-200
                     shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-2px_4px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,87,61,0.15),0_4px_12px_rgba(0,87,61,0.18)]
                     hover:-translate-y-px
                     hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-2px_5px_rgba(0,0,0,0.15),0_2px_4px_rgba(0,87,61,0.2),0_8px_20px_rgba(0,87,61,0.25)]
                     active:translate-y-0
                     active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.18),0_1px_2px_rgba(0,87,61,0.15)]"
                            style="background: linear-gradient(180deg, #087652 0%, #00573D 100%)">
                            <span class="relative z-10">{{ loading ? 'Processing...' : 'Continue' }}</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                class="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true">
                                <path d="M5 12h14" />
                                <path d="m13 6 6 6-6 6" />
                            </svg>
                            <span class="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20" />
                        </button>
                    </form>

                    <div class="flex items-center gap-3 my-7">
                        <div class="h-px flex-1 bg-[#ECE4D3]"></div>
                        <span class="text-xs text-[#A19B8C]">or sign up with</span>
                        <div class="h-px flex-1 bg-[#ECE4D3]"></div>
                    </div>

                    <div class="flex gap-3">
                        <button type="button"
                            class="flex-1 h-12 rounded-lg cursor-pointer bg-white border border-[#E4DFD1] flex items-center justify-center gap-2 text-sm text-[#1C1A17] hover:bg-[#FAF7F0] hover:border-[#D9D0B8] transition-colors">
                            <svg width="16" height="16" viewBox="0 0 18 18">
                                <path fill="#4285F4"
                                    d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" />
                                <path fill="#34A853"
                                    d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" />
                                <path fill="#FBBC05"
                                    d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" />
                                <path fill="#EA4335"
                                    d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z" />
                            </svg>
                            <span class="hidden lg:inline">Google</span>
                        </button>
                        <button type="button"
                            class="flex-1 h-12 rounded-lg cursor-pointer bg-white border border-[#E4DFD1] flex items-center justify-center gap-2 text-sm text-[#1C1A17] hover:bg-[#FAF7F0] hover:border-[#D9D0B8] transition-colors">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2">
                                <path
                                    d="M22 12a10 10 0 1 0-11.5 9.95v-7.04H7.9V12h2.6V9.8c0-2.57 1.53-4 3.87-4 1.12 0 2.3.2 2.3.2v2.5h-1.3c-1.28 0-1.68.8-1.68 1.62V12h2.86l-.46 2.91h-2.4v7.04A10 10 0 0 0 22 12z" />
                            </svg>
                            <span class="hidden lg:inline">Facebook</span>
                        </button>
                    </div>

                    <p class="text-center text-sm mt-7 text-[#8A8478]">
                        Already have an account? <LazyNuxtLink href="/auth/login"
                            class="font-semibold text-[#00573D] hover:underline">Sign in</LazyNuxtLink>
                    </p>
                </div>

                <!-- ================= STEP 2 — OTP ================= -->
                <div v-else-if="step === 2" key="otp">
                    <button type="button" @click="backToDetails"
                        class="flex items-center gap-1.5 text-xs text-[#8A8478] hover:text-[#5B564C] mb-5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                        Back
                    </button>

                    <h1 class="font-display text-3xl mb-2 text-[#1C1A17] tracking-tight">Verify your email</h1>
                    <p class="text-sm mb-7 text-[#8A8478]">Enter the 6-digit code we sent to {{ maskedEmail }}</p>

                    <form class="flex flex-col gap-5" @submit.prevent="verifyOtp">
                        <div class="flex gap-2.5" @paste="onOtpPaste">
                            <input v-for="(digit, i) in otpDigits" :key="i" :ref="(el) => (otpInputs[i] = el)"
                                v-model="otpDigits[i]" @input="onOtpInput(i, $event)" @keydown="onOtpKeydown(i, $event)"
                                type="text" inputmode="numeric" maxlength="1"
                                class="h-14 w-full rounded-lg border border-[#E4DFD1] text-center font-display text-xl text-[#1C1A17] outline-none transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15" />
                        </div>

                        <p v-if="otpError" class="-mt-2 text-xs text-[#C0503F]">{{ otpError }}</p>

                        <p class="text-xs text-[#8A8478]">
                            Didn't get a code?
                            <button type="button" @click="resendOtp" :disabled="resendSeconds > 0"
                                class="font-medium disabled:cursor-not-allowed disabled:text-[#B7AF9C]"
                                :class="resendSeconds > 0 ? '' : 'text-[#00573D] hover:underline'">
                                {{ resendSeconds > 0 ? `Resend in 0:${String(resendSeconds).padStart(2, "0")}` : "Resend code" }}
                            </button>
                        </p>

                        <button type="submit" :disabled="!otpComplete || isVerifying" class="group cursor-pointer relative mt-1 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-lg text-sm font-medium tracking-wide text-white
                     transition-all duration-200
                     shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-2px_4px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,87,61,0.15),0_4px_12px_rgba(0,87,61,0.18)]
                     hover:-translate-y-px disabled:hover:translate-y-0
                     hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-2px_5px_rgba(0,0,0,0.15),0_2px_4px_rgba(0,87,61,0.2),0_8px_20px_rgba(0,87,61,0.25)]
                     active:translate-y-0
                     active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.18),0_1px_2px_rgba(0,87,61,0.15)]
                     disabled:opacity-50 disabled:cursor-not-allowed"
                            style="background: linear-gradient(180deg, #087652 0%, #00573D 100%)">
                            <span class="relative z-10">{{ isVerifying ? "Verifying…" : "Verify & continue" }}</span>
                            <svg v-if="!isVerifying" width="16" height="16" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                class="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true">
                                <path d="M5 12h14" />
                                <path d="m13 6 6 6-6 6" />
                            </svg>
                            <span class="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20" />
                        </button>
                    </form>
                </div>

                <!-- ================= STEP 3 — PASSWORD ================= -->
                <div v-else key="password">
                    <h1 class="font-display text-3xl mb-2 text-[#1C1A17] tracking-tight">Set a password</h1>
                    <p class="text-sm mb-7 text-[#8A8478]">Choose a strong password to secure your account.</p>

                    <form class="flex flex-col gap-5" @submit.prevent="submit">
                        <label class="flex flex-col gap-1.5">
                            <span class="text-xs font-medium text-[#5B564C]">Password</span>
                            <div class="relative">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A19B8C"
                                    stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
                                    class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2">
                                    <rect x="3" y="11" width="18" height="11" rx="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <input v-model="password" :type="showPassword ? 'text' : 'password'"
                                    placeholder="••••••••"
                                    class="h-12 w-full backdrop-blur-sm rounded-lg border border-[#E4DFD1] pl-10 pr-10 text-sm text-[#1C1A17] placeholder-[#B7AF9C] outline-none transition-all focus:border-[#00573D] focus:ring-2 focus:ring-[#00573D]/15" />
                                <button type="button" @click="showPassword = !showPassword"
                                    class="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A19B8C] hover:text-[#5B564C]"
                                    :aria-label="showPassword ? 'Hide password' : 'Show password'">
                                    <svg v-if="showPassword" width="17" height="17" viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                                        stroke-linejoin="round">
                                        <path
                                            d="M9.9 4.24A10.94 10.94 0 0 1 12 4c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                                        <path
                                            d="M6.61 6.61A13.526 13.526 0 0 0 2 11s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                                        <line x1="2" y1="2" x2="22" y2="22" />
                                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                                    </svg>
                                    <svg v-else width="17" height="17" viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                                        stroke-linejoin="round">
                                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                </button>
                            </div>
                            <span class="text-xs mt-0.5"
                                :class="passwordLongEnough ? 'text-[#00573D]' : 'text-[#A19B8C]'">
                                At least 8 characters
                            </span>
                        </label>

                        <label class="flex flex-col gap-1.5">
                            <span class="text-xs font-medium text-[#5B564C]">Confirm password</span>
                            <div class="relative">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A19B8C"
                                    stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
                                    class="absolute z-50 left-3.5 top-1/2 -translate-y-1/2">
                                    <rect x="3" y="11" width="18" height="11" rx="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <input v-model="confirmPassword" :type="showConfirmPassword ? 'text' : 'password'"
                                    placeholder="••••••••"
                                    class="h-12 w-full backdrop-blur-sm rounded-lg border pl-10 pr-10 text-sm text-[#1C1A17] placeholder-[#B7AF9C] outline-none transition-all focus:ring-2"
                                    :class="passwordsMatch ? 'border-[#E4DFD1] focus:border-[#00573D] focus:ring-[#00573D]/15' : 'border-[#C0503F] focus:border-[#C0503F] focus:ring-[#C0503F]/15'" />
                                <button type="button" @click="showConfirmPassword = !showConfirmPassword"
                                    class="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A19B8C] hover:text-[#5B564C]"
                                    :aria-label="showConfirmPassword ? 'Hide password' : 'Show password'">
                                    <svg v-if="showConfirmPassword" width="17" height="17" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                                        stroke-linejoin="round">
                                        <path
                                            d="M9.9 4.24A10.94 10.94 0 0 1 12 4c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                                        <path
                                            d="M6.61 6.61A13.526 13.526 0 0 0 2 11s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                                        <line x1="2" y1="2" x2="22" y2="22" />
                                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                                    </svg>
                                    <svg v-else width="17" height="17" viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                                        stroke-linejoin="round">
                                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                </button>
                            </div>
                            <span v-if="!passwordsMatch" class="text-xs text-[#C0503F] mt-0.5">Passwords don't match
                                yet.</span>
                        </label>

                        <label class="flex items-start gap-2 -mt-1 cursor-pointer select-none">
                            <input type="checkbox" v-model="agreeToTerms"
                                class="w-3.5 h-3.5 mt-0.5 rounded accent-[#00573D]" />
                            <span class="text-xs text-[#5B564C]">
                                I agree to the <a href="#" class="text-[#00573D] hover:underline">Terms of Service</a>
                                and
                                <a href="#" class="text-[#00573D] hover:underline">Privacy Policy</a>
                            </span>
                        </label>

                        <button type="submit" :disabled="!canSubmit || loading" class="group cursor-pointer relative mt-1 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-lg text-sm font-medium tracking-wide text-white
                     transition-all duration-200
                     shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-2px_4px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,87,61,0.15),0_4px_12px_rgba(0,87,61,0.18)]
                     hover:-translate-y-px disabled:hover:translate-y-0
                     hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-2px_5px_rgba(0,0,0,0.15),0_2px_4px_rgba(0,87,61,0.2),0_8px_20px_rgba(0,87,61,0.25)]
                     active:translate-y-0
                     active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.18),0_1px_2px_rgba(0,87,61,0.15)]
                     disabled:opacity-50 disabled:cursor-not-allowed"
                            style="background: linear-gradient(180deg, #087652 0%, #00573D 100%)">
                            <span class="relative z-10">{{ loading ? "Processing..." : "Create account" }}</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                class="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true">
                                <path d="M5 12h14" />
                                <path d="m13 6 6 6-6 6" />
                            </svg>
                            <span class="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20" />
                        </button>

                        <p class="flex items-center justify-center gap-1.5 text-xs text-[#A19B8C] mt-1">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="11" width="18" height="11" rx="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            Your details are encrypted and secure
                        </p>
                    </form>
                </div>
            </Transition>
        </div>

        <Testimonials />
    </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap");

.font-display {
    font-family: "Fraunces", serif;
}

.step-enter-active,
.step-leave-active {
    transition: opacity 0.18s ease, transform 0.18s ease;
}

.step-enter-from {
    opacity: 0;
    transform: translateX(8px);
}

.step-leave-to {
    opacity: 0;
    transform: translateX(-8px);
}
</style>