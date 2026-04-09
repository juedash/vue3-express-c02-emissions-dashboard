<script setup lang="ts">
import type { Scope } from 'types/client'
import { computed } from 'vue'

const props = defineProps<{ scopes: Scope[] }>()

const total = computed(() => props.scopes.reduce((s, x) => s + x.emissions, 0))
const COLORS = ['bg-green-500', 'bg-amber-500', 'bg-gray-400']
const TEXT_COLORS = ['text-green-500', 'text-amber-500', 'text-gray-400']
</script>

<template>
  <div class="flex flex-col gap-5">
    <span class="label-xs">Emissions by Scope</span>

    <div class="flex h-3 rounded-full overflow-hidden gap-0.5">
      <div
        v-for="(scope, i) in scopes"
        :key="scope.code"
        :class="COLORS[i]"
        :style="{ width: `${(scope.emissions / total) * 100}%` }"
        class="transition-all duration-700 first:rounded-l-full last:rounded-r-full"
      />
    </div>


    <div class="flex flex-col gap-3">
      <div
        v-for="(scope, i) in scopes"
        :key="scope.code"
        class="flex items-center justify-between"
      >
        <div class="flex items-center gap-2.5">
          <span :class="[COLORS[i], 'w-2.5 h-2.5 rounded-full shrink-0']" />
          <span class="text-sm">{{ scope.label }}</span>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-xs text-gray-500 font-mono">
            {{ ((scope.emissions / total) * 100).toFixed(1) }}%
          </span>
          <span :class="[TEXT_COLORS[i], 'text-sm font-mono font-medium']">
            {{ scope.emissions.toLocaleString() }} t
          </span>
        </div>
      </div>
    </div>
  </div>
</template>