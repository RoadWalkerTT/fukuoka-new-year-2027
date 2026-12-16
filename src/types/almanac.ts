export type DateKey =
  | '2026-12-29'
  | '2026-12-30'
  | '2026-12-31'
  | '2027-01-01'
  | '2027-01-02'
  | '2027-01-03'
  | '2027-01-04'
  | '2027-01-05'

export type DayStatus = 'open' | 'short' | 'hatsuuri' | 'closed' | 'special' | 'unverified'

export type VenueCategory = '商場百貨' | '景點設施' | '神社寺廟' | '美食市場' | '藥妝家電'

export type CityId =
  | 'fukuoka'
  | 'tokyo'
  | 'osaka'
  | 'sapporo'
  | 'nagoya'
  | 'okinawa'
  | 'sendai'
  | 'hiroshima'
  | 'takamatsu'
  | 'komatsu'
  | 'kumamoto'
  | 'kagoshima'
  | 'oita'

export type JapanRegion = '九州' | '關東' | '關西' | '北海道' | '中部北陸' | '中國四國' | '東北' | '沖繩'

export interface DaySchedule {
  status: DayStatus
  hours: string
  note?: string
  /** Date-specific access restriction or current warning; never treat as a fully open alternative. */
  accessWarning?: string
}

export interface Venue {
  id: string
  name: string
  jpName: string
  area: string
  category: VenueCategory
  highlightTag: string
  transit: string
  verificationLevel: 'verified' | 'unverified'
  verificationNote: string
  officialUrl: string
  floorNotes: string
  insiderTip: string
  popularity?: number
  schedule: Record<DateKey, DaySchedule>
}

export interface DayMeta {
  key: DateKey
  shortDate: string
  weekday: string
  jpLabel: string
  tag: string
  headline: string
  strategy: string
  crowdLevel: '平緩' | '繁忙' | '極高'
}

export interface NewYearEvent {
  id: string
  title: string
  jpTitle: string
  period: string
  area: string
  category: '燈飾點燈' | '初詣祭典' | '跨年倒數' | '初売り折扣' | '冬季體驗'
  timeText: string
  location: string
  summary: string
  highlights: string[]
  tip: string
  activeDates: DateKey[]
  officialUrl: string
}

export interface TransitAdvisory {
  id: string
  operator: string
  route: string
  period: string
  frequency: string
  details: string
  warning: string
  sources?: { label: string; url: string }[]
}

export interface PresetRoute {
  id: string
  title: string
  dateKey: DateKey
  subtitle: string
  venueIds: string[]
}

export interface CityFeatureSpread {
  badge: string
  title: string
  description: string
  bestWindowLabel: string
  bestWindowValue: string
  accessLabel: string
  accessValue: string
  imageUrl?: string
  imageAlt?: string
}

export interface CityHighlightCard {
  label: string
  tone: 'vermilion' | 'pine' | 'gold'
  title: string
  body: string
}

export interface CityConfig {
  id: CityId
  name: string
  enName: string
  jpName: string
  region: JapanRegion
  airportCodes: string
  flightTime: string
  airlines: string[]
  hatsuuriWave: '1/2 主戰場' | '1/2 與 1/3 分流' | '1/3 百貨趨勢' | '元旦商場主導'
  sealText: string
  issueTag: string
  verticalRailTop: string
  heroSubtitle: string
  heroBannerTag: string
  heroSummary: string
  highlightCards: [CityHighlightCard, CityHighlightCard, CityHighlightCard]
  featureSpread: CityFeatureSpread
  dayStrategies: Partial<Record<DateKey, { headline: string; strategy: string; crowdLevel?: '平緩' | '繁忙' | '極高' }>>
  venues: Venue[]
  events: NewYearEvent[]
  transitAdvisories: TransitAdvisory[]
  presetRoutes: PresetRoute[]
}

export interface SuspendedRouteNote {
  city: string
  airportCode: string
  status: string
  note: string
}
