export type PaymentStatus = 'unpaid' | 'partial' | 'paid'
export type PricingMethod = 'person' | 'room'

export interface Employee {
  id: string
  name: string
  color: string
}

export interface Room {
  id: string
  number: string
  floor: number
  type: string
  beds: number
  bedrooms: number
  bathroom: string
  bedConfiguration: string
}

export interface Reservation {
  id: string
  roomId: string
  guestName: string
  phone: string
  guestCount: number
  arrival: string
  departure: string
  cancelled?: boolean
  paymentStatus: PaymentStatus
  pricingMethod: PricingMethod
  totalAmount: number
  deposit: number
  employeeId: string
  createdAt: string
  notes?: string
}

export interface ReservationFormState {
  id: string
  guestName: string
  phone: string
  guestCount: number
  roomId: string
  arrival: string
  departure: string
  paymentStatus: PaymentStatus
  pricingMethod: PricingMethod
  totalAmount: number
  deposit: number
  employeeId: string
  notes: string
}

export interface MaintenanceBlock {
  id: string
  roomId: string
  arrival: string
  departure: string
  reason: string
}
