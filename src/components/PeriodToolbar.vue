<script setup lang="ts">
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-vue-next'

defineProps<{ viewDays: number }>()
const pickerValue = defineModel<string>('pickerValue', { required: true })
defineEmits<{
  navigate: [amount: number]
  today: []
  period: [days: number]
  apply: []
}>()
</script>

<template>
  <div class="period-toolbar">
    <div class="period-actions">
      <button class="icon-button" title="روزهای قبلی" @click="$emit('navigate', -viewDays)">
        <ChevronRight :size="19" />
      </button>
      <button class="today-button" @click="$emit('today')">امروز</button>
      <button class="icon-button" title="روزهای بعدی" @click="$emit('navigate', viewDays)">
        <ChevronLeft :size="19" />
      </button>
    </div>
    <div class="jalali-picker">
      <CalendarDays :size="17" />
      <input v-model="pickerValue" aria-label="انتخاب تاریخ شمسی" @keyup.enter="$emit('apply')" />
      <button @click="$emit('apply')">رفتن</button>
    </div>
    <div class="period-buttons">
      <button :class="{ active: viewDays === 7 }" @click="$emit('period', 7)">۷ روز</button>
      <button :class="{ active: viewDays === 14 }" @click="$emit('period', 14)">۱۴ روز</button>
      <button :class="{ active: viewDays === 30 }" @click="$emit('period', 30)">۳۰ روز</button>
    </div>
  </div>
</template>
