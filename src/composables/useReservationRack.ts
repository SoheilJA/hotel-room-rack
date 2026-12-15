import { computed, reactive, ref } from 'vue'
import {
  employees,
  maintenanceBlocks,
  reservations as initialReservations,
  rooms,
} from '../data'
import type { Reservation, ReservationFormState } from '../types'
import { findReservationConflict, getMonthSegments } from '../timeline'
import {
  addDays,
  formatJalaliInput,
  getDateRange,
  parseJalaliInput,
  toDateKey,
} from '../utils'

export function useReservationRack() {
  const dayWidth = 82
  const today = toDateKey(new Date())
  const rangeStart = ref(today)
  const viewDays = ref(14)
  const reservationState = ref<Reservation[]>(
    initialReservations.map((item) => ({ ...item })),
  )
  const search = ref('')
  const employeeFilter = ref('')
  const paymentFilter = ref('')
  const availabilityFilter = ref('')
  const mobileFilters = ref(false)
  const drawerOpen = ref(false)
  const drawerMode = ref<'create' | 'edit' | 'view'>('view')
  const selectedReservation = ref<Reservation | null>(null)
  const formError = ref('')
  const toast = ref('')
  const pickerValue = ref(formatJalaliInput(today))
  const formArrivalText = ref('')
  const formDepartureText = ref('')

  const dateRange = computed(() =>
    getDateRange(rangeStart.value, viewDays.value),
  )
  const monthSegments = computed(() =>
    getMonthSegments(rangeStart.value, viewDays.value, dayWidth),
  )

  const form = reactive<ReservationFormState>({
    id: '',
    guestName: '',
    phone: '',
    guestCount: 2,
    roomId: '',
    arrival: '',
    departure: '',
    paymentStatus: 'unpaid',
    pricingMethod: 'room',
    totalAmount: 0,
    deposit: 0,
    employeeId: 'e1',
    notes: '',
  })

  const activeFilterCount = computed(() =>
    [employeeFilter.value, paymentFilter.value, availabilityFilter.value]
      .filter(Boolean).length,
  )

  const filteredRooms = computed(() =>
    rooms.filter((room) => {
      const query = search.value.trim()
      if (
        query &&
        !room.number.includes(query) &&
        !reservationState.value.some(
          (item) =>
            item.roomId === room.id &&
            (item.guestName.includes(query) || item.phone.includes(query)),
        )
      ) return false
      if (
        employeeFilter.value &&
        !reservationState.value.some(
          (item) =>
            item.roomId === room.id &&
            item.employeeId === employeeFilter.value,
        )
      ) return false
      if (
        paymentFilter.value &&
        !reservationState.value.some(
          (item) =>
            item.roomId === room.id &&
            item.paymentStatus === paymentFilter.value,
        )
      ) return false
      if (availabilityFilter.value) {
        const available = !reservationState.value.some(
          (item) =>
            item.roomId === room.id &&
            !item.cancelled &&
            item.arrival <= today &&
            item.departure > today,
        )
        if (availabilityFilter.value === 'available' && !available) return false
        if (availabilityFilter.value === 'occupied' && available) return false
      }
      return true
    }),
  )

  const visibleReservations = computed(() =>
    reservationState.value.filter(
      (item) =>
        !item.cancelled &&
        item.departure > dateRange.value[0] &&
        item.arrival <= dateRange.value[dateRange.value.length - 1],
    ),
  )

  const summary = computed(() => {
    const occupied = rooms.filter((room) =>
      reservationState.value.some(
        (item) =>
          item.roomId === room.id &&
          !item.cancelled &&
          item.arrival <= today &&
          item.departure > today,
      ),
    )
    const arrivals = reservationState.value.filter(
      (item) => !item.cancelled && item.arrival === today,
    )
    const departures = reservationState.value.filter(
      (item) => !item.cancelled && item.departure === today,
    )
    return {
      total: rooms.length,
      occupied: occupied.length,
      available: rooms.length - occupied.length,
      arrivals: arrivals.length,
      departures: departures.length,
      occupancy: Math.round((occupied.length / rooms.length) * 100),
    }
  })

  function resetFilters() {
    search.value = ''
    employeeFilter.value = ''
    paymentFilter.value = ''
    availabilityFilter.value = ''
  }

  function navigateDays(amount: number) {
    rangeStart.value = addDays(rangeStart.value, amount)
  }

  function goToday() {
    rangeStart.value = today
  }

  function setPeriod(days: number) {
    viewDays.value = days
    rangeStart.value = today
  }

  function openCreate(roomId: string, arrival: string) {
    Object.assign(form, {
      id: '',
      guestName: '',
      phone: '',
      guestCount: 2,
      roomId,
      arrival,
      departure: addDays(arrival, 2),
      paymentStatus: 'unpaid',
      pricingMethod: 'room',
      totalAmount: 0,
      deposit: 0,
      employeeId: 'e1',
      notes: '',
    })
    selectedReservation.value = null
    formArrivalText.value = formatJalaliInput(arrival)
    formDepartureText.value = formatJalaliInput(addDays(arrival, 2))
    drawerMode.value = 'create'
    formError.value = ''
    drawerOpen.value = true
  }

  function openView(item: Reservation) {
    selectedReservation.value = item
    drawerMode.value = 'view'
    drawerOpen.value = true
  }

  function openEdit(item: Reservation) {
    Object.assign(form, item)
    selectedReservation.value = item
    formArrivalText.value = formatJalaliInput(item.arrival)
    formDepartureText.value = formatJalaliInput(item.departure)
    drawerMode.value = 'edit'
    formError.value = ''
    drawerOpen.value = true
  }

  function hasConflict(
    roomId: string,
    arrival: string,
    departure: string,
    ignoreId?: string,
  ) {
    const reservationConflict = findReservationConflict(
      reservationState.value,
      roomId,
      arrival,
      departure,
      ignoreId,
    )
    if (reservationConflict) return reservationConflict
    return maintenanceBlocks.find(
      (block) =>
        block.roomId === roomId &&
        arrival < block.departure &&
        departure > block.arrival,
    )
  }

  function saveReservation() {
    formError.value = ''
    if (!form.guestName.trim() || !form.phone.trim()) {
      formError.value = 'نام میهمان و شماره تماس الزامی است.'
      return
    }
    const parsedArrival = parseJalaliInput(formArrivalText.value)
    const parsedDeparture = parseJalaliInput(formDepartureText.value)
    if (!parsedArrival || !parsedDeparture) {
      formError.value = 'تاریخ‌ها باید با فرمت شمسی ۱۴۰۵/۰۹/۲۴ وارد شوند.'
      return
    }
    form.arrival = parsedArrival
    form.departure = parsedDeparture
    if (!/^09\d{9}$/.test(form.phone.replace(/\s/g, ''))) {
      formError.value = 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.'
      return
    }
    if (form.departure <= form.arrival) {
      formError.value = 'تاریخ خروج باید پس از تاریخ ورود باشد.'
      return
    }
    const conflict = hasConflict(
      form.roomId,
      form.arrival,
      form.departure,
      form.id || undefined,
    )
    if (conflict) {
      const conflictType = 'guestName' in conflict ? 'رزرو' : 'تعمیر'
      formError.value = `تداخل ${conflictType}: اتاق در تاریخ‌های ${formatJalaliInput(conflict.arrival)} تا ${formatJalaliInput(conflict.departure)} در دسترس نیست.`
      return
    }
    const payload: Reservation = {
      id: form.id || `b${Date.now()}`,
      roomId: form.roomId,
      guestName: form.guestName.trim(),
      phone: form.phone.trim(),
      guestCount: Number(form.guestCount),
      arrival: form.arrival,
      departure: form.departure,
      paymentStatus: form.paymentStatus,
      pricingMethod: form.pricingMethod,
      totalAmount: Number(form.totalAmount),
      deposit: Number(form.deposit),
      employeeId: form.employeeId,
      createdAt: form.id
        ? (selectedReservation.value?.createdAt ?? today)
        : today,
      notes: form.notes,
    }
    if (form.id) {
      const index = reservationState.value.findIndex(
        (item) => item.id === form.id,
      )
      reservationState.value[index] = payload
      selectedReservation.value = payload
      drawerMode.value = 'view'
    } else {
      reservationState.value.push(payload)
      selectedReservation.value = payload
      drawerMode.value = 'view'
    }
    toast.value = form.id ? 'رزرو با موفقیت ویرایش شد.' : 'رزرو جدید ثبت شد.'
    window.setTimeout(() => {
      toast.value = ''
    }, 2600)
  }

  function cancelReservation() {
    if (!selectedReservation.value) return
    if (
      !window.confirm(
        'آیا از لغو این رزرو مطمئن هستید؟ اتاق برای سایر میهمانان آزاد می‌شود.',
      )
    ) return
    const index = reservationState.value.findIndex(
      (item) => item.id === selectedReservation.value?.id,
    )
    if (index >= 0) {
      reservationState.value[index] = {
        ...reservationState.value[index],
        cancelled: true,
      }
      selectedReservation.value = reservationState.value[index]
    }
    toast.value = 'رزرو لغو شد و اتاق آزاد شد.'
    window.setTimeout(() => {
      toast.value = ''
    }, 2600)
  }

  function closeDrawer() {
    drawerOpen.value = false
    formError.value = ''
  }

  function applyJalaliPicker() {
    const parsed = parseJalaliInput(pickerValue.value)
    if (!parsed) {
      toast.value = 'فرمت تاریخ باید مانند ۱۴۰۵/۰۹/۲۴ باشد.'
      window.setTimeout(() => {
        toast.value = ''
      }, 2400)
      return
    }
    rangeStart.value = parsed
  }

  return {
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
  }
}
