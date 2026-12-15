import * as jalaali from 'jalaali-js'
import { CalendarDate, PersianCalendar } from '@internationalized/date'

const persianDigits = '۰۱۲۳۴۵۶۷۸۹'
const persianWeekdays = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه']
const persianMonths = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند',
]

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)])
}

export function toDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function fromDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function addDays(key: string, amount: number): string {
  const date = fromDateKey(key)
  date.setDate(date.getDate() + amount)
  return toDateKey(date)
}

export function getDateRange(start: string, count: number): string[] {
  return Array.from({ length: count }, (_, index) => addDays(start, index))
}

export function formatJalali(key: string, withMonth = false): string {
  const date = fromDateKey(key)
  const jalali = jalaali.toJalaali(date)
  const day = toPersianDigits(jalali.jd)
  if (!withMonth) return day
  return `${day} ${persianMonths[jalali.jm - 1]}`
}

export function formatJalaliFull(key: string): string {
  const date = fromDateKey(key)
  const jalali = jalaali.toJalaali(date)
  return `${toPersianDigits(jalali.jd)} ${persianMonths[jalali.jm - 1]} ${toPersianDigits(jalali.jy)}`
}

export function getJalaliParts(key: string): { year: number; month: number; day: number } {
  const jalali = jalaali.toJalaali(fromDateKey(key))
  return { year: jalali.jy, month: jalali.jm, day: jalali.jd }
}

export function formatJalaliMonth(key: string): string {
  const parts = getJalaliParts(key)
  return `${persianMonths[parts.month - 1]} ${toPersianDigits(parts.year)}`
}

export function formatJalaliInput(key: string): string {
  const date = fromDateKey(key)
  const jalali = jalaali.toJalaali(date)
  return `${toPersianDigits(jalali.jy)}/${toPersianDigits(jalali.jm)}/${toPersianDigits(jalali.jd)}`
}

export function toPersianCalendarDate(key: string): CalendarDate {
  const parts = getJalaliParts(key)
  return new CalendarDate(new PersianCalendar(), parts.year, parts.month, parts.day)
}

export function formatPersianCalendarDate(value: {
  year: number
  month: number
  day: number
}): string {
  return `${toPersianDigits(value.year)}/${toPersianDigits(value.month)}/${toPersianDigits(value.day)}`
}

export function parseJalaliInput(value: string): string | null {
  const normalized = value.replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
  const match = normalized.match(/(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/)
  if (!match) return null
  const [year, month, day] = match.slice(1).map(Number)
  try {
    const gregorian = jalaali.toGregorian(year, month, day)
    return toDateKey(new Date(gregorian.gy, gregorian.gm - 1, gregorian.gd))
  } catch {
    return null
  }
}

export function getWeekday(key: string): string {
  return persianWeekdays[fromDateKey(key).getDay()]
}

export function isWeekend(key: string): boolean {
  const day = fromDateKey(key).getDay()
  return day === 5
}

export function formatMoney(value: number): string {
  return `${new Intl.NumberFormat('en-US').format(value)} تومان`
}

export function formatPhone(value: string): string {
  return toPersianDigits(value)
}
