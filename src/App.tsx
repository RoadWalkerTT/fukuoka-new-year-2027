import { useEffect, useMemo, useState } from 'react'
import { EventsNightBand } from './components/EventsNightBand'
import { HeroMasthead } from './components/HeroMasthead'
import { ItineraryDrawer } from './components/ItineraryDrawer'
import { Navbar } from './components/Navbar'
import { OpeningMatrix } from './components/OpeningMatrix'
import { VenueDetailModal } from './components/VenueDetailModal'
import { VenueRadar } from './components/VenueRadar'
import {
  DAYS,
  PRESET_ROUTES,
  VENUES,
  type DateKey,
  type Venue,
} from './data/fukuokaData'

const STORAGE_KEY = 'fukuoka_ny_2026_2027_itinerary_v1'

function createEmptyItinerary(): Record<DateKey, string[]> {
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

function loadInitialItinerary(): Record<DateKey, string[]> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createEmptyItinerary()
    const parsed = JSON.parse(raw) as Partial<Record<DateKey, string[]>>
    return { ...createEmptyItinerary(), ...parsed }
  } catch {
    return createEmptyItinerary()
  }
}

export function App() {
  // Default to New Year's Day (2027-01-01), the highest-stakes planning day
  const [selectedDate, setSelectedDate] = useState<DateKey>('2027-01-01')
  const [itinerary, setItinerary] = useState<Record<DateKey, string[]>>(loadInitialItinerary)
  const [activeVenue, setActiveVenue] = useState<Venue | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(itinerary))
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [itinerary])

  const selectedDay = useMemo(
    () => DAYS.find((d) => d.key === selectedDate) ?? DAYS[3],
    [selectedDate],
  )

  const venueMap = useMemo(() => new Map(VENUES.map((v) => [v.id, v])), [])

  const { totalPinnedCount, conflictCount } = useMemo(() => {
    let total = 0
    let conflicts = 0
    for (const day of DAYS) {
      const ids = itinerary[day.key] || []
      total += ids.length
      for (const id of ids) {
        if (venueMap.get(id)?.schedule[day.key].status === 'closed') {
          conflicts += 1
        }
      }
    }
    return { totalPinnedCount: total, conflictCount: conflicts }
  }, [itinerary, venueMap])

  const handleTogglePin = (date: DateKey, venueId: string) => {
    setItinerary((prev) => {
      const list = prev[date] || []
      const exists = list.includes(venueId)
      return {
        ...prev,
        [date]: exists ? list.filter((id) => id !== venueId) : [...list, venueId],
      }
    })
  }

  const handleReplaceItem = (date: DateKey, oldVenueId: string, newVenueId: string) => {
    setItinerary((prev) => {
      const list = prev[date] || []
      return {
        ...prev,
        [date]: list.map((id) => (id === oldVenueId ? newVenueId : id)),
      }
    })
  }

  const handleLoadPreset = (presetId: string) => {
    const preset = PRESET_ROUTES.find((p) => p.id === presetId)
    if (!preset) return
    setItinerary((prev) => ({
      ...prev,
      [preset.dateKey]: [...preset.venueIds],
    }))
    setSelectedDate(preset.dateKey)
    setDrawerOpen(true)
  }

  const handleClearAll = () => {
    setItinerary(createEmptyItinerary())
  }

  return (
    <div className="washi-surface min-h-screen">
      <Navbar
        selectedDay={selectedDay}
        totalPinnedCount={totalPinnedCount}
        conflictCount={conflictCount}
        onOpenItinerary={() => setDrawerOpen(true)}
      />

      <main>
        <HeroMasthead
          selectedDate={selectedDate}
          selectedDay={selectedDay}
          venues={VENUES}
          onSelectDate={setSelectedDate}
          onLoadPreset={handleLoadPreset}
        />

        <VenueRadar
          venues={VENUES}
          selectedDate={selectedDate}
          selectedDay={selectedDay}
          pinnedIdsForDate={itinerary[selectedDate] || []}
          onTogglePin={handleTogglePin}
          onSelectVenue={setActiveVenue}
        />

        <OpeningMatrix
          venues={VENUES}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onSelectVenue={setActiveVenue}
        />

        <EventsNightBand selectedDate={selectedDate} selectedDay={selectedDay} />
      </main>

      <footer className="border-t border-[var(--rule-strong)] bg-[var(--paper)] py-10">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="hanko-seal px-2 py-0.5 text-[11px]">福年誌</span>
              <span className="font-editorial text-[16px] font-bold text-[var(--ink)]">
                福岡年末年始 2026–2027 編年誌
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-xs leading-[1.8] text-[var(--ink-soft)]">
              本站資料依據 2026 年 12 月各大商業設施、美術館、觀光單位與鐵道公司之公告及歷年運營規則整理。個別專櫃、餐廳最後點餐時間與臨時人潮管制可能因現場狀況調整，行前請以各場館官方網站公告為最終依據。
            </p>
          </div>
          <div className="font-mono-tabular text-[11px] text-[var(--ink-faint)]">
            LAST UPDATED · 2026-12-13 · DEPLOYED VIA GITHUB + VERCEL
          </div>
        </div>
      </footer>

      <VenueDetailModal
        venue={activeVenue}
        selectedDate={selectedDate}
        itinerary={itinerary}
        onClose={() => setActiveVenue(null)}
        onTogglePin={handleTogglePin}
      />

      <ItineraryDrawer
        isOpen={drawerOpen}
        initialDate={selectedDate}
        itinerary={itinerary}
        venues={VENUES}
        onClose={() => setDrawerOpen(false)}
        onRemoveItem={handleTogglePin}
        onReplaceItem={handleReplaceItem}
        onLoadPreset={handleLoadPreset}
        onClearAll={handleClearAll}
      />
    </div>
  )
}

export default App
