<script setup lang="ts">
import { ref, watch } from 'vue'
import type { DateValue } from '@internationalized/date'
import { Calendar } from '@/components/ui/calendar'
import {
  formatPersianCalendarDate,
  parseJalaliInput,
  toPersianCalendarDate,
} from '@/utils'

const arrivalText = defineModel<string>('arrivalText', { required: true })
const departureText = defineModel<string>('departureText', { required: true })

const arrivalDate = ref<DateValue | undefined>()
const departureDate = ref<DateValue | undefined>()

function syncDatesFromText() {
  const arrival = parseJalaliInput(arrivalText.value)
  const departure = parseJalaliInput(departureText.value)
  arrivalDate.value = arrival ? toPersianCalendarDate(arrival) : undefined
  departureDate.value = departure ? toPersianCalendarDate(departure) : undefined
}

watch([arrivalText, departureText], syncDatesFromText, { immediate: true })

watch(arrivalDate, (value) => {
  if (value) arrivalText.value = formatPersianCalendarDate(value)
})

watch(departureDate, (value) => {
  if (value) departureText.value = formatPersianCalendarDate(value)
})

function isArrivalDisabled(date: DateValue) {
  return departureDate.value
    ? date.compare(departureDate.value) >= 0
    : false
}

function isDepartureDisabled(date: DateValue) {
  return arrivalDate.value
    ? date.compare(arrivalDate.value) <= 0
    : false
}
</script>

<template>
  <div class="jalali-date-pickers">
    <div class="jalali-date-picker">
      <div class="date-picker-summary">
        <span>تاریخ ورود</span>
        <strong>{{ arrivalText }}</strong>
      </div>
      <Calendar
        v-model="arrivalDate"
        locale="fa-IR"
        dir="rtl"
        :week-starts-on="6"
        :is-date-disabled="isArrivalDisabled"
        :default-placeholder="arrivalDate"
        calendar-label="انتخاب تاریخ ورود"
        class="w-full rounded-xl border border-slate-200 bg-white"
      />
    </div>
    <div class="jalali-date-picker">
      <div class="date-picker-summary">
        <span>تاریخ خروج</span>
        <strong>{{ departureText }}</strong>
      </div>
      <Calendar
        v-model="departureDate"
        locale="fa-IR"
        dir="rtl"
        :week-starts-on="6"
        :is-date-disabled="isDepartureDisabled"
        :default-placeholder="departureDate"
        calendar-label="انتخاب تاریخ خروج"
        class="w-full rounded-xl border border-slate-200 bg-white"
      />
    </div>
  </div>
</template>
