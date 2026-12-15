<script setup lang="ts">
import type { MonthSegment } from '../../timeline'
import { formatJalali, getWeekday, isWeekend } from '../../utils'

defineProps<{
  dateRange: string[]
  monthSegments: MonthSegment[]
  viewDays: number
  dayWidth: number
  today: string
}>()
</script>

<template>
  <div class="timeline-header-sticky" :style="{ width: `${viewDays * dayWidth}px` }">
    <div class="month-header">
      <div
        v-for="segment in monthSegments"
        :key="segment.key"
        class="month-cell"
        :style="{ width: `${segment.width}px` }"
      >
        {{ segment.label }}
      </div>
    </div>
    <div
      class="date-header"
      :style="{ gridTemplateColumns: `repeat(${viewDays}, ${dayWidth}px)` }"
    >
      <div
        v-for="date in dateRange"
        :key="date"
        class="date-cell"
        :class="{ today: date === today, weekend: isWeekend(date) }"
      >
        <span>{{ getWeekday(date) }}</span>
        <strong>{{ formatJalali(date) }}</strong>
      </div>
    </div>
  </div>
</template>
