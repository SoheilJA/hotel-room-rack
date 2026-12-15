<script setup lang="ts">
import { Check, CircleAlert, Plus, Sparkles } from 'lucide-vue-next'
import AppHeader from './components/AppHeader.vue'
import EmployeeLegend from './components/EmployeeLegend.vue'
import OperationalSummary from './components/OperationalSummary.vue'
import PeriodToolbar from './components/PeriodToolbar.vue'
import ReservationToolbar from './components/ReservationToolbar.vue'
import ReservationDialog from './components/reservation/ReservationDialog.vue'
import ReservationTimeline from './components/timeline/ReservationTimeline.vue'
import { useReservationRack } from './composables/useReservationRack'

const {
  dayWidth,
  today,
  rangeStart,
  viewDays,
  search,
  employeeFilter,
  paymentFilter,
  availabilityFilter,
  mobileFilters,
  drawerOpen,
  drawerMode,
  selectedReservation,
  formError,
  toast,
  pickerValue,
  formArrivalText,
  formDepartureText,
  form,
  dateRange,
  monthSegments,
  activeFilterCount,
  filteredRooms,
  visibleReservations,
  summary,
  employees,
  rooms,
  maintenanceBlocks,
  resetFilters,
  navigateDays,
  goToday,
  setPeriod,
  openCreate,
  openView,
  openEdit,
  saveReservation,
  cancelReservation,
  closeDrawer,
  applyJalaliPicker,
} = useReservationRack()
</script>

<template>
  <div class="app-shell min-h-screen">
    <AppHeader />

    <main class="main w-full px-4 sm:px-6 lg:px-8">
      <section class="page-heading">
        <div>
          <div class="eyebrow"><Sparkles :size="15" /> پنل عملیات روزانه</div>
          <h1>برنامه رزرو اتاق‌ها</h1>
          <p>وضعیت اتاق‌ها، ورودها و خروج‌ها را یک‌جا ببینید و رزروهای جدید را سریع ثبت کنید.</p>
        </div>
        <button class="primary-button" @click="openCreate('r1', today)">
          <Plus :size="19" /> رزرو جدید
        </button>
      </section>

      <OperationalSummary :summary="summary" />

      <section class="rack-card">
        <ReservationToolbar
          v-model:search="search"
          v-model:employee="employeeFilter"
          v-model:payment="paymentFilter"
          v-model:availability="availabilityFilter"
          v-model:mobile-filters="mobileFilters"
          :active-filter-count="activeFilterCount"
          :employees="employees"
          @reset="resetFilters"
        />

        <PeriodToolbar
          v-model:picker-value="pickerValue"
          :view-days="viewDays"
          @navigate="navigateDays"
          @today="goToday"
          @period="setPeriod"
          @apply="applyJalaliPicker"
        />

        <EmployeeLegend :employees="employees" />

        <ReservationTimeline
          :rooms="filteredRooms"
          :date-range="dateRange"
          :month-segments="monthSegments"
          :reservations="visibleReservations"
          :maintenance-blocks="maintenanceBlocks"
          :employees="employees"
          :today="today"
          :range-start="rangeStart"
          :view-days="viewDays"
          :day-width="dayWidth"
          @create="openCreate"
          @view="openView"
        />

        <div class="rack-footer">
          <span><i class="dot available"></i> اتاق آزاد</span>
          <span><i class="dot reserved"></i> رزرو</span>
          <span><i class="dot maintenance"></i> تعمیر و غیرقابل استفاده</span>
          <span class="footer-tip">
            <CircleAlert :size="14" /> تاریخ خروج آزاد است؛ روی هر خانه خالی کلیک کنید تا رزرو ثبت شود.
          </span>
        </div>
      </section>
    </main>

    <ReservationDialog
      :open="drawerOpen"
      :mode="drawerMode"
      :selected-reservation="selectedReservation"
      :rooms="rooms"
      :form-error="formError"
      v-model:form="form"
      v-model:arrival-text="formArrivalText"
      v-model:departure-text="formDepartureText"
      @close="closeDrawer"
      @submit="saveReservation"
      @edit="openEdit"
      @cancel="cancelReservation"
    />

    <Transition name="toast">
      <div v-if="toast" class="toast"><Check :size="18" />{{ toast }}</div>
    </Transition>
  </div>
</template>
