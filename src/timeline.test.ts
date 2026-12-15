import { describe, expect, it } from 'vitest'
import type { Reservation } from './types'
import {
  findReservationConflict,
  getMonthSegments,
  getRtlTimelineBar,
  getTimelineBar,
  getTimelineBarsForRoom,
  rangesOverlap,
} from './timeline'
import { formatMoney, parseJalaliInput } from './utils'

const dayWidth = 82

function reservation(
  id: string,
  arrival: string,
  departure: string,
): Reservation {
  return {
    id,
    roomId: 'r101',
    guestName: id,
    phone: '09121234567',
    guestCount: 2,
    arrival,
    departure,
    paymentStatus: 'paid',
    pricingMethod: 'room',
    totalAmount: 0,
    deposit: 0,
    employeeId: 'e2',
    createdAt: arrival,
  }
}

describe('same-day checkout and check-in', () => {
  it('renders adjacent Jalali reservations at the exact shared boundary', () => {
    const firstArrival = parseJalaliInput('۱۴۰۵/۰۸/۰۲')!
    const sharedDate = parseJalaliInput('۱۴۰۵/۰۸/۰۵')!
    const secondDeparture = parseJalaliInput('۱۴۰۵/۰۸/۰۸')!
    const rangeStart = parseJalaliInput('۱۴۰۵/۰۸/۰۱')!
    const rangeEnd = parseJalaliInput('۱۴۰۵/۰۸/۱۰')!
    const first = reservation('ali', firstArrival, sharedDate)
    const second = reservation('mohammad', sharedDate, secondDeparture)

    expect(rangesOverlap(first.arrival, first.departure, second.arrival, second.departure)).toBe(false)
    expect(findReservationConflict([first], 'r101', second.arrival, second.departure)).toBeUndefined()

    const bars = getTimelineBarsForRoom(
      [first, second],
      'r101',
      rangeStart,
      rangeEnd,
      dayWidth,
    )

    expect(bars).toHaveLength(2)
    expect(bars.map((bar) => bar.id)).toEqual(['ali', 'mohammad'])
    expect(bars[0].left).toBe(1.5 * dayWidth)
    expect(bars[0].width).toBe(3 * dayWidth)
    expect(bars[1].left).toBe(4.5 * dayWidth)
    expect(bars[1].width).toBe(3 * dayWidth)
    expect(bars[0].left + bars[0].width).toBe(bars[1].left)

    const timelineWidth = 10 * dayWidth
    const firstRtl = getRtlTimelineBar(
      getTimelineBar(rangeStart, rangeEnd, firstArrival, sharedDate, dayWidth),
      timelineWidth,
    )
    const secondRtl = getRtlTimelineBar(
      getTimelineBar(rangeStart, rangeEnd, sharedDate, secondDeparture, dayWidth),
      timelineWidth,
    )
    expect(firstRtl.left).toBe(secondRtl.left + secondRtl.width)
  })

  it('rejects a third reservation that overlaps either occupied range', () => {
    const firstArrival = parseJalaliInput('۱۴۰۵/۰۸/۰۲')!
    const sharedDate = parseJalaliInput('۱۴۰۵/۰۸/۰۵')!
    const secondDeparture = parseJalaliInput('۱۴۰۵/۰۸/۰۸')!
    const first = reservation('ali', firstArrival, sharedDate)
    const second = reservation('mohammad', sharedDate, secondDeparture)

    expect(findReservationConflict(
      [first, second],
      'r101',
      parseJalaliInput('۱۴۰۵/۰۸/۰۴')!,
      parseJalaliInput('۱۴۰۵/۰۸/۰۶')!,
    )?.id).toBe('ali')

    expect(findReservationConflict(
      [first, second],
      'r101',
      parseJalaliInput('۱۴۰۵/۰۸/۰۵')!,
      parseJalaliInput('۱۴۰۵/۰۸/۰۶')!,
    )?.id).toBe('mohammad')
  })
})

describe('Jalali month header', () => {
  it('splits a timeline across a Jalali month boundary', () => {
    const rangeStart = parseJalaliInput('۱۴۰۵/۰۸/۲۹')!
    const segments = getMonthSegments(rangeStart, 5, dayWidth)

    expect(segments).toHaveLength(2)
    expect(segments.map((segment) => segment.dayCount)).toEqual([2, 3])
    expect(segments.map((segment) => segment.width)).toEqual([2 * dayWidth, 3 * dayWidth])
    expect(segments[0].label).toContain('آبان')
    expect(segments[1].label).toContain('آذر')
  })

  describe('reservation amounts', () => {
    it('formats all amount fields with three-digit separators', () => {
      expect(formatMoney(200000000)).toBe('200,000,000 تومان')
    })
  })
})
