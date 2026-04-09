<script setup lang="ts">
import type { Site } from "types/client";
import { computed } from "vue";

const props = defineProps<{ sites: Site[] }>();
const sorted = computed(() =>
  [...props.sites].sort((a, b) => b.emissions - a.emissions)
);
</script>

<template>
  <div class="flex flex-col gap-5">
    <span class="label-xs">Emissions By Sites</span>
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-gray-600/40">
            <th class="text-left pb-3 text-gray-600 w-2/6 font-medium">
              Site
            </th>
            <th class="text-center pb-3 text-gray-600 w-1/6 font-medium">
              tCO₂e
            </th>
            <th class="text-center pb-3 text-gray-600 w-1/6 font-medium hidden sm:table-cell">
              Share
            </th>
            <th class="text-center pb-3 text-gray-600 w-1/6 font-medium hidden md:table-cell">
              Employees
            </th>
            <th class="text-center pb-3 text-gray-600 w-1/6  font-medium hidden md:table-cell">
              tCO₂e / employee
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-300/40">
          <tr
            v-for="site in sorted"
            :key="site.id" 
            class="hover:bg-gray-200/20 transition-colors"
          >
            <td class="py-3 pr-4 w-2/6">
              <div class="flex items-center gap-2.5">
                <span class="text-base">{{ site.flag }}</span>
                <div>
                  <p class="font-medium">
                    {{ site.name }}
                  </p>
                  <p class="text-xs text-gray-600 font-mono">
                    {{ site.id }}
                  </p>
                </div>
              </div>
            </td>
            <td class="py-3 text-center font-mono w-1/6">
              {{ site.emissions }}
            </td>
            <td class="py-3 text-center font-mono hidden sm:table-cell w-1/6">
              {{ site.sharePct }}%
            </td>
            <td class="py-3 text-center font-mono hidden md:table-cell w-1/6">
              {{ site.employees.toLocaleString() }}
            </td>
            <td class="py-3 text-center font-mono hidden md:table-cell w-1/6">
              {{ site.intensityPerHead }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
