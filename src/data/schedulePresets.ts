import type { DateKey, DaySchedule, Venue, VenueCategory } from '../types/almanac'

export type SchedulePresetKey =
  | 'dept_jan2' // 12/31 18:00, 1/1 休館, 1/2 10:00–18:00 初売り
  | 'dept_jan3' // 12/31 18:00, 1/1–1/2 休館, 1/3 09:30–20:00 初売り（高島屋・阪急梅田・大丸札幌）
  | 'mall_jan1' // 12/31 縮短, 1/1 照常開跑初売り
  | 'mall_jan2' // 12/31 18:00, 1/1 休館, 1/2 10:00–20:00 初売り
  | 'outlet_jan1' // 12/31 18:00, 1/1–1/3 09:00/09:30 提早開門初売り
  | 'aeon_jan1' // 年中無休, 12/31 20:00, 1/1 09:00 初売り
  | 'donki_24h' // 唐吉訶德 24 小時全年無休
  | 'donki_late' // 唐吉訶德／藥妝 09:00–23:00 或深夜全年無休
  | 'elec_jan1' // 家電量販（Bic / Yodobashi）元旦照常開賣初売り
  | 'elec_jan2_sendai' // 仙台家電／商場 1/1 休館，1/2 清晨 06:00–08:00 初売り
  | 'shrine_ny' // 主要神社：12/31 終夜開放，1/1–1/3 初詣高峰
  | 'temple_ny' // 主要寺院：12/31 除夜鐘，1/1–1/3 延長參拜
  | 'museum_dec29_jan3' // 公營美術館／博物館：12/29–1/3 休館，1/4 開館
  | 'museum_dec28_jan4' // 美術館／設施：12/28–1/4 休館，1/5 開館
  | 'museum_dec29_jan1' // 設施／動植物園：12/29–1/1 休館，1/2 開館
  | 'attraction_365' // 觀光展望台／水族館／樂園：跨年無休 09:00–20:00
  | 'attraction_day_365' // 戶外庭園／城跡／風景區：跨年無休 09:00–17:00
  | 'park_24h' // 開放式公園／老街／運河／海灘：24 小時免費開放
  | 'market_jan1_3_closed' // 傳統市場（築地／錦市場／黑門／近江町等）：12/31 熱鬧，1/1–1/3 多數休市，1/4 起重開
  | 'market_jan1_closed' // 美食橫丁／車站商店街：12/31 縮短，1/1 休市或部分營業，1/2 恢復
  | 'onsen_365' // 溫泉設施／錢湯：跨年無休（元旦早朝泡湯）
  | 'street_mixed' // 商店街／餐飲巷弄：全年開放步行，1/1 部分獨立店休，連鎖與老鋪營業

export function buildScheduleFromPreset(
  preset: SchedulePresetKey,
  regularHours?: string,
  overrides?: Partial<Record<DateKey, DaySchedule>>,
): Record<DateKey, DaySchedule> {
  const mk = (
    base: DaySchedule,
    diff: Partial<Record<DateKey, DaySchedule>>,
  ): Record<DateKey, DaySchedule> => ({
    '2026-12-29': diff['2026-12-29'] ?? base,
    '2026-12-30': diff['2026-12-30'] ?? base,
    '2026-12-31': diff['2026-12-31'] ?? base,
    '2027-01-01': diff['2027-01-01'] ?? base,
    '2027-01-02': diff['2027-01-02'] ?? base,
    '2027-01-03': diff['2027-01-03'] ?? base,
    '2027-01-04': diff['2027-01-04'] ?? base,
    '2027-01-05': diff['2027-01-05'] ?? base,
  })

  let result: Record<DateKey, DaySchedule>
  switch (preset) {
    case 'dept_jan2':
      result = mk({ status: 'open', hours: regularHours ?? '10:00–20:00' }, {
        '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '大晦日提早閉館' },
        '2027-01-01': { status: 'closed', hours: '全館休館' },
        '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:30', note: '初売り開跑・視人潮提前開門' },
        '2027-01-03': { status: 'hatsuuri', hours: regularHours ?? '10:00–20:00' },
      })
      break
    case 'dept_jan3':
      result = mk({ status: 'open', hours: regularHours ?? '10:00–20:00' }, {
        '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '大晦日提早閉館' },
        '2027-01-01': { status: 'closed', hours: '全館休館' },
        '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
        '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: '提早開門初売り' },
      })
      break
    case 'mall_jan1':
      result = mk({ status: 'open', hours: regularHours ?? '10:00–21:00' }, {
        '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '大晦日縮短營業' },
        '2027-01-01': { status: 'hatsuuri', hours: '10:00–20:00', note: '元旦照常營業＆初売り' },
        '2027-01-02': { status: 'hatsuuri', hours: regularHours ?? '10:00–21:00' },
        '2027-01-03': { status: 'hatsuuri', hours: regularHours ?? '10:00–21:00' },
      })
      break
    case 'mall_jan2':
      result = mk({ status: 'open', hours: regularHours ?? '10:00–21:00' }, {
        '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '大晦日縮短營業' },
        '2027-01-01': { status: 'closed', hours: '全館休館' },
        '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '新春初売り開跑' },
        '2027-01-03': { status: 'hatsuuri', hours: regularHours ?? '10:00–21:00' },
      })
      break
    case 'outlet_jan1':
      result = mk({ status: 'open', hours: regularHours ?? '10:00–20:00' }, {
        '2026-12-31': { status: 'short', hours: '10:00–18:00' },
        '2027-01-01': { status: 'hatsuuri', hours: '09:00–20:00', note: '元旦提早開門 NEW YEAR SALE' },
        '2027-01-02': { status: 'hatsuuri', hours: '09:30–20:00', note: '初売り期間' },
        '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: '初売り期間' },
      })
      break
    case 'aeon_jan1':
      result = mk({ status: 'open', hours: regularHours ?? '10:00–21:00' }, {
        '2026-12-31': { status: 'short', hours: '10:00–20:00', note: '超市區照常延長' },
        '2027-01-01': { status: 'hatsuuri', hours: '09:00–21:00', note: '元旦無休・09:00 初売り' },
        '2027-01-02': { status: 'hatsuuri', hours: regularHours ?? '10:00–21:00' },
        '2027-01-03': { status: 'hatsuuri', hours: regularHours ?? '10:00–21:00' },
      })
      break
    case 'donki_24h':
      result = mk({ status: 'open', hours: regularHours ?? '24 小時營業' }, {
        '2027-01-01': { status: 'open', hours: regularHours ?? '24 小時營業', note: '元旦無休補貨救星' },
      })
      break
    case 'donki_late':
      result = mk({ status: 'open', hours: regularHours ?? '09:00–24:00' }, {
        '2026-12-31': { status: 'open', hours: regularHours ?? '09:00–24:00' },
        '2027-01-01': { status: 'open', hours: regularHours ?? '09:00–24:00', note: '元旦照常營業' },
      })
      break
    case 'elec_jan1':
      result = mk({ status: 'open', hours: regularHours ?? '10:00–21:00' }, {
        '2026-12-31': { status: 'short', hours: '10:00–20:00' },
        '2027-01-01': { status: 'hatsuuri', hours: '10:00–20:00', note: '元旦家電福袋初売り' },
        '2027-01-02': { status: 'hatsuuri', hours: regularHours ?? '10:00–21:00' },
      })
      break
    case 'elec_jan2_sendai':
      result = mk({ status: 'open', hours: regularHours ?? '09:30–22:00' }, {
        '2026-12-31': { status: 'short', hours: '09:30–20:00' },
        '2027-01-01': { status: 'closed', hours: '元旦休館' },
        '2027-01-02': { status: 'hatsuuri', hours: '07:00–20:00', note: '仙台初売り清晨開戰' },
      })
      break
    case 'shrine_ny':
      result = mk({ status: 'open', hours: regularHours ?? '06:00–17:00' }, {
        '2026-12-31': { status: 'special', hours: '通宵開放參拜', note: '大晦日跨年初詣' },
        '2027-01-01': { status: 'special', hours: '24 小時開放', note: '元旦初詣高峰' },
        '2027-01-02': { status: 'special', hours: '06:00–20:00', note: '正月三日初詣' },
        '2027-01-03': { status: 'special', hours: '06:00–20:00', note: '正月三日初詣' },
      })
      break
    case 'temple_ny':
      result = mk({ status: 'open', hours: regularHours ?? '08:00–17:00' }, {
        '2026-12-31': { status: 'special', hours: '08:00–深夜除夜鐘', note: '除夕撞鐘儀式' },
        '2027-01-01': { status: 'special', hours: '00:00–18:00', note: '元旦初詣參拜' },
        '2027-01-02': { status: 'special', hours: '08:00–17:30' },
        '2027-01-03': { status: 'special', hours: '08:00–17:30' },
      })
      break
    case 'museum_dec29_jan3':
      result = mk({ status: 'open', hours: regularHours ?? '09:30–17:00' }, {
        '2026-12-29': { status: 'closed', hours: '年末休館' },
        '2026-12-30': { status: 'closed', hours: '年末休館' },
        '2026-12-31': { status: 'closed', hours: '年末休館' },
        '2027-01-01': { status: 'closed', hours: '年始休館' },
        '2027-01-02': { status: 'closed', hours: '年始休館' },
        '2027-01-03': { status: 'closed', hours: '年始休館' },
        '2027-01-04': { status: 'open', hours: regularHours ?? '09:30–17:00', note: '新年開館首日' },
      })
      break
    case 'museum_dec28_jan4':
      result = mk({ status: 'open', hours: regularHours ?? '09:30–17:30' }, {
        '2026-12-29': { status: 'closed', hours: '年末年始休館' },
        '2026-12-30': { status: 'closed', hours: '年末年始休館' },
        '2026-12-31': { status: 'closed', hours: '年末年始休館' },
        '2027-01-01': { status: 'closed', hours: '年末年始休館' },
        '2027-01-02': { status: 'closed', hours: '年末年始休館' },
        '2027-01-03': { status: 'closed', hours: '年末年始休館' },
        '2027-01-04': { status: 'closed', hours: '年末年始休館' },
        '2027-01-05': { status: 'open', hours: regularHours ?? '09:30–17:30', note: '新年開館首日' },
      })
      break
    case 'museum_dec29_jan1':
      result = mk({ status: 'open', hours: regularHours ?? '09:00–17:00' }, {
        '2026-12-29': { status: 'closed', hours: '年末休館' },
        '2026-12-30': { status: 'closed', hours: '年末休館' },
        '2026-12-31': { status: 'closed', hours: '年末休館' },
        '2027-01-01': { status: 'closed', hours: '元旦休館' },
        '2027-01-02': { status: 'open', hours: regularHours ?? '09:00–17:00', note: '新年開館首日' },
      })
      break
    case 'attraction_365':
      result = mk({ status: 'open', hours: regularHours ?? '09:30–21:00' }, {
        '2027-01-01': { status: 'special', hours: regularHours ?? '09:30–21:00', note: '元旦無休・部分新春活動' },
      })
      break
    case 'attraction_day_365':
      result = mk({ status: 'open', hours: regularHours ?? '09:00–17:00' }, {
        '2027-01-01': { status: 'open', hours: regularHours ?? '09:00–17:00', note: '元旦照常開放' },
      })
      break
    case 'park_24h':
      result = mk({ status: 'open', hours: regularHours ?? '24 小時開放' }, {
        '2027-01-01': { status: 'open', hours: regularHours ?? '24 小時開放', note: '全天免費散步開放' },
      })
      break
    case 'market_jan1_3_closed':
      result = mk({ status: 'open', hours: regularHours ?? '08:00–16:00' }, {
        '2026-12-30': { status: 'special', hours: regularHours ?? '07:00–15:00', note: '年貨採買最高峰' },
        '2026-12-31': { status: 'short', hours: '07:00–14:00', note: '售完提早收攤' },
        '2027-01-01': { status: 'closed', hours: '多數休市', note: '僅極少數連鎖店營業' },
        '2027-01-02': { status: 'closed', hours: '多數休市', note: '正月休市期間' },
        '2027-01-03': { status: 'closed', hours: '多數休市', note: '正月休市期間' },
        '2027-01-04': { status: 'open', hours: regularHours ?? '08:00–16:00', note: '初市恢復營業' },
      })
      break
    case 'market_jan1_closed':
      result = mk({ status: 'open', hours: regularHours ?? '11:00–22:00' }, {
        '2026-12-31': { status: 'short', hours: '11:00–18:00', note: '除夕提早打烊' },
        '2027-01-01': { status: 'closed', hours: '多數店休', note: '個別店鋪依公告' },
        '2027-01-02': { status: 'open', hours: regularHours ?? '11:00–22:00', note: '恢復營業' },
      })
      break
    case 'onsen_365':
      result = mk({ status: 'open', hours: regularHours ?? '09:00–23:00' }, {
        '2027-01-01': { status: 'special', hours: regularHours ?? '07:00–23:00', note: '元旦早湯營業' },
      })
      break
    case 'street_mixed':
      result = mk({ status: 'open', hours: regularHours ?? '10:00–21:00' }, {
        '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '個人小店提早收攤' },
        '2027-01-01': { status: 'special', hours: '部分營業', note: '連鎖餐飲與藥妝照常，老鋪多休' },
        '2027-01-02': { status: 'hatsuuri', hours: regularHours ?? '10:00–21:00', note: '多數門市開工特賣' },
      })
      break
  }

  if (overrides) {
    return { ...result, ...overrides }
  }
  return result
}

export interface CompactVenueSeed {
  id: string
  name: string
  jpName: string
  area: string
  category: VenueCategory
  preset: SchedulePresetKey
  hours?: string
  highlight: string
  transit: string
  tip: string
  floor?: string
  url: string
  confirmed?: boolean
  note?: string
  pop?: number
  overrides?: Partial<Record<DateKey, DaySchedule>>
}

export function hydrateVenues(seeds: CompactVenueSeed[]): Venue[] {
  return seeds.map((s) => ({
    id: s.id,
    name: s.name,
    jpName: s.jpName,
    area: s.area,
    category: s.category,
    highlightTag: s.highlight,
    transit: s.transit,
    verificationLevel: s.confirmed ? 'confirmed' : 'pattern',
    verificationNote:
      s.note ??
      (s.confirmed
        ? '依官方常態及 2026–2027 年末年始營運公告整理'
        : '依歷年年末年始營運慣例推估，出發前請點選官網確認最終時刻'),
    officialUrl: s.url,
    floorNotes: s.floor ?? `${s.area}核心人氣據點，一般營運時段約 ${s.hours ?? '10:00–20:00'}，個別專櫃與餐飲最後點餐依現場公告。`,
    insiderTip: s.tip,
    popularity: s.pop ?? 82,
    schedule: buildScheduleFromPreset(s.preset, s.hours, s.overrides),
  }))
}
