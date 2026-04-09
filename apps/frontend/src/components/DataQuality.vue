<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ score: number }>()

const pct = computed(() => Math.round(props.score * 100))
const color = computed(() => {
    if (pct.value >= 80) return 'text-green-600'
    if (pct.value >= 60) return 'text-amber-400'
    return 'text-rose-400'
})
const ringColor = computed(() => {
    if (pct.value >= 80) return '#99CC00'
    if (pct.value >= 60) return '#fbbf24'
    return '#fb7185'
})

const circumference = 2 * Math.PI * 20
const dashOffset = computed(() => circumference - (pct.value / 100) * circumference)
</script>

<template>
  <div
    class="card card-hover flex flex-col gap-2 rounded-xl border fade-up-1 border-gray-200 bg-white p-5 no-underline transition "
  >
    <span class="text-xs uppercase font-mono tracking-wide">Data Quality Score</span>
    <div class="flex items-center gap-4">
      <div class="relative w-16 h-16 shrink-0">
        <svg
          class="w-16 h-16 -rotate-90"
          viewBox="0 0 48 48"
        >
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="#e8e8e8"
            stroke-width="4"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            :stroke="ringColor"
            stroke-width="4"
            stroke-linecap="round"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="dashOffset"
            style="transition: stroke-dashoffset 1s ease"
          />
        </svg>
        <span
          :class="[color, 'absolute inset-0 flex items-center justify-center font-mono text-sm font-medium']"
        >
          {{ pct }}%
        </span>
      </div>
      <p class="text-xs hidden md:block leading-relaxed">
        Dataset has <span
          :class="color"
          class="font-medium"
        >{{ pct >= 80 ? 'High' : pct >= 60 ? 'Moderate' :
          'Low' }} quality</span>.
      </p>
    </div>
  </div>
</template>