import { useState } from 'react'
import { ChevronDown, ChevronUp, Info, Plane } from 'lucide-react'
import { SUSPENDED_ROUTES_2026 } from '../data/sharedDays'
import type { CityConfig, CityId, JapanRegion } from '../types/almanac'

interface CityDepartureBarProps {
  cities: CityConfig[]
  selectedCityId: CityId
  pinnedByCity: Record<CityId, number>
  onSelectCity: (cityId: CityId) => void
}

const REGIONS: Array<'全部 13 城' | JapanRegion> = [
  '全部 13 城',
  '九州',
  '關東',
  '關西',
  '北海道',
  '中部北陸',
  '中國四國',
  '東北',
  '沖繩',
]

export function CityDepartureBar({
  cities,
  selectedCityId,
  pinnedByCity,
  onSelectCity,
}: CityDepartureBarProps) {
  const [regionFilter, setRegionFilter] = useState<'全部 13 城' | JapanRegion>('全部 13 城')
  const [showSuspended, setShowSuspended] = useState(false)

  const visibleCities = cities.filter(
    (c) => regionFilter === '全部 13 城' || c.region === regionFilter,
  )

  return (
    <section
      aria-label="香港直飛日本城市切換列"
      className="border-b border-[var(--rule-strong)] bg-[var(--paper-muted)]"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-4 sm:px-6 lg:px-10">
        {/* Top Row: Board Title + Region Filter + Suspended Routes Info */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[var(--ink)] px-2.5 py-1 font-mono-tabular text-[11px] font-bold tracking-[0.1em] text-[var(--paper-card)]">
              <Plane className="h-3 w-3 text-[#e6c786]" />
              HKG DIRECT · 13 CITIES
            </span>
            <span className="text-xs font-semibold text-[var(--ink)]">
              2026–2027 冬季香港直飛日本全航點
            </span>
            <button
              type="button"
              onClick={() => setShowSuspended((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-card)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-soft)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
            >
              <Info className="h-3 w-3 text-[var(--amber)]" />
              <span>暫停／季節性航點說明</span>
              {showSuspended ? (
                <ChevronUp className="h-3 w-3" />
              ) : (
                <ChevronDown className="h-3 w-3" />
              )}
            </button>
          </div>

          <div className="editorial-scroll flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`shrink-0 cursor-pointer rounded-[2px] border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  regionFilter === region
                    ? 'border-[var(--vermilion)] bg-[var(--vermilion)] text-white'
                    : 'border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink-soft)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Suspended Routes Fact Note */}
        {showSuspended && (
          <div className="mt-3 grid grid-cols-1 gap-2.5 rounded-sm border border-[rgba(179,95,20,0.35)] bg-[var(--amber-soft)] p-3.5 md:grid-cols-3">
            {SUSPENDED_ROUTES_2026.map((item) => (
              <div key={item.city} className="text-xs">
                <div className="flex items-center gap-2 font-bold text-[var(--ink)]">
                  <span>{item.city}</span>
                  <span className="font-mono-tabular rounded-[2px] bg-white/80 px-1.5 py-0.5 text-[10px] text-[var(--amber)]">
                    {item.airportCode}
                  </span>
                  <span className="text-[11px] text-[var(--amber)]">{item.status}</span>
                </div>
                <p className="mt-1 leading-relaxed text-[var(--ink-soft)]">{item.note}</p>
              </div>
            ))}
          </div>
        )}

        {/* 13 Cities Departure Grid */}
        <div className="editorial-scroll mt-3 flex gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 xl:grid-cols-7 lg:overflow-visible lg:pb-0">
          {visibleCities.map((city) => {
            const isSelected = city.id === selectedCityId
            const pinnedCount = pinnedByCity[city.id] || 0
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectCity(city.id)}
                className={`group flex min-w-[146px] shrink-0 cursor-pointer flex-col justify-between rounded-sm border px-3 py-2 text-left transition-all lg:min-w-0 ${
                  isSelected
                    ? 'border-[var(--vermilion)] bg-[var(--ink)] text-[var(--paper-card)] shadow-[0_4px_12px_rgba(23,21,19,0.18)]'
                    : 'border-[var(--rule-strong)] bg-[var(--paper-card)] text-[var(--ink)] hover:border-[var(--ink)] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-tabular text-[11px] font-bold tracking-[0.06em] ${
                      isSelected ? 'text-[#e6c786]' : 'text-[var(--vermilion)]'
                    }`}
                  >
                    {city.airportCodes}
                  </span>
                  <span
                    className={`text-[10px] font-medium ${
                      isSelected ? 'text-[rgba(252,251,248,0.68)]' : 'text-[var(--ink-faint)]'
                    }`}
                  >
                    {city.region}
                  </span>
                </div>

                <div className="mt-1 flex items-baseline justify-between gap-1.5">
                  <span className="font-editorial text-[15px] font-bold leading-tight">
                    {city.name}
                  </span>
                  {pinnedCount > 0 && (
                    <span
                      className={`font-mono-tabular rounded-[2px] px-1.5 py-0.5 text-[10px] font-bold ${
                        isSelected
                          ? 'bg-[var(--vermilion)] text-white'
                          : 'bg-[var(--vermilion-soft)] text-[var(--vermilion-deep)]'
                      }`}
                    >
                      {pinnedCount}
                    </span>
                  )}
                </div>

                <div
                  className={`mt-1 line-clamp-1 text-[10.5px] ${
                    isSelected ? 'text-[rgba(252,251,248,0.72)]' : 'text-[var(--ink-soft)]'
                  }`}
                >
                  已驗證 {city.venues.filter((v) => v.verificationLevel === 'verified').length} /{' '}
                  {city.venues.length} 處
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
