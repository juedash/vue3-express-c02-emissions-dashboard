<script setup lang="ts">
import type { TrendPoint } from 'types/client'
import { ref, onMounted, watch, nextTick, onBeforeUnmount } from 'vue'
import type { Chart as ChartType } from 'chart.js'

const props = defineProps<{
    trend: TrendPoint[]
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
let chartInstance: ChartType | null = null

const renderChart = async () => {
    await nextTick()

    if (!canvasRef.value || !props.trend.length) return

    const {
        Chart,
        LineController,
        CategoryScale,
        LinearScale,
        PointElement,
        LineElement,
        Filler,
        Tooltip,
        Legend,
    } = await import('chart.js')

    Chart.register(
        LineController,
        CategoryScale,
        LinearScale,
        PointElement,
        LineElement,
        Filler,
        Tooltip,
        Legend
    )

    if (chartInstance) {
        chartInstance.destroy()
        chartInstance = null
    }

    const ctx = canvasRef.value.getContext('2d')
    if (!ctx) return

    const labels = props.trend.map((t) => t.month)
    const values = props.trend.map((t) => t.emissions)

    const gradient = ctx.createLinearGradient(0, 0, 0, 192)
    gradient.addColorStop(0, "rgba(51,65,85,0.2)")
    gradient.addColorStop(1, "rgba(99,102,241,0)")


    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [
                {
                    label: "Emissions",
                    data: values,
                    borderColor: "#334155",
                    borderWidth: 2,
                    backgroundColor: gradient,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 3,
                    pointBackgroundColor: "#334155",
                    pointHoverRadius: 5,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                },
                tooltip: {
                    backgroundColor: '#ffffff',
                    borderColor: '#eeeeee',
                    borderWidth: 1,
                    titleColor: '#8aa4be',
                    bodyColor: '#334155',
                    callbacks: {
                        label: (ctx) => ` ${ctx.parsed.y?.toLocaleString()} tCO₂e`,
                    },
                },
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(0,0,0,0.04)',
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: {
                            family: 'JetBrains Mono',
                            size: 11,
                        },
                    },
                },
                y: {
                    grid: {
                        color: 'rgba(0,0,0,0.04)',
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: {
                            family: 'JetBrains Mono',
                            size: 11,
                        },
                        callback: (value) => `${(+value / 1000).toFixed(1)}k`,
                    },
                },
            },
        },
    })
}

onMounted(renderChart)

watch(
    () => props.trend,
    () => {
        renderChart()
    },
    { deep: true }
)

onBeforeUnmount(() => {
    if (chartInstance) {
        chartInstance.destroy()
        chartInstance = null
    }
})
</script>

<template>
  <div
    class="flex flex-col gap-4"
  >
    <div class="flex items-center justify-between">
      <span class="label-xs">Monthly Emissions Trend</span>
      <span class="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1 text-xs font-medium">tCO₂e / month</span>
    </div>

    <div class="relative h-48 w-full">
      <canvas
        ref="canvasRef"
        class="block h-full w-full"
      />
    </div>
  </div>
</template>
