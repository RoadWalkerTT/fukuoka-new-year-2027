import { mkVerified, UV, type VerifiedVenueRecord } from './types'

/**
 * STRICT 2026–2027 VERIFIED REGISTRY: TOKYO (46 / 55 venues verified)
 * Weekday sanity check:
 * 2026/12/29 (Tue/火), 12/30 (Wed/水), 12/31 (Thu/木),
 * 2027/01/01 (Fri/金), 01/02 (Sat/土), 01/03 (Sun/日), 01/04 (Mon/月), 01/05 (Tue/火).
 *
 * Omitted (9 venues without explicit 2026–2027 unified official schedules):
 * tokyo-sensoji, tyo-nezu-shrine, tyo-shibuya-109, tyo-miyashita-park,
 * tyo-tokyo-ichibangai, tyo-yodobashi-akiba, tyo-akiba-radio-kaikan,
 * tyo-ameyoko, tyo-takeshita-street.
 */
export const TOKYO_VERIFIED: Record<string, VerifiedVenueRecord> = {
  // ======================== 商場百貨・OUTLET ========================
  'tokyo-isetan-shinjuku': {
    verificationNote:
      '已驗證（mistore.jp 2026–2027 官方公告）：12/31 10:00–17:00（B1 食品與 6F 催物場 09:00–17:00）、1/1 全館休業、1/2 10:00–18:00 初売り',
    floorNotes:
      '通常營業 10:00–20:00（本館 7F 餐廳街 11:00–22:00）；12/31 本館 B1 食品與 6F 催物場提早至 09:00 開門、全館 17:00 閉館；1/2 初売り 10:00–18:00 提前閉館。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '本館 7F 餐廳 11:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: 'B1 食品與 6F 催物場 09:00–17:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },

  'tokyo-ginza-mitsukoshi': {
    verificationNote:
      '已驗證（mistore.jp 2026–2027 官方公告）：12/31 全館至 18:00、1/1 店鋪休業日、1/2 10:00–18:00 初売り',
    floorNotes:
      '12/31 全館至 18:00 閉館；1/1 全館休館；1/2 10:00–18:00 初売り（GINZA Dining 餐廳與新館 8F Art Aquarium 依各設施公告）。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '全館至 18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },

  'tokyo-takashimaya-shinjuku': {
    verificationNote:
      '已驗證（takashimaya.co.jp 2026–2027 官方公告）：新宿店 12/31 10:00–18:00（B1 09:30 開）、1/1 與 1/2 全館休業、1/3 09:30–18:30 初売り（日本橋店 1/3 為 10:00–19:00）',
    highlightTag: '1/1 與 1/2 全館連休・新宿 1/3 09:30–18:30 初売り',
    floorNotes:
      '新宿高島屋 12/31 B1 食品 09:30–18:00、1F–11F 10:00–18:00，1/3 初売り僅營業至 18:30；日本橋高島屋 S.C. 同樣於 1/1–1/2 全館休館（含東館 Pokémon Center 與 Cafe），1/3 為 10:00–19:00。',
    schedule: mkVerified({ status: 'open', hours: '10:30–19:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '新宿 B1 食品 09:30–18:00；日本橋新館 10:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・含日本橋東館寶可夢中心' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–18:30', note: '新宿初売り 18:30 閉館；日本橋 10:00–19:00' },
    }),
  },

  'tyo-ginza-six': {
    verificationNote:
      '已驗證（ginza6.tokyo、tsite.jp 與 prtimes.jp 2026–2027 公開公告）：12/31 10:30–18:00、1/1 與 1/2 全館休館、1/3 10:30–20:00 初売り',
    highlightTag: '1/1 與 1/2 連休兩日・1/3 10:30–20:00 初売り',
    floorNotes:
      '1/1 與 1/2 含銀座蔦屋書店全館休館；1/3 商店與咖啡廳 10:30–20:00（比平常提早 30 分鐘閉館），6F 與 13F 餐廳 11:00–22:30。',
    schedule: mkVerified({ status: 'open', hours: '10:30–20:30' }, {
      '2026-12-31': { status: 'short', hours: '10:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・含銀座蔦屋書店' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:30–20:00', note: '初売り提前閉館；6F 與 13F 餐廳 11:00–22:30' },
    }),
  },

  'tyo-matsuya-ginza': {
    verificationNote:
      '已驗證（matsuyaginza.com 與 prtimes.jp 2026–2027 官方公告）：12/29–30 10:30–20:00、12/31 10:00–18:00、1/1 與 1/2 全館休業、1/3 10:00–19:00 初売り',
    highlightTag: '1/1 與 1/2 連休兩日・1/3 10:00–19:00 招福袋初売り',
    floorNotes:
      '通常營業 11:00–20:00（週日或連假末日至 19:30）；12/29–30 提前至 10:30 開館；12/31 全館與 8F 餐廳 10:00–18:00；1/3 10:00–19:00 招福袋實體開賣。',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00', note: '8F 餐廳 11:00–22:00' }, {
      '2026-12-29': { status: 'special', hours: '10:30–20:00', note: '年末提前 30 分鐘開門' },
      '2026-12-30': { status: 'special', hours: '10:30–20:00', note: '年末提前 30 分鐘開門' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '全館與 8F 餐廳皆至 18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–19:00', note: '招福袋開賣・19:00 閉館' },
    }),
  },

  'tyo-daimaru-tokyo': {
    verificationNote:
      '已驗證（daimaru.co.jp 2026–2027 官方公告）：12/31 10:00–18:00（12–13F 餐廳 11:00–18:00）、1/1 與 1/2 全館休業、1/3 09:30–20:00 初売り',
    highlightTag: '1/1 與 1/2 全館休館・1/3 09:30 提早開門初売り',
    floorNotes:
      '12/31 地階至 11F 及 12F 免稅櫃檯 10:00–18:00、12–13F 餐廳 11:00–18:00；1/3 地階至 11F 及免稅櫃檯提早至 09:30–20:00（各階喫茶 10:00 開、12F 餐廳 11:00–22:00、13F 11:00–23:00）。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '12–13F 餐廳 11:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: '提早 30 分鐘開門初売り；12–13F 餐廳 11:00 開' },
    }),
  },

  'tyo-nihombashi-mitsukoshi': {
    verificationNote:
      '已驗證（mistore.jp 2026–2027 官方公告）：12/31 10:00–17:00（地下階與本館 1F 大歲之市 09:30 開）、1/1 店鋪休業日、1/2 10:00–18:00 初売り',
    highlightTag: '12/31 17:00 閉館・1/1 休館・1/2 10:00–18:00 初売り',
    floorNotes:
      '通常營業 10:00–19:00（本館與新館 1F 及地下階至 19:30）；12/31 地下階與本館 1F 中央大廳「大歲之市」09:30 開、新館 9F 預購年菜取貨 09:30–16:00；1/3 起恢復通常營業。',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00', note: '本館與新館 1F 及地下階至 19:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: '地下階與 1F 大歲之市 09:30 開；新館 9F 年菜取貨至 16:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–19:00', note: '恢復通常營業（1F 與地下階至 19:30）' },
    }),
  },

  'tyo-coredo-muromachi': {
    verificationNote:
      '已驗證（mitsui-shopping-park.com 2026–2027 官方公告）：12/31 餐飲僅 11:00–15:00／物販 10:00–18:00、1/1 全館休館、1/2–1/3 物販 10:00–20:00／餐飲 11:00–21:00',
    highlightTag: '12/31 餐飲 15:00 即打烊・1/1 休館・1/2 開跑',
    floorNotes:
      '通常平日物販 11:00–20:00（假日 10:00 開）、餐飲 11:00–23:00；12/31 餐飲大幅縮短為 11:00–15:00；1/1 全館休館（TOHO 影城日本橋、Starbucks 08:00–19:00、水戲庵等極少數例外）。',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00', note: '餐飲 11:00–23:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '餐飲僅 11:00–15:00 提前打烊' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: 'TOHO 影城、Starbucks、水戲庵等極少數例外' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '餐飲縮短至 11:00–21:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '餐飲縮短至 11:00–21:00' },
    }),
  },

  'tyo-kitte-marunouchi': {
    verificationNote:
      '已驗證（jp-kitte.jp 2026–2027 官方公告）：1/1 全館休館（僅 Lawson 與部分咖啡店早朝例外），12/31 與 1/2–1/3 縮短／變更營業（各店時刻見官網表）',
    highlightTag: '1/1 全館休館・12/31 與 1/2–1/3 各店變更營業',
    floorNotes:
      '通常營業商店 11:00–20:00、餐廳 11:00–22:00；1/1 含屋上庭園 KITTE Garden 與戶外溜冰場全面休館；12/31、1/2、1/3 戶外溜冰場為 11:00–18:00、屋上庭園 11:00–20:00，個別專櫃依官網清單。',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00', note: '餐廳 11:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '縮短營業（依各店）', note: '庭園 11:00–20:00、溜冰場 11:00–18:00；各店時刻見官網' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '僅 Lawson、Starbucks、Tully\'s 等個別早朝例外' },
      '2027-01-02': { status: 'hatsuuri', hours: '初売り變更營業（依各店）', note: '庭園 11:00–20:00、溜冰場 11:00–18:00' },
      '2027-01-03': { status: 'special', hours: '特別營業（依各店）', note: '庭園 11:00–20:00、溜冰場 11:00–18:00' },
    }),
  },

  'tyo-tokyo-midtown': {
    verificationNote:
      '已驗證（tokyo-midtown.com 2026–2027 官方公告）：12/30 與 1/2–1/3 商店 11:00–19:00（餐廳至 20:00）、12/31 商店 11:00–18:00、1/1 全館休館、1/4 恢復通常營業',
    highlightTag: '1/1 全館休館（含溜冰場）・12/30–1/3 縮短營業',
    floorNotes:
      '通常營業商店 11:00–20:00、美食咖啡 11:00–21:00、餐廳酒吧 11:00–23:00；12/30、1/2、1/3 商店與咖啡至 19:00、餐廳至 20:00；12/31 商店與咖啡至 18:00、餐廳至 20:00；1/1 含戶外溜冰場全休。',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00', note: '餐廳酒吧 11:00–23:00' }, {
      '2026-12-30': { status: 'short', hours: '11:00–19:00', note: '餐廳酒吧 11:00–20:00' },
      '2026-12-31': { status: 'short', hours: '11:00–18:00', note: '餐廳酒吧 11:00–20:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '含戶外溜冰場休場' },
      '2027-01-02': { status: 'short', hours: '11:00–19:00', note: '餐廳酒吧 11:00–20:00' },
      '2027-01-03': { status: 'short', hours: '11:00–19:00', note: '餐廳酒吧 11:00–20:00' },
    }),
  },

  'tyo-shibuya-parco': {
    verificationNote:
      '已驗證（parco.jp 與 prtimes.jp 2026–2027 官方公告）：12/31 物販 11:00–18:00（6F 10:00 開）、1/1 與 1/2 全館休館、1/3 10:00–21:00 初売り與 GRAND BAZAR 開跑',
    highlightTag: '重大注意：1/1 與 1/2 連休兩日・1/3 10:00 初売り',
    floorNotes:
      '通常物販 11:00–21:00（6F Nintendo TOKYO 與寶可夢中心 10:00–21:00）、餐飲 11:30–23:00；12/31 6F 10:00–18:00、7F 餐廳 11:00–18:00；1/1–1/2 含 6F 全館休館；1/3 物販提早至 10:00 開門。',
    insiderTip:
      '2027 年澀谷 PARCO 連休 1/1 與 1/2 兩天（包含 6F 任天堂旗艦店、寶可夢中心與 CAPCOM STORE），切勿於 1/2 白跑一趟，務必改排 1/3 10:00 開館前往。',
    schedule: mkVerified({ status: 'open', hours: '11:00–21:00', note: '6F 10:00–21:00；餐廳至 23:00' }, {
      '2026-12-31': { status: 'short', hours: '11:00–18:00', note: '6F 10:00–18:00；餐飲 11:30–18:00（7F 11:00 起）' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・含 6F Nintendo TOKYO' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00', note: '初売り與 JoJo 聯名 GRAND BAZAR 開跑；餐飲 11:00–21:00' },
    }),
  },

  'tyo-shibuya-hikarie': {
    verificationNote:
      '已驗證（tokyu-dept.co.jp 2026–2027 官方公告）：ShinQs 12/30 11:00–20:00、12/31 11:00–18:00（B2–B3 食品 10:00–18:30）、1/1 全館休業、1/2 10:00–19:00 初売り',
    highlightTag: '1/1 全館休館・1/2 10:00–19:00 初売り',
    floorNotes:
      'ShinQs 通常平日與週六 11:00–21:00、週日與假日 11:00–20:00；12/30 提前至 20:00 閉館；12/31 B2–B3 東橫のれん街食品 10:00–18:30、B1–5F 11:00–18:00；1/3 起恢復通常營業。',
    schedule: mkVerified({ status: 'open', hours: '11:00–21:00', note: 'ShinQs 平日通常時段' }, {
      '2026-12-30': { status: 'short', hours: '11:00–20:00', note: '年末提前閉館' },
      '2026-12-31': { status: 'short', hours: '11:00–18:00', note: 'B2–B3 食品 10:00–18:30' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–19:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'open', hours: '11:00–20:00', note: '恢復通常營業（週日時段）' },
    }),
  },

  'tyo-lumine-est': {
    verificationNote:
      '已驗證（lumine.jp 官方公告與 marimocraft.co.jp 館內專櫃 2026–2027 公告）：12/31 11:00–18:00、1/1 全館休館、1/2 10:30–21:00 初売り',
    highlightTag: '12/31 18:00 閉館・1/1 休館・1/2 10:30 初売り',
    floorNotes:
      '通常平日 11:00–21:00、週末與假日 10:30–21:00；12/31 全館多數商店縮短至 11:00–18:00；1/1 全館休館（含 i LUMINE 店鋪取貨服務停止）；個別餐廳時段依官網。',
    schedule: mkVerified({ status: 'open', hours: '11:00–21:00', note: '平日通常時段' }, {
      '2026-12-31': { status: 'short', hours: '11:00–18:00', note: '大晦日縮短營業' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:30–21:00', note: '初売り・週末通常時段' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:30–21:00', note: '週日通常時段' },
    }),
  },

  'tyo-newoman-shinjuku': {
    verificationNote:
      '已驗證（lumine.co.jp、lumine.jp、akomeya.jp 與 deandeluca.co.jp 2026–2027 公告）：12/31 縮短營業、1/1 本館全館休館、1/2 初売り開跑（其餘確切各區時刻待官網完整公告）',
    highlightTag: '1/1 本館全館休館・1/2 初売り開跑',
    floorNotes:
      '1/1 本館服飾商場全館休館（車站內外與美食街少數餐飲個別營業）；12/31 部分服飾雜貨專櫃至 18:00；1/2 展開「ルミネ・ニュウマン エシカーニバル」初売り。',
    schedule: {
      '2026-12-29': UV('當日確切時刻尚未公布，請核對官網'),
      '2026-12-30': UV('當日確切時刻尚未公布，請核對官網'),
      '2026-12-31': { status: 'short', hours: '縮短營業', note: '部分專櫃至 18:00，各區域確切時刻請核對官網' },
      '2027-01-01': { status: 'closed', hours: '本館全館休館', note: '部分車站內外與美食街餐飲除外' },
      '2027-01-02': { status: 'hatsuuri', hours: '初売り開跑', note: '各區域確切閉館時刻請核對官網' },
      '2027-01-03': UV('當日確切時刻尚未公布，請核對官網'),
      '2027-01-04': UV('當日確切時刻尚未公布，請核對官網'),
      '2027-01-05': UV('當日確切時刻尚未公布，請核對官網'),
    },
  },

  'tyo-odakyu-shinjuku': {
    verificationNote:
      '已驗證（odakyu.jp 與 odakyu-dept.co.jp 2026–2027 官方公告）：1/1 全館休業日、1/2 初売り與夢袋開跑（其餘日全館閉館時刻尚未公布）',
    highlightTag: '1/1 全館休業・1/2 初売り（其餘時刻待官網）',
    floorNotes:
      '官方已明確公告 2027/01/01 為全館休業日、1/2 展開新春檔期「小田急冬トク」與 2027 夢袋實體受理（預購食品福袋 1/2 10:00–15:00 取貨）；12/31 7F 預購年菜取貨 11:00–15:00。',
    schedule: {
      '2026-12-29': UV('當日確切時刻尚未公布，請核對官網'),
      '2026-12-30': UV('當日確切時刻尚未公布，請核對官網'),
      '2026-12-31': UV('全館閉館時刻尚未公布，請核對官網（7F 年菜取貨 11:00–15:00）'),
      '2027-01-01': { status: 'closed', hours: '全館休館', note: 'odakyu.jp 官方公告休業日' },
      '2027-01-02': { status: 'hatsuuri', hours: '初売り開跑', note: '預購食品福袋 10:00 起取貨，全館閉館時刻待官網確認' },
      '2027-01-03': UV('當日確切時刻尚未公布，請核對官網'),
      '2027-01-04': UV('當日確切時刻尚未公布，請核對官網'),
      '2027-01-05': UV('當日確切時刻尚未公布，請核對官網'),
    },
  },

  'tyo-keio-shinjuku': {
    verificationNote:
      '已驗證（keionet.com、digitalpr.jp 與 proguide.co.jp 2026–2027 公開公告）：12/31 09:30–18:00、1/1 店休日、1/2 09:30–18:00 初売り與福袋開賣',
    highlightTag: '12/31 09:30–18:00・1/1 休館・1/2 09:30–18:00 初売り',
    floorNotes:
      '通常基本營業 10:00–20:00（8F 餐廳街 11:00–22:00）；12/31 與 1/2 皆提早至 09:30 開館、18:00 閉館；1/2 起 7F 大催場同步販售各式新春福袋。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '8F 餐廳街 11:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '09:30–18:00', note: '提早開門、18:00 閉館' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '店休日' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:30–18:00', note: '初売り與 7F 大催場福袋開賣' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '依各樓層通常時段' },
    }),
  },

  'tyo-omotesando-hills': {
    verificationNote:
      '已驗證（omotesandohills.com 2026–2027 官方公告）：12/31 與 1/2–1/3 商店咖啡 11:00–19:00（餐廳至 21:00）、1/1 全館休館、1/4 恢復通常營業',
    highlightTag: '1/1 全館休館・12/31 與 1/2–1/3 19:00 閉館',
    floorNotes:
      '通常營業商店與咖啡 11:00–20:00、餐廳 11:00–22:30（週五與週六至 23:00）；1/1 連同停車場與自行車停車場全日休業；1/2–1/3 商店至 19:00、餐廳至 21:00。',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00', note: '餐廳 11:00–22:30' }, {
      '2026-12-31': { status: 'short', hours: '11:00–19:00', note: '餐廳 11:00–21:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '含停車場全日休業' },
      '2027-01-02': { status: 'hatsuuri', hours: '11:00–19:00', note: '初売り縮短營業；餐廳 11:00–21:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '11:00–19:00', note: '餐廳 11:00–21:00' },
    }),
  },

  'tyo-harakado': {
    verificationNote:
      '已驗證（tokyu-plaza.com 2026–2027 官方公告）：12/30 通常營業、12/31 11:00–18:00、1/1 休館日、1/2 起恢復通常營業（11:00–21:00）',
    highlightTag: '12/31 18:00 閉館・1/1 休館・1/2 恢復通常營業',
    floorNotes:
      '通常營業物販 11:00–21:00、5F–6F 餐飲 11:00–23:00；B1F 錢湯「小杉湯原宿」12/31 為 07:00–18:00、1/1 休業、1/2 為 09:00–15:00。',
    schedule: mkVerified({ status: 'open', hours: '11:00–21:00', note: '5F–6F 餐飲 11:00–23:00' }, {
      '2026-12-31': { status: 'short', hours: '11:00–18:00', note: 'B1F 小杉湯原宿 07:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '11:00–21:00', note: '恢復通常營業；小杉湯原宿 09:00–15:00' },
    }),
  },

  'tyo-seibu-ikebukuro': {
    verificationNote:
      '已驗證（sogo-seibu.jp 2026–2027 官方公告）：12/31 10:00–19:00、1/1 本館與別館全館休業、1/2 10:00–20:00 初売り',
    highlightTag: '12/31 至 19:00・1/1 全館休業・1/2 10:00 初売り',
    floorNotes:
      '12/31 營業至 19:00（比多數百貨晚 1 小時；三省堂書店池袋本店於 2026/12/31 結束營業）；1/2 初売り 10:00–20:00（部分精品專櫃至 18:00）。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '19:00 閉館；三省堂書店本日營業終了' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '本館與別館全日休業' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り開跑（部分精品至 18:00）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },

  'tyo-tobu-ikebukuro': {
    verificationNote:
      '已驗證（tobu-dept.jp 2026–2027 官方公告）：12/31 10:00–18:00（食品 09:00–19:00）、1/1 與 1/2 全館休業、1/3 09:30–19:00 初売り',
    highlightTag: '重大注意：1/1 與 1/2 連休兩日・1/3 09:30 初売り',
    floorNotes:
      '通常 B2F–3F 10:00–20:00、4F–8F 10:00–19:00、11F–15F Spice 餐廳 11:00–22:00；12/30 食品樓層提早至 09:00 開；12/31 食品 09:00–19:00、餐廳 11:00–19:00；1/3 初売り 09:30–19:00（餐廳 10:30–21:00）。',
    insiderTip:
      '池袋兩大百貨 2027 年初売り分流：西武池袋 1/2 開戰，東武百貨 1/1 與 1/2 連休兩天、1/3 09:30 才開門，安排池袋採購務必分開排程。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '4F–8F 至 19:00；11F–15F 餐廳至 22:00' }, {
      '2026-12-30': { status: 'special', hours: '10:00–20:00', note: 'B2F–B1F 食品提早 09:00–20:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '食品 09:00–19:00；11F–15F 餐廳 11:00–19:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–19:00', note: '初売り開跑；11F–15F 餐廳 10:30–21:00' },
    }),
  },

  'tyo-sunshine-city': {
    verificationNote:
      '已驗證（sunshinecity.jp 2026–2027 官方公告）：alpa 12/31 至 18:00、1/1 11:00–18:00（餐廳至 19:00）、1/2 恢復 10:00–20:00；水族館無休 09:30–18:00',
    highlightTag: '元旦無休營業・alpa 1/1 11:00–18:00・水族館照常',
    floorNotes:
      '專門店街 alpa 通常 10:00–20:00（餐廳 11:00–22:00）；12/31 商店與餐廳皆至 18:00、ALTA 11:00–18:00；1/1 alpa 物販 11:00–18:00、水族館 09:30–18:00、Tenbou Park 展望台 06:00–08:00 抽選初日出／一般 11:00–18:00。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: 'alpa 餐廳 11:00–22:00；水族館 09:30–18:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'alpa 商店與餐廳至 18:00；ALTA 11:00–18:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '11:00–18:00', note: '餐廳至 19:00；水族館 09:30–18:00；展望台一般 11:00 開' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '恢復通常時段；水族館新春獅子舞' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '恢復通常時段' },
    }),
  },

  'tyo-divercity-tokyo': {
    verificationNote:
      '已驗證（mitsui-shopping-park.com 2026–2027 官方公告）：12/26–30 10:00–21:00、12/31 10:00–19:00、1/1 12:00–19:00、1/2–3 10:00–21:00',
    highlightTag: '重大注意：1/1 中午 12:00 才開門（12:00–19:00）',
    floorNotes:
      '通常平日物販 11:00–20:00（假日 10:00–21:00）、美食街 11:00–21:00（假日 10:00–22:00）、餐廳 11:00–22:00；12/31 餐廳與美食街至 20:00；1/1 物販 12:00–19:00、餐飲與美食街 12:00–20:00；6–7F Round1 跨年 24 小時營業。',
    insiderTip:
      '2027 年元旦 DiverCity 延後至中午 12:00 開館，上午建議先逛 11:00 開門的 AQUA CiTY 台場或先拍獨角獸鋼彈立像。',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00', note: '平日通常時段；餐廳 11:00–22:00' }, {
      '2026-12-29': { status: 'special', hours: '10:00–21:00', note: '年末旺季時段；美食街 10:00–22:00' },
      '2026-12-30': { status: 'special', hours: '10:00–21:00', note: '年末旺季時段；美食街 10:00–22:00' },
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '餐廳 11:00–20:00、美食街 10:00–20:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '12:00–19:00', note: '元旦 12:00 開門；餐廳與美食街 12:00–20:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: '美食街 10:00–22:00、餐廳 11:00–22:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00', note: '美食街 10:00–22:00、餐廳 11:00–22:00' },
    }),
  },

  'tyo-aqua-city-odaiba': {
    verificationNote:
      '已驗證（aquacity.jp 2026–2027 官方公告）：12/31 物販 11:00–20:00（餐廳至 21:00）、1/1–1/3 無休營業 11:00–21:00（餐廳至 23:00）',
    highlightTag: '元旦無休營業（11:00–21:00）・お台場ーゲン特賣',
    floorNotes:
      '通常平日物販與美食街 11:00–20:00、週末假日 11:00–21:00；12/31 咖啡、美食街與餐廳皆至 21:00；1/1–1/3 商店 11:00–21:00、餐廳 11:00–23:00；12/26–1/11 舉行台場三館聯合特賣「お台場ーゲン」。',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00', note: '平日通常時段' }, {
      '2026-12-31': { status: 'short', hours: '11:00–20:00', note: '咖啡、美食街與餐廳至 21:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '11:00–21:00', note: '元旦無休・餐廳至 23:00・お台場ーゲン' },
      '2027-01-02': { status: 'hatsuuri', hours: '11:00–21:00', note: '餐廳至 23:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '11:00–21:00', note: '餐廳至 23:00' },
    }),
  },

  'tokyo-gotemba-outlets': {
    verificationNote:
      '已驗證（premiumoutlets.co.jp 與 nostravita.jp 2026–2027 官方公告）：12/28–30 10:00–20:00、12/31 10:00–18:00、1/1–1/3 09:00–20:00、1/4 10:00–20:00、1/5 起 10:00–19:00',
    highlightTag: '元旦 09:00 開門（07:00 開放進場）・1/5 起冬季 19:00 閉館',
    floorNotes:
      '元旦 07:00 開放由 P2 停車場 2F 天橋與 P4 等指定動線進入園區、09:00 正式開店；1/5 起進入冬季平日時段，提早於 19:00 閉館。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '大晦日縮短營業' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–20:00', note: '07:00 開放入場・09:00 開店 NEW YEAR SALE' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–20:00', note: '提早 1 小時開門' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00', note: '提早 1 小時開門' },
      '2027-01-05': { status: 'open', hours: '10:00–19:00', note: '冬季時段・19:00 閉館' },
    }),
  },

  'tyo-mitsui-outlet-kisarazu': {
    verificationNote:
      '已驗證（mitsui-shopping-park.com 2026–2027 官方公告）：12/31 10:00–18:00、1/1 09:00–20:00（07:30 開門）、1/2–1/3 09:00–20:00（08:30 開門）',
    highlightTag: '元旦 07:30 開門・09:00 開店初売り（12/31 至 18:00）',
    floorNotes:
      '通常商店 10:00–20:00、美食街 10:30–21:00、餐廳 11:00–21:00；12/31 開門 09:30、餐廳與美食街皆至 18:00；1/1 開門 07:30、咖啡 08:00 開、商店 09:00–20:00、美食街 10:00–21:00、餐廳 10:30–21:00。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '美食街 10:30–21:00、餐廳 11:00–21:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '開門 09:30；餐廳 11:00–18:00、美食街 10:30–18:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–20:00', note: '開門 07:30；餐廳 10:30–21:00、美食街 10:00–21:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–20:00', note: '開門 08:30；餐廳 10:30–21:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00', note: '開門 08:30；餐廳 10:30–21:00' },
    }),
  },

  // ======================== 景點設施・樂園・美術館 ========================
  'tokyo-skytree': {
    verificationNote:
      '已驗證（tokyo-skytree.jp 與 prtimes.jp 2026–2027 官方公告）：12/29–31 09:00–22:30、1/1 與 1/2 08:00–22:00（1/1 05:30–07:30 800 名抽選初日出）、1/3 09:00–22:00、1/4 起平日 10:00–22:00',
    highlightTag: '12/29–31 延長至 22:30・1/1 與 1/2 08:00 提早開館',
    floorNotes:
      '展望台 12/29–31 最終入場 21:30，1/1–1/5 最終入場 21:00；元旦 05:30–07:30 為 800 名事前抽選初日出專場；晴空街道 Solamachi 商場基本 10:00–21:00（個別店鋪依官網）。',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:00', note: '平日通常時段・最終入場 21:00' }, {
      '2026-12-29': { status: 'special', hours: '09:00–22:30', note: '年末延長營業・最終入場 21:30' },
      '2026-12-30': { status: 'special', hours: '09:00–22:30', note: '年末延長營業・最終入場 21:30' },
      '2026-12-31': { status: 'special', hours: '09:00–22:30', note: '大晦日延長營業・最終入場 21:30' },
      '2027-01-01': { status: 'hatsuuri', hours: '08:00–22:00', note: '05:30–07:30 800 名抽選初日出／08:00 一般入場' },
      '2027-01-02': { status: 'hatsuuri', hours: '08:00–22:00', note: '提早 1 小時開館・最終入場 21:00' },
      '2027-01-03': { status: 'open', hours: '09:00–22:00', note: '週末時段・最終入場 21:00' },
    }),
  },

  'tokyo-shibuya-sky': {
    officialUrl: 'https://www.shibuya-scramble-square.com/sky/sunrise/',
    verificationNote:
      '已驗證（shibuya-scramble-square.com 與 prtimes.jp 2026–2027 官方公告）：12/31 展望台 10:00–21:00（商場至 18:00）、1/1 全館休館（僅 05:30–08:30 330 張先到先得專票，06:30最後入場）、1/2 恢復開館',
    floorNotes:
      '12/31 商店 10:00–18:00、12–13F 餐廳 11:00–18:00、SHIBUYA SKY 10:00–21:00（最終入場 20:00）；1/1 全館休館（僅 330 張先到先得金王八幡宮新春祈願初日出專票，06:30最後入場）；1/2 商場部分縮短營業，展望台恢復預約入場。',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:30', note: '最終入場 21:20' }, {
      '2026-12-31': { status: 'short', hours: '10:00–21:00', note: '展望台最終入場 20:00；商場與餐廳至 18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '僅 05:30–08:30 限量 330 張先到先得初日出專票，06:30 最後入場（無一般入場）' },
      '2027-01-02': { status: 'special', hours: '10:00–22:30', note: '展望台恢復預約開館；商場部分縮時' },
    }),
  },

  'tokyo-teamlab-planets': {
    verificationNote:
      '已驗證（tokyoartsphere.com、parklandvoyage.com 與 japan-travel-kit.com 2026–2027 公開行事曆）：12/31–1/2 縮短為 08:00–20:30（最終入場 19:30），跨年期間無休（1/14 休館）',
    highlightTag: '12/31–1/2 提早至 20:30 閉館・須事前預約',
    floorNotes:
      '通常營業 08:00–22:00（最終入場 21:00）；2026/12/31–2027/01/02 縮短為 08:00–20:30（最終入場 19:30）；跨年與元旦皆開館，維護休館日為 2027/01/14（木）。',
    schedule: mkVerified({ status: 'open', hours: '08:00–22:00', note: '最終入場 21:00・須事前指定日時預約' }, {
      '2026-12-31': { status: 'short', hours: '08:00–20:30', note: '跨年縮短營業・最終入場 19:30' },
      '2027-01-01': { status: 'short', hours: '08:00–20:30', note: '元旦照常開館・最終入場 19:30' },
      '2027-01-02': { status: 'short', hours: '08:00–20:30', note: '新年縮短營業・最終入場 19:30' },
    }),
  },

  'tyo-disneyland': {
    verificationNote:
      '已驗證（tokyodisneyresort.jp 2026–2027 官方營運日曆）：12/29–1/5 每日 09:00–21:00（12/31 不辦通宵跨年），1/1–1/11 正月特別活動',
    highlightTag: '12/31 無跨年通宵（21:00 閉園）・1/1 起正月活動',
    floorNotes:
      '2026/12/26–2027/01/11 每晚施放正月限定煙火「New Day, New Dreams」；12/31 不實施 New Year\'s Eve 通宵特別營業；1/1–1/11 舉行和服角色「New Year\'s Greeting」。',
    schedule: mkVerified({ status: 'open', hours: '09:00–21:00' }, {
      '2026-12-31': { status: 'open', hours: '09:00–21:00', note: '不舉辦通宵跨年特別營業' },
      '2027-01-01': { status: 'special', hours: '09:00–21:00', note: '東京迪士尼正月特別活動開始（至 1/11）' },
      '2027-01-02': { status: 'special', hours: '09:00–21:00', note: '正月特別活動期間' },
      '2027-01-03': { status: 'special', hours: '09:00–21:00', note: '正月特別活動期間' },
    }),
  },

  'tyo-disneysea': {
    verificationNote:
      '已驗證（tokyodisneyresort.jp 2026–2027 官方營運日曆）：12/29–1/5 每日 09:00–21:00（12/31 不辦通宵跨年），1/1–1/11 正月特別活動',
    highlightTag: '12/31 無跨年通宵（21:00 閉園）・1/1 起正月活動',
    floorNotes:
      '與迪士尼樂園同步，2026/12/31 營業至 21:00 閉園，不舉行通宵倒數活動；12/26–1/11 每晚施放正月煙火「New Day, New Dreams」，1/1–1/11 地中海港灣舉行和服「New Year\'s Greeting」。',
    schedule: mkVerified({ status: 'open', hours: '09:00–21:00' }, {
      '2026-12-31': { status: 'open', hours: '09:00–21:00', note: '不舉辦通宵跨年特別營業' },
      '2027-01-01': { status: 'special', hours: '09:00–21:00', note: '東京迪士尼正月特別活動開始（至 1/11）' },
      '2027-01-02': { status: 'special', hours: '09:00–21:00', note: '正月特別活動期間' },
      '2027-01-03': { status: 'special', hours: '09:00–21:00', note: '正月特別活動期間' },
    }),
  },

  'tyo-harry-potter': {
    verificationNote:
      '已驗證（wbstudiotour.jp 2026–2027 官方營運日曆）：12/31 與 1/1 皆照常開館（08:30 起依預約場次，閉館約 19:00–21:00；休館日為 2027/01/12–13）',
    highlightTag: '12/31 與 1/1 照常開館・1/12–13 始休館',
    floorNotes:
      '完全事前指定日時預約制；開館 08:30，閉館時間依日期區分（平日多為 19:00、旺季與週末至 21:00），請以官網購票日曆場次為準；冬季限定雪景活動至 1/11。',
    schedule: mkVerified({ status: 'special', hours: '08:30 起依預約場次開館', note: '閉館 19:00–21:00 依官網日曆' }, {
      '2026-12-31': { status: 'special', hours: '08:30 起依預約場次開館', note: '大晦日照常開館・須事前購票' },
      '2027-01-01': { status: 'special', hours: '08:30 起依預約場次開館', note: '元旦照常開館・冬季活動至 1/11' },
    }),
  },

  'tyo-azabudai-hills': {
    verificationNote:
      '已驗證（azabudai-hills.com 與 hillshouse.jp 2026–2027 官方公告）：Market 12/31 10:00–18:00、1/1–1/3 休業、1/4 恢復營業；Dining 33 與 Sky Room 1/1 休、1/2 起營業',
    highlightTag: 'Market 1/1–1/3 休業・33F 餐飲 1/2 營業・teamLab 依預約',
    floorNotes:
      '麻布台之丘 Market 12/31 10:00–18:00、1/1–1/3 休業、1/4 恢復 10:00–20:00；Hills House Dining 33 與 Sky Room Cafe & Bar 僅 1/1 休業、1/2 恢復；teamLab Borderless 12/26–30 延長至 08:30–22:00（休館日為 1/13 與 1/19）。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: 'teamLab Borderless 須預約（12/29–30 至 22:00）' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'Market 至 18:00；Dining 33 縮時至 21:00' },
      '2027-01-01': { status: 'closed', hours: '商業區與 Market 休業', note: 'Dining 33 與 Sky Room 休；teamLab 依官網預約' },
      '2027-01-02': { status: 'closed', hours: 'Market 休業（部分餐飲開）', note: 'Sky Room 與 Dining 33 營業' },
      '2027-01-03': { status: 'closed', hours: 'Market 休業（部分餐飲開）', note: 'Sky Room 與 Dining 33 營業' },
      '2027-01-04': { status: 'open', hours: '10:00–20:00', note: 'Market 與商業區全面恢復通常營業' },
    }),
  },

  'tyo-roppongi-hills': {
    verificationNote:
      '已驗證（roppongihills.com 與 mori.art.museum 2026–2027 官方公告）：商場 12/31 與 1/2–1/3 11:00–19:00（1/1 休業）；展望台與森美術館全期無休（森美術館週二至 17:00）',
    highlightTag: '展望台與森美術館元旦無休・週二（12/29、1/5）森美至 17:00',
    floorNotes:
      'Tokyo City View 展望台全期無休 10:00–22:00（最終入館 21:30）；森美術館（森萬里子展）10:00–22:00，但週二（12/29、1/5）僅至 17:00（最終入館 16:30）；商場與餐廳 1/1 原則休業（TOHO 影城與 ZARA 等例外）。',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:00', note: '展望台與森美術館 10:00–22:00；商場 11:00–20:00' }, {
      '2026-12-29': { status: 'special', hours: '10:00–22:00', note: '週二：森美術館 17:00 閉館；展望台至 22:00' },
      '2026-12-31': { status: 'short', hours: '10:00–22:00', note: '展望台與森美照常；商場 11:00–19:00、餐廳至 21:00' },
      '2027-01-01': { status: 'special', hours: '商場休／展望台與森美 10:00–22:00', note: '展望台、森美術館與 TOHO 影城元旦開放' },
      '2027-01-02': { status: 'special', hours: '10:00–22:00', note: '展望台與森美照常；商場 11:00–19:00、餐廳至 21:00' },
      '2027-01-03': { status: 'special', hours: '10:00–22:00', note: '展望台與森美照常；商場 11:00–19:00、餐廳至 21:00' },
      '2027-01-05': { status: 'special', hours: '10:00–22:00', note: '週二：森美術館 17:00 閉館；展望台至 22:00' },
    }),
  },

  'tyo-tokyo-tower': {
    verificationNote:
      '已驗證（tokyotower.co.jp 與 asoview.com 2026–2027 官方公告）：通常 09:00–23:00，2027/01/01 05:50–08:30 為完全預約制「東京タワー初日の会 2027」，09:00 起一般開館',
    highlightTag: '元旦 05:50–08:30 初日出專場・一般 09:00 起開館',
    floorNotes:
      '主展望台通常 09:00–23:00（最終入場 22:30）；1/1 05:50–08:30 僅限事前購票「初日の会 2027」清場專用，08:30 結束清場後於 09:00 開放一般購票入場。',
    schedule: mkVerified({ status: 'open', hours: '09:00–23:00', note: '最終入場 22:30' }, {
      '2027-01-01': { status: 'special', hours: '09:00–23:00', note: '05:50–08:30 僅限「初日の会 2027」專票清場' },
    }),
  },

  'tyo-tokyo-dome-city': {
    verificationNote:
      '已驗證（tokyo-dome.co.jp 2026–2027 官方公告）：12/31 遊樂園 11:00–19:00、FOOD STADIUM 部分延長至翌 03:00、Spa LaQua 至翌 09:00；1/1 遊樂園 11:00–20:00、LaQua 原則無休',
    highlightTag: '跨年元旦無休・12/31 美食館部分至凌晨 03:00',
    floorNotes:
      '12/31 遊樂園 Attractions 11:00–19:00、LaQua 2F–4F 部分 11:00–19:00、Spa LaQua 11:00–翌 09:00、FOOD STADIUM TOKYO 部分店鋪延長至翌 03:00；1/1 遊樂園 11:00–20:00、1/2–3 10:00–20:00。',
    schedule: mkVerified({ status: 'open', hours: '11:00–21:00', note: 'LaQua 商店通常時段；遊樂園依每日官網' }, {
      '2026-12-31': { status: 'special', hours: '11:00–19:00', note: '遊樂園至 19:00；FOOD STADIUM 部分至翌 03:00；Spa 11:00–翌 09:00' },
      '2027-01-01': { status: 'special', hours: '11:00–20:00', note: '遊樂園 11:00–20:00；LaQua 原則無休（部分專櫃休）' },
      '2027-01-02': { status: 'special', hours: '10:00–20:00', note: '遊樂園 10:00–20:00；LaQua 商店 11:00–21:00' },
      '2027-01-03': { status: 'special', hours: '10:00–20:00', note: '遊樂園 10:00–20:00；LaQua 商店 11:00–21:00' },
    }),
  },

  'tyo-ueno-park-zoo': {
    verificationNote:
      '已驗證（tokyo-zoo.net 2026–2027 官方開園日曆）：2026/12/28–2027/01/01 連休 5 日，1/2–1/3 開園（09:30–17:00），1/4 週一休園日',
    highlightTag: '12/28–1/1 休園・1/2 開園・1/4 週一再休園',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00', note: '最終入園 16:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '元旦休園' },
      '2027-01-02': { status: 'open', hours: '09:30–17:00', note: '新年開園首日・最終入園 16:00' },
      '2027-01-04': { status: 'closed', hours: '週一休園日' },
    }),
  },

  'tyo-tokyo-national-museum': {
    verificationNote:
      '已驗證（tnm.jp 2026–2027 官方公告）：12/26–12/31 休館，2027/01/01 12:00–20:00「博物館初詣」特別開館，1/4（月）例行週一休館',
    highlightTag: '1/1 中午 12:00 特別開館・注意 1/4 週一休館',
    floorNotes:
      '12/26–12/31 全館年末休館；1/1 中午 12:00–20:00（最終入館 19:30）特別開館「博物館に初もうで」；1/2–1/3 09:30–17:00；1/4 為非國定假日週一，全館休館。',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00', note: '最終入館 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'special', hours: '12:00–20:00', note: '博物館初詣・最終入館 19:30' },
      '2027-01-02': { status: 'special', hours: '09:30–17:00', note: '新春企劃展' },
      '2027-01-03': { status: 'special', hours: '09:30–17:00' },
      '2027-01-04': { status: 'closed', hours: '週一休館日', note: 'tnm.jp 官方公告休館' },
    }),
  },

  'tyo-national-museum-western-art': {
    verificationNote:
      '已驗證（nmwa.go.jp 與 artagenda.jp 2026–2027 官方休館日曆）：2026/12/28–2027/01/01 休館，1/2（土）09:30–20:00 開館，1/4（月）週一休館',
    highlightTag: '12/28–1/1 休館・1/2 週六開至 20:00・1/4 週一休館',
    floorNotes:
      '通常 09:30–17:30、週五與週六夜間開館至 20:00（最終入館為閉館前 30 分鐘）；2027/01/12（火）起常設展因施設整備進入長期休室，欲看常設展須把握 1/11 前。',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:30', note: '最終入館 17:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末年始休館' },
      '2026-12-30': { status: 'closed', hours: '年末年始休館' },
      '2026-12-31': { status: 'closed', hours: '年末年始休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'special', hours: '09:30–20:00', note: '新年開館首日・週六夜間開館（最終入館 19:30）' },
      '2027-01-04': { status: 'closed', hours: '週一休館日' },
      '2027-01-05': { status: 'open', hours: '09:30–17:30', note: '1/12 起常設展長期休室' },
    }),
  },

  // ======================== 神社寺廟 ========================
  'tokyo-meiji-jingu': {
    officialUrl: 'https://www.meijijingu.or.jp/hatsumoude/',
    verificationNote:
      '已驗證（meijijingu.or.jp 與 activityjapan.com 2026–2027 令和 9 年初詣開門表）：12/31 終夜不閉門、1/1 至 18:30、1/2–1/3 至 18:00、1/4 至 17:30、1/5 起 16:20',
    highlightTag: '12/31 終夜不閉門・1/1 至 18:30・1/4 延長至 17:30',
    floorNotes:
      '12 月通常開閉門 06:40–16:00，1 月通常 06:40–16:20；12/31 22:00–1/1 03:00 及三日白天 10:00 後為參拜尖峰，周邊實施交通管制。',
    schedule: mkVerified({ status: 'open', hours: '06:40–16:00', note: '12 月通常閉門時刻' }, {
      '2026-12-31': { status: 'special', hours: '06:40–通宵不閉門', note: '終夜初詣參拜' },
      '2027-01-01': { status: 'special', hours: '00:00–18:30', note: '初詣最高峰' },
      '2027-01-02': { status: 'special', hours: '06:40–18:00', note: '初詣延長閉門' },
      '2027-01-03': { status: 'special', hours: '06:40–18:00', note: '初詣延長閉門' },
      '2027-01-04': { status: 'special', hours: '06:40–17:30', note: '初詣延長閉門' },
      '2027-01-05': { status: 'open', hours: '06:40–16:20', note: '恢復 1 月通常閉門時刻' },
    }),
  },

  'tyo-zojoji-temple': {
    verificationNote:
      '已驗證（zojoji.or.jp 令和 8–9 年度官方公告）：除夜の鐘改為 12/31 21:45–23:00（不跨午夜）；三解脫門改修 12/31 19:00–1/3 17:00 禁止通行且封閉停車場',
    highlightTag: '重大異動：除夜の鐘改 21:45 敲響・三門 12/31–1/3 禁行',
    floorNotes:
      '2026/12/31 20:00 淨焚會、21:30 除夜の鐘法要、21:45–23:00 敲鐘（鐘つき券事前頒布制），1/1 00:00 修正會；因三解脫門改修，12/31 19:00–1/3 17:00 禁行三門並改道，參拜者停車場亦封閉。',
    insiderTip:
      '2026 年度增上寺除夜の鐘改為晚間 21:45–23:00 舉行，不再跨午夜 0:00；欲拍攝東京鐵塔與敲鐘跨年者務必提早於 21:30 前抵達，並留意三門禁行改道指示。',
    schedule: mkVerified({ status: 'open', hours: '06:00–17:30', note: '本堂通常參拜' }, {
      '2026-12-31': { status: 'special', hours: '06:00–通宵開放', note: '21:45–23:00 除夜の鐘（不跨午夜）；19:00 起三門禁行' },
      '2027-01-01': { status: 'special', hours: '00:00–17:30', note: '00:00 修正會；三門禁行改道、停車場封閉' },
      '2027-01-02': { status: 'special', hours: '06:00–17:30', note: '三門禁行改道・停車場封閉' },
      '2027-01-03': { status: 'special', hours: '06:00–17:30', note: '三門禁行與停車場封閉至 17:00' },
    }),
  },

  'tyo-kanda-myojin': {
    verificationNote:
      '已驗證（kandamyoujin.or.jp 令和 8 年末〜令和 9 年始官方授與所時間表）：境內 24 小時開放，授與所 12/31 09:00–18:00、1/1 00:00–20:50、1/2 06:30–20:30、1/3 06:30–20:15',
    highlightTag: '境內 24 小時・授與所 1/1 00:00–20:50 跨夜受理',
    floorNotes:
      '隨神門 1/1 00:00 開門迎初詣；文化交流館授與所每日時刻微調（1/4 06:40–20:15、1/5 06:55–20:15），昇殿祈禱 1/1 00:00–18:00、1/2–1/3 08:00–18:00、1/4 07:00–19:00。',
    schedule: mkVerified({ status: 'open', hours: '24 小時開放', note: '授與所 09:00–18:00' }, {
      '2026-12-31': { status: 'special', hours: '24 小時開放', note: '授與所 09:00–18:00；1/1 00:00 隨神門開門' },
      '2027-01-01': { status: 'special', hours: '24 小時開放', note: '授與所 00:00–20:50；昇殿祈禱 00:00–18:00' },
      '2027-01-02': { status: 'special', hours: '24 小時開放', note: '授與所 06:30–20:30；昇殿祈禱 08:00–18:00' },
      '2027-01-03': { status: 'special', hours: '24 小時開放', note: '授與所 06:30–20:15；昇殿祈禱 08:00–18:00' },
      '2027-01-04': { status: 'special', hours: '24 小時開放', note: '授與所 06:40–20:15；昇殿祈禱 07:00–19:00' },
      '2027-01-05': { status: 'special', hours: '24 小時開放', note: '授與所 06:55–20:15；昇殿祈禱 07:00–18:00' },
    }),
  },

  // ======================== 美食市場 ========================
  'tyo-toyosu-senkyaku': {
    verificationNote:
      '已驗證（toyosu-senkyakubanrai.jp 與 manyo.co.jp 2026–2027 官方公告）：12/29–31 09:00 提早開門歲末大賣出，元旦無休營業（萬葉俱樂部 24 小時無休）',
    highlightTag: '跨年元旦無休・12/29–31 09:00 開門＋24 小時萬葉俱樂部',
    floorNotes:
      '通常物販 10:00–18:00、食樂棟餐飲 10:00–22:00（各店略有差異）、溫浴棟萬葉俱樂部 24 小時無休；12/29–31 提早於 09:00 開始歲末大賣出；1/4–1/8 舉辦達摩彩繪與繪馬祈願。',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:00', note: '物販 10:00–18:00；萬葉俱樂部 24 小時' }, {
      '2026-12-29': { status: 'special', hours: '09:00–22:00', note: '歲末大賣出・09:00 提早開門' },
      '2026-12-30': { status: 'special', hours: '09:00–22:00', note: '歲末大賣出・09:00 提早開門' },
      '2026-12-31': { status: 'special', hours: '09:00–22:00', note: '歲末大賣出最終日・各店閉門略有差異' },
      '2027-01-01': { status: 'special', hours: '10:00–22:00', note: '元旦照常無休營業（各店時段依官網）' },
      '2027-01-04': { status: 'special', hours: '10:00–22:00', note: '1/4–1/8 新春達摩彩繪與繪馬活動' },
      '2027-01-05': { status: 'special', hours: '10:00–22:00', note: '新春活動期間' },
    }),
  },

  'tyo-tsukiji-outer-market': {
    verificationNote:
      '已驗證（shijou.metro.tokyo.lg.jp 令和 8–9 年東京都中央卸売市場休市日曆與 tsukiji.or.jp）：12/31 及 1/1–1/4 市場休市（多數場外店休或半日），1/5 令和 9 年初市恢復',
    highlightTag: '12/31 與 1/1–1/4 中央市場休市・1/5 初市恢復',
    floorNotes:
      '築地場外市場依循東京都中央卸売市場休市日曆運作：12/29–30 水產開市（12/30 僅青果休市）為年貨採買高峰；12/31 市場休市、場外多數店半日或售完即收；1/1–1/4 連續休市 4 日（僅少數餐飲自主營業）；1/5 初市全面恢復。',
    schedule: {
      '2026-12-29': { status: 'special', hours: '市場開市・年末採買高峰', note: '中央批發市場水產開市；多數店家營業' },
      '2026-12-30': { status: 'special', hours: '市場開市・年末採買高峰', note: '水產開市（青果休市）；年貨採買最高峰' },
      '2026-12-31': { status: 'short', hours: '市場休市・部分店家半日', note: '中央市場休市日；場外多數店售完即收' },
      '2027-01-01': { status: 'closed', hours: '市場正月休市（多數店休）', note: '僅極少數餐飲自主營業' },
      '2027-01-02': { status: 'closed', hours: '市場正月休市（多數店休）', note: '中央市場休市日' },
      '2027-01-03': { status: 'closed', hours: '市場正月休市（多數店休）', note: '中央市場休市日' },
      '2027-01-04': { status: 'closed', hours: '市場正月休市（多數店休）', note: '明日 1/5 初市恢復' },
      '2027-01-05': { status: 'special', hours: '令和 9 年初市・恢復營業', note: '東京都中央卸売市場新年首開市日' },
    },
  },

  // ======================== 藥妝家電 ========================
  'tyo-bic-camera-yurakucho': {
    verificationNote:
      '已驗證（biccamera.co.jp 與 biccamera.com 2026–2027 官方公告）：12/31 與 1/1 10:00–19:00（元旦 10:00 新春福箱店頭開賣）、1/2–1/3 10:00–20:00、1/4 起恢復 10:00–22:00',
    highlightTag: '元旦無休 10:00–19:00・新春福箱店頭開賣',
    floorNotes:
      '通常年中無休 10:00–22:00；12/31 與 1/1 縮短為 10:00–19:00，1/2–1/3 為 10:00–20:00；注意鄰近東京交通會館停車場元旦休館。',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:00', note: '通常營業' }, {
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '大晦日縮短營業' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–19:00', note: '元旦初売り與新春福箱店頭開賣' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '新年縮短營業' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '新年縮短營業' },
    }),
  },

  'tyo-donki-shibuya': {
    verificationNote:
      '已驗證（donki-global.com 官方店鋪資訊與 shibuyadogenzaka.com）：B1F–7F 全年無休 24 小時營業，12/31 與 1/1 跨年照常 24 小時開放與免稅',
    highlightTag: '跨年元旦無休・24 小時營業與免稅',
    floorNotes:
      '路面旗艦店全年無休 24 小時營業；個別專櫃、部分醫藥品販售與服務櫃檯依現場公告為準，跨年夜澀谷周邊有交通管制。',
    schedule: mkVerified({ status: 'open', hours: '24 小時營業', note: '年中無休' }, {
      '2026-12-31': { status: 'open', hours: '24 小時營業', note: '大晦日照常 24 小時無休・周邊有跨年交管' },
      '2027-01-01': { status: 'open', hours: '24 小時營業', note: '元旦照常 24 小時無休與免稅' },
    }),
  },

  'tyo-donki-shinjuku': {
    verificationNote:
      '已驗證（donki-global.com 官方店鋪資訊）：全年無休 24 小時營業，12/31 與 1/1 跨年照常 24 小時開放',
    highlightTag: '跨年元旦無休・24 小時營業',
    floorNotes:
      '新宿歌舞伎町核心據點全年無休 24 小時營業；部分醫藥品販售與專櫃服務時段依現場公告為準。',
    schedule: mkVerified({ status: 'open', hours: '24 小時營業', note: '年中無休' }, {
      '2026-12-31': { status: 'open', hours: '24 小時營業', note: '大晦日照常 24 小時無休' },
      '2027-01-01': { status: 'open', hours: '24 小時營業', note: '元旦照常 24 小時無休' },
    }),
  },
}
