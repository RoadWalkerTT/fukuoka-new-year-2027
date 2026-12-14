import { useEffect, useMemo, useState } from 'react'
import { CityDepartureBar } from './components/CityDepartureBar'
import { EventsNightBand } from './components/EventsNightBand'
import { HeroMasthead } from './components/HeroMasthead'
import { ItineraryDrawer } from './components/ItineraryDrawer'
import { Navbar } from './components/Navbar'
import { OpeningMatrix } from './components/OpeningMatrix'
import { VenueDetailModal } from './components/VenueDetailModal'
import { VenueRadar } from './components/VenueRadar'
import {
  CITIES,
  CITY_MAP,
  TOTAL_UNVERIFIED_COUNT,
  TOTAL_VENUES_COUNT,
  TOTAL_VERIFIED_COUNT,
} from './data/cities'
import { BASE_DAYS } from './data/sharedDays'
import type { CityId, DateKey, DayMeta, Venue } from './types/almanac'

const STORAGE_KEY = 'jp_hkg_ny_2026_2027_itineraries_v2'

function createEmptyDayMap(): Record<DateKey, string[]> {
  return {
    '2026-12-29': [],
    '2026-12-30': [],
    '2026-12-31': [],
    '2027-01-01': [],
    '2027-01-02': [],
    '2027-01-03': [],
    '2027-01-04': [],
    '2027-01-05': [],
  }
}

function createEmptyAllItineraries(): Record<CityId, Record<DateKey, string[]>> {
  return CITIES.reduce(
    (acc, city) => {
      acc[city.id] = createEmptyDayMap()
      return acc
    },
    {} as Record<CityId, Record<DateKey, string[]>>,
  )
}

function loadInitialItineraries(): Record<CityId, Record<DateKey, string[]>> {
  const base = createEmptyAllItineraries()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Record<CityId, Partial<Record<DateKey, string[]>>>>
      for (const city of CITIES) {
        if (parsed[city.id]) {
          base[city.id] = { ...createEmptyDayMap(), ...parsed[city.id] }
        }
      }
      return base
    }
    // Migrate legacy v1 Fukuoka-only itinerary if present
    const legacy = window.localStorage.getItem('fukuoka_ny_2026_2027_itinerary_v1')
    if (legacy) {
      const parsedLegacy = JSON.parse(legacy) as Partial<Record<DateKey, string[]>>
      base.fukuoka = { ...createEmptyDayMap(), ...parsedLegacy }
    }
  } catch {
    // Ignore storage access errors
  }
  return base
}

function loadInitialCity(): CityId {
  try {
    const param = new URLSearchParams(window.location.search).get('city')
    if (param && param in CITY_MAP) {
      return param as CityId
    }
  } catch {
    // Fallback to Fukuoka
  }
  return 'fukuoka'
}

export function App() {
  const [selectedCityId, setSelectedCityId] = useState<CityId>(loadInitialCity)
  const [selectedDate, setSelectedDate] = useState<DateKey>('2027-01-01')
  const [allItineraries, setAllItineraries] =
    useState<Record<CityId, Record<DateKey, string[]>>>(loadInitialItineraries)
  const [activeVenue, setActiveVenue] = useState<Venue | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const currentCity = CITY_MAP[selectedCityId]

  useEffect(() => {
    document.title = `${currentCity.name}年末年始 2026–2027 編年誌｜香港直飛日本 13 城營業時刻表與元旦活動`
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('city', selectedCityId)
      window.history.replaceState({}, '', url.toString())
    } catch {
      // Ignore history API restrictions
    }
  }, [selectedCityId, currentCity.name])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(allItineraries))
    } catch {
      // Ignore storage quota errors
    }
  }, [allItineraries])

  const cityDays: DayMeta[] = useMemo(() => {
    return BASE_DAYS.map((baseDay) => {
      const override = currentCity.dayStrategies[baseDay.key]
      if (!override) return baseDay
      return {
        ...baseDay,
        headline: override.headline,
        strategy: override.strategy,
        crowdLevel: override.crowdLevel ?? baseDay.crowdLevel,
      }
    })
  }, [currentCity])

  const selectedDay = useMemo(
    () => cityDays.find((d) => d.key === selectedDate) ?? cityDays[3],
    [cityDays, selectedDate],
  )

  const { totalPinnedCount, conflictCount, pinnedByCity } = useMemo(() => {
    let total = 0
    let conflicts = 0
    const byCity = {} as Record<CityId, number>

    for (const city of CITIES) {
      let cityCount = 0
      const plan = allItineraries[city.id]
      const vMap = new Map(city.venues.map((v) => [v.id, v]))
      for (const day of BASE_DAYS) {
        const ids = plan[day.key] || []
        cityCount += ids.length
        total += ids.length
        for (const id of ids) {
          if (vMap.get(id)?.schedule[day.key].status === 'closed') {
            conflicts += 1
          }
        }
      }
      byCity[city.id] = cityCount
    }

    return { totalPinnedCount: total, conflictCount: conflicts, pinnedByCity: byCity }
  }, [allItineraries])

  const handleSelectCity = (cityId: CityId) => {
    setSelectedCityId(cityId)
    setActiveVenue(null)
  }

  const handleTogglePin = (date: DateKey, venueId: string) => {
    setAllItineraries((prev) => {
      const cityPlan = prev[selectedCityId]
      const list = cityPlan[date] || []
      const exists = list.includes(venueId)
      return {
        ...prev,
        [selectedCityId]: {
          ...cityPlan,
          [date]: exists ? list.filter((id) => id !== venueId) : [...list, venueId],
        },
      }
    })
  }

  const handleRemoveItem = (cityId: CityId, date: DateKey, venueId: string) => {
    setAllItineraries((prev) => {
      const cityPlan = prev[cityId]
      const list = cityPlan[date] || []
      return {
        ...prev,
        [cityId]: {
          ...cityPlan,
          [date]: list.filter((id) => id !== venueId),
        },
      }
    })
  }

  const handleReplaceItem = (
    cityId: CityId,
    date: DateKey,
    oldVenueId: string,
    newVenueId: string,
  ) => {
    setAllItineraries((prev) => {
      const cityPlan = prev[cityId]
      const list = cityPlan[date] || []
      return {
        ...prev,
        [cityId]: {
          ...cityPlan,
          [date]: list.map((id) => (id === oldVenueId ? newVenueId : id)),
        },
      }
    })
  }

  const handleLoadPreset = (presetId: string) => {
    const preset = currentCity.presetRoutes.find((p) => p.id === presetId)
    if (!preset) return
    setAllItineraries((prev) => ({
      ...prev,
      [selectedCityId]: {
        ...prev[selectedCityId],
        [preset.dateKey]: [...preset.venueIds],
      },
    }))
    setSelectedDate(preset.dateKey)
    setDrawerOpen(true)
  }

  const handleClearCity = (cityId: CityId) => {
    setAllItineraries((prev) => ({
      ...prev,
      [cityId]: createEmptyDayMap(),
    }))
  }

  return (
    <div className="washi-surface min-h-screen">
      <Navbar
        city={currentCity}
        selectedDay={selectedDay}
        totalPinnedCount={totalPinnedCount}
        conflictCount={conflictCount}
        onOpenItinerary={() => setDrawerOpen(true)}
      />

      <main>
        <CityDepartureBar
          cities={CITIES}
          selectedCityId={selectedCityId}
          pinnedByCity={pinnedByCity}
          onSelectCity={handleSelectCity}
        />

        <HeroMasthead
          city={currentCity}
          days={cityDays}
          selectedDate={selectedDate}
          selectedDay={selectedDay}
          onSelectDate={setSelectedDate}
          onLoadPreset={handleLoadPreset}
        />

        <VenueRadar
          city={currentCity}
          selectedDate={selectedDate}
          selectedDay={selectedDay}
          pinnedIdsForDate={allItineraries[selectedCityId][selectedDate] || []}
          onTogglePin={handleTogglePin}
          onSelectVenue={setActiveVenue}
        />

        <OpeningMatrix
          city={currentCity}
          days={cityDays}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onSelectVenue={setActiveVenue}
        />

        <EventsNightBand
          city={currentCity}
          selectedDate={selectedDate}
          selectedDay={selectedDay}
        />
      </main>

      <footer className="border-t border-[var(--rule-strong)] bg-[var(--paper)] py-10">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="hanko-seal px-2 py-0.5 text-[11px]">日年誌</span>
              <span className="font-editorial text-[16px] font-bold text-[var(--ink)]">
                香港直飛日本 13 城年末年始 2026–2027 編年誌（共 {TOTAL_VENUES_COUNT} 處：已驗證{' '}
                {TOTAL_VERIFIED_COUNT} 處・未能驗證 {TOTAL_UNVERIFIED_COUNT} 處）
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-xs leading-[1.8] text-[var(--ink-soft)]">
              本站採嚴格查核原則：凡標示「已驗證」者均對應 2026–2027 官方或公開年末年始營業公告；凡尚未取得 2026–2027 確定特別時刻之據點一律標註「未能驗證」，不以過往年度或平日時刻替代推估。行前請務必透過各場館官方網站連結作最終確認。
            </p>
          </div>
          <div className="font-mono-tabular text-[11px] text-[var(--ink-faint)]">
            LAST UPDATED · 2026-12-13 · HKG → JAPAN 13 CITIES
          </div>
        </div>
      </footer>

      <VenueDetailModal
        venue={activeVenue}
        selectedDate={selectedDate}
        itinerary={allItineraries[selectedCityId]}
        onClose={() => setActiveVenue(null)}
        onTogglePin={handleTogglePin}
      />

      <ItineraryDrawer
        isOpen={drawerOpen}
        city={currentCity}
        allCities={CITIES}
        initialDate={selectedDate}
        allItineraries={allItineraries}
        onClose={() => setDrawerOpen(false)}
        onSelectCity={handleSelectCity}
        onRemoveItem={handleRemoveItem}
        onReplaceItem={handleReplaceItem}
        onLoadPreset={handleLoadPreset}
        onClearCity={handleClearCity}
      />
    </div>
  )
}

export default App
