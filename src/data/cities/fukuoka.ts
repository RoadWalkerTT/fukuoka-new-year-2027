import {
  DAYS as FUKUOKA_DAYS,
  NEW_YEAR_EVENTS as FUKUOKA_EVENTS,
  PRESET_ROUTES as FUKUOKA_PRESETS,
  TRANSIT_ADVISORIES as FUKUOKA_TRANSIT,
  VENUES as FUKUOKA_VENUES,
} from '../fukuokaData'
import type { CityConfig, DateKey } from '../../types/almanac'

const fukuokaStrategies = FUKUOKA_DAYS.reduce(
  (acc, d) => {
    acc[d.key] = { headline: d.headline, strategy: d.strategy, crowdLevel: d.crowdLevel }
    return acc
  },
  {} as Partial<Record<DateKey, { headline: string; strategy: string; crowdLevel?: '平緩' | '繁忙' | '極高' }>>,
)

export const FUKUOKA_CITY: CityConfig = {
  id: 'fukuoka',
  name: '福岡',
  enName: 'FUKUOKA',
  jpName: '福岡県・博多 / 天神',
  region: '九州',
  airportCodes: 'FUK',
  flightTime: '約 3 小時 15 分',
  airlines: ['國泰航空', 'HK Express', '香港航空', '大灣區航空'],
  hatsuuriWave: '1/2 主戰場',
  sealText: '福年',
  issueTag: 'HKG → FUK · KYUSHU GATEWAY',
  verticalRailTop: '博多・天神・太宰府',
  heroSubtitle: '營業時刻與新春誌',
  heroBannerTag: '光の街・博多 15TH ANNIVERSARY · UNTIL 2027.01.11',
  heroSummary:
    '完整收錄 2026 年 12 月 29 日至 2027 年 1 月 5 日福岡博多、天神、百道濱、太宰府、糸島、柳川與北九州共 57 處人氣商場、藥妝家電、市場與神社。即時偵測元旦休館地雷，直擊 124 年大改修後重啟的太宰府御本殿首度初詣與全城初売り時程。',
  highlightCards: [
    {
      label: '2026–2027 獨家焦點',
      tone: 'vermilion',
      title: '太宰府御本殿重啟初詣',
      body: '藤本壯介仮殿已於 2026/05 功成身退，今年恢復國重要文化財正殿參拜。',
    },
    {
      label: '元旦 1/1 照常開逛',
      tone: 'pine',
      title: '運河城・LaLaport・鳥栖',
      body: '天神與博多百貨全休，請善用元旦營業據點與百道濱海灣線。',
    },
    {
      label: '跨年夜交通',
      tone: 'gold',
      title: '西鐵通宵・地鐵行假日班',
      body: '跨年夜西鐵天神至太宰府有通宵列車；福岡市地下鐵 12/30–1/3 行假日班次，除夕加班車詳細時刻待公布。1/1–1/3 西鐵另有直通急行「初詣号」。',
    },
  ],
  featureSpread: {
    badge: '2026–2027 年度歷史事件',
    title: '太宰府天滿宮御本殿 124 年大改修竣工，重啟首度新年初詣',
    description:
      '過去三年由建築師藤本壯介操刀、屋頂覆滿綠意的「仮殿」已於 2026 年 5 月圓滿落幕並拆除。修復一新的國指定重要文化財「御本殿」於 2026 年 9 月 19 日正式重啟正面參拜，且 2027 年正逢菅原道真公逝世 1125 年式年大祭。',
    bestWindowLabel: 'BEST WINDOW',
    bestWindowValue: '08:00 前或 17:30 後錯峰參拜',
    accessLabel: 'RECOMMENDED ACCESS',
    accessValue: '西鐵天神直通急行「初詣号」（1/1–1/3）',
    imageUrl: '/images/dazaifu-shrine.jpg',
    imageAlt: '修復完工後的朱紅神社御本殿與冬日石燈籠參道',
  },
  dayStrategies: fukuokaStrategies,
  venues: FUKUOKA_VENUES,
  events: FUKUOKA_EVENTS,
  transitAdvisories: FUKUOKA_TRANSIT,
  presetRoutes: FUKUOKA_PRESETS,
}
