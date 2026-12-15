<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'
import type { Reservation, Room } from '../../types'
import {
  formatJalaliFull,
  formatMoney,
  formatPhone,
  toPersianDigits,
} from '../../utils'

const props = defineProps<{
  reservation: Reservation
  rooms: Room[]
}>()

defineEmits<{ edit: []; cancel: [] }>()

function roomFor(id: string) {
  return props.rooms.find((room) => room.id === id)
}
</script>

<template>
  <div class="drawer-content">
    <section class="detail-section">
      <h3>اطلاعات میهمان</h3>
      <div class="detail-grid">
        <div><span>نام میهمان</span><strong>{{ reservation.guestName }}</strong></div>
        <div><span>شماره تماس</span><strong>{{ formatPhone(reservation.phone) }}</strong></div>
        <div>
          <span>تعداد میهمانان</span>
          <strong>{{ toPersianDigits(reservation.guestCount) }} نفر</strong>
        </div>
      </div>
    </section>
    <section class="detail-section">
      <h3>اقامت</h3>
      <div class="stay-card">
        <div><span>ورود</span><strong>{{ formatJalaliFull(reservation.arrival) }}</strong></div>
        <ChevronLeft :size="18" />
        <div><span>خروج</span><strong>{{ formatJalaliFull(reservation.departure) }}</strong></div>
      </div>
      <div class="detail-grid">
        <div><span>اتاق</span><strong>{{ toPersianDigits(roomFor(reservation.roomId)?.number ?? '') }}</strong></div>
        <div><span>نوع اتاق</span><strong>{{ roomFor(reservation.roomId)?.type }}</strong></div>
      </div>
    </section>
    <section class="detail-section">
      <h3>پرداخت</h3>
      <div class="payment-card">
        <div><span>مبلغ کل</span><strong>{{ formatMoney(reservation.totalAmount) }}</strong></div>
        <div><span>بیعانه</span><strong>{{ formatMoney(reservation.deposit) }}</strong></div>
        <div>
          <span>مانده</span>
          <strong>{{ formatMoney(Math.max(reservation.totalAmount - reservation.deposit, 0)) }}</strong>
        </div>
      </div>
    </section>
    <section v-if="reservation.notes" class="detail-section">
      <h3>یادداشت</h3>
      <p class="notes">{{ reservation.notes }}</p>
    </section>
    <div class="drawer-actions">
      <button class="primary-button" @click="$emit('edit')">ویرایش رزرو</button>
      <button
        v-if="!reservation.cancelled"
        class="danger-button"
        @click="$emit('cancel')"
      >
        لغو رزرو
      </button>
    </div>
  </div>
</template>
