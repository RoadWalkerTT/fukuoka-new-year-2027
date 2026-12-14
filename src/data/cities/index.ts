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

function withExtra(city: CityConfig, extra: Venue[]): CityConfig {
  // Flagship curated venues get top popularity default if not explicitly set
  const baseWithPop = city.venues.map((v, i) => ({
    ...v,
    popularity: v.popularity ?? Math.max(90, 99 - Math.floor(i / 3)),
  }))
  return {
    ...city,
    venues: [...baseWithPop, ...extra],
  }
}

export const CITIES: CityConfig[] = [
  withExtra(FUKUOKA_CITY, FUKUOKA_EXTRA_VENUES),
  withExtra(TOKYO_CITY, TOKYO_EXTRA_VENUES),
  withExtra(OSAKA_CITY, OSAKA_EXTRA_VENUES),
  withExtra(SAPPORO_CITY, SAPPORO_EXTRA_VENUES),
  withExtra(NAGOYA_CITY, NAGOYA_EXTRA_VENUES),
  withExtra(OKINAWA_CITY, OKINAWA_EXTRA_VENUES),
  withExtra(SENDAI_CITY, SENDAI_EXTRA_VENUES),
  withExtra(HIROSHIMA_CITY, HIROSHIMA_EXTRA_VENUES),
  withExtra(TAKAMATSU_CITY, TAKAMATSU_EXTRA_VENUES),
  withExtra(KOMATSU_CITY, KOMATSU_EXTRA_VENUES),
  withExtra(KUMAMOTO_CITY, KUMAMOTO_EXTRA_VENUES),
  withExtra(KAGOSHIMA_CITY, KAGOSHIMA_EXTRA_VENUES),
  withExtra(OITA_CITY, OITA_EXTRA_VENUES),
]

export const CITY_MAP: Record<CityId, CityConfig> = CITIES.reduce(
  (acc, city) => {
    acc[city.id] = city
    return acc
  },
  {} as Record<CityId, CityConfig>,
)

export const TOTAL_VENUES_COUNT = CITIES.reduce((sum, city) => sum + city.venues.length, 0)
