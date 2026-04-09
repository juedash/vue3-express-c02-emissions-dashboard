<script setup lang="ts">
defineProps<{
  error: string | null
  isEmpty?: boolean
  emptyMessage?: string
  fadeClass?: string
}>()
</script>

<template>
  <section
    class="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
    :class="fadeClass"
  >
    <div
      v-if="error"
      class="flex min-h-55 flex-col items-center justify-center text-center"
    >
      <p class="text-sm font-medium text-rose-500">
        Failed to load data
      </p>
      <p class="mt-1 text-xs text-gray-500">
        {{ error }}
      </p>
    </div>

    <div
      v-else-if="isEmpty"
      class="flex min-h-55 items-center justify-center text-sm text-gray-400"
    >
      {{ emptyMessage || 'No data available' }}
    </div>

    <template v-else>
      <slot />
    </template>
  </section>
</template>