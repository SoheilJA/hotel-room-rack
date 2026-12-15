<script setup lang="ts">
import { Search, SlidersHorizontal, X } from 'lucide-vue-next'
import type { Employee } from '../types'
import { toPersianDigits } from '../utils'

defineProps<{
  activeFilterCount: number
  employees: Employee[]
}>()

const search = defineModel<string>('search', { required: true })
const employeeFilter = defineModel<string>('employee', { required: true })
const paymentFilter = defineModel<string>('payment', { required: true })
const availabilityFilter = defineModel<string>('availability', { required: true })
const mobileFilters = defineModel<boolean>('mobileFilters', { required: true })

defineEmits<{ reset: [] }>()
</script>

<template>
  <div class="rack-toolbar">
    <div class="search-field">
      <Search :size="18" />
      <input v-model="search" type="search" placeholder="جستجوی میهمان، تلفن یا اتاق..." />
    </div>
    <button class="filter-toggle" @click="mobileFilters = !mobileFilters">
      <SlidersHorizontal :size="18" /> فیلترها
      <span v-if="activeFilterCount">{{ toPersianDigits(activeFilterCount) }}</span>
    </button>
    <div class="filter-row" :class="{ open: mobileFilters }">
      <select v-model="employeeFilter">
        <option value="">همه کارکنان</option>
        <option v-for="employee in employees" :key="employee.id" :value="employee.id">
          {{ employee.name }}
        </option>
      </select>
      <select v-model="paymentFilter">
        <option value="">وضعیت پرداخت</option>
        <option value="unpaid">پرداخت نشده</option>
        <option value="partial">پرداخت جزئی</option>
        <option value="paid">پرداخت کامل</option>
      </select>
      <select v-model="availabilityFilter">
        <option value="">وضعیت اتاق</option>
        <option value="available">آزاد امروز</option>
        <option value="occupied">اشغالی امروز</option>
      </select>
      <button v-if="activeFilterCount" class="reset-button" @click="$emit('reset')">
        <X :size="15" /> پاک کردن
      </button>
    </div>
  </div>
</template>
