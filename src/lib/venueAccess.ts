import { STATUS_META } from '../data/sharedDays'
import type { DateKey, DaySchedule, Venue } from '../types/almanac'

export function isVerifiedOnDay(venue: Venue, date: DateKey): boolean {
  return venue.verificationLevel === 'verified' && venue.schedule[date].status !== 'unverified'
}

export function isFullyOpenOnDay(venue: Venue, date: DateKey): boolean {
  const entry = venue.schedule[date]
  return isVerifiedOnDay(venue, date) && entry.status !== 'closed' && !entry.accessWarning
}

export function accessLabel(entry: DaySchedule): string {
  if (entry.accessWarning && entry.status !== 'unverified') return '入場受限'
  return STATUS_META[entry.status].label
}

export function itineraryVenueLines(venue: Venue, date: DateKey): string[] {
  const entry = venue.schedule[date]
  const warn = entry.status === 'closed'
    ? ' [注意：當日休館]'
    : entry.status === 'unverified'
      ? ' [未能驗證：出發前請查官網]'
      : ''
  const lines = [`  - ${venue.name}｜${accessLabel(entry)} ${entry.hours}${warn}`]
  if (entry.note) lines.push(`    當日備註：${entry.note}`)
  if (entry.accessWarning) lines.push(`    通行提示：${entry.accessWarning}`)
  lines.push(`    官網：${venue.officialUrl}`)
  return lines
}
