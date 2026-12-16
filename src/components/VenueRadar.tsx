import { useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  Clock,
  ExternalLink,
  Flame,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Train,
} from 'lucide-react'
import { STATUS_META } from '../data/sharedDays'
import { accessLabel, isFullyOpenOnDay, isVerifiedOnDay } from '../lib/venueAccess'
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
  '美食市場',
  '藥妝家電',
]

type StatusFilter =
  | 'all'
  | 'verified-only'
  | 'open-only'
  | 'hatsuuri-only'
  | 'closed-only'
  | 'limited-only'
  | 'unverified-only'
type SortMode = 'smart' | 'popularity'

const PAGE_SIZE = 18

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
  const [sortMode, setSortMode] = useState<SortMode>('smart')
  const [query, setQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    setAreaFilter('全部地區')
    setCategoryFilter('全部類型')
    setStatusFilter('all')
    setQuery('')
    setVisibleCount(PAGE_SIZE)
  }, [city.id])

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [areaFilter, categoryFilter, statusFilter, query, selectedDate, sortMode])

  const areas = useMemo(() => {
    const unique = Array.from(new Set(venues.map((v) => v.area)))
    return ['全部地區', ...unique]
  }, [venues])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 全部類型: venues.length }
    for (const v of venues) {
      counts[v.category] = (counts[v.category] || 0) + 1
    }
    return counts
  }, [venues])

  const verifiedCount = useMemo(
    () => venues.filter((v) => isVerifiedOnDay(v, selectedDate)).length,
    [venues, selectedDate],
  )

  const filteredVenues = useMemo(() => {
    const q = query.trim().toLowerCase()
    const priorityOrder = {
      hatsuuri: 0,
      special: 1,
      open: 2,
      short: 3,
      closed: 4,
      unverified: 5,
    }

    return venues
      .filter((venue) => {
        if (areaFilter !== '全部地區' && venue.area !== areaFilter) return false
        if (categoryFilter !== '全部類型' && venue.category !== categoryFilter) return false

        const dayStatus = venue.schedule[selectedDate].status
        if (statusFilter === 'verified-only' && !isVerifiedOnDay(venue, selectedDate)) return false
        if (statusFilter === 'unverified-only' && isVerifiedOnDay(venue, selectedDate)) return false
        if (statusFilter === 'open-only' && !isFullyOpenOnDay(venue, selectedDate)) return false
        if (statusFilter === 'limited-only' && !venue.schedule[selectedDate].accessWarning) return false
        if (statusFilter === 'hatsuuri-only' && dayStatus !== 'hatsuuri') return false
        if (statusFilter === 'closed-only' && dayStatus !== 'closed') return false

        if (q) {
          const hay =
            `${venue.name} ${venue.jpName} ${venue.area} ${venue.category} ${venue.highlightTag} ${venue.transit} ${venue.insiderTip}`.toLowerCase()
          if (!hay.includes(q)) return false
        }
        return true
      })
      .sort((a, b) => {
        const popA = a.popularity ?? 88
        const popB = b.popularity ?? 88
        if (sortMode === 'popularity') {
          return popB - popA
        }
        const verA = isVerifiedOnDay(a, selectedDate) ? 0 : 1
        const verB = isVerifiedOnDay(b, selectedDate) ? 0 : 1
        if (verA !== verB) return verA - verB
        const sa = priorityOrder[a.schedule[selectedDate].status]
        const sb = priorityOrder[b.schedule[selectedDate].status]
        if (sa !== sb) return sa - sb
        return popB - popA
      })
  }, [venues, areaFilter, categoryFilter, statusFilter, query, selectedDate, sortMode])

  const displayedVenues = filteredVenues.slice(0, visibleCount)
  const hasMore = visibleCount < filteredVenues.length

  return (
    <section id="radar" className="border-b border-[var(--rule-strong)] py-12 sm:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[var(--vermilion)]">
              01 / {city.enName} DAILY LIVE DIRECTORY · {venues.length} VENUES
            </div>
            <h2 className="font-editorial mt-1.5 text-[28px] font-extrabold tracking-[0.02em] text-[var(--ink)] sm:text-[36px]">
              {city.name} {selectedDay.shortDate}（週{selectedDay.weekday}）人氣營業雷達
            </h2>
          </div>

          <div className="relative w-full md:w-84">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-faint)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`搜尋${city.name}商場、唐吉訶德、市場、神社...`}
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

          <div className="flex flex-col gap-3 border-t border-[var(--rule)] pt-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-soft)]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                類型：
              </span>
              {CATEGORIES.map((cat) => {
                const count = categoryCounts[cat] || 0
                if (cat !== '全部類型' && count === 0) return null
                return (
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
                    <span className="font-mono-tabular ml-1 opacity-75">{count}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: '全部狀態' },
                  { id: 'verified-only', label: `已驗證 (${verifiedCount})` },
                  { id: 'open-only', label: '已驗證有營業' },
                  { id: 'limited-only', label: '通行受限' },
                  { id: 'hatsuuri-only', label: '只看初売り' },
                  { id: 'closed-only', label: '檢視休館地雷' },
                  { id: 'unverified-only', label: '未能驗證' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStatusFilter(opt.id)}
                  className={`cursor-pointer rounded-[2px] px-2.5 py-1 text-xs font-semibold transition-colors ${
                    statusFilter === opt.id
                      ? opt.id === 'verified-only'
                        ? 'bg-[var(--pine)] text-white'
                        : 'bg-[var(--ink)] text-[var(--paper-card)]'
                      : 'bg-[var(--paper-muted)] text-[var(--ink-soft)] hover:text-[var(--ink)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Count & Sort Toggle */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-soft)]">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              目前顯示{' '}
              <strong className="font-mono-tabular text-[var(--ink)]">
                {displayedVenues.length}
              </strong>{' '}
              / 符合{' '}
              <strong className="font-mono-tabular text-[var(--ink)]">
                {filteredVenues.length}
              </strong>{' '}
              處（{city.name}總收錄 {venues.length} 處）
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
                重設所有篩選
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <span>排序：</span>
            <button
              type="button"
              onClick={() => setSortMode('smart')}
              className={`cursor-pointer rounded-[2px] border px-2 py-0.5 text-[11px] font-semibold ${
                sortMode === 'smart'
                  ? 'border-[var(--ink)] bg-[var(--ink)] text-white'
                  : 'border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink-soft)]'
              }`}
            >
              已驗證優先＋人氣
            </button>
            <button
              type="button"
              onClick={() => setSortMode('popularity')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-[2px] border px-2 py-0.5 text-[11px] font-semibold ${
                sortMode === 'popularity'
                  ? 'border-[var(--vermilion)] bg-[var(--vermilion)] text-white'
                  : 'border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink-soft)]'
              }`}
            >
              <Flame className="h-3 w-3" />
              純人氣排行
            </button>
          </div>
        </div>

        {/* Venue Cards Grid */}
        {displayedVenues.length === 0 ? (
          <div className="mt-6 rounded-sm border border-[var(--rule-strong)] bg-[var(--paper-card)] px-6 py-14 text-center">
            <p className="font-editorial text-lg font-bold text-[var(--ink)]">
              此條件下無符合地點
            </p>
            <p className="mt-1.5 text-sm text-[var(--ink-soft)]">
              請嘗試切換日期或重設地區與狀態篩選。
            </p>
          </div>
        ) : (
          <>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {displayedVenues.map((venue) => {
                const today = venue.schedule[selectedDate]
                const meta = STATUS_META[today.status]
                const isPinned = pinnedIdsForDate.includes(venue.id)
                const isClosed = today.status === 'closed'
                const isUnverified = !isVerifiedOnDay(venue, selectedDate)
                const pop = venue.popularity ?? 88

                return (
                  <article
                    key={venue.id}
                    className={`group flex flex-col justify-between rounded-sm border transition-all duration-200 ${
                      isClosed
                        ? 'hatch-closed border-[var(--rule)] bg-[rgba(252,251,248,0.72)]'
                        : isUnverified
                          ? 'border-dashed border-[var(--rule-strong)] bg-[rgba(252,251,248,0.82)]'
                          : 'border-[var(--rule-strong)] bg-[var(--paper-card)] hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[6px_6px_0px_0px_rgba(23,21,19,0.08)]'
                    }`}
                  >
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-soft)]">
                            {venue.area}
                          </span>
                          <span className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] px-2 py-0.5 text-[11px] text-[var(--ink-soft)]">
                            {venue.category}
                          </span>
                          {pop >= 92 && (
                            <span className="inline-flex items-center gap-0.5 rounded-[2px] border border-[rgba(166,124,55,0.38)] bg-[var(--gold-soft)] px-1.5 py-0.5 text-[10.5px] font-bold text-[#7c581d]">
                              <Flame className="h-2.5 w-2.5" />
                              超人氣
                            </span>
                          )}
                        </div>

                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border px-2.5 py-0.5 text-[11px] font-bold ${meta.bg} ${meta.text} ${meta.border}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                          {accessLabel(today)}
                        </span>
                      </div>

                      <div className="mt-3">
                        <h3 className="font-editorial text-[19px] leading-snug font-bold text-[var(--ink)]">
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
                            className={`font-mono-tabular text-[13.5px] font-bold ${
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

                      {!isUnverified ? (
                        <div className="mt-3 flex items-start gap-1.5 rounded-[2px] border border-[rgba(31,92,67,0.28)] bg-[var(--pine-soft)] px-2.5 py-1.5 text-[11px] text-[var(--pine)]">
                          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span className="line-clamp-2">{venue.verificationNote}</span>
                        </div>
                      ) : (
                        <div className="mt-3 flex items-start gap-1.5 rounded-[2px] border border-dashed border-[rgba(23,21,19,0.28)] bg-[#f1eee9] px-2.5 py-1.5 text-[11px] text-[#565049]">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--amber)]" />
                          <span>所選日期時刻未能驗證，請點選官網查證</span>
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
                            {isClosed
                              ? '仍加入（休館）'
                              : isUnverified
                                ? '暫存（未驗證）'
                                : `排入 ${selectedDay.shortDate}`}
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>

            {hasMore && (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[var(--ink)] bg-[var(--paper-card)] px-5 py-2.5 text-xs font-bold text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper-card)]"
                >
                  <ChevronDown className="h-4 w-4" />
                  載入更多地點（尚餘 {filteredVenues.length - visibleCount} 處）
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredVenues.length)}
                  className="cursor-pointer rounded-sm border border-[var(--rule-strong)] bg-transparent px-4 py-2.5 text-xs font-semibold text-[var(--ink-soft)] transition-colors hover:border-[var(--vermilion)] hover:text-[var(--vermilion)]"
                >
                  一次展開全部 {filteredVenues.length} 處
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
