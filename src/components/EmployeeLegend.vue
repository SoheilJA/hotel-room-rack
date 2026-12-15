<script setup lang="ts">
import { ArrowLeftRight, Info } from 'lucide-vue-next'
import type { Employee } from '../types'

defineProps<{ employees: Employee[] }>()
</script>

<template>
  <div class="legend">
    <span class="legend-title">رنگ کارکنان</span>
    <span v-for="employee in employees" :key="employee.id">
      <i :style="{ background: employee.color }"></i>{{ employee.name }}
    </span>
    <span class="turnover-legend"><ArrowLeftRight :size="13" /> تخلیه / ورود هم‌روز</span>
    <span class="legend-note"><Info :size="14" /> رنگ رزرو متعلق به حساب کارمند است.</span>
  </div>
</template>
