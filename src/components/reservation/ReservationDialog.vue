<script setup lang="ts">
import { computed } from 'vue'
import type {
  Reservation,
  ReservationFormState,
  Room,
} from '../../types'
import ModalDialog from '../ui/ModalDialog.vue'
import ReservationDetails from './ReservationDetails.vue'
import ReservationForm from './ReservationForm.vue'

const props = defineProps<{
  open: boolean
  mode: 'create' | 'edit' | 'view'
  selectedReservation: Reservation | null
  rooms: Room[]
  formError: string
}>()

const form = defineModel<ReservationFormState>('form', { required: true })
const arrivalText = defineModel<string>('arrivalText', { required: true })
const departureText = defineModel<string>('departureText', { required: true })

const emit = defineEmits<{
  close: []
  submit: []
  edit: [reservation: Reservation]
  cancel: []
}>()

const title = computed(() => {
  if (props.mode === 'view' && props.selectedReservation) {
    return props.selectedReservation.guestName
  }
  return props.mode === 'create' ? 'رزرو جدید' : 'ویرایش اطلاعات'
})

const eyebrow = computed(() =>
  props.mode === 'create'
    ? 'ثبت رزرو جدید'
    : props.mode === 'edit'
      ? 'ویرایش رزرو'
      : 'جزئیات رزرو',
)
</script>

<template>
  <ModalDialog :open="open" :title="title" @close="emit('close')">
    <template #header>
      <div>
        <small>{{ eyebrow }}</small>
        <h2>{{ title }}</h2>
      </div>
    </template>
    <ReservationDetails
      v-if="mode === 'view' && selectedReservation"
      :reservation="selectedReservation"
      :rooms="rooms"
      @edit="emit('edit', selectedReservation)"
      @cancel="emit('cancel')"
    />
    <ReservationForm
      v-else
      v-model:form="form"
      v-model:arrival-text="arrivalText"
      v-model:departure-text="departureText"
      :rooms="rooms"
      :form-error="formError"
      :mode="mode === 'edit' ? 'edit' : 'create'"
      @submit="emit('submit')"
      @close="emit('close')"
    />
  </ModalDialog>
</template>
