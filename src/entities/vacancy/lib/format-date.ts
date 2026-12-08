import { tz } from '@date-fns/tz'
import { differenceInCalendarDays, differenceInHours, format, formatDistanceStrict } from 'date-fns'
import { uk } from 'date-fns/locale'

const inKyiv = tz('Europe/Kyiv')

export function formatRelativeDate(iso: string, now: Date = new Date()): string {
  const date = new Date(iso)
  if (
    differenceInHours(now, date) >= 24 &&
    differenceInCalendarDays(now, date, { in: inKyiv }) === 1
  ) {
    return 'вчора'
  }
  return (
    formatDistanceStrict(date, now, { addSuffix: true, locale: uk })
      // date-fns uk locale spells "дні" with a Latin "i".
      .replace('днi', 'дні')
  )
}

export function formatFullDate(iso: string): string {
  return format(new Date(iso), 'd MMMM yyyy', { locale: uk, in: inKyiv })
}
