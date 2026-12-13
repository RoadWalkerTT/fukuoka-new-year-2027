import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  ArrowRightLeft,
  Check,
  Copy,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import {
  DAYS,
  PRESET_ROUTES,
  STATUS_META,
  type DateKey,
  type Venue,
} from '../data/fukuokaData'

interface ItineraryDrawerProps {
  isOpen: boolean
  initialDate: DateKey
  itinerary: Record<DateKey, string[]>
  venues: Venue[]
  onClose: () => void
  onRemoveItem: (date: DateKey, venueId: string) => void
  onReplaceItem: (date: DateKey, oldVenueId: string, newVenueId: string) => void
  onLoadPreset: (presetId: string) => void
  onClearAll: () => void
}

export function ItineraryDrawer({
  isOpen,
  initialDate,
  itinerary,
  venues,
  onClose,
  onRemoveItem,
  onReplaceItem,
  onLoadPreset,
  onClearAll,
}: ItineraryDrawerProps) {
  const [activeDay, setActiveDay] = useState<DateKey>(initialDate)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setActiveDay(initialDate)
  }, [initialDate, isOpen])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const venueMap = new Map(venues.map((v) => [v.id, v]))
  const currentIds = itinerary[activeDay] || []
  const currentVenues = currentIds
    .map((id) => venueMap.get(id))
    .filter((v): v is Venue => Boolean(v))

  const handleCopyItinerary = async () => {
    const lines: string[] = ['【福岡年末年始 2026–2027 個人行程表】', '']
    for (const day of DAYS) {
      const ids = itinerary[day.key]
      if (!ids || ids.length === 0) continue
      lines.push(`■ ${day.shortDate}（週${day.weekday}・${day.jpLabel}）`)
      for (const id of ids) {
        const v = venueMap.get(id)
        if (!v) continue
        const s = v.schedule[day.key]
        const label = STATUS_META[s.status].label
        const warn = s.status === 'closed' ? ' [注意：當日休館]' : ''
        lines.push(`  - ${v.name}｜${label} ${s.hours}${warn}`)
      }
      lines.push('')
    }

    if (lines.length <= 2) {
      lines.push('尚未加入任何行程。')
    }
    lines.push('※ 出發前請再核對各設施官方網站最新異動。')

    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[rgba(18,21,28,0.6)] backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="我的福岡元旦行程袋"
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-[var(--ink)] bg-[var(--paper)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="hakata-ori-rule" aria-hidden="true" />

        {/* Drawer Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--rule-strong)] bg-[var(--paper-card)] p-5">
          <div>
            <div className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[var(--vermilion)]">
              SMART CONFLICT CHECKER
            </div>
            <h2 className="font-editorial mt-1 text-[22px] font-extrabold text-[var(--ink)]">
              我的福岡元旦行程袋
            </h2>
            <p className="mt-0.5 text-xs text-[var(--ink-soft)]">
              自動儲存於瀏覽器，並即時偵測「當日休館地雷」與提供同區開放備案。
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="關閉行程袋"
            className="cursor-pointer rounded-sm border border-[var(--rule-strong)] p-2 text-[var(--ink-soft)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Day Selector Strip */}
        <div className="editorial-scroll flex gap-1.5 overflow-x-auto border-b border-[var(--rule)] bg-[var(--paper-muted)] px-4 py-3">
          {DAYS.map((day) => {
            const ids = itinerary[day.key] || []
            const hasConflict = ids.some((id) => {
              const v = venueMap.get(id)
              return v?.schedule[day.key].status === 'closed'
            })
            const isSelected = activeDay === day.key

            return (
              <button
                key={day.key}
                type="button"
                onClick={() => setActiveDay(day.key)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper-card)]'
                    : 'border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink-soft)] hover:border-[var(--ink)]'
                }`}
              >
                <span className="font-mono-tabular">{day.shortDate}</span>
                {ids.length > 0 && (
                  <span
                    className={`font-mono-tabular rounded-[2px] px-1 text-[10px] ${
                      isSelected
                        ? 'bg-[rgba(255,255,255,0.2)] text-white'
                        : 'bg-[var(--paper-muted)] text-[var(--ink)]'
                    }`}
                  >
                    {ids.length}
                  </span>
                )}
                {hasConflict && (
                  <span
                    className="h-2 w-2 rounded-full bg-[var(--vermilion)]"
                    title="此日包含休館地點"
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Drawer Content */}
        <div className="editorial-scroll flex-1 space-y-5 overflow-y-auto p-5">
          {/* Active Day Items */}
          {currentVenues.length === 0 ? (
            <div className="rounded-sm border border-dashed border-[var(--rule-strong)] bg-[var(--paper-card)] px-5 py-8 text-center">
              <div className="font-editorial text-base font-bold text-[var(--ink)]">
                {DAYS.find((d) => d.key === activeDay)?.shortDate} 尚未排入地點
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-soft)]">
                可在主頁點選「排入行程」，或直接套用下方專家實戰路線。
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {currentVenues.map((venue, index) => {
                const entry = venue.schedule[activeDay]
                const meta = STATUS_META[entry.status]
                const isClosed = entry.status === 'closed'

                const alternatives = isClosed
                  ? venues
                      .filter(
                        (cand) =>
                          cand.id !== venue.id &&
                          cand.schedule[activeDay].status !== 'closed' &&
                          !currentIds.includes(cand.id) &&
                          (cand.area === venue.area || cand.category === venue.category),
                      )
                      .slice(0, 2)
                  : []

                return (
                  <div
                    key={venue.id}
                    className={`rounded-sm border p-4 ${
                      isClosed
                        ? 'border-[var(--vermilion)] bg-[var(--vermilion-soft)]'
                        : 'border-[var(--rule-strong)] bg-[var(--paper-card)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <span className="font-mono-tabular mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[var(--ink)] text-[11px] font-bold text-white">
                          {index + 1}
                        </span>
                        <div>
                          <div className="font-editorial text-[16px] font-bold text-[var(--ink)]">
                            {venue.name}
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                            <span
                              className={`inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 text-[11px] font-bold ${meta.bg} ${meta.text} ${meta.border}`}
                            >
                              {meta.label}
                            </span>
                            <span className="font-mono-tabular font-semibold text-[var(--ink)]">
                              {entry.hours}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(activeDay, venue.id)}
                        aria-label={`移除 ${venue.name}`}
                        className="cursor-pointer rounded-[2px] p-1.5 text-[var(--ink-faint)] hover:bg-[rgba(23,21,19,0.08)] hover:text-[var(--vermilion)]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {isClosed && (
                      <div className="mt-3 border-t border-[rgba(199,51,38,0.25)] pt-3">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--vermilion-deep)]">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          偵測到休館地雷：此地點於 {activeDay.slice(5)} 不開放
                        </div>
                        {alternatives.length > 0 && (
                          <div className="mt-2">
                            <div className="text-[11px] text-[var(--vermilion-deep)]">
                              一鍵替換為當日有營業的替代據點：
                            </div>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {alternatives.map((alt) => (
                                <button
                                  key={alt.id}
                                  type="button"
                                  onClick={() => onReplaceItem(activeDay, venue.id, alt.id)}
                                  className="inline-flex cursor-pointer items-center gap-1 rounded-[2px] border border-[var(--vermilion)] bg-white px-2.5 py-1 text-[11px] font-semibold text-[var(--vermilion-deep)] hover:bg-[var(--vermilion)] hover:text-white"
                                >
                                  <ArrowRightLeft className="h-3 w-3" />
                                  改去 {alt.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* One-Click Preset Routes */}
          <div className="border-t border-[var(--rule-strong)] pt-5">
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-[0.06em] text-[var(--ink)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--vermilion)]" />
              一鍵套用跨年實戰推薦動線
            </div>
            <div className="mt-3 space-y-2.5">
              {PRESET_ROUTES.map((preset) => (
                <div
                  key={preset.id}
                  className="flex items-center justify-between gap-3 rounded-sm border border-[var(--rule)] bg-[var(--paper-card)] p-3.5"
                >
                  <div>
                    <div className="text-[13px] font-bold text-[var(--ink)]">{preset.title}</div>
                    <div className="mt-0.5 text-[11px] text-[var(--ink-soft)]">
                      {preset.subtitle}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onLoadPreset(preset.id)
                      setActiveDay(preset.dateKey)
                    }}
                    className="shrink-0 cursor-pointer rounded-[2px] border border-[var(--ink)] bg-[var(--paper)] px-2.5 py-1.5 text-[11px] font-bold text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
                  >
                    載入
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 border-t border-[var(--rule-strong)] bg-[var(--paper-card)] p-4">
          <button
            type="button"
            onClick={onClearAll}
            className="cursor-pointer text-xs font-semibold text-[var(--ink-faint)] hover:text-[var(--vermilion)]"
          >
            清空全部行程
          </button>

          <button
            type="button"
            onClick={handleCopyItinerary}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[var(--ink)] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--vermilion)]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                已複製文字行程表
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                複製分享給旅伴
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
