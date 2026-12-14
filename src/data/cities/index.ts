import type { CityConfig, CityId, Venue } from '../../types/almanac'
import { FUKUOKA_CITY } from './fukuoka'
import { NAGOYA_CITY, OKINAWA_CITY, OSAKA_CITY, SAPPORO_CITY, TOKYO_CITY } from './majorHubs'
import {
  HIROSHIMA_CITY,
  KAGOSHIMA_CITY,
  KOMATSU_CITY,
  KUMAMOTO_CITY,
  OITA_CITY,
  SENDAI_CITY,
  TAKAMATSU_CITY,
} from './regionalHubs'

import { FUKUOKA_EXTRA_VENUES } from './extra/fukuokaExtra'
import { HIROSHIMA_EXTRA_VENUES } from './extra/hiroshimaExtra'
import { KAGOSHIMA_EXTRA_VENUES } from './extra/kagoshimaExtra'
import { KOMATSU_EXTRA_VENUES } from './extra/komatsuExtra'
import { KUMAMOTO_EXTRA_VENUES } from './extra/kumamotoExtra'
import { NAGOYA_EXTRA_VENUES } from './extra/nagoyaExtra'
import { OITA_EXTRA_VENUES } from './extra/oitaExtra'
import { OKINAWA_EXTRA_VENUES } from './extra/okinawaExtra'
import { OSAKA_EXTRA_VENUES } from './extra/osakaExtra'
import { SAPPORO_EXTRA_VENUES } from './extra/sapporoExtra'
import { SENDAI_EXTRA_VENUES } from './extra/sendaiExtra'
import { TAKAMATSU_EXTRA_VENUES } from './extra/takamatsuExtra'
import { TOKYO_EXTRA_VENUES } from './extra/tokyoExtra'
import { unverifiedSchedule, VERIFIED_2026_REGISTRY } from '../verified2026Registry'

/**
 * Strict 2026–2027 verification gate:
 * - If venue ID exists in VERIFIED_2026_REGISTRY -> apply exact 2026–2027 verified schedule & notes.
 * - Otherwise -> strip ALL unverified/past-year/weekday schedules and mark every date as "未能驗證".
 */
function enforceStrictVerification(venue: Venue): Venue {
  const verified = VERIFIED_2026_REGISTRY[venue.id]
  if (verified) {
    return {
      ...venue,
      verificationLevel: 'verified',
      verificationNote: verified.verificationNote,
      highlightTag: verified.highlightTag ?? venue.highlightTag,
      floorNotes: verified.floorNotes ?? venue.floorNotes,
      insiderTip: verified.insiderTip ?? venue.insiderTip,
      officialUrl: verified.officialUrl ?? venue.officialUrl,
      schedule: verified.schedule,
    }
  }

  return {
    ...venue,
    verificationLevel: 'unverified',
    verificationNote:
      '未能驗證：尚未查獲 2026–2027 年末年始官方或公開確認時刻，不採用往年或平日資料推估，請點選官網查證。',
    highlightTag: '2026–2027 元旦前後時刻未能驗證',
    floorNotes:
      '尚未取得本場館 2026–2027 年末年始特別營業時間或休館公告，請直接前往官方網站確認最新安排。',
    insiderTip:
      '元旦前後日本各設施常設臨時休館或縮短營業，本據點目前尚未完成 2026–2027 官方公告驗證，出發前請務必透過下方「官網」連結查核。',
    schedule: unverifiedSchedule(),
  }
}

function buildCity(city: CityConfig, extra: Venue[]): CityConfig {
  const baseWithPop = city.venues.map((v, i) => ({
    ...v,
    popularity: v.popularity ?? Math.max(90, 99 - Math.floor(i / 3)),
  }))

  const venues = [...baseWithPop, ...extra].map(enforceStrictVerification)
  return {
    ...city,
    venues,
  }
}

export const CITIES: CityConfig[] = [
  buildCity(FUKUOKA_CITY, FUKUOKA_EXTRA_VENUES),
  buildCity(TOKYO_CITY, TOKYO_EXTRA_VENUES),
  buildCity(OSAKA_CITY, OSAKA_EXTRA_VENUES),
  buildCity(SAPPORO_CITY, SAPPORO_EXTRA_VENUES),
  buildCity(NAGOYA_CITY, NAGOYA_EXTRA_VENUES),
  buildCity(OKINAWA_CITY, OKINAWA_EXTRA_VENUES),
  buildCity(SENDAI_CITY, SENDAI_EXTRA_VENUES),
  buildCity(HIROSHIMA_CITY, HIROSHIMA_EXTRA_VENUES),
  buildCity(TAKAMATSU_CITY, TAKAMATSU_EXTRA_VENUES),
  buildCity(KOMATSU_CITY, KOMATSU_EXTRA_VENUES),
  buildCity(KUMAMOTO_CITY, KUMAMOTO_EXTRA_VENUES),
  buildCity(KAGOSHIMA_CITY, KAGOSHIMA_EXTRA_VENUES),
  buildCity(OITA_CITY, OITA_EXTRA_VENUES),
]

export const CITY_MAP: Record<CityId, CityConfig> = CITIES.reduce(
  (acc, city) => {
    acc[city.id] = city
    return acc
  },
  {} as Record<CityId, CityConfig>,
)

export const TOTAL_VENUES_COUNT = CITIES.reduce((sum, city) => sum + city.venues.length, 0)
export const TOTAL_VERIFIED_COUNT = CITIES.reduce(
  (sum, city) => sum + city.venues.filter((v) => v.verificationLevel === 'verified').length,
  0,
)
export const TOTAL_UNVERIFIED_COUNT = TOTAL_VENUES_COUNT - TOTAL_VERIFIED_COUNT
