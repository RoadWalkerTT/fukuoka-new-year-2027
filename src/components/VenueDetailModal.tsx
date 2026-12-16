import { useEffect } from 'react'
import {
  AlertCircle,
  Bookmark,
  BookmarkCheck,
  Building2,
  ExternalLink,
  ShieldCheck,
  Train,
  X,
} from 'lucide-react'
import { BASE_DAYS, STATUS_META } from '../data/sharedDays'
import { accessLabel, isVerifiedOnDay } from '../lib/venueAccess'
import type { DateKey, Venue } from '../types/almanac'

interface VenueDetailModalProps {
  venue: Venue | null
  selectedDate: DateKey
  itinerary: Record<DateKey, string[]>
  onClose: () => void
  onTogglePin: (date: DateKey, venueId: string) => void
}

export function VenueDetailModal({
  venue,
  selectedDate,
  itinerary,
  onClose,
  onTogglePin,
}: VenueDetailModalProps) {
  useEffect(() => {
    if (!venue) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [venue, onClose])

  if (!venue) return null
  const selectedAccessWarning = venue.schedule[selectedDate].accessWarning

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(18,21,28,0.68)] p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={venue.name}
    >
      <div
        className="editorial-scroll max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[var(--ink)] bg-[var(--paper-card)] shadow-[12px_12px_0px_0px_rgba(23,21,19,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="hakata-ori-rule" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4 border-b border-[var(--rule-strong)] p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-[2px] bg-[var(--ink)] px-2 py-0.5 font-semibold text-[var(--paper-card)]">
                {venue.area}
              </span>
              <span className="rounded-[2px] border border-[var(--rule-strong)] px-2 py-0.5 font-semibold text-[var(--ink-soft)]">
                {venue.category}
              </span>
              {isVerifiedOnDay(venue, selectedDate) ? (
                <span className="inline-flex items-center gap-1 rounded-[2px] bg-[var(--pine-soft)] px-2 py-0.5 font-semibold text-[var(--pine)]">
                  <ShieldCheck className="h-3 w-3" />
                  所選日期有官方／公開資料
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-[2px] border border-dashed border-[rgba(23,21,19,0.3)] bg-[#f1eee9] px-2 py-0.5 font-semibold text-[#565049]">
                  <AlertCircle className="h-3 w-3 text-[var(--amber)]" />
                  未能驗證・不採往年或平日推測
                </span>
              )}
            </div>

            <h3 className="font-editorial mt-2.5 text-[24px] font-extrabold text-[var(--ink)] sm:text-[28px]">
              {venue.name}
            </h3>
            <div className="text-xs text-[var(--ink-faint)]">{venue.jpName}</div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="關閉詳情視窗"
            className="cursor-pointer rounded-sm border border-[var(--rule-strong)] p-2 text-[var(--ink-soft)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          <div>
            <div className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[var(--vermilion)]">
              8-DAY SCHEDULE & QUICK PIN
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {BASE_DAYS.map((day) => {
                const entry = venue.schedule[day.key]
                const meta = STATUS_META[entry.status]
                const isPinned = (itinerary[day.key] || []).includes(venue.id)
                const isSelected = day.key === selectedDate
                const isClosed = entry.status === 'closed'

                return (
                  <div
                    key={day.key}
                    className={`flex flex-col justify-between rounded-sm border p-2.5 ${
                      isSelected
                        ? 'border-[var(--vermilion)] bg-[var(--paper)] ring-1 ring-[var(--vermilion)]'
                        : 'border-[var(--rule)] bg-[var(--paper)]'
                    } ${isClosed ? 'hatch-closed' : ''}`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono-tabular font-bold text-[var(--ink)]">
                          {day.shortDate}
                        </span>
                        <span className="text-[11px] text-[var(--ink-faint)]">
                          週{day.weekday}
                        </span>
                      </div>
                      <span
                        className={`mt-1.5 inline-block rounded-[2px] border px-1.5 py-0.5 text-[10px] font-bold ${meta.bg} ${meta.text} ${meta.border}`}
                      >
                        {accessLabel(entry)}
                      </span>
                      <div className="font-mono-tabular mt-1.5 text-[12px] font-semibold text-[var(--ink)]">
                        {entry.hours}
                      </div>
                      {entry.note && (
                        <div className="mt-1 text-[11px] leading-snug text-[var(--vermilion-deep)]">
                          {entry.note}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onTogglePin(day.key, venue.id)}
                      className={`mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-[2px] border py-1 text-[11px] font-semibold transition-colors ${
                        isPinned
                          ? 'border-[var(--vermilion)] bg-[var(--vermilion)] text-white'
                          : 'border-[var(--rule-strong)] bg-[var(--paper-card)] text-[var(--ink)] hover:border-[var(--ink)]'
                      }`}
                    >
                      {isPinned ? (
                        <>
                          <BookmarkCheck className="h-3 w-3" />
                          已排入
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3 w-3" />
                          排入此日
                        </>
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {selectedAccessWarning && (
            <div className="rounded-sm border border-[var(--amber)] bg-[var(--amber-soft)] p-3 text-sm text-[var(--ink)]">
              <strong>通行提示：</strong>{selectedAccessWarning}{' '}
              <a href={venue.officialUrl} target="_blank" rel="noreferrer" className="font-bold underline">官方公告</a>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-sm border border-[var(--rule)] bg-[var(--paper)] p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]">
                <Building2 className="h-4 w-4 text-[var(--vermilion)]" />
                樓層與餐飲時段差異
              </div>
              <p className="mt-2 text-[13px] leading-[1.7] text-[var(--ink-soft)]">
                {venue.floorNotes}
              </p>
            </div>

            <div className="rounded-sm border border-[var(--rule)] bg-[var(--paper)] p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]">
                <Train className="h-4 w-4 text-[var(--vermilion)]" />
                交通接駁方式
              </div>
              <p className="mt-2 text-[13px] leading-[1.7] text-[var(--ink-soft)]">
                {venue.transit}
              </p>
            </div>
          </div>

          <div className="rounded-sm border border-[var(--ink)] bg-[var(--paper)] p-4">
            <div className="font-mono-tabular text-[11px] font-bold tracking-[0.1em] text-[var(--vermilion)]">
              INSIDER STRATEGY / 實戰建議
            </div>
            <p className="mt-1.5 text-[14px] leading-[1.75] text-[var(--ink)]">
              {venue.insiderTip}
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--rule)] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-[var(--ink-faint)]">
              資料註記：{venue.verificationNote}
            </p>
            <a
              href={venue.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-sm bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--paper-card)] transition-colors hover:bg-[var(--vermilion)]"
            >
              前往官方網站查證
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
