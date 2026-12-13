import { useEffect, useState } from 'react'
import { STATUS_META } from '../data/sharedDays'
import type { CityConfig, DateKey, DayMeta, Venue, VenueCategory } from '../types/almanac'

interface OpeningMatrixProps {
  city: CityConfig
  days: DayMeta[]
  selectedDate: DateKey
  onSelectDate: (date: DateKey) => void
  onSelectVenue: (venue: Venue) => void
}

export function OpeningMatrix({
  city,
  days,
  selectedDate,
  onSelectDate,
  onSelectVenue,
}: OpeningMatrixProps) {
  const [catFilter, setCatFilter] = useState<'全部' | VenueCategory>('全部')

  useEffect(() => {
    setCatFilter('全部')
  }, [city.id])

  const venues = city.venues
  const rows = venues.filter((v) => catFilter === '全部' || v.category === catFilter)

  return (
    <section
      id="matrix"
      className="border-b border-[var(--rule-strong)] bg-[var(--paper-muted)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[var(--vermilion)]">
              02 / {city.enName} 8-DAY MASTER TIMETABLE
            </div>
            <h2 className="font-editorial mt-1.5 text-[28px] font-extrabold tracking-[0.02em] text-[var(--ink)] sm:text-[36px]">
              {city.name} 跨年 8 日營業狀態總矩陣
            </h2>
            <p className="mt-1.5 text-sm text-[var(--ink-soft)]">
              橫向對照 12/29 至 01/05 {city.name} {venues.length}{' '}
              處核心商場與景點。點擊日期欄切換上方雷達，點擊任一地點檢視樓層與攻略細節。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['全部', '商場百貨', '景點設施', '神社寺廟'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`cursor-pointer rounded-[2px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  catFilter === cat
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper-card)]'
                    : 'border-[var(--rule-strong)] bg-[var(--paper-card)] text-[var(--ink-soft)] hover:text-[var(--ink)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Status Legend */}
        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
          {(['open', 'hatsuuri', 'short', 'special', 'closed'] as const).map((status) => {
            const meta = STATUS_META[status]
            return (
              <span
                key={status}
                className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-semibold ${meta.bg} ${meta.text} ${meta.border}`}
              >
                <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
                {meta.label}
              </span>
            )
          })}
        </div>

        {/* Timetable Matrix */}
        <div className="editorial-scroll mt-4 overflow-x-auto rounded-sm border border-[var(--ink)] bg-[var(--paper-card)] shadow-[6px_6px_0px_0px_rgba(23,21,19,0.08)]">
          <table className="w-full min-w-[1060px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--ink)] bg-[var(--ink)] text-[var(--paper-card)]">
                <th className="sticky left-0 z-20 w-[235px] bg-[var(--ink)] px-4 py-3.5 text-xs font-semibold tracking-[0.08em]">
                  地點名稱／商圈
                </th>
                {days.map((day) => {
                  const isActive = day.key === selectedDate
                  return (
                    <th
                      key={day.key}
                      onClick={() => onSelectDate(day.key)}
                      className={`cursor-pointer whitespace-nowrap border-l border-[rgba(252,251,248,0.14)] px-3 py-3 text-center transition-colors ${
                        isActive ? 'bg-[var(--vermilion)] text-white' : 'hover:bg-[#2a2723]'
                      }`}
                    >
                      <div className="font-mono-tabular text-[13px] font-bold">{day.shortDate}</div>
                      <div className="mt-0.5 whitespace-nowrap text-[11px] opacity-85">
                        週{day.weekday}・{day.jpLabel}
                      </div>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map((venue, idx) => (
                <tr
                  key={venue.id}
                  onClick={() => onSelectVenue(venue)}
                  className={`cursor-pointer border-b border-[var(--rule)] transition-colors hover:bg-[rgba(199,51,38,0.05)] ${
                    idx % 2 === 1 ? 'bg-[rgba(246,242,234,0.45)]' : 'bg-[var(--paper-card)]'
                  }`}
                >
                  <td className="sticky left-0 z-10 border-r border-[var(--rule-strong)] bg-[var(--paper-card)] px-4 py-3">
                    <div className="font-editorial text-[14px] font-bold text-[var(--ink)]">
                      {venue.name}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[var(--ink-faint)]">
                      <span>{venue.area}</span>
                      <span>·</span>
                      <span>{venue.category}</span>
                    </div>
                  </td>

                  {days.map((day) => {
                    const entry = venue.schedule[day.key]
                    const meta = STATUS_META[entry.status]
                    const isActive = day.key === selectedDate
                    const isClosed = entry.status === 'closed'

                    return (
                      <td
                        key={day.key}
                        className={`border-l border-[var(--rule)] px-2 py-2.5 text-center align-middle ${
                          isActive ? 'bg-[rgba(199,51,38,0.07)]' : ''
                        } ${isClosed ? 'hatch-closed' : ''}`}
                      >
                        <span
                          className={`inline-block rounded-[2px] border px-2 py-0.5 text-[11px] font-bold ${meta.bg} ${meta.text} ${meta.border}`}
                        >
                          {meta.shortLabel}
                        </span>
                        <div className="font-mono-tabular mt-1 text-[10.5px] leading-tight text-[var(--ink-soft)]">
                          {entry.hours}
                        </div>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
