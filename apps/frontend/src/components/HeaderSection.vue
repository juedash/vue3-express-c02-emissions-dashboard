<script setup lang="ts">
defineProps<{ companyName: string, lastUpdated: string, loading: boolean, year: number }>()
const emit = defineEmits(['reload'])
</script>

<template>
  <header class="mb-12 md:flex-row flex-col flex items-center gap-4">
    <div class="flex gap-2 items-center flex-1">
      <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500 text-white">
        <i class="fa-solid fa-leaf text-sm" />
      </div>
      <div>
        <h1 class="text-xl font-semibold tracking-tight">
          CO<sub>2</sub> Dashboard
        </h1>
        <p class="text-sm text-gray-500">
          {{ companyName }}
        </p>
      </div>
    </div>
    <div class="flex flex-col md:flex-row items-center gap-4">
      <span
        v-if="lastUpdated"
        class="text-xs "
      >
        Last updated: {{ lastUpdated }}
      </span>
      <button
        :disabled="loading"
        class="flex items-center gap-1.5 text-xs hover:text-primary transition-colors disabled:opacity-40"
        @click="emit('reload')"
      >
        <svg
          class="w-3.5 h-3.5"
          :class="{ 'animate-spin': loading }"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path
            d="M13.5 8A5.5 5.5 0 1 1 8 2.5"
            stroke-linecap="round"
          />
          <path
            d="M8 1v3l2-1.5L8 1Z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
        Refresh
      </button>
      <span
        class="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-medium"
      >Year
        {{ year ?? '—' }}</span>
    </div>
  </header>
</template>