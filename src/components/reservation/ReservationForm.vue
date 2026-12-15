<script setup lang="ts">
import { CircleAlert } from 'lucide-vue-next'
import type { ReservationFormState, Room } from '../../types'
import { toPersianDigits } from '../../utils'

defineProps<{
  rooms: Room[]
  formError: string
  mode: 'create' | 'edit'
}>()

const form = defineModel<ReservationFormState>('form', { required: true })
const arrivalText = defineModel<string>('arrivalText', { required: true })
const departureText = defineModel<string>('departureText', { required: true })

defineEmits<{ submit: []; close: [] }>()
</script>

<template>
  <form class="drawer-content form" @submit.prevent="$emit('submit')">
    <div v-if="formError" class="form-error">
      <CircleAlert :size="18" />{{ formError }}
    </div>
    <section class="form-section">
      <h3>اطلاعات میهمان</h3>
      <label>
        <span>نام و نام خانوادگی <b>*</b></span>
        <input v-model="form.guestName" placeholder="مثلاً مریم حسینی" />
      </label>
      <div class="field-grid">
        <label>
          <span>شماره موبایل <b>*</b></span>
          <input v-model="form.phone" inputmode="tel" placeholder="۰۹۱۲..." />
        </label>
        <label>
          <span>تعداد میهمانان</span>
          <input v-model.number="form.guestCount" type="number" min="1" max="10" />
        </label>
      </div>
    </section>
    <section class="form-section">
      <h3>اطلاعات اقامت</h3>
      <label>
        <span>اتاق</span>
        <select v-model="form.roomId">
          <option v-for="room in rooms" :key="room.id" :value="room.id">
            اتاق {{ toPersianDigits(room.number) }} — {{ room.type }}
          </option>
        </select>
      </label>
      <div class="field-grid">
        <label>
          <span>تاریخ ورود (شمسی)</span>
          <input v-model="arrivalText" inputmode="numeric" placeholder="۱۴۰۵/۰۹/۲۴" />
        </label>
        <label>
          <span>تاریخ خروج (شمسی)</span>
          <input v-model="departureText" inputmode="numeric" placeholder="۱۴۰۵/۰۹/۲۶" />
        </label>
      </div>
    </section>
    <section class="form-section">
      <h3>قیمت و پرداخت</h3>
      <label>
        <span>روش قیمت‌گذاری</span>
        <select v-model="form.pricingMethod">
          <option value="room">قیمت ثابت اتاق در هر شب</option>
          <option value="person">قیمت هر نفر در هر شب</option>
        </select>
      </label>
      <div class="field-grid">
        <label>
          <span>مبلغ کل (تومان)</span>
          <input v-model.number="form.totalAmount" type="number" min="0" />
        </label>
        <label>
          <span>بیعانه (تومان)</span>
          <input v-model.number="form.deposit" type="number" min="0" />
        </label>
      </div>
      <label>
        <span>وضعیت پرداخت</span>
        <select v-model="form.paymentStatus">
          <option value="unpaid">پرداخت نشده</option>
          <option value="partial">پرداخت جزئی</option>
          <option value="paid">پرداخت کامل</option>
        </select>
      </label>
    </section>
    <section class="form-section">
      <h3>سایر اطلاعات</h3>
      <label>
        <span>یادداشت داخلی</span>
        <textarea
          v-model="form.notes"
          rows="3"
          placeholder="یادداشت‌هایی که فقط کارکنان می‌بینند"
        ></textarea>
      </label>
    </section>
    <div class="drawer-actions">
      <button type="submit" class="primary-button">
        {{ mode === 'edit' ? 'ذخیره تغییرات' : 'ثبت رزرو' }}
      </button>
      <button type="button" class="secondary-button" @click="$emit('close')">انصراف</button>
    </div>
  </form>
</template>
