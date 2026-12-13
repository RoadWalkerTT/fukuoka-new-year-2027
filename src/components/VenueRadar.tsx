import { useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  Bookmark,
  BookmarkCheck,
  Clock,
  ExternalLink,
  MapPin,
  Search,
  SlidersHorizontal,
  Train,
} from 'lucide-react'
import { STATUS_META } from '../data/sharedDays'
import type { CityConfig, DateKey, DayMeta, Venue, VenueCategory } from '../types/almanac'

interface VenueRadarProps {
  city: CityConfig
  selectedDate: DateKey
  selectedDay: DayMeta
  pinnedIdsForDate: string[]
  onTogglePin: (date: DateKey, venueId: string) => void
  onSelectVenue: (venue: Venue) => void
}

const CATEGORIES: Array<'全部類型' | VenueCategory> = [
  '全部類型',
  '商場百貨',
  '景點設施',
  '神社寺廟',
]

type StatusFilter = 'all' | 'open-only' | 'hatsuuri-only' | 'closed-only'

export function VenueRadar({
  city,
  selectedDate,
  selectedDay,
  pinnedIdsForDate,
  onTogglePin,
  onSelectVenue,
}: VenueRadarProps) {
  const venues = city.venues
  const [areaFilter, setAreaFilter] = useState<string>('全部地區')
  const [categoryFilter, setCategoryFilter] = useState<'全部類型' | VenueCategory>('全部類型')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    setAreaFilter('全部地區')
    setCategoryFilter('全部類型')
    setStatusFilter('all')
    setQuery('')
  }, [city.id])

  const areas = useMemo(() => {
    const unique = Array.from(new Set(venues.map((v) => v.area)))
    return ['全部地區', ...unique]
  }, [venues])

  const filteredVenues = useMemo(() => {
    const q = query.trim().toLowerCase()
    const priorityOrder = { hatsuuri: 0, special: 1, open: 2, short: 3, closed: 4 }

    return venues
      .filter((venue) => {
        if (areaFilter !== '全部地區' && venue.area !== areaFilter) return false
        if (categoryFilter !== '全部類型' && venue.category !== categoryFilter) return false

        const dayStatus = venue.schedule[selectedDate].status
        if (statusFilter === 'open-only' && dayStatus === 'closed') return false
        if (statusFilter === 'hatsuuri-only' && dayStatus !== 'hatsuuri') return false
        if (statusFilter === 'closed-only' && dayStatus !== 'closed') return false

        if (q) {
          const hay =
            `${venue.name} ${venue.jpName} ${venue.area} ${venue.highlightTag} ${venue.transit} ${venue.insiderTip}`.toLowerCase()
          if (!hay.includes(q)) return false
        }
        return true
      })
      .sort((a, b) => {
        const sa = priorityOrder[a.schedule[selectedDate].status]
        const sb = priorityOrder[b.schedule[selectedDate].status]
        return sa - sb
      })
  }, [venues, areaFilter, categoryFilter, statusFilter, query, selectedDate])

  return (
    <section id="radar" className="border-b border-[var(--rule-strong)] py-12 sm:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[var(--vermilion)]">
              01 / {city.enName} DAILY LIVE DIRECTORY
            </div>
            <h2 className="font-editorial mt-1.5 text-[28px] font-extrabold tracking-[0.02em] text-[var(--ink)] sm:text-[36px]">
              {city.name} {selectedDay.shortDate}（週{selectedDay.weekday}）營業雷達
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-faint)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`搜尋${city.name}商場、景點、神社...`}
              className="w-full rounded-sm border border-[var(--rule-strong)] bg-[var(--paper-card)] py-2.5 pr-3 pl-10 text-sm text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--vermilion)] focus:outline-none"
            />
          </div>
        </div>

        {/* Multi-Dimensional Filter Bar */}
        <div className="mt-6 flex flex-col gap-3 rounded-sm border border-[var(--rule)] bg-[var(--paper-card)] p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-soft)]">
              <MapPin className="h-3.5 w-3.5" />
              地區：
            </span>
            {areas.map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => setAreaFilter(area)}
                className={`cursor-pointer rounded-[2px] border px-3 py-1 text-xs font-semibold transition-colors ${
                  areaFilter === area
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper-card)]'
                    : 'border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-soft)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                }`}
              >
                {area}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--rule)] pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-soft)]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                類型：
              </span>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`cursor-pointer rounded-[2px] border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    categoryFilter === cat
                      ? 'border-[var(--vermilion)] bg-[var(--vermilion)] text-white'
                      : 'border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-soft)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: '全部狀態' },
                  { id: 'open-only', label: '只看有營業' },
                  { id: 'hatsuuri-only', label: '只看初売り' },
                  { id: 'closed-only', label: '檢視休館地雷' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStatusFilter(opt.id)}
                  className={`cursor-pointer rounded-[2px] px-2.5 py-1 text-xs font-semibold transition-colors ${
                    statusFilter === opt.id
                      ? 'bg-[var(--ink)] text-[var(--paper-card)]'
                      : 'bg-[var(--paper-muted)] text-[var(--ink-soft)] hover:text-[var(--ink)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Count */}
        <div className="mt-4 flex items-center justify-between text-xs text-[var(--ink-soft)]">
          <span>
            顯示{' '}
            <strong className="font-mono-tabular text-[var(--ink)]">{filteredVenues.length}</strong>{' '}
            處地點（{city.name}共 {venues.length} 處）
          </span>
          {(areaFilter !== '全部地區' ||
            categoryFilter !== '全部類型' ||
            statusFilter !== 'all' ||
            query) && (
            <button
              type="button"
              onClick={() => {
                setAreaFilter('全部地區')
                setCategoryFilter('全部類型')
                setStatusFilter('all')
                setQuery('')
              }}
              className="cursor-pointer font-semibold text-[var(--vermilion)] underline-offset-4 hover:underline"
            >
              重設所有篩選條件
            </button>
          )}
        </div>

        {/* Venue Cards Grid */}
        {filteredVenues.length === 0 ? (
          <div className="mt-6 rounded-sm border border-[var(--rule-strong)] bg-[var(--paper-card)] px-6 py-14 text-center">
            <p className="font-editorial text-lg font-bold text-[var(--ink)]">
              此條件下無符合地點
            </p>
            <p className="mt-1.5 text-sm text-[var(--ink-soft)]">
              請嘗試切換日期或重設地區與狀態篩選。
            </p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredVenues.map((venue) => {
              const today = venue.schedule[selectedDate]
              const meta = STATUS_META[today.status]
              const isPinned = pinnedIdsForDate.includes(venue.id)
              const isClosed = today.status === 'closed'

              return (
                <article
                  key={venue.id}
                  className={`group flex flex-col justify-between rounded-sm border transition-all duration-200 ${
                    isClosed
                      ? 'hatch-closed border-[var(--rule)] bg-[rgba(252,251,248,0.72)]'
                      : 'border-[var(--rule-strong)] bg-[var(--paper-card)] hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[6px_6px_0px_0px_rgba(23,21,19,0.08)]'
                  }`}
                >
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-soft)]">
                          {venue.area}
                        </span>
                        <span className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] px-2 py-0.5 text-[11px] text-[var(--ink-soft)]">
                          {venue.category}
                        </span>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border px-2.5 py-0.5 text-[11px] font-bold ${meta.bg} ${meta.text} ${meta.border}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                        {meta.label}
                      </span>
                    </div>

                    <div className="mt-3">
                      <h3 className="font-editorial text-[20px] leading-snug font-bold text-[var(--ink)]">
                        {venue.name}
                      </h3>
                      <div className="mt-0.5 text-[12px] text-[var(--ink-faint)]">
                        {venue.jpName}
                      </div>
                    </div>

                    <div className="mt-4 rounded-sm border border-[var(--rule)] bg-[var(--paper)] px-3.5 py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ink-soft)]">
                          <Clock className="h-3.5 w-3.5 text-[var(--vermilion)]" />
                          {selectedDay.shortDate} 營業時刻
                        </span>
                        <span
                          className={`font-mono-tabular text-[14px] font-bold ${
                            isClosed ? 'text-[var(--closed-text)]' : 'text-[var(--ink)]'
                          }`}
                        >
                          {today.hours}
                        </span>
                      </div>
                      {today.note && (
                        <div className="mt-1.5 border-t border-[var(--rule)] pt-1.5 text-[12px] font-medium text-[var(--vermilion-deep)]">
                          {today.note}
                        </div>
                      )}
                    </div>

                    <div className="mt-3.5 flex items-center gap-1.5 text-[12px] font-semibold text-[var(--ink)]">
                      <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--gold)]" />
                      <span>{venue.highlightTag}</span>
                    </div>

                    <p className="mt-2 line-clamp-3 text-[13px] leading-[1.68] text-[var(--ink-soft)]">
                      {venue.insiderTip}
                    </p>

                    <div className="mt-3 flex items-start gap-1.5 text-[12px] text-[var(--ink-faint)]">
                      <Train className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{venue.transit}</span>
                    </div>

                    {venue.verificationLevel === 'pattern' && (
                      <div className="mt-3 flex items-start gap-1.5 rounded-[2px] border border-[rgba(179,95,20,0.28)] bg-[var(--amber-soft)] px-2.5 py-1.5 text-[11px] text-[var(--amber)]">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>依往年慣例推估，出發前請點選官網確認最終時刻</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[var(--rule)] bg-[rgba(236,230,218,0.42)] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectVenue(venue)}
                        className="cursor-pointer text-xs font-bold text-[var(--ink)] underline-offset-4 hover:text-[var(--vermilion)] hover:underline"
                      >
                        8 日詳情與樓層
                      </button>
                      <a
                        href={venue.officialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-soft)] hover:text-[var(--ink)]"
                      >
                        官網
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => onTogglePin(selectedDate, venue.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        isPinned
                          ? 'border-[var(--vermilion)] bg-[var(--vermilion)] text-white'
                          : isClosed
                            ? 'border-[var(--rule-strong)] bg-[var(--paper-card)] text-[var(--ink-soft)] hover:border-[var(--vermilion)] hover:text-[var(--vermilion)]'
                            : 'border-[var(--ink)] bg-[var(--paper-card)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper-card)]'
                      }`}
                    >
                      {isPinned ? (
                        <>
                          <BookmarkCheck className="h-3.5 w-3.5" />
                          已排入 {selectedDay.shortDate}
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5" />
                          {isClosed ? '仍加入（休館）' : `排入 ${selectedDay.shortDate}`}
                        </>
                      )}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
