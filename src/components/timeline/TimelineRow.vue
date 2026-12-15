<script setup lang="ts">
import { ArrowLeftRight, Wrench } from 'lucide-vue-next'
import type { Employee, MaintenanceBlock, Reservation, Room } from '../../types'
import {
  getRtlTimelineBar,
  getTimelineBar,
  getTimelineRangeEnd,
} from '../../timeline'
import { formatJalaliFull, isWeekend, toPersianDigits } from '../../utils'

const props = defineProps<{
  room: Room
  dateRange: string[]
  reservations: Reservation[]
  maintenanceBlocks: MaintenanceBlock[]
  employees: Employee[]
  today: string
  rangeStart: string
  viewDays: number
  dayWidth: number
}>()

defineEmits<{
  create: [roomId: string, arrival: string]
  view: [reservation: Reservation]
}>()

function visibleBar(item: Reservation) {
  const bar = getTimelineBar(
    props.rangeStart,
    getTimelineRangeEnd(props.rangeStart, props.viewDays),
    item.arrival,
    item.departure,
    props.dayWidth,
  )
  const rtlBar = getRtlTimelineBar(bar, props.viewDays * props.dayWidth)
  return { left: `${rtlBar.left}px`, width: `${rtlBar.width}px` }
}

function employeeFor(id: string) {
  return props.employees.find((employee) => employee.id === id) ?? props.employees[0]
}

function isTurnoverCheckout(item: Reservation): boolean {
  return props.reservations.some(
    (other) =>
      other.id !== item.id &&
      other.roomId === item.roomId &&
      !other.cancelled &&
      other.arrival === item.departure,
  )
}

function isTurnoverCheckin(item: Reservation): boolean {
  return props.reservations.some(
    (other) =>
      other.id !== item.id &&
      other.roomId === item.roomId &&
      !other.cancelled &&
      other.departure === item.arrival,
  )
}
</script>

<template>
  <div class="timeline-row" :style="{ width: `${viewDays * dayWidth}px` }">
    <button
      v-for="date in dateRange"
      :key="`${room.id}-${date}`"
      class="timeline-cell"
      :class="{ today: date === today, weekend: isWeekend(date) }"
      :title="`افزودن رزرو در اتاق ${room.number} از ${formatJalaliFull(date)}`"
      @click="$emit('create', room.id, date)"
    >
      <span class="cell-plus">+</span>
    </button>
    <div
      v-for="block in maintenanceBlocks.filter((item) => item.roomId === room.id)"
      :key="block.id"
      class="maintenance-block"
      :style="visibleBar({
        ...block,
        guestName: '',
        phone: '',
        guestCount: 0,
        paymentStatus: 'unpaid',
        pricingMethod: 'room',
        totalAmount: 0,
        deposit: 0,
        employeeId: 'e1',
        createdAt: today,
      } as Reservation)"
      title="اتاق در تعمیر"
    >
      <Wrench :size="14" /> تعمیر
    </div>
    <button
      v-for="item in reservations.filter((reservation) => reservation.roomId === room.id)"
      :key="item.id"
      class="reservation-bar"
      :class="{
        'turnover-checkout': isTurnoverCheckout(item),
        'turnover-checkin': isTurnoverCheckin(item),
      }"
      :style="{ ...visibleBar(item), background: employeeFor(item.employeeId).color }"
      @click.stop="$emit('view', item)"
    >
      <span class="bar-main">{{ item.guestName }}</span>
      <small>{{ toPersianDigits(item.guestCount) }} نفر</small>
      <span
        v-if="isTurnoverCheckout(item)"
        class="turnover-boundary"
        data-label="تخلیه و ورود هم‌روز"
        aria-label="تخلیه و ورود هم‌روز"
        title="تخلیه مسافر قبلی و ورود مسافر جدید در همین روز"
        tabindex="0"
      >
        <ArrowLeftRight :size="12" />
      </span>
    </button>
  </div>
</template>
