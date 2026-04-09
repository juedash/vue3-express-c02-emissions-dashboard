<script setup lang="ts">
import { computed } from 'vue'
import { useDashboard } from '@/composables/useDashboard'
import { mapOverview, mapCategories, mapScopes, mapTrend, mapSites } from '@/mappers'

import HeaderSection from '@/components/HeaderSection.vue'
import StatCard from '@/components/StatCard.vue'
import ScopeEmissions from '@/components/ScopeEmissions.vue'
import CategoryEmission from '@/components/CategoryEmissions.vue'
import DataQuality from '@/components/DataQuality.vue'
import TrendChart from '@/components/TrendChart.vue'
import SitesTable from '@/components/SitesTable.vue'
import LoadingSkeleton from '@/components/LoadingSkeleton.vue'
import DashboardSection from '@/components/DashboardSection.vue'

const {
  overview,
  byScope,
  byCategory,
  trend,
  sites,
  reload,
} = useDashboard()

const isDashboardEmpty = computed(() => {
  return (
    !mappedOverview.value &&
    mappedScopes.value.length === 0 &&
    mappedCategories.value.length === 0 &&
    mappedTrend.value.length === 0 &&
    mappedSites.value.length === 0
  )
})

const mappedOverview = computed(() =>
  overview.value.data ? mapOverview(overview.value.data) : null,
)

const mappedCategories = computed(() =>
  byCategory.value.data.length ? mapCategories(byCategory.value.data) : [],
)

const mappedScopes = computed(() =>
  byScope.value.data.length ? mapScopes(byScope.value.data) : [],
)

const mappedTrend = computed(() =>
  trend.value.data.length ? mapTrend(trend.value.data) : [],
)

const mappedSites = computed(() =>
  sites.value.data.length ? mapSites(sites.value.data) : [],
)

const isLoading = computed(() =>
  overview.value.loading ||
  byScope.value.loading ||
  byCategory.value.loading ||
  trend.value.loading ||
  sites.value.loading,
)

const formatNumberToString = (n: number, decimals = 0) => {
  return n.toLocaleString('en', { maximumFractionDigits: decimals })
}

const lastUpdated = computed(() => {
  if (!mappedOverview.value) return ''
  return new Date(mappedOverview.value.updatedAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
})
</script>

<template>
  <div class="bg-gray-50 text-gray-900">
    <HeaderSection
      v-if="mappedOverview"
      :company-name="mappedOverview.companyName"
      :loading="isLoading"
      :last-updated="lastUpdated"
      :year="mappedOverview.year"
      @reload="reload"
    />

    <LoadingSkeleton v-if="isLoading" />

    <div
      v-else-if="isDashboardEmpty"
      class="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center"
    >
      <h2 class="text-lg font-semibold text-gray-900">
        No dashboard data available
      </h2>
      <p class="mt-2 text-sm text-gray-500">
        There is no data to display for this dashboard yet.
      </p>
    </div>

    <div v-else>
      <div
        v-if="mappedOverview"
        class="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        <StatCard
          :value="`${(mappedOverview.totalEmissions / 1000).toFixed(1)}k`"
          label="Total Emissions"
          sub="tCO₂e total"
        />
        <StatCard
          :value="`€${formatNumberToString(mappedOverview.revenueMillions, 0)}M`"
          label="Revenue"
          :sub="`${formatNumberToString(mappedOverview.intensityPerRevenue, 2)} tCO₂e/€M`"
        />
        <StatCard
          :value="formatNumberToString(mappedOverview.employees)"
          label="Employees"
          :sub="`${formatNumberToString(mappedOverview.intensityPerEmployee, 2)} tCO₂e/employee`"
        />
        <DataQuality :score="mappedOverview.dataQuality" />
      </div>

      <div class="mb-6">
        <DashboardSection
          :error="sites.error"
          :is-empty="mappedSites.length === 0"
          empty-message="No sites available"
          fade-class="fade-up-2"
        >
          <SitesTable :sites="mappedSites" />
        </DashboardSection>
      </div>

      <div class="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <DashboardSection
          :error="byScope.error"
          :is-empty="mappedScopes.length === 0"
          empty-message="No scope emissions available"
          fade-class="fade-up-3"
        >
          <ScopeEmissions :scopes="mappedScopes" />
        </DashboardSection>

        <DashboardSection
          :error="byCategory.error"
          :is-empty="mappedCategories.length === 0"
          empty-message="No category emissions available"
          fade-class="fade-up-4"
        >
          <CategoryEmission :categories="mappedCategories" />
        </DashboardSection>
      </div>

      <DashboardSection
        :error="trend.error"
        :is-empty="mappedTrend.length === 0"
        empty-message="No trend data available"
        fade-class="fade-up-5"
      >
        <TrendChart :trend="mappedTrend" />
      </DashboardSection>
    </div>
  </div>
</template>