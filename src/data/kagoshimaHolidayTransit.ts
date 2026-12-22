import type { DateKey } from '../types/almanac'

export const SAKURAJIMA_FERRY = {
  url: 'https://www.city.kagoshima.lg.jp/sakurajima-ferry/unko_jokyo/2025nenmatunenshidaiya.html',
  generalUrl: 'https://www.city.kagoshima.lg.jp/sakurajima-ferry/koro-jikoku/timetable.html',
  holidayHours: '鹿兒島港首班 04:30／尾班 23:30；櫻島港首班 04:00／尾班 23:00（日本時間）',
}

export function sakurajimaFerryNote(date: DateKey): string {
  const prefix = '櫻島渡輪非通宵；'
  if (date >= '2026-12-30' && date <= '2027-01-01') return prefix + '特別班表：' + SAKURAJIMA_FERRY.holidayHours
  if (date === '2027-01-02') return prefix + '繁忙班表：' + SAKURAJIMA_FERRY.holidayHours
  if (date === '2027-01-03') return prefix + '土日祝班表，請核對官網尾班。'
  return prefix + '請按當日官方班表核對尾班。'
}

export function needsSakurajimaFerry(venueId: string): boolean {
  return venueId === 'kagoshima-senganen' || venueId.startsWith('koj-sakurajima-') ||
    ['koj-arimura-lava', 'koj-kurokami-torii', 'koj-akamizu-scream'].includes(venueId)
}
