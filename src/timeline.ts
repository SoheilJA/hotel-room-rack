import type { Reservation } from './types'
import {
  addDays,
  formatJalaliMonth,
  fromDateKey,
  getDateRange,
  getJalaliParts,
  toDateKey,
} from './utils'

export interface TimelineBar {
  id: string
  left: number
  width: number
  startIndex: number
  nightCount: number
}

export interface RtlTimelineBar {
  left: number
  width: number
}

export interface MonthSegment {
  key: string
  label: string
  dayCount: number
  width: number
}

export function dateKeyOrdinal(key: string): number {
  const date = fromDateKey(key)
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
}

export function rangesOverlap(
  firstArrival: string,
  firstDeparture: string,
  secondArrival: string,
  secondDeparture: string,
): boolean {
  return dateKeyOrdinal(firstArrival) < dateKeyOrdinal(secondDeparture) &&
    dateKeyOrdinal(secondArrival) < dateKeyOrdinal(firstDeparture)
}

export function findReservationConflict(
  reservations: Reservation[],
  roomId: string,
  arrival: string,
  departure: string,
  ignoreId?: string,
): Reservation | undefined {
  return reservations.find((item) =>
    item.id !== ignoreId &&
    item.roomId === roomId &&
    !item.cancelled &&
    rangesOverlap(arrival, departure, item.arrival, item.departure),
  )
}

export function getTimelineBar(
  rangeStart: string,
  rangeEnd: string,
  arrival: string,
  departure: string,
  dayWidth: number,
): TimelineBar {
  const visibleStart = arrival < rangeStart ? rangeStart : arrival
  const visibleEnd = departure > rangeEnd ? rangeEnd : departure
  const startIndex = dateKeyOrdinal(visibleStart) - dateKeyOrdinal(rangeStart)
  const nightCount = dateKeyOrdinal(visibleEnd) - dateKeyOrdinal(visibleStart)
  return {
    id: '',
    left: (startIndex + 0.5) * dayWidth,
    width: nightCount * dayWidth,
    startIndex,
    nightCount,
  }
}

export function getRtlTimelineBar(
  bar: TimelineBar,
  timelineWidth: number,
): RtlTimelineBar {
  return {
    left: timelineWidth - bar.left - bar.width,
    width: bar.width,
  }
}

export function getTimelineBarsForRoom(
  reservations: Reservation[],
  roomId: string,
  rangeStart: string,
  rangeEnd: string,
  dayWidth: number,
): TimelineBar[] {
  return reservations
    .filter((item) =>
      item.roomId === roomId &&
      !item.cancelled &&
      item.departure > rangeStart &&
      item.arrival < rangeEnd,
    )
    .map((item) => ({
      ...getTimelineBar(rangeStart, rangeEnd, item.arrival, item.departure, dayWidth),
      id: item.id,
    }))
}

export function getMonthSegments(
  rangeStart: string,
  dayCount: number,
  dayWidth: number,
): MonthSegment[] {
  const segments: MonthSegment[] = []
  for (const key of getDateRange(rangeStart, dayCount)) {
    const parts = getJalaliParts(key)
    const monthKey = `${parts.year}-${parts.month}`
    const existing = segments.at(-1)
    if (existing?.key === monthKey) {
      existing.dayCount += 1
      existing.width = existing.dayCount * dayWidth
    } else {
      segments.push({
        key: monthKey,
        label: formatJalaliMonth(key),
        dayCount: 1,
        width: dayWidth,
      })
    }
  }
  return segments
}

export function normalizeDateKey(key: string): string {
  return toDateKey(fromDateKey(key))
}

export function getTimelineRangeEnd(rangeStart: string, dayCount: number): string {
  return addDays(rangeStart, dayCount)
}
