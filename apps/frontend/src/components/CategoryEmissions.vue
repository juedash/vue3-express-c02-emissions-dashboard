<script setup lang="ts">

import type { Category } from 'types/client'
import { computed } from 'vue'

const props = defineProps<{ categories: Category[] }>()

const sorted = computed(() =>
    [...props.categories].sort((a, b) => b.emissions - a.emissions)
)
const max = computed(() => sorted.value[0]?.emissions ?? 1)
const totalEmissions = computed(() => {
    return props.categories.reduce((sum, item) => sum + item.emissions, 0)
})
const getPercentage = (value: number): string => {
    if (!totalEmissions.value) return '0.0'
    return ((value / totalEmissions.value) * 100).toFixed(1)
}

</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center justify-between">
      <span class="label-xs">Emissions by Category</span>
    </div>

    <div class="flex flex-col gap-3">
      <div
        v-for="cat in sorted"
        :key="cat.code"
        class="flex flex-col gap-1.5"
      >
        <div class="flex items-center gap-2 justify-between">
          <span class="text-sm">{{ cat.label }}</span>
          <div class="flex items-center justify-between gap-3 sm:justify-end">
            <span class="text-sm text-mono">{{ cat.emissions.toLocaleString() }}</span>

            <span class="w-12 text-right text-xs font-medium text-slate-500 text-mono">({{
              getPercentage(cat.emissions) }}%)</span>
          </div>
        </div>
        <div class="h-1.5 bg-gray-300 rounded-full overflow-hidden">
          <div
            class="h-full bg-slate-500 rounded-full transition-all duration-700"
            :style="{ width: `${(cat.emissions / max) * 100}%` }"
          />
        </div>
      </div>
    </div>
  </div>
</template>