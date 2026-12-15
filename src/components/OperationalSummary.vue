<script setup lang="ts">
import {
  BedDouble,
  Check,
  ChevronLeft,
  Clock3,
  UserRound,
} from 'lucide-vue-next'
import { toPersianDigits } from '../utils'

defineProps<{
  summary: {
    total: number
    available: number
    occupied: number
    arrivals: number
    departures: number
    occupancy: number
  }
}>()
</script>

<template>
  <section class="summary-grid" aria-label="خلاصه عملیات">
    <article>
      <span class="summary-icon blue"><BedDouble :size="19" /></span>
      <div><span>کل اتاق‌ها</span><strong>{{ toPersianDigits(summary.total) }}</strong></div>
    </article>
    <article>
      <span class="summary-icon green"><Check :size="19" /></span>
      <div><span>آزاد امروز</span><strong>{{ toPersianDigits(summary.available) }}</strong></div>
    </article>
    <article>
      <span class="summary-icon indigo"><UserRound :size="19" /></span>
      <div><span>در حال اقامت</span><strong>{{ toPersianDigits(summary.occupied) }}</strong></div>
    </article>
    <article>
      <span class="summary-icon amber"><Clock3 :size="19" /></span>
      <div><span>ورود امروز</span><strong>{{ toPersianDigits(summary.arrivals) }}</strong></div>
    </article>
    <article>
      <span class="summary-icon purple"><ChevronLeft :size="19" /></span>
      <div><span>خروج امروز</span><strong>{{ toPersianDigits(summary.departures) }}</strong></div>
    </article>
    <article class="occupancy">
      <div><span>اشغال امروز</span><strong>{{ toPersianDigits(summary.occupancy) }}٪</strong></div>
      <div class="progress"><i :style="{ width: `${summary.occupancy}%` }"></i></div>
    </article>
  </section>
</template>
