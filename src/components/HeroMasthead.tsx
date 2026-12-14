import {
  ArrowDownRight,
  CalendarClock,
  Plane,
  ShieldCheck,
  Sparkles,
  TrainFront,
} from 'lucide-react'
import type { CityConfig, DateKey, DayMeta } from '../types/almanac'

interface HeroMastheadProps {
  city: CityConfig
  days: DayMeta[]
  selectedDate: DateKey
  selectedDay: DayMeta
  onSelectDate: (date: DateKey) => void
  onLoadPreset: (presetId: string) => void
}

export function HeroMasthead({
  city,
  days,
  selectedDate,
  selectedDay,
  onSelectDate,
  onLoadPreset,
}: HeroMastheadProps) {
  const venues = city.venues
  const stats = venues.reduce(
    (acc, venue) => {
      const s = venue.schedule[selectedDate].status
      if (s === 'unverified') acc.unverified += 1
      else if (s === 'closed') acc.closed += 1
      else if (s === 'hatsuuri') acc.hatsuuri += 1
      else if (s === 'short' || s === 'special') acc.special += 1
      else acc.open += 1
      return acc
    },
    { open: 0, hatsuuri: 0, special: 0, closed: 0, unverified: 0 },
  )

  const primaryPreset = city.presetRoutes[0]

  const toneStyle = (tone: 'vermilion' | 'pine' | 'gold') => {
    if (tone === 'vermilion') return { color: 'text-[var(--vermilion)]', icon: Sparkles }
    if (tone === 'pine') return { color: 'text-[var(--pine)]', icon: CalendarClock }
    return { color: 'text-[var(--gold)]', icon: TrainFront }
  }

  return (
    <section id="top" className="relative border-b border-[var(--rule-strong)]">
      <div className="mx-auto max-w-[1380px] px-4 pt-8 pb-10 sm:px-6 lg:px-10 lg:pt-11 lg:pb-14">
        {/* Editorial Magazine Masthead Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="animate-editorial-in flex flex-wrap items-center gap-2.5 text-xs tracking-[0.08em] text-[var(--ink-soft)]">
                <span className="hanko-seal px-2 py-1 text-[11px]">{city.region}</span>
                <span className="font-mono-tabular font-semibold uppercase text-[var(--ink)]">
                  {city.issueTag}
                </span>
                <span className="inline-flex items-center gap-1 rounded-[2px] border border-[rgba(31,92,67,0.3)] bg-[var(--pine-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--pine)]">
                  <ShieldCheck className="h-3 w-3" />
                  2026–2027 嚴格查核・未核實標示未能驗證
                </span>
              </div>

              <h1 className="animate-editorial-in-delay-1 font-editorial mt-4 text-[34px] leading-[1.15] font-extrabold tracking-[0.02em] text-[var(--ink)] sm:text-[48px] lg:text-[54px]">
                {city.name}元旦前後
                <span className="mt-1 block text-[var(--vermilion)]">{city.heroSubtitle}</span>
              </h1>

              {/* HKG Direct Flight Info Strip */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-sm border border-[var(--rule)] bg-[var(--paper-card)] px-3.5 py-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono-tabular font-bold text-[var(--ink)]">
                  <Plane className="h-3.5 w-3.5 text-[var(--vermilion)]" />
                  HKG → {city.airportCodes}（{city.flightTime}）
                </span>
                <span className="text-[var(--ink-soft)]">
                  直飛航司：{city.airlines.join(' / ')}
                </span>
              </div>

              <p className="animate-editorial-in-delay-2 mt-4 max-w-[56ch] text-[15px] leading-[1.8] text-[var(--ink-soft)] sm:text-[15.5px]">
                {city.heroSummary}
              </p>
            </div>

            {/* Key Editorial Quick Facts */}
            <div className="animate-editorial-in-delay-2 mt-6 grid grid-cols-1 gap-3 border-t border-[var(--rule)] pt-5 sm:grid-cols-3">
              {city.highlightCards.map((card) => {
                const { color, icon: Icon } = toneStyle(card.tone)
                return (
                  <div
                    key={card.title}
                    className="rounded-sm border border-[var(--rule)] bg-[var(--paper-card)] p-3.5"
                  >
                    <div
                      className={`flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] ${color}`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      {card.label}
                    </div>
                    <div className="mt-1.5 text-[13px] font-bold text-[var(--ink)]">
                      {card.title}
                    </div>
                    <p className="mt-1 text-[12px] leading-relaxed text-[var(--ink-soft)]">
                      {card.body}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Editorial Visual Frame + Vertical Marginalia */}
          <div className="animate-editorial-in-delay-1 relative lg:col-span-6">
            <div className="relative flex gap-3">
              <div className="relative flex-1 overflow-hidden rounded-sm border border-[var(--ink)] bg-[var(--night)] shadow-[8px_8px_0px_0px_rgba(23,21,19,0.12)]">
                <img
                  src="/images/hero-fukuoka.jpg"
                  alt={`${city.name}冬夜水岸燈飾與日本新年氛圍`}
                  className="h-[280px] w-full object-cover object-center sm:h-[360px] lg:h-[420px]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[rgba(18,21,28,0.92)] via-[rgba(18,21,28,0.28)] to-[rgba(18,21,28,0.2)]"
                  aria-hidden="true"
                />

                {/* Top Floating Issue Stamp */}
                <div className="absolute top-4 right-4 left-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 rounded-[2px] border border-[rgba(246,242,234,0.25)] bg-[rgba(18,21,28,0.75)] px-3 py-1.5 backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-[var(--vermilion)]" />
                    <span className="font-mono-tabular text-[11px] tracking-[0.08em] text-[var(--paper-card)]">
                      {city.heroBannerTag}
                    </span>
                  </div>
                  <span className="font-mono-tabular rounded-[2px] bg-[var(--vermilion)] px-2.5 py-1 text-[11px] font-bold text-white">
                    {city.hatsuuriWave}
                  </span>
                </div>

                {/* Bottom Overlay Editorial Actions */}
                <div className="absolute right-0 bottom-0 left-0 flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="font-mono-tabular text-[11px] tracking-[0.16em] text-[#d8b46f]">
                      {city.enName} · {city.jpName}
                    </div>
                    <div className="font-editorial mt-1 text-lg font-bold text-[var(--paper-card)] sm:text-xl">
                      一鍵匯入 {city.name} 2027 元旦零踩雷動線
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {primaryPreset && (
                      <button
                        type="button"
                        onClick={() => onLoadPreset(primaryPreset.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[var(--vermilion)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--vermilion-deep)]"
                      >
                        套用 1/1 零踩雷線
                        <ArrowDownRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <a
                      href="#matrix"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[rgba(246,242,234,0.45)] bg-[rgba(18,21,28,0.55)] px-3.5 py-2 text-xs font-semibold text-[var(--paper-card)] backdrop-blur-sm transition-colors hover:bg-[rgba(246,242,234,0.16)]"
                    >
                      查看 8 日矩陣
                    </a>
                  </div>
                </div>
              </div>

              {/* Signature Vertical Japanese/Chinese Editorial Rail */}
              <div
                aria-hidden="true"
                className="hidden flex-col items-center justify-between border-l border-[var(--rule-strong)] pl-3 text-[12px] tracking-[0.28em] text-[var(--ink-soft)] xl:flex"
              >
                <span className="writing-vertical font-editorial font-bold text-[var(--vermilion)]">
                  {city.verticalRailTop}
                </span>
                <span className="h-12 w-px bg-[var(--rule-strong)]" />
                <span className="writing-vertical font-editorial">
                  二〇二六年末至二〇二七年始
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 8-Day Command Strip */}
        <div className="mt-9 rounded-sm border border-[var(--rule-strong)] bg-[var(--paper-card)] p-4 sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-tabular rounded-[2px] bg-[var(--ink)] px-2 py-0.5 text-[11px] font-semibold tracking-[0.1em] text-[var(--paper-card)]">
                DATE RADAR
              </span>
              <h2 className="font-editorial text-[16px] font-bold text-[var(--ink)] sm:text-[18px]">
                選擇造訪日期，即時切換{city.name}全城營業狀態
              </h2>
            </div>
            <div className="font-mono-tabular text-[12px] text-[var(--ink-soft)]">
              2026.12.29 (TUE) — 2027.01.05 (TUE)
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {days.map((day) => {
              const active = day.key === selectedDate
              const isKeyDay =
                day.key === '2026-12-31' || day.key === '2027-01-01' || day.key === '2027-01-02'
              return (
                <button
                  key={day.key}
                  type="button"
                  onClick={() => onSelectDate(day.key)}
                  className={`group relative flex cursor-pointer flex-col items-start rounded-sm border px-3 py-2.5 text-left transition-all ${
                    active
                      ? 'border-[var(--vermilion)] bg-[var(--ink)] text-[var(--paper-card)] shadow-[0_4px_14px_rgba(23,21,19,0.18)]'
                      : 'border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--paper-card)]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono-tabular text-[15px] font-bold">{day.shortDate}</span>
                    <span
                      className={`text-[11px] font-medium ${
                        active ? 'text-[rgba(252,251,248,0.72)]' : 'text-[var(--ink-soft)]'
                      }`}
                    >
                      週{day.weekday}
                    </span>
                  </div>
                  <div
                    className={`mt-1 text-[12px] font-bold ${
                      active
                        ? 'text-[#ff8f85]'
                        : isKeyDay
                          ? 'text-[var(--vermilion)]'
                          : 'text-[var(--ink)]'
                    }`}
                  >
                    {day.jpLabel}
                  </div>
                  <div
                    className={`mt-0.5 line-clamp-1 text-[11px] ${
                      active ? 'text-[rgba(252,251,248,0.76)]' : 'text-[var(--ink-faint)]'
                    }`}
                  >
                    {day.tag}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Live Selected Date Intelligence Bar */}
          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[var(--rule)] pt-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tabular text-xs font-bold text-[var(--vermilion)]">
                  {city.name} · {selectedDay.shortDate}（週{selectedDay.weekday}）・{selectedDay.jpLabel}
                </span>
                <span className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink)]">
                  人潮指數：{selectedDay.crowdLevel}
                </span>
              </div>
              <div className="font-editorial mt-1.5 text-[17px] font-bold text-[var(--ink)]">
                {selectedDay.headline}
              </div>
              <p className="mt-1 text-[13px] leading-[1.7] text-[var(--ink-soft)]">
                {selectedDay.strategy}
              </p>
            </div>

            <div className="grid grid-cols-5 gap-1.5 lg:col-span-5">
              <div className="rounded-sm border border-[rgba(31,92,67,0.25)] bg-[var(--pine-soft)] p-2 text-center">
                <div className="font-mono-tabular text-lg font-bold text-[var(--pine)]">
                  {stats.open}
                </div>
                <div className="text-[10.5px] font-semibold text-[var(--pine)]">正常營業</div>
              </div>
              <div className="rounded-sm border border-[rgba(199,51,38,0.28)] bg-[var(--vermilion-soft)] p-2 text-center">
                <div className="font-mono-tabular text-lg font-bold text-[var(--vermilion-deep)]">
                  {stats.hatsuuri}
                </div>
                <div className="text-[10.5px] font-semibold text-[var(--vermilion-deep)]">
                  初売り
                </div>
              </div>
              <div className="rounded-sm border border-[rgba(179,95,20,0.28)] bg-[var(--amber-soft)] p-2 text-center">
                <div className="font-mono-tabular text-lg font-bold text-[var(--amber)]">
                  {stats.special}
                </div>
                <div className="text-[10.5px] font-semibold text-[var(--amber)]">時短/特別</div>
              </div>
              <div className="hatch-closed rounded-sm border border-[var(--rule)] bg-[var(--closed-bg)] p-2 text-center">
                <div className="font-mono-tabular text-lg font-bold text-[var(--closed-text)]">
                  {stats.closed}
                </div>
                <div className="text-[10.5px] font-semibold text-[var(--closed-text)]">休館</div>
              </div>
              <div className="rounded-sm border border-dashed border-[rgba(23,21,19,0.28)] bg-[#f1eee9] p-2 text-center">
                <div className="font-mono-tabular text-lg font-bold text-[#6c655d]">
                  {stats.unverified}
                </div>
                <div className="text-[10.5px] font-semibold text-[#6c655d]">未能驗證</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
