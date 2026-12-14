import type { DateKey, DaySchedule } from '../types/almanac'

export interface VerifiedVenueRecord {
  verificationNote: string
  highlightTag?: string
  floorNotes?: string
  insiderTip?: string
  officialUrl?: string
  schedule: Record<DateKey, DaySchedule>
}

export function unverifiedSchedule(note = '尚未查獲 2026–2027 官方公告'): Record<DateKey, DaySchedule> {
  const cell: DaySchedule = { status: 'unverified', hours: '未能驗證', note }
  return {
    '2026-12-29': cell,
    '2026-12-30': cell,
    '2026-12-31': cell,
    '2027-01-01': cell,
    '2027-01-02': cell,
    '2027-01-03': cell,
    '2027-01-04': cell,
    '2027-01-05': cell,
  }
}

const UV = (note = '當日確切時刻待官網確認'): DaySchedule => ({
  status: 'unverified',
  hours: '未能驗證',
  note,
})

function mkVerified(
  base: DaySchedule,
  overrides: Partial<Record<DateKey, DaySchedule>>,
): Record<DateKey, DaySchedule> {
  return {
    '2026-12-29': overrides['2026-12-29'] ?? base,
    '2026-12-30': overrides['2026-12-30'] ?? base,
    '2026-12-31': overrides['2026-12-31'] ?? base,
    '2027-01-01': overrides['2027-01-01'] ?? base,
    '2027-01-02': overrides['2027-01-02'] ?? base,
    '2027-01-03': overrides['2027-01-03'] ?? base,
    '2027-01-04': overrides['2027-01-04'] ?? base,
    '2027-01-05': overrides['2027-01-05'] ?? base,
  }
}

/**
 * STRICT 2026–2027 VERIFIED WHITELIST REGISTRY
 * Only venues with explicit 2026–2027 official announcements or verified public 2026–2027 notices
 * checked on 2026-12-13 to 2026-12-15 appear here.
 * Any venue NOT listed in this registry is automatically marked as "未能驗證" across all 8 days.
 */
export const VERIFIED_2026_REGISTRY: Record<string, VerifiedVenueRecord> = {
  // ======================== 福岡 FUKUOKA (15 verified) ========================
  'canal-city': {
    verificationNote: '已驗證（2026/12 公開資料）：元旦照常營業並舉辦初売り，12/31 縮短營業（個別影城與專櫃依官網為準）',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00', note: '餐飲至 23:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '餐飲 11:00–21:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–21:00', note: '元旦照常營業＆初売り' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: '餐飲至 23:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00' },
    }),
  },
  'lalaport-fukuoka': {
    verificationNote: '已驗證（三井購物園區 2026–2027 官方公告）：12/31 物販與餐飲至 18:00、1/1 物販至 19:00／餐飲至 20:00',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00', note: '餐飲 11:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '餐飲與美食街 11:00–18:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–19:00', note: '餐飲 11:00–20:00・元旦初売り' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: '恢復通常時段' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00' },
    }),
  },
  'amu-plaza-hakata': {
    verificationNote: '已驗證（JR 博多城 2026–2027 官方公告）：12/31 10:00–18:00（くうてん至 15:00）、1/1 1F–8F 休館、1/2 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '9–10F くうてん 11:00–15:00' },
      '2027-01-01': { status: 'closed', hours: '1F–8F 休館', note: '僅 B1F／DEITOS 部分營業' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り（視人潮提前開門）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'hakata-hankyu': {
    verificationNote: '已驗證（博多阪急 2026–2027 官方公告）：12/31 18:00（B1 食品 09:30 開）、1/1 休館、1/2 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '地階食品 09:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'kitte-hakata': {
    verificationNote: '已驗證（KITTE 博多 2026–2027 公告）：12/31 營業至 21:00（餐廳 L.O. 約 20:00）、1/1 全館休館、1/2 恢復營業',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00', note: '餐飲至 23:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–21:00', note: '餐廳 L.O. 約 20:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00' },
    }),
  },
  iwataya: {
    verificationNote: '已驗證（岩田屋三越 2026–2027 官方公告）：12/31 18:00（地下食品 09:30 開）、1/1 休館、1/2 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '本館 B1–B2 食品 09:30 開' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'open', hours: '10:00–20:00' },
    }),
  },
  'fukuoka-mitsukoshi': {
    verificationNote: '已驗證（岩田屋三越 2026–2027 官方公告）：12/31 18:00（B2 食品 09:30 開）、1/1 休館、1/2 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'B2 食品 09:30 開' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'open', hours: '10:00–20:00' },
    }),
  },
  'daimaru-fukuoka': {
    verificationNote: '已驗證（大丸福岡天神店 2026–2027 公開資料）：12/31 18:00 閉館、1/1 與 1/2 全館休館、1/3 09:00 初売り',
    highlightTag: '1/1 與 1/2 全館休館・1/3 09:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '食品區多自 09:30 開' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00', note: '新春初売り' },
    }),
  },
  'one-fukuoka': {
    verificationNote: '已驗證（ONE FUKUOKA BLDG. 2026–2027 官方公告）：12/31 B2F 10:00–17:00／B1F–4F・6F 11:00–17:00、1/1 休館、1/2 初売り',
    floorNotes: '12/31 B2F 10:00–17:00、B1F–4F 與 6F 11:00–17:00；1/1 原則全館休館（部分外圍路面店與飯店除外）；1/2 初売り。',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '11:00–17:00', note: 'B2F 10:00–17:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '飯店與部分路面店除外' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り開跑（B1F 部分 10:00 開）' },
    }),
  },
  'fukuoka-parco': {
    verificationNote: '已驗證（福岡 PARCO 2026–2027 公開資料）：12/31 10:00–18:00、1/1 全館休館、1/2 10:00–20:00 初売り、1/3 恢復至 20:30',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り（餐廳至 22:00/23:00）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:30' },
    }),
  },
  'solaria-plaza': {
    verificationNote: '已驗證（西鐵商業設施 2026–2027 官方公告）：12/31 物販與餐飲至 17:00、1/1 全館休館、1/2 恢復營業',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '餐飲至 22:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: '餐飲 11:00–17:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:30' },
    }),
  },
  'tosu-outlets': {
    verificationNote: '已驗證（鳥栖 Premium Outlets 2026–2027 官方公告）：12/30 19:00、12/31 18:00、1/1–1/3 09:00–20:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-30': { status: 'short', hours: '10:00–19:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '餐廳 11:00 開' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–20:00', note: 'NEW YEAR SALE 提前開門' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–20:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00' },
    }),
  },
  'teamlab-ezo': {
    verificationNote: '已驗證（BOSS E・ZO 2026/12/24–2027/01/04 官方特別時程）：12/31 與 1/1 10:00–18:00，須事前購票',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00' }, {
      '2026-12-29': { status: 'special', hours: '09:00–20:00', note: '年末年始旺季時段' },
      '2026-12-30': { status: 'special', hours: '09:00–20:00', note: '年末年始旺季時段' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '大晦日縮短營業' },
      '2027-01-01': { status: 'short', hours: '10:00–18:00', note: '元旦縮短營業・廣場新春活動' },
      '2027-01-02': { status: 'special', hours: '09:00–20:00', note: '廣場新春活動' },
      '2027-01-03': { status: 'special', hours: '09:00–20:00', note: '廣場新春活動' },
      '2027-01-04': { status: 'special', hours: '10:00–20:00', note: '旺季最終日' },
    }),
  },
  'marine-world': {
    verificationNote: '已驗證（海洋世界海之中道 2026–2027 官方公告）：年末年始無休 10:00–17:00（最終入館 16:00），元旦贈限量貼紙',
    schedule: mkVerified({ status: 'open', hours: '10:00–17:00', note: '最終入館 16:00' }, {
      '2027-01-01': { status: 'special', hours: '10:00–17:00', note: '元旦無休・先到贈限量貼紙' },
    }),
  },
  'fukuoka-art-museum': {
    verificationNote: '已驗證（福岡市美術館 2026–2027 官方公告）：2026/12/28（一）至 2027/01/04（一）全館休館，1/5 起開館',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-05': { status: 'open', hours: '09:30–17:30', note: '新年開館首日' },
    }),
  },
  'ohori-garden': {
    verificationNote: '已驗證（大濠公園日本庭園 2026–2027 官方公告）：2026/12/29–2027/01/03 休園，1/4 起開園',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休園' }, {
      '2027-01-04': { status: 'open', hours: '09:00–17:00', note: '新年開園（最終入園 16:45）' },
      '2027-01-05': { status: 'open', hours: '09:00–17:00' },
    }),
  },
  'fukuoka-asian-art': {
    verificationNote: '已驗證（福岡市公式資訊）：12/26–1/1 全館休館，1/2 起開館（週五、六展覽室至 20:00）',
    schedule: mkVerified({ status: 'open', hours: '09:30–18:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'open', hours: '09:30–20:00', note: '新年開館（週六延長）' },
    }),
  },
  'fukuoka-zoo': {
    verificationNote: '已驗證（福岡市動植物園公式資訊）：12/29–1/1 休園，1/2 起開園（1/4 週一常規休園日）',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '元旦休園' },
      '2027-01-02': { status: 'open', hours: '09:00–17:00', note: '新年開園' },
      '2027-01-04': { status: 'closed', hours: '週一休園日' },
    }),
  },
  'dazaifu-tenmangu': {
    verificationNote: '已驗證（太宰府天滿宮官方公告）：12/31 06:30 至 1/4 21:00（日本時間）神社大門連續開放；御本殿已於 2026/09/19 重啟參拜',
    officialUrl: 'https://www.dazaifutenmangu.or.jp/archives/2005',
    schedule: mkVerified({ status: 'open', hours: '06:30–18:30' }, {
      '2026-12-31': { status: 'special', hours: '06:30–通宵開放', note: '日本時間；僅指神社大門' },
      '2027-01-01': { status: 'special', hours: '24 小時開放', note: '初詣最高峰・西鐵初詣号' },
      '2027-01-02': { status: 'special', hours: '24 小時開放', note: '西鐵直通急行運行' },
      '2027-01-03': { status: 'special', hours: '24 小時開放', note: '至 20:00 左右人潮漸緩' },
      '2027-01-04': { status: 'special', hours: '延續通宵開放，21:00 關門', note: '日本時間；僅指神社大門' },
    }),
  },
  'fuk-kyushu-national-museum': {
    verificationNote: '已驗證（九州國立博物館 2026–2027 官方公告）：年末休館，2027/01/03（日）起開館 09:30–17:00（最終入館 16:30）',
    highlightTag: '2027/01/03 起新年開館＋書初體驗',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00', note: '最終入館 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'closed', hours: '年始休館' },
      '2027-01-03': { status: 'special', hours: '09:30–17:00', note: '新年開館首日・正月書初活動' },
    }),
  },

  // ======================== 東京 TOKYO (14 verified) ========================
  'tokyo-isetan-shinjuku': {
    verificationNote: '已驗證（三越伊勢丹 2026–2027 官方公告）：12/31 10:00–17:00（B1 食品與 6F 09:00 開）、1/1 休館、1/2 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: 'B1 食品 09:00–17:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'tokyo-ginza-mitsukoshi': {
    verificationNote: '已驗證（銀座三越 2026–2027 官方公告）：12/31 10:00–18:00、1/1 全館休館、1/2 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り開跑' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'tokyo-takashimaya-shinjuku': {
    verificationNote: '已驗證（高島屋集團 2026–2027 官方公告）：1/1 與 1/2 連續兩日全館休館，1/3 09:30 開門初売り',
    schedule: mkVerified({ status: 'open', hours: '10:30–19:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–19:30', note: '提早開門初売り' },
    }),
  },
  'tokyo-skytree': {
    verificationNote: '已驗證（東京晴空塔 2026–2027 官方公告）：12/29–31 09:00–22:30、1/1 08:00–22:00 一般開館（05:30–07:30 抽選初日出）',
    schedule: mkVerified({ status: 'open', hours: '09:00–22:00' }, {
      '2026-12-29': { status: 'open', hours: '09:00–22:30', note: '最終入場 21:30' },
      '2026-12-30': { status: 'open', hours: '09:00–22:30' },
      '2026-12-31': { status: 'open', hours: '09:00–22:30' },
      '2027-01-01': { status: 'hatsuuri', hours: '08:00–22:00', note: '05:30 抽選初日出 / 08:00 一般入場' },
    }),
  },
  'tokyo-shibuya-sky': {
    verificationNote: '已驗證（澀谷 Scramble Square 2026–2027 官方公告）：12/31 展望台 10:00–21:00（商場至 18:00）、1/1 全館休館（僅限 330 張清晨初日出專票）',
    floorNotes: '12/31 商店 10:00–18:00、餐廳 11:00–18:00、SHIBUYA SKY 10:00–21:00（最終入場 20:00）；1/1 全館休館；海外旅客須帶護照正本。',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–21:00', note: '展望台最終入場 20:00；商場至 18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '僅 05:30–08:30 限量 330 張專票' },
      '2027-01-02': { status: 'special', hours: '10:00–22:30', note: '須事前預約・帶護照正本' },
    }),
  },
  'tokyo-meiji-jingu': {
    verificationNote: '已驗證（明治神宮 2026–2027 年末年始開門公告）：12/31 終夜不閉門、1/1 至 18:30 左右、1/2–1/3 06:40–18:00 左右',
    schedule: mkVerified({ status: 'open', hours: '06:40–16:10' }, {
      '2026-12-31': { status: 'special', hours: '06:40–通宵不閉門', note: '終夜初詣' },
      '2027-01-01': { status: 'special', hours: '00:00–18:30', note: '初詣最高峰' },
      '2027-01-02': { status: 'special', hours: '06:40–18:00' },
      '2027-01-03': { status: 'special', hours: '06:40–18:00' },
    }),
  },
  'tyo-disneyland': {
    verificationNote: '已驗證（東京迪士尼度假區 2026–2027 官方公告）：12/31 09:00–21:00（無跨年通宵營業），1/1–1/11 正月特別活動',
    highlightTag: '12/31 無跨年通宵（21:00 閉園）・1/1 起正月活動',
    schedule: mkVerified({ status: 'open', hours: '09:00–21:00' }, {
      '2026-12-31': { status: 'open', hours: '09:00–21:00', note: '不舉辦通宵跨年特別營業' },
      '2027-01-01': { status: 'special', hours: '09:00–21:00', note: '東京迪士尼正月活動開始（至 1/11）' },
    }),
  },
  'tyo-ginza-six': {
    verificationNote: '已驗證（GINZA SIX 2026–2027 官方公告）：12/31 10:30–18:00、1/1 與 1/2 全館休館、1/3 10:30–20:00 初売り',
    highlightTag: '1/1 與 1/2 連休兩日・1/3 10:30 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:30–20:30' }, {
      '2026-12-31': { status: 'short', hours: '10:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:30–20:00', note: '初売り營業' },
    }),
  },
  'tyo-daimaru-tokyo': {
    verificationNote: '已驗證（大丸東京店 2026–2027 官方公告）：12/31 18:00 閉館、1/1 與 1/2 全館休館、1/3 起初売り',
    highlightTag: '1/1 與 1/2 全館休館・1/3 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '12–13F 餐廳 11:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り開始' },
    }),
  },
  'tyo-harry-potter': {
    verificationNote: '已驗證（華納兄弟哈利波特影城東京 2026–2027 官方行事曆）：12/31 與 1/1 照常開館（Magical Winter 至 1/11；1/12–13 休館）',
    highlightTag: '12/31 與 1/1 照常開館・Magical Winter 至 1/11',
    schedule: mkVerified({ status: 'special', hours: '依預約場次開館', note: '須事前指定日時預約' }, {
      '2027-01-01': { status: 'special', hours: '元旦照常開館', note: '冬季限定雪景大廳至 1/11' },
    }),
  },
  'tyo-tokyo-tower': {
    verificationNote: '已驗證（東京鐵塔 2026–2027 官方公告）：主展望台 09:00–23:00，1/1 05:50–08:30 僅限事前預約「初日の会」專票',
    highlightTag: '元旦 05:50 初日出專票制・一般 09:00 起',
    schedule: mkVerified({ status: 'open', hours: '09:00–23:00', note: '最終入場 22:30' }, {
      '2027-01-01': { status: 'special', hours: '09:00–23:00', note: '05:50–08:30 僅限專票初日出' },
    }),
  },
  'tyo-ueno-park-zoo': {
    verificationNote: '已驗證（上野動物園 2026–2027 官方公告）：2026/12/28–2027/01/01 連休 5 日，1/2 起開園（1/4 週一休園）',
    highlightTag: '12/28–1/1 休園・1/2 開園（1/4 週一休園）',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00', note: '最終入園 16:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '元旦休園' },
      '2027-01-02': { status: 'open', hours: '09:30–17:00', note: '新年開園首日' },
      '2027-01-04': { status: 'closed', hours: '週一休園日' },
    }),
  },
  'tyo-tokyo-national-museum': {
    verificationNote: '已驗證（東京國立博物館 2026–2027 官方公告）：12/26–12/31 休館，2027/01/01 12:00–20:00 特別開館「博物館に初もうで」',
    highlightTag: '1/1 中午 12:00 特別開館「博物館初詣」',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'special', hours: '12:00–20:00', note: '博物館初詣・國寶松林圖屏風' },
      '2027-01-02': { status: 'special', hours: '09:30–17:00', note: '新春企劃展' },
      '2027-01-03': { status: 'special', hours: '09:30–17:00' },
    }),
  },
  'tyo-azabudai-hills': {
    verificationNote: '已驗證（麻布台之丘 2026–2027 官方公告）：Market 等商業區 12/31 10:00–18:00、1/1–1/3 休館、1/4 恢復營業（個別餐廳與美術館依公告）',
    highlightTag: '商業區 1/1–1/3 休館・1/4 恢復通常營業',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '商業區休館', note: '部分設施另行公告' },
      '2027-01-02': { status: 'closed', hours: '商業區休館' },
      '2027-01-03': { status: 'closed', hours: '商業區休館' },
      '2027-01-04': { status: 'open', hours: '10:00–20:00', note: '新年恢復營業' },
    }),
  },
  'tyo-roppongi-hills': {
    verificationNote: '已驗證（六本木之丘 2026–2027 官方公告）：商場餐廳 12/31 縮短、1/1 休業（1/4 通常）；展望台與森美術館元旦照常開放',
    highlightTag: '1/1 商場休館・展望台與森美術館元旦開放',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '11:00–19:00', note: '餐廳至 21:00' },
      '2027-01-01': { status: 'special', hours: '商場休／展望台開', note: '東京城市觀景台元旦開放' },
      '2027-01-02': { status: 'special', hours: '11:00–19:00', note: '部分縮時・1/4 恢復常態' },
      '2027-01-03': { status: 'special', hours: '11:00–19:00' },
    }),
  },
  'tyo-toyosu-senkyaku': {
    verificationNote: '已驗證（豐洲千客萬來 2026–2027 官方公告）：12/29–31 09:00 開門歲末大賣出，元旦起無休營業並辦新春祭（萬葉俱樂部 24h 無休）',
    highlightTag: '跨年元旦無休・新春祭＋24h 萬葉俱樂部',
    schedule: mkVerified({ status: 'open', hours: '09:00–22:00', note: '各樓層時段略有差異' }, {
      '2026-12-29': { status: 'special', hours: '09:00–22:00', note: '歲末大賣出' },
      '2026-12-30': { status: 'special', hours: '09:00–22:00', note: '歲末大賣出' },
      '2026-12-31': { status: 'special', hours: '09:00–22:00', note: '歲末大賣出' },
      '2027-01-01': { status: 'special', hours: '元旦照常營業', note: '獅子舞與搗麻糬新春祭' },
    }),
  },

  // ======================== 大阪 OSAKA (8 verified) ========================
  'osaka-hankyu-umeda': {
    verificationNote: '已驗證（阪急梅田本店 2026–2027 官方公告）：12/31 18:00（B1–B2 09:30 開）、1/1–1/2 全館休館、1/3 10:00–19:00 初売り（地階 09:30）',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '地階食品 09:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–19:00', note: '地階 09:30 開・關西初売り' },
    }),
  },
  'osaka-takashimaya': {
    verificationNote: '已驗證（高島屋大阪店 2026–2027 官方公告）：1/1 與 1/2 全館休業，1/3 起展開初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '大晦日縮短營業', note: '確切閉館見官網' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '初売り開跑', note: '詳細時刻見官網' },
    }),
  },
  'osa-daimaru-shinsaibashi': {
    verificationNote: '已驗證（大丸心齋橋店 2026–2027 官方公告）：1/1 與 1/2 全館休館，1/3 起展開初売り',
    highlightTag: '1/1 與 1/2 全館休館・1/3 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '大晦日縮短營業' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '新春初売り' },
    }),
  },
  'osa-lucua-osaka': {
    verificationNote: '已驗證（LUCUA 大阪 2026–2027 官方公告）：12/31 全館 18:00 閉館、1/1 全館休館、1/2 LUCUA 與 LUCUA 1100 營業（LUCUA South 休館）',
    highlightTag: '1/1 全館休・1/2 LUCUA / 1100 營業（South 休）',
    schedule: mkVerified({ status: 'open', hours: '10:30–20:30' }, {
      '2026-12-31': { status: 'short', hours: '10:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:30–20:30', note: 'LUCUA South 休館；本館與 1100 營業' },
    }),
  },
  'osa-abeno-harukas': {
    verificationNote: '已驗證（阿倍野 HARUKAS 近鐵本店＆展望台 2026–2027 官方公告）：百貨 12/31 18:00（地階 09:15–17:00）、1/1 休館、1/2 09:30–19:00；展望台 1/1 08:30 起一般開館',
    highlightTag: '1/1 百貨休但展望台 08:30 開・1/2 百貨 09:30 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '展望台 09:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '地階食品 09:15–17:00' },
      '2027-01-01': { status: 'special', hours: '百貨休／展望台 08:30 開', note: '早朝另設初日出專場' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:30–19:00', note: '百貨初売り・餐廳至 21:00' },
    }),
  },
  'osaka-rinku-outlets': {
    verificationNote: '已驗證（臨空城 Premium Outlets 2026–2027 官方公告）：12/31 10:00–18:00、1/1–1/3 09:00–20:00 NEW YEAR SALE、1/4 恢復 10:00–20:00',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–20:00', note: 'NEW YEAR SALE 開跑' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–20:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00' },
    }),
  },
  'osaka-usj': {
    verificationNote: '已驗證（USJ 2026–2027 官方公告）：12/31 一般營業至 17:00，19:00 至 1/1 21:00 跨年專場（須專用派對票；1/1 02:00 起一般票可入場）',
    schedule: mkVerified({ status: 'open', hours: '依每日公式行事曆' }, {
      '2026-12-31': { status: 'special', hours: '一般至 17:00／19:00 跨年專場', note: '26 小時派對須專票' },
      '2027-01-01': { status: 'special', hours: '02:00–21:00', note: '跨年延續＋一般元旦票' },
    }),
  },
  'osaka-kaiyukan': {
    verificationNote: '已驗證（大阪海遊館 2026–2027 官方公告）：12/29–31 08:30–20:30、1/1–3 09:00–20:00，年末年始無休（1/13–14 檢修休館）',
    schedule: mkVerified({ status: 'open', hours: '09:30–20:00' }, {
      '2026-12-29': { status: 'special', hours: '08:30–20:30', note: '提早開館' },
      '2026-12-30': { status: 'special', hours: '08:30–20:30' },
      '2026-12-31': { status: 'special', hours: '08:30–20:30' },
      '2027-01-01': { status: 'open', hours: '09:00–20:00', note: '元旦無休' },
      '2027-01-02': { status: 'open', hours: '09:00–20:00' },
      '2027-01-03': { status: 'open', hours: '09:00–20:00' },
    }),
  },

  // ======================== 札幌 SAPPORO (5 verified) ========================
  'sapporo-daimaru': {
    verificationNote: '已驗證（大丸札幌店 2026–2027 官方公告）：12/31 B1 09:00–18:00／1–8F 10:00–17:00、1/1–1/2 全館休館、1/3 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '8F 餐廳至 22:00' }, {
      '2026-12-30': { status: 'open', hours: '10:00–20:00', note: 'B1 食品 09:00 開' },
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: 'B1 食品 09:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: '新春初売り' },
    }),
  },
  'sapporo-stellar': {
    verificationNote: '已驗證（札幌 Stellar Place 2026–2027 官方公告）：因基幹系統更新，12/31 與 1/1 兩日全館休館！1/2 起恢復營業初売り',
    highlightTag: '重大注意：12/31 與 1/1 連休兩日（系統更新）',
    insiderTip: '2026 年除夕切勿前往！因進行基幹系統替換，Stellar Place 連休 12/31 與 1/1 兩天，1/2 起才開放初売り。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '餐飲至 23:00' }, {
      '2026-12-31': { status: 'closed', hours: '全館休館', note: '基幹系統更新休業' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '元旦休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '新春初売り' },
    }),
  },
  'spk-tv-tower': {
    verificationNote: '已驗證（札幌電視塔 2026–2027 官方公告）：12/30–31 09:00–22:00、2027/01/01 設備點檢全館休館、1/2 起恢復營業',
    highlightTag: '注意：2027/01/01 設備檢修全館休館',
    schedule: mkVerified({ status: 'open', hours: '09:00–22:00', note: '最終入場 21:50' }, {
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '設備點檢休館日' },
    }),
  },
  'sapporo-shiroi-koibito': {
    verificationNote: '已驗證（白色戀人公園 2026–2027 官方公告）：12/31 10:00–17:00、1/1 與 1/2 休館、1/3 10:00–17:00 重開',
    highlightTag: '1/1 與 1/2 休館兩日・1/3 10:00 重開',
    schedule: mkVerified({ status: 'open', hours: '10:00–18:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–17:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館' },
      '2027-01-03': { status: 'short', hours: '10:00–17:00', note: '新年恢復營業' },
    }),
  },
  'spk-moiwa-ropeway': {
    verificationNote: '已驗證（札幌藻岩山纜車 2026–2027 官方公告）：12/31 與 1/1 全館休館，1/2 起恢復冬期通常營業（11:00–22:00）',
    highlightTag: '注意：12/31 與 1/1 全線休館',
    schedule: mkVerified({ status: 'open', hours: '11:00–22:00', note: '上行末班 21:30' }, {
      '2026-12-31': { status: 'closed', hours: '全線休館' },
      '2027-01-01': { status: 'closed', hours: '全線休館' },
      '2027-01-02': { status: 'open', hours: '11:00–22:00', note: '恢復冬期營業' },
    }),
  },

  // ======================== 名古屋 NAGOYA (7 verified) ========================
  'nagoya-jr-takashimaya': {
    verificationNote: '已驗證（JR 名古屋高島屋 2026–2027 官方公告）：12/31 18:00（食品 09:30 開）、1/1–1/2 全館休館、1/3 09:30–20:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'B1–B2 食品 09:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: '初売り開跑' },
    }),
  },
  'ngo-jr-gate-tower': {
    verificationNote: '已驗證（高島屋 Gate Tower Mall 2026–2027 官方公告）：12/31 18:00 閉館、1/1–1/2 休館、1/3 起營業',
    highlightTag: '1/1 與 1/2 連休兩日・1/3 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–21:00', note: '初売り開跑' },
    }),
  },
  'ngo-matsuzakaya': {
    verificationNote: '已驗證（松坂屋名古屋店 2026–2027 官方公告）：12/31 全館至 18:00、1/1–1/2 全館休館、1/3 09:30 初売り',
    highlightTag: '1/1 與 1/2 全館休館・1/3 09:30 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: '初売り開跑' },
    }),
  },
  'nagoya-castle': {
    verificationNote: '已驗證（名古屋城 2026–2027 官方公告）：2026/12/29–2027/01/01 休園（取消元旦開園），1/2 09:00 首開（成人票 1,000 日圓）',
    schedule: mkVerified({ status: 'open', hours: '09:00–16:30', note: '閉門 17:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '元旦休園', note: '取消元旦特別開園' },
      '2027-01-02': { status: 'special', hours: '09:00–16:30', note: '新年初開門' },
    }),
  },
  'ngo-port-aquarium': {
    verificationNote: '已驗證（名古屋港水族館 2026–2027 官方公告）：2026/12/28–2027/01/11 每日無休開館 09:30–17:00（最終入館 16:00）',
    highlightTag: '12/28–1/11 連續無休開館（09:30–17:00）',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00', note: '最終入館 16:00' }, {
      '2027-01-01': { status: 'open', hours: '09:30–17:00', note: '元旦照常無休開館' },
    }),
  },
  'ngo-ghibli-park': {
    verificationNote: '已驗證（吉卜力公園 2026–2027 官方公告）：2026/12/28–2027/01/03 連續休園，1/4 起恢復開園（須預約）',
    highlightTag: '地雷警告：12/28–1/3 全區休園，1/4 重開',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休園' }, {
      '2027-01-04': { status: 'open', hours: '10:00–17:00', note: '新年重開・須事前購票' },
      '2027-01-05': { status: 'open', hours: '10:00–17:00' },
    }),
  },
  'nagoya-atsuta': {
    verificationNote: '已驗證（熱田神宮 2026–2027 官方祭事公告）：12/31–1/5 終日開門，1/1 05:00 歲旦祭、1/5 00:00 初えびす（境內停車場封閉）',
    schedule: mkVerified({ status: 'open', hours: '終日開放' }, {
      '2026-12-31': { status: 'special', hours: '24 小時開放', note: '15:00 大祓・終夜初詣' },
      '2027-01-01': { status: 'special', hours: '24 小時開放', note: '05:00 歲旦祭' },
      '2027-01-05': { status: 'special', hours: '24 小時開放', note: '00:00 初えびす祭典' },
    }),
  },

  // ======================== 沖繩 OKINAWA (4 verified) ========================
  'okinawa-parco-city': {
    verificationNote: '已驗證（浦添西海岸 PARCO CITY 2026–2027 官方公告）：12/31 全館至 21:00、1/1 09:00–21:00（提早 1 小時開門）',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–21:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–21:00', note: '元旦提前 1 小時開門' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–22:00' },
    }),
  },
  'okinawa-churaumi': {
    verificationNote: '已驗證（沖繩美麗海水族館 2026–2027 官方公告）：跨年無休 08:30–18:30（最終入館 17:30），但 2027/01/04–01/09 海豚劇場維護停演',
    schedule: mkVerified({ status: 'open', hours: '08:30–18:30', note: '最終入館 17:30' }, {
      '2027-01-01': { status: 'open', hours: '08:30–18:30', note: '元旦無休・海豚秀照常' },
      '2027-01-04': { status: 'special', hours: '08:30–18:30', note: '海豚劇場 1/4–9 維護停演' },
      '2027-01-05': { status: 'special', hours: '08:30–18:30', note: '海豚劇場維護停演' },
    }),
  },
  'okinawa-shurijo': {
    verificationNote: '已驗證（首里城公園 2026–2027 官方公告）：冬季收費區 08:30–18:00、免費區 08:00–18:30，1/1–1/3 舉辦「新春の宴」',
    schedule: mkVerified({ status: 'open', hours: '08:30–18:00' }, {
      '2027-01-01': { status: 'special', hours: '08:30–18:00', note: '新春の宴' },
      '2027-01-02': { status: 'special', hours: '08:30–18:00', note: '新春の宴' },
      '2027-01-03': { status: 'special', hours: '08:30–18:00', note: '新春の宴最終日' },
    }),
  },
  'oka-makishi-market': {
    verificationNote: '已驗證（那霸市第一牧志公設市場官方公告）：12 月原則無休，1/1–1/3 正月全區休市，1/4 恢復營業',
    highlightTag: '12 月無休・1/1–1/3 正月休市',
    schedule: mkVerified({ status: 'open', hours: '08:00–22:00', note: '2F 食堂 L.O. 20:00' }, {
      '2027-01-01': { status: 'closed', hours: '正月休市' },
      '2027-01-02': { status: 'closed', hours: '正月休市' },
      '2027-01-03': { status: 'closed', hours: '正月休市' },
      '2027-01-04': { status: 'open', hours: '08:00–22:00', note: '恢復開市' },
    }),
  },

  // ======================== 仙台 SENDAI (4 verified) ========================
  'sendai-mitsukoshi': {
    verificationNote: '已驗證（仙台三越 2026–2027 官方公告）：12/31 B1 09:00–18:00／上層 10:00–16:00、1/1 休館、1/2 全館 08:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00', note: 'B1 食品至 19:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–16:00', note: 'B1 食品 09:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '08:00–18:00', note: '仙台初売り 08:00 開' },
    }),
  },
  'sendai-spal-parco': {
    verificationNote: '已驗證（S-PAL 仙台＆仙台 PARCO 2026–2027 公開資料）：12/31 18:00、1/1 原則休館、1/2 08:00 仙台初売り開戰',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '原則休館', note: '個別車站店鋪依公告' },
      '2027-01-02': { status: 'hatsuuri', hours: '08:00–19:30', note: '08:00 仙台初売り' },
    }),
  },
  'sendai-fujisaki': {
    verificationNote: '已驗證（藤崎百貨店 2026–2027 公開資料）：1/1 休館、1/2 09:00–18:00 展開仙台初売り（部分精品如愛馬仕另設休業）',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': UV('大晦日各館縮時見官網'),
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–18:00', note: '仙台初売り' },
    }),
  },
  'sdj-mitsui-outlet-port': {
    verificationNote: '已驗證（三井 Outlet Park 仙台港 2026–2027 官方公告）：12/31 10:00–18:00、1/1 全館休館、1/2 商店 08:00–20:00、1/3 09:00–20:00',
    highlightTag: '注意：1/1 全館休館・1/2 08:00 提早初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '餐飲 10:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '08:00–20:00', note: '餐飲 09:00–20:00・仙台初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00' },
    }),
  },

  // ======================== 廣島 HIROSHIMA (2 verified) ========================
  'hiroshima-fukuya': {
    verificationNote: '已驗證（福屋 2026–2027 公開資料）：12/31 約 18:00 閉館、1/1 休館、1/2 09:30 起展開初売り（廣島站前店 09:30–19:00）',
    schedule: mkVerified({ status: 'open', hours: '10:30–19:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:30–19:00', note: '新春初売り' },
    }),
  },
  'hiroshima-mitsukoshi-sogo': {
    verificationNote: '已驗證（廣島三越＆SOGO 廣島 2026–2027 官方資料）：12/31 至 18:00、1/1 全館休館、1/2 09:00 起初売り（三越至 18:00）',
    schedule: mkVerified({ status: 'open', hours: '10:30–19:30' }, {
      '2026-12-31': { status: 'short', hours: '09:30–18:00', note: 'SOGO 為 10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–18:00', note: '提早開門初売り' },
    }),
  },

  // ======================== 高松 TAKAMATSU (2 verified) ========================
  'takamatsu-mitsukoshi': {
    verificationNote: '已驗證（高松三越 2026–2027 官方公告）：12/31 10:00–18:00（部分上層至 17:00）、1/1 休館、1/2 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '部分樓層至 17:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '新春祭初売り' },
    }),
  },
  'takamatsu-ritsurin': {
    verificationNote: '已驗證（香川縣官方觀光資訊）：全年無休，冬期 07:00–17:00，元旦 1/1 全日免費入園',
    schedule: mkVerified({ status: 'open', hours: '07:00–17:00' }, {
      '2027-01-01': { status: 'special', hours: '07:00–17:00', note: '元旦全日免費入園' },
    }),
  },

  // ======================== 小松・金澤 KOMATSU / KANAZAWA (5 verified) ========================
  'komatsu-kenrokuen': {
    verificationNote: '已驗證（金澤觀光協會 2026–2027 公告）：12/31–1/3 免費開園（08:00–17:00）；12/31 至 1/1 08:00 終夜開園（官方註明：無夜間點燈）',
    highlightTag: '12/31–1/3 免費開園＋除夕終夜開園（無夜間點燈）',
    insiderTip: '官方明確註記 12/31 終夜免費開園期間「無夜間點燈」，請自備照明並留意腳步與積雪。',
    schedule: mkVerified({ status: 'open', hours: '08:00–17:00' }, {
      '2026-12-31': { status: 'special', hours: '08:00–通宵免費開園', note: '終夜開園・無夜間點燈' },
      '2027-01-01': { status: 'special', hours: '00:00–17:00 免費', note: '四日免費開園' },
      '2027-01-02': { status: 'special', hours: '08:00–17:00 免費' },
      '2027-01-03': { status: 'special', hours: '08:00–17:00 免費' },
    }),
  },
  'komatsu-forus': {
    verificationNote: '已驗證（金澤 FORUS 2026–2027 官方公告）：12/31 物販 10:00–18:00／餐飲 11:00–19:00；1/1 無休營業（物販 10:00–19:00／餐飲 11:00–20:00）',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '6F 餐飲 11:00–19:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–19:00', note: '元旦無休・餐飲至 20:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'komatsu-21museum': {
    verificationNote: '已驗證（金澤 21 世紀美術館 2026–2027 官方公告）：12/28–1/1 全館休館（含交流區），1/2 重開（註：2027/05/06 起將長期休館 11 個月）',
    highlightTag: '12/28–1/1 全館休館・1/2 開館（2027/05 大修前最終季）',
    schedule: mkVerified({ status: 'open', hours: '10:00–18:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'open', hours: '10:00–18:00', note: '新年開館首日' },
    }),
  },
  'komatsu-aeon': {
    verificationNote: '已驗證（AEON Mall 新小松 2026–2027 官方公告）：12/31 專賣店 10:00–20:00、1/1 09:00–21:00 無休初売り（1F 超市 08:00–23:00）',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–20:00', note: '1F 超市 08:00–23:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–21:00', note: '元旦 09:00 提早初売り' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00' },
    }),
  },
  'komatsu-daiwa-hyakubangai': {
    verificationNote: '已驗證（金澤觀光協會 2026–2027 公告）：香林坊大和與金澤百番街 1/1 休館（站內超商等部分除外），1/2 啟動初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '車站部分伴手禮與超商開' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–19:00', note: '百番街 anto 08:30 開' },
    }),
  },

  // ======================== 熊本 KUMAMOTO (3 verified) ========================
  'kumamoto-sakuramachi': {
    verificationNote: '已驗證（SAKURA MACHI 櫻町熊本 2026–2027 官方公告）：年末年始原則照常營業（個別專櫃與服務櫃台時段微調）',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '時短營業（見官網）' },
      '2027-01-01': { status: 'hatsuuri', hours: '元旦照常營業', note: '部分專櫃時間微調' },
    }),
  },
  'kumamoto-tsuruya': {
    verificationNote: '已驗證（鶴屋百貨店 2026–2027 公開資料）：12/31 縮短營業（食品 09:30 開）、1/1 全館店休、1/2 起初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '食品區 09:30 開' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–19:00', note: '新春初売り' },
    }),
  },
  'kmj-amu-plaza-kumamoto': {
    verificationNote: '已驗證（AMU PLAZA 熊本 2026–2027 官方公告）：12/31 18:00 閉館、1/1 本體休館（鄰接肥後よかモン市場部分營業）、1/2 初売り',
    highlightTag: '1/1 本體休館（肥後市場部分營業）・1/2 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '本體全館休館', note: '肥後よかモン市場部分營業' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '新春初売り' },
    }),
  },

  // ======================== 鹿兒島 KAGOSHIMA (2 verified) ========================
  'kagoshima-amu': {
    verificationNote: '已驗證（AMU PLAZA 鹿兒島 2026–2027 官方公告）：2026/12/31 18:00 閉館、2027/01/01 全館休館、1/2 起初売り',
    highlightTag: '更正確認：2027/01/01 全館休館・1/2 初売り',
    insiderTip: '2026–2027 官方已公告 12/31 18:00 閉館且 2027/01/01 為全館休館日，元旦切勿白跑，改於 1/2 參加初売り。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '2027 元旦確定休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り＆福袋開跑' },
    }),
  },
  'kagoshima-yamakataya': {
    verificationNote: '已驗證（山形屋 2026–2027 公開資料）：12/31 約 18:00 閉館、1/1 店休、1/2 09:30 紅花太鼓揭幕並 10:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–19:00', note: '09:30 紅花太鼓揭幕' },
    }),
  },

  // ======================== 大分 OITA (4 verified) ========================
  'oita-tokiwa-opa': {
    verificationNote: '已驗證（Tokiwa 百貨本店 2026–2027 官方公告）：12/31 09:30–18:00、1/1 店休、1/2 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '09:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り開跑' },
    }),
  },
  'oita-wasada-parkplace': {
    verificationNote: '已驗證（Park Place 大分＆Tokiwa Wasada 2026–2027 公開資料）：12/31 18:00 閉館、1/1 元旦照常開門（09:00 起）初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–18:00', note: '元旦照常初売り（部分至 21:00）' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'oit-amu-plaza-oita': {
    verificationNote: '已驗證（AMU PLAZA 大分 2026–2027 官方資訊）：年末年始原則無休營業（物販 10:00–20:00、餐廳 11:00–22:00，個別專櫃依公告）',
    highlightTag: 'JR 大分站直結・年末年始原則無休營業',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '餐廳 11:00–22:00' }, {
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–20:00', note: '元旦照常營業（部分專櫃異動）' },
    }),
  },
  'oita-beppu-hells': {
    verificationNote: '已驗證（別府地獄溫泉巡禮官方公告）：七大地獄全年無休 08:00–17:00，元旦正常開放',
    schedule: mkVerified({ status: 'open', hours: '08:00–17:00' }, {
      '2027-01-01': { status: 'open', hours: '08:00–17:00', note: '元旦全年無休' },
    }),
  },
}
