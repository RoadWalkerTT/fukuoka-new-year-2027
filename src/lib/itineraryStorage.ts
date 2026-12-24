import type { CityConfig, CityId, DateKey } from '../types/almanac'

export const STORAGE_KEY = 'jp_hkg_ny_2026_2027_itineraries_v2'
export const LEGACY_STORAGE_KEY = 'fukuoka_ny_2026_2027_itinerary_v1'

export type CityItineraries = Record<CityId, Record<DateKey, string[]>>

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function own(value: unknown, key: string): unknown {
  return record(value) && Object.hasOwn(value, key) ? value[key] : undefined
}

export function parseCityParam(search: string, cities: readonly CityConfig[]): CityId {
  try {
    const param = new URLSearchParams(search).get('city')
    return cities.find((city) => city.id === param)?.id ?? 'fukuoka'
  } catch {
    return 'fukuoka'
  }
}

/**
 * Never spread persisted objects into application state: only known city IDs,
 * dates and venue IDs from the current catalogue may become itinerary entries.
 * Retain the first occurrence of each valid venue in its original order.
 */
export function validateItineraries(
  parsed: unknown,
  cities: readonly CityConfig[],
  dates: readonly DateKey[],
  legacy = false,
): CityItineraries {
  const result = {} as CityItineraries
  for (const city of cities) {
    const allowedVenues = new Set(city.venues.map((venue) => venue.id))
    const cityValue = legacy ? (city.id === 'fukuoka' ? parsed : undefined) : own(parsed, city.id)
    const dayMap = {} as Record<DateKey, string[]>
    for (const date of dates) {
      const value = own(cityValue, date)
      dayMap[date] = Array.isArray(value)
        ? [...new Set(value.filter((id): id is string => typeof id === 'string' && allowedVenues.has(id)))]
        : []
    }
    result[city.id] = dayMap
  }
  return result
}

export function restoreItineraries(
  storage: Pick<Storage, 'getItem'>,
  cities: readonly CityConfig[],
  dates: readonly DateKey[],
): CityItineraries {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    // A present v2 record is authoritative, including an empty plan. Do not
    // resurrect legacy data after a malformed or intentionally cleared v2.
    if (raw !== null) return validateItineraries(JSON.parse(raw), cities, dates)
    const legacy = storage.getItem(LEGACY_STORAGE_KEY)
    if (legacy !== null) return validateItineraries(JSON.parse(legacy), cities, dates, true)
  } catch {
    // The browser can deny storage access or the saved value may be invalid JSON.
  }
  return validateItineraries(undefined, cities, dates)
}
