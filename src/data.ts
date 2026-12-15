import type { Employee, MaintenanceBlock, Reservation, Room } from './types'
import { addDays, toDateKey } from './utils'

const today = toDateKey(new Date())

export const employees: Employee[] = [
  { id: 'e1', name: 'مدیر هتل', color: '#243b53' },
  { id: 'e2', name: 'علی رضایی', color: '#2563eb' },
  { id: 'e3', name: 'محمد احمدی', color: '#7c3aed' },
  { id: 'e4', name: 'رضا کریمی', color: '#0f766e' },
  { id: 'e5', name: 'سارا محمدی', color: '#ea580c' },
]

export const rooms: Room[] = Array.from({ length: 30 }, (_, index) => {
  const floor = Math.floor(index / 10) + 1
  const roomInFloor = index % 10
  const type = roomInFloor === 9 ? 'سوئیت' : roomInFloor % 4 === 0 ? 'دوتخته' : roomInFloor % 3 === 0 ? 'کلاسیک' : 'استاندارد'
  const bedConfiguration = roomInFloor % 3 === 0
    ? 'دبل + یک سینگل'
    : roomInFloor % 2 === 0
      ? 'دبل'
      : 'دو سینگل'
  return {
    id: `r${index + 1}`,
    number: `${floor}${String(roomInFloor + 1).padStart(2, '0')}`,
    floor,
    type,
    beds: type === 'سوئیت' ? 4 : 2,
    bedrooms: type === 'سوئیت' ? 2 : 1,
    bathroom: roomInFloor % 2 === 0 ? 'سرویس فرنگی' : 'سرویس ایرانی',
    bedConfiguration,
  }
})

export const reservations: Reservation[] = [
  { id: 'b1', roomId: 'r1', guestName: 'مریم حسینی', phone: '09121234567', guestCount: 2, arrival: addDays(today, -8), departure: addDays(today, -5), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 4800000, deposit: 4800000, employeeId: 'e2', createdAt: addDays(today, -11), notes: 'ورود زودهنگام درخواست شده بود.' },
  { id: 'b2', roomId: 'r2', guestName: 'امیر نادری', phone: '09352221100', guestCount: 2, arrival: addDays(today, -2), departure: addDays(today, 3), paymentStatus: 'partial', pricingMethod: 'room', totalAmount: 7200000, deposit: 3000000, employeeId: 'e1', createdAt: addDays(today, -5) },
  { id: 'b3', roomId: 'r3', guestName: 'زهرا کاظمی', phone: '09195553322', guestCount: 1, arrival: addDays(today, 0), departure: addDays(today, 4), paymentStatus: 'paid', pricingMethod: 'person', totalAmount: 5200000, deposit: 5200000, employeeId: 'e4', createdAt: addDays(today, -4) },
  { id: 'b4', roomId: 'r4', guestName: 'حمید صادقی', phone: '09123887744', guestCount: 3, arrival: addDays(today, 1), departure: addDays(today, 6), paymentStatus: 'unpaid', pricingMethod: 'room', totalAmount: 9100000, deposit: 0, employeeId: 'e3', createdAt: addDays(today, -1) },
  { id: 'b5', roomId: 'r5', guestName: 'لیلا جعفری', phone: '09361112233', guestCount: 2, arrival: addDays(today, -1), departure: addDays(today, 2), paymentStatus: 'partial', pricingMethod: 'room', totalAmount: 5400000, deposit: 2000000, employeeId: 'e5', createdAt: addDays(today, -6) },
  { id: 'b6', roomId: 'r6', guestName: 'نیما موسوی', phone: '09121998877', guestCount: 2, arrival: addDays(today, 5), departure: addDays(today, 9), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 6800000, deposit: 6800000, employeeId: 'e2', createdAt: addDays(today, -2) },
  { id: 'b7', roomId: 'r7', guestName: 'سینا مرادی', phone: '09361234567', guestCount: 1, arrival: addDays(today, 2), departure: addDays(today, 5), paymentStatus: 'unpaid', pricingMethod: 'person', totalAmount: 3900000, deposit: 0, employeeId: 'e4', createdAt: addDays(today, -1) },
  { id: 'b8', roomId: 'r8', guestName: 'فاطمه رحیمی', phone: '09123334455', guestCount: 2, arrival: addDays(today, -3), departure: addDays(today, 1), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 6400000, deposit: 6400000, employeeId: 'e3', createdAt: addDays(today, -8) },
  { id: 'b9', roomId: 'r9', guestName: 'آرش قیامی', phone: '09357227711', guestCount: 4, arrival: addDays(today, 7), departure: addDays(today, 12), paymentStatus: 'partial', pricingMethod: 'room', totalAmount: 10200000, deposit: 4000000, employeeId: 'e1', createdAt: addDays(today, -3) },
  { id: 'b10', roomId: 'r10', guestName: 'علی رضایی', phone: '09192223344', guestCount: 2, arrival: addDays(today, 0), departure: addDays(today, 3), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 5100000, deposit: 5100000, employeeId: 'e2', createdAt: addDays(today, -6) },
  { id: 'b11', roomId: 'r11', guestName: 'پدرام ملکی', phone: '09123339988', guestCount: 2, arrival: addDays(today, -4), departure: addDays(today, 0), paymentStatus: 'paid', pricingMethod: 'person', totalAmount: 4900000, deposit: 4900000, employeeId: 'e2', createdAt: addDays(today, -9) },
  { id: 'b12', roomId: 'r12', guestName: 'مهسا صبوری', phone: '09356881200', guestCount: 3, arrival: addDays(today, 3), departure: addDays(today, 8), paymentStatus: 'partial', pricingMethod: 'room', totalAmount: 8700000, deposit: 2500000, employeeId: 'e4', createdAt: addDays(today, -2) },
  { id: 'b13', roomId: 'r13', guestName: 'کیان تیموری', phone: '09121110044', guestCount: 2, arrival: addDays(today, -1), departure: addDays(today, 5), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 8200000, deposit: 8200000, employeeId: 'e3', createdAt: addDays(today, -7) },
  { id: 'b14', roomId: 'r14', guestName: 'ترانه نجفی', phone: '09351114477', guestCount: 1, arrival: addDays(today, 6), departure: addDays(today, 10), paymentStatus: 'unpaid', pricingMethod: 'person', totalAmount: 4600000, deposit: 0, employeeId: 'e5', createdAt: addDays(today, -1) },
  { id: 'b15', roomId: 'r15', guestName: 'سامان فرهمند', phone: '09123221155', guestCount: 2, arrival: addDays(today, 1), departure: addDays(today, 4), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 5600000, deposit: 5600000, employeeId: 'e1', createdAt: addDays(today, -4) },
  { id: 'b16', roomId: 'r16', guestName: 'روژان امینی', phone: '09368889900', guestCount: 2, arrival: addDays(today, -6), departure: addDays(today, -2), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 7100000, deposit: 7100000, employeeId: 'e2', createdAt: addDays(today, -10) },
  { id: 'b17', roomId: 'r17', guestName: 'بهزاد عباسی', phone: '09121009090', guestCount: 3, arrival: addDays(today, 8), departure: addDays(today, 13), paymentStatus: 'partial', pricingMethod: 'room', totalAmount: 9400000, deposit: 3000000, employeeId: 'e4', createdAt: addDays(today, -2) },
  { id: 'b18', roomId: 'r18', guestName: 'مونا آریا', phone: '09352229911', guestCount: 1, arrival: addDays(today, -2), departure: addDays(today, 2), cancelled: true, paymentStatus: 'unpaid', pricingMethod: 'person', totalAmount: 3600000, deposit: 0, employeeId: 'e5', createdAt: addDays(today, -5), notes: 'رزرو لغو شد.' },
  { id: 'b19', roomId: 'r19', guestName: 'حسین جوادی', phone: '09127778866', guestCount: 2, arrival: addDays(today, 4), departure: addDays(today, 7), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 5900000, deposit: 5900000, employeeId: 'e3', createdAt: addDays(today, -3) },
  { id: 'b20', roomId: 'r20', guestName: 'نسرین زاهدی', phone: '09357770011', guestCount: 2, arrival: addDays(today, 0), departure: addDays(today, 5), paymentStatus: 'partial', pricingMethod: 'room', totalAmount: 7600000, deposit: 2500000, employeeId: 'e2', createdAt: addDays(today, -5) },
  { id: 'b21', roomId: 'r21', guestName: 'فرهاد یوسفی', phone: '09128882244', guestCount: 2, arrival: addDays(today, 2), departure: addDays(today, 6), paymentStatus: 'unpaid', pricingMethod: 'room', totalAmount: 6900000, deposit: 0, employeeId: 'e1', createdAt: addDays(today, -1) },
  { id: 'b22', roomId: 'r22', guestName: 'الهام شریفی', phone: '09351231212', guestCount: 1, arrival: addDays(today, 9), departure: addDays(today, 12), paymentStatus: 'unpaid', pricingMethod: 'person', totalAmount: 4200000, deposit: 0, employeeId: 'e4', createdAt: addDays(today, 0) },
  { id: 'b23', roomId: 'r23', guestName: 'آرمان رستمی', phone: '09124344343', guestCount: 3, arrival: addDays(today, -1), departure: addDays(today, 3), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 7300000, deposit: 7300000, employeeId: 'e5', createdAt: addDays(today, -4) },
  { id: 'b24', roomId: 'r24', guestName: 'نگار محمودی', phone: '09359696969', guestCount: 2, arrival: addDays(today, 5), departure: addDays(today, 9), paymentStatus: 'partial', pricingMethod: 'room', totalAmount: 6600000, deposit: 2000000, employeeId: 'e3', createdAt: addDays(today, -2) },
  { id: 'b25', roomId: 'r25', guestName: 'آبتین کاویانی', phone: '09121414141', guestCount: 2, arrival: addDays(today, 0), departure: addDays(today, 4), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 8000000, deposit: 8000000, employeeId: 'e2', createdAt: addDays(today, -5) },
  { id: 'b26', roomId: 'r26', guestName: 'کیمیا بهرامی', phone: '09364455455', guestCount: 1, arrival: addDays(today, 3), departure: addDays(today, 7), paymentStatus: 'unpaid', pricingMethod: 'person', totalAmount: 4100000, deposit: 0, employeeId: 'e4', createdAt: addDays(today, -1) },
  { id: 'b27', roomId: 'r27', guestName: 'یاسین زمانی', phone: '09123232323', guestCount: 2, arrival: addDays(today, -3), departure: addDays(today, 1), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 6600000, deposit: 6600000, employeeId: 'e1', createdAt: addDays(today, -8) },
  { id: 'b28', roomId: 'r28', guestName: 'مهدی رمضانی', phone: '09354545454', guestCount: 2, arrival: addDays(today, 6), departure: addDays(today, 11), paymentStatus: 'partial', pricingMethod: 'room', totalAmount: 8600000, deposit: 3000000, employeeId: 'e5', createdAt: addDays(today, -2) },
  { id: 'b29', roomId: 'r29', guestName: 'پارسا حیدری', phone: '09121313131', guestCount: 3, arrival: addDays(today, 1), departure: addDays(today, 5), paymentStatus: 'paid', pricingMethod: 'room', totalAmount: 7800000, deposit: 7800000, employeeId: 'e3', createdAt: addDays(today, -4) },
  { id: 'b30', roomId: 'r30', guestName: 'سارا بهمنی', phone: '09362121212', guestCount: 2, arrival: addDays(today, 0), departure: addDays(today, 3), paymentStatus: 'partial', pricingMethod: 'room', totalAmount: 7100000, deposit: 2500000, employeeId: 'e2', createdAt: addDays(today, -3) },
  { id: 'b31', roomId: 'r10', guestName: 'محمد احمدی', phone: '09129990011', guestCount: 2, arrival: addDays(today, 3), departure: addDays(today, 6), paymentStatus: 'unpaid', pricingMethod: 'room', totalAmount: 5800000, deposit: 0, employeeId: 'e3', createdAt: addDays(today, -1) },
]

export const maintenanceBlocks: MaintenanceBlock[] = [
  { id: 'm1', roomId: 'r3', arrival: addDays(today, 7), departure: addDays(today, 9), reason: 'تعمیر تهویه' },
  { id: 'm2', roomId: 'r12', arrival: addDays(today, -2), departure: addDays(today, 1), reason: 'بازرسی سرویس' },
  { id: 'm3', roomId: 'r22', arrival: addDays(today, 3), departure: addDays(today, 6), reason: 'تعمیر حمام' },
  { id: 'm4', roomId: 'r27', arrival: addDays(today, 9), departure: addDays(today, 12), reason: 'رنگ‌آمیزی' },
]
