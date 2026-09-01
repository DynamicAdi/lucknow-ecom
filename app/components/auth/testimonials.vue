<template>
  <div
    class="w-full max-w-xl overflow-hidden rounded-2xl border border-[#ECE4D3] bg-white shadow-[0_10px_30px_-15px_rgba(28,26,23,0.12)]"
  >
    <Transition
      :name="direction === 'next' ? 'slide-left' : 'slide-right'"
      mode="out-in"
    >
      <div
        :key="currentTestimonial.id"
        class="flex min-h-32 items-center gap-4 px-4 py-3"
      >
        <!-- Avatar -->
        <div class="shrink-0">
          <img
            :src="currentTestimonial.avatar"
            :alt="currentTestimonial.name"
            class="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
          />
        </div>

        <!-- Person -->
        <div class="w-[115px] shrink-0 min-w-0">
          <p class="truncate text-sm font-semibold text-[#1C1A17]">
            {{ currentTestimonial.name }}
          </p>

          <p class="mt-0.5 truncate text-[11px] text-[#8A8478]">
            {{ currentTestimonial.role }}
          </p>

          <div class="mt-1 flex items-center gap-0.5 text-[#00573D]">
            <svg
              v-for="star in 5"
              :key="star"
              width="9"
              height="9"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d="M12 2l2.9 6.26L21.5 9l-4.8 4.66L17.8 21 12 17.77 6.2 21l1.1-7.34L2.5 9l6.6-.74L12 2z"
              />
            </svg>
          </div>
        </div>

        <!-- Divider -->
        <div class="h-10 w-px shrink-0 bg-[#E7DFD1]" />

        <!-- Quote -->
        <div class="min-w-0 flex-1">
          <p
            class="line-clamp-3 text-[13px] leading-5 text-[#4A463F]"
          >
            “{{ currentTestimonial.quote }}”
          </p>
        </div>

        <!-- Next -->
        <button
          type="button"
          @click="next"
          aria-label="Show next testimonial"
          class="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E4DFD1] bg-white text-[#1C1A17] transition-all duration-200 hover:border-[#00573D] hover:bg-[#00573D] hover:text-white active:scale-90"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="transition-transform duration-200 group-hover:translate-x-0.5"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </Transition>

    <!-- Subtle autoplay progress -->
    <div class="h-px w-full bg-[#E9E1D2]">
      <div
        :key="currentTestimonial.id"
        class="testimonial-progress h-full bg-[#00573D]"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Marketing Director',
    avatar: 'https://i.pravatar.cc/128?img=47',
    quote:
      'This completely changed the way our team works. Everything feels simpler, faster, and much more intentional now.',
  },
  {
    id: 2,
    name: 'James Carter',
    role: 'Founder',
    avatar: 'https://i.pravatar.cc/128?img=12',
    quote:
      'We saw a noticeable difference within the first week. The experience is beautifully designed and incredibly easy to use.',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Product Lead',
    avatar: 'https://i.pravatar.cc/128?img=32',
    quote:
      'It feels like someone finally understood exactly what we needed. Clean, thoughtful, and genuinely delightful to use.',
  },
  {
    id: 4,
    name: 'Daniel Wong',
    role: 'Creative Director',
    avatar: 'https://i.pravatar.cc/128?img=68',
    quote:
      'The attention to detail is exceptional. It has quickly become one of those tools I wonder how I ever worked without.',
  },
]

const index = ref(0)
const direction = ref('next')
let autoplay

const currentTestimonial = computed(() => testimonials[index.value])

function next() {
  direction.value = 'next'
  index.value = (index.value + 1) % testimonials.length

  restartAutoplay()
}

function restartAutoplay() {
  clearInterval(autoplay)
  startAutoplay()
}

function startAutoplay() {
  autoplay = setInterval(() => {
    direction.value = 'next'
    index.value = (index.value + 1) % testimonials.length
  }, 5000)
}

onMounted(startAutoplay)

onBeforeUnmount(() => {
  clearInterval(autoplay)
})
</script>

<style scoped>
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition:
    opacity 260ms ease,
    transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
}

.slide-left-enter-from {
  opacity: 0;
  transform: translateX(18px);
}

.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-18px);
}

.slide-right-enter-from {
  opacity: 0;
  transform: translateX(-18px);
}

.slide-right-leave-to {
  opacity: 0;
  transform: translateX(18px);
}

.testimonial-progress {
  width: 0;
  animation: testimonial-progress 5s linear forwards;
}

@keyframes testimonial-progress {
  from {
    width: 0;
  }

  to {
    width: 100%;
  }
}
</style>
