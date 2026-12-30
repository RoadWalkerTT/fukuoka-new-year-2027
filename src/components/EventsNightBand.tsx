import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  CalendarDays,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Sparkles,
  TrainFront,
} from 'lucide-react'
import type { CityConfig, DateKey, DayMeta, NewYearEvent } from '../types/almanac'

interface EventsNightBandProps {
  city: CityConfig
  selectedDate: DateKey
  selectedDay: DayMeta
}

export function EventsNightBand({ city, selectedDate, selectedDay }: EventsNightBandProps) {
  const [eventCat, setEventCat] = useState<'全部活動' | NewYearEvent['category']>('全部活動')

  useEffect(() => {
    setEventCat('全部活動')
  }, [city.id])

  // 福岡與大阪跨年活動由專題獨立顯示，避免重複卡片。
  const generalEvents = (city.id === 'fukuoka' || city.id === 'osaka' || city.id === 'okinawa' || city.id === 'tokyo') ? city.events.filter(ev => ev.category !== '跨年倒數') : city.events
  const availableCats = Array.from(new Set(generalEvents.map((e) => e.category)))
  const visibleEvents = generalEvents.filter(
    (ev) => eventCat === '全部活動' || ev.category === eventCat,
  )
  const spread = city.featureSpread

  return (
    <div className="bg-[var(--night)] text-[var(--paper-card)]">
      {/* Section 03: Special Events & City Feature */}
      <section id="events" className="border-b border-[var(--night-rule)] py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          {/* Editorial Feature Spread */}
          <div className="grid grid-cols-1 gap-8 rounded-sm border border-[var(--night-rule)] bg-[var(--night-card)] p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[rgba(246,242,234,0.18)]">
                <img
                  src={spread.imageUrl ?? '/images/dazaifu-shrine.jpg'}
                  alt={spread.imageAlt ?? `${city.name}新年氛圍主視覺`}
                  className="h-[250px] w-full object-cover sm:h-[320px]"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-[2px] border border-[rgba(216,180,111,0.4)] bg-[rgba(166,124,55,0.16)] px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#e6c786]">
                <Sparkles className="h-3.5 w-3.5" />
                {spread.badge}
              </div>
              <h2 className="font-editorial mt-3 text-[25px] leading-snug font-bold text-[var(--paper-card)] sm:text-[32px]">
                {spread.title}
              </h2>
              <p className="mt-3 text-[14px] leading-[1.8] text-[rgba(246,242,234,0.78)]">
                {spread.description}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[var(--night-rule)] pt-4 sm:grid-cols-2">
                <div>
                  <div className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#d8b46f]">
                    {spread.bestWindowLabel}
                  </div>
                  <div className="mt-1 text-[13px] font-semibold text-white">
                    {spread.bestWindowValue}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#d8b46f]">
                    {spread.accessLabel}
                  </div>
                  <div className="mt-1 text-[13px] font-semibold text-white">
                    {spread.accessValue}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Events Grid Header */}
          <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#e06a5f]">
                03 / {city.enName} LIMITED NEW YEAR EVENTS
              </div>
              <h2 className="font-editorial mt-1.5 text-[28px] font-extrabold tracking-[0.02em] text-[var(--paper-card)] sm:text-[36px]">
                {city.name}元旦前後限定活動與冬季點燈
              </h2>
              <p className="mt-1.5 text-sm text-[rgba(246,242,234,0.7)]">
                已標註於您所選日期{' '}
                <span className="font-mono-tabular font-bold text-[#e6c786]">
                  {selectedDay.shortDate}（週{selectedDay.weekday}）
                </span>{' '}
                正值舉辦期間的焦點活動。
              </p>
            </div>

            {availableCats.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {(['全部活動', ...availableCats] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setEventCat(cat)}
                    className={`cursor-pointer rounded-[2px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      eventCat === cat
                        ? 'border-[var(--vermilion)] bg-[var(--vermilion)] text-white'
                        : 'border-[var(--night-rule)] bg-[var(--night-card)] text-[rgba(246,242,234,0.75)] hover:border-[rgba(246,242,234,0.45)] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Event Cards */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleEvents.map((ev) => {
              const activeToday = ev.activeDates.includes(selectedDate)
              return (
                <article
                  key={ev.id}
                  className={`flex flex-col justify-between rounded-sm border p-5 transition-colors ${
                    activeToday
                      ? 'border-[rgba(216,180,111,0.55)] bg-[var(--night-card)]'
                      : 'border-[var(--night-rule)] bg-[rgba(26,31,41,0.68)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-[2px] border border-[var(--night-rule)] bg-[rgba(246,242,234,0.06)] px-2 py-0.5 text-[11px] font-semibold text-[#e6c786]">
                        {ev.category}
                      </span>
                      {activeToday ? (
                        <span className="inline-flex items-center gap-1 rounded-[2px] bg-[var(--vermilion)] px-2 py-0.5 text-[11px] font-bold text-white">
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          {selectedDay.shortDate} 舉辦中
                        </span>
                      ) : (
                        <span className="text-[11px] text-[rgba(246,242,234,0.45)]">
                          非 {selectedDay.shortDate} 檔期
                        </span>
                      )}
                    </div>

                    <h3 className="font-editorial mt-3 text-[20px] leading-snug font-bold text-white">
                      {ev.title}
                    </h3>
                    <div className="mt-0.5 text-xs text-[rgba(246,242,234,0.52)]">{ev.jpTitle}</div>

                    <div className="mt-4 space-y-1.5 rounded-sm border border-[var(--night-rule)] bg-[rgba(18,21,28,0.65)] p-3 text-xs text-[rgba(246,242,234,0.82)]">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#e6c786]" />
                        <span className="font-mono-tabular font-semibold">{ev.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#e6c786]" />
                        <span>{ev.timeText}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#e6c786]" />
                        <span>{ev.location}</span>
                      </div>
                    </div>

                    <p className="mt-3.5 text-[13px] leading-[1.75] text-[rgba(246,242,234,0.76)]">
                      {ev.summary}
                    </p>

                    <ul className="mt-3.5 space-y-1.5">
                      {ev.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[12px] leading-relaxed text-[rgba(246,242,234,0.85)]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d8b46f]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[var(--night-rule)] pt-3.5">
                    <div className="text-[12px] leading-relaxed text-[#f0c597]">
                      實戰提示：{ev.tip}
                    </div>
                    <a
                      href={ev.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white underline-offset-4 hover:text-[#e6c786] hover:underline"
                    >
                      查詢官方最新資訊
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 04: Overnight Transit & Local Playbook */}
      <section id="transit" className="py-14 sm:py-18">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#e6c786]">
              04 / {city.enName} TRANSIT & SURVIVAL PLAYBOOK
            </div>
            <h2 className="font-editorial mt-1.5 text-[28px] font-extrabold tracking-[0.02em] text-white sm:text-[34px]">
              {city.name}跨年交通接駁與餐飲防空指南
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[rgba(246,242,234,0.7)]">
              跨年期間機場聯外交通、深夜臨時列車與在地餐飲皆與平日不同，行前務必掌握下列關鍵規則。
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {city.transitAdvisories.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-[var(--night-rule)] bg-[var(--night-card)] p-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#e6c786]">
                    <TrainFront className="h-4 w-4" />
                    {item.operator}
                  </div>
                  <h3 className="font-editorial mt-2 text-[19px] font-bold text-white">
                    {item.route}
                  </h3>

                  <div className="mt-3 grid grid-cols-1 gap-1.5 border-y border-[var(--night-rule)] py-3 text-xs">
                    <div className="flex justify-between gap-3">
                      <span className="text-[rgba(246,242,234,0.55)]">運行區間</span>
                      <span className="font-mono-tabular text-right font-semibold text-white">
                        {item.period}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[rgba(246,242,234,0.55)]">班距 / 狀態</span>
                      <span className="font-mono-tabular text-right font-semibold text-[#e6c786]">
                        {item.frequency}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3.5 text-[13px] leading-[1.75] text-[rgba(246,242,234,0.78)]">
                    {item.details}
                  </p>
                  {!!item.sources?.length && (
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                      {item.sources.map(({ label, url }) => (
                        <li key={url}>
                          <a
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-8 items-center gap-1.5 text-xs font-semibold text-[#e6c786] underline underline-offset-4 hover:text-white"
                          >
                            {label}
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-[2px] border border-[rgba(199,51,38,0.45)] bg-[rgba(199,51,38,0.14)] p-3 text-[12px] leading-relaxed text-[#ffb3ab]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7c70]" />
                  <span>{item.warning}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
