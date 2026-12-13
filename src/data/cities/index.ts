import type { CityConfig, CityId } from '../../types/almanac'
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

export const CITIES: CityConfig[] = [
  FUKUOKA_CITY,
  TOKYO_CITY,
  OSAKA_CITY,
  SAPPORO_CITY,
  NAGOYA_CITY,
  OKINAWA_CITY,
  SENDAI_CITY,
  HIROSHIMA_CITY,
  TAKAMATSU_CITY,
  KOMATSU_CITY,
  KUMAMOTO_CITY,
  KAGOSHIMA_CITY,
  OITA_CITY,
]

export const CITY_MAP: Record<CityId, CityConfig> = CITIES.reduce(
  (acc, city) => {
    acc[city.id] = city
    return acc
  },
  {} as Record<CityId, CityConfig>,
)

export const TOTAL_VENUES_COUNT = CITIES.reduce((sum, city) => sum + city.venues.length, 0)
