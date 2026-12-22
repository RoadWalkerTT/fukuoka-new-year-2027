import { AlertTriangle, BookmarkCheck, Calendar, Compass, Grid3X3, Sparkles } from 'lucide-react'
import type { CityConfig, DayMeta } from '../types/almanac'

interface NavbarProps {
  city: CityConfig
  selectedDay: DayMeta
  totalPinnedCount: number
  conflictCount: number
  onOpenItinerary: () => void
}

export function Navbar({
  city,
  selectedDay,
  totalPinnedCount,
  conflictCount,
  onOpenItinerary,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule-strong)] bg-[rgba(246,242,234,0.94)] backdrop-blur-md">
      <div className="hakata-ori-rule" aria-hidden="true" />
      <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-10">
        <a href="#top" className="group flex shrink-0 items-center gap-3 focus:outline-none">
          <span className="hanko-seal h-9 w-9 shrink-0 rounded-[3px] text-[13px] transition-transform duration-200 group-hover:scale-105">
            {city.sealText}
          </span>
          <div className="leading-tight whitespace-nowrap">
            <div className="font-editorial text-[15px] font-bold tracking-[0.05em] text-[var(--ink)] sm:text-[17px]">
              日本年末年始編年誌
              <span className="ml-2 hidden text-[13px] font-semibold text-[var(--vermilion)] sm:inline">
                {city.name}版
              </span>
            </div>
            <div className="font-mono-tabular text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-soft)]">
              HKG DIRECT 13 CITIES · 2026–2027
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-4 text-[13px] font-medium tracking-[0.03em] text-[var(--ink-soft)] whitespace-nowrap lg:flex xl:gap-6">
          <a
            href="#radar"
            className="inline-flex shrink-0 items-center gap-1.5 transition-colors hover:text-[var(--vermilion)]"
          >
            <Compass className="h-3.5 w-3.5" />
            當日營業雷達
          </a>
          <a
            href="#matrix"
            className="inline-flex shrink-0 items-center gap-1.5 transition-colors hover:text-[var(--vermilion)]"
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            8 日時刻總表
          </a>
          <a
            href="#events"
            className="inline-flex shrink-0 items-center gap-1.5 transition-colors hover:text-[var(--vermilion)]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            元旦限定活動
          </a>
          <a
            href="#transit"
            className="inline-flex shrink-0 items-center gap-1.5 transition-colors hover:text-[var(--vermilion)]"
          >
            <Calendar className="h-3.5 w-3.5" />
            終夜交通攻略
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <a
            href="#radar"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border border-[var(--rule-strong)] bg-[var(--paper-card)] px-3 py-1.5 text-xs text-[var(--ink)] sm:inline-flex"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--vermilion)]" />
            <span className="font-mono-tabular font-bold text-[var(--vermilion)]">
              {city.airportCodes}
            </span>
            <span className="text-[var(--rule-strong)]">|</span>
            <span className="font-mono-tabular font-semibold">{selectedDay.shortDate}</span>
            <span className="text-[var(--ink-soft)]">({selectedDay.weekday})</span>
          </a>

          <button
            type="button"
            onClick={onOpenItinerary}
            className="group relative inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-sm border border-[var(--ink)] bg-[var(--ink)] px-3.5 py-2 text-xs font-semibold tracking-[0.04em] text-[var(--paper-card)] transition-colors hover:border-[var(--vermilion)] hover:bg-[var(--vermilion)] sm:px-4"
          >
            <BookmarkCheck className="h-3.5 w-3.5" />
            <span>行程袋</span>
            <span className="font-mono-tabular rounded-[2px] bg-[rgba(252,251,248,0.18)] px-1.5 py-0.5 text-[11px]">
              {totalPinnedCount}
            </span>
            {conflictCount > 0 && (
              <span
                title={`偵測到 ${conflictCount} 項休館衝突`}
                className="inline-flex items-center gap-1 rounded-[2px] bg-[var(--vermilion)] px-1.5 py-0.5 font-mono-tabular text-[10px] font-bold text-white group-hover:bg-[var(--ink)]"
              >
                <AlertTriangle className="h-2.5 w-2.5" />
                {conflictCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
