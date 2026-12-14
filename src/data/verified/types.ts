import type { DateKey, DaySchedule } from '../../types/almanac'

export interface VerifiedVenueRecord {
  verificationNote: string
  highlightTag?: string
  floorNotes?: string
  insiderTip?: string
  officialUrl?: string
  schedule: Record<DateKey, DaySchedule>
}

export function unverifiedSchedule(
  note = '尚未查獲 2026–2027 官方公告',
): Record<DateKey, DaySchedule> {
  const cell: DaySchedule = { status: 'unverified', hours: '未能驗證', note }
  return {
    '2026-12-29': cell,
    '2026-12-30': cell,
    '2026-12-31': cell,
    '2027-01-01': cell,
    '2027-01-02': cell,
    '2027-01-03': cell,
    '2027-01-04': cell,
    '2027-01-05': cell,
  }
}

export const UV = (note = '當日確切時刻尚未公布，請核對官網'): DaySchedule => ({
  status: 'unverified',
  hours: '未能驗證',
  note,
})

export function mkVerified(
  base: DaySchedule,
  overrides: Partial<Record<DateKey, DaySchedule>>,
): Record<DateKey, DaySchedule> {
  return {
    '2026-12-29': overrides['2026-12-29'] ?? base,
    '2026-12-30': overrides['2026-12-30'] ?? base,
    '2026-12-31': overrides['2026-12-31'] ?? base,
    '2027-01-01': overrides['2027-01-01'] ?? base,
    '2027-01-02': overrides['2027-01-02'] ?? base,
    '2027-01-03': overrides['2027-01-03'] ?? base,
    '2027-01-04': overrides['2027-01-04'] ?? base,
    '2027-01-05': overrides['2027-01-05'] ?? base,
  }
}
