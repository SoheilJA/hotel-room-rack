<script setup lang="ts">
import type { MonthSegment } from '../../timeline'
import type {
  Employee,
  MaintenanceBlock,
  Reservation,
  Room,
} from '../../types'
import TimelineHeader from './TimelineHeader.vue'
import RoomInfo from './RoomInfo.vue'
import TimelineRow from './TimelineRow.vue'

defineProps<{
  rooms: Room[]
  dateRange: string[]
  monthSegments: MonthSegment[]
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
</script>

<template>
  <div class="rack-scroll">
    <div class="rack-grid">
      <div class="room-column-head">
        <span>اتاق</span><small>تخت و سرویس بهداشتی</small>
      </div>
      <TimelineHeader
        :date-range="dateRange"
        :month-segments="monthSegments"
        :view-days="viewDays"
        :day-width="dayWidth"
        :today="today"
      />
      <template v-for="room in rooms" :key="room.id">
        <RoomInfo :room="room" />
        <TimelineRow
          :room="room"
          :date-range="dateRange"
          :reservations="reservations"
          :maintenance-blocks="maintenanceBlocks"
          :employees="employees"
          :today="today"
          :range-start="rangeStart"
          :view-days="viewDays"
          :day-width="dayWidth"
          @create="(roomId, arrival) => $emit('create', roomId, arrival)"
          @view="$emit('view', $event)"
        />
      </template>
      <div v-if="rooms.length === 0" class="no-results">اتاقی یافت نشد</div>
    </div>
  </div>
</template>
