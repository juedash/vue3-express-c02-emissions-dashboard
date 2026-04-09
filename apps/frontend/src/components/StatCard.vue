<script setup lang="ts">
defineProps<{
    label: string
    value: string
    sub?: string
}>()
</script>

<template>
  <div class="flex flex-col gap-2 rounded-xl border fade-up-1 border-gray-200 bg-white p-5 no-underline">
    <span class="text-xs uppercase tracking-wide">{{ label }}</span>
    <div class="flex items-end gap-2">
      <span class="font-display text-2xl lg:text-4xl text-gray-700 leading-none">{{ value }}</span>
    </div>
    <span
      v-if="sub"
      class="text-xs text-gray-400"
    >{{ sub }}</span>
  </div>
</template>