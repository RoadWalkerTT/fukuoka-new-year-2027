import { mkVerified, type VerifiedVenueRecord } from './types'

/**
 * STRICT 2026–2027 VERIFIED REGISTRY: TOKYO — date and facility scoped
 * Weekday sanity check:
 * 2026/12/29 (Tue/火), 12/30 (Wed/水), 12/31 (Thu/木),
 * 2027/01/01 (Fri/金), 01/02 (Sat/土), 01/03 (Sun/日), 01/04 (Mon/月), 01/05 (Tue/火).
 *
 * Rows without applicable dated data retain unknown; street and branch-level general evidence is handled separately.
 */
export const TOKYO_VERIFIED: Record<string, VerifiedVenueRecord> = {
  // ======================== 商場百貨・OUTLET ========================
  'tokyo-isetan-shinjuku': {
    officialUrl: "https://www.mistore.jp/store/shinjuku/news_list/news_detail05.html",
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
    officialUrl: "https://www.mistore.jp/store/ginza/news/news_eigyoujikan.html",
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
    officialUrl: "https://www.takashimaya.co.jp/shinjuku/info/2_1_20261030132741/",
    verificationNote: "新宿及日本橋高島屋官方表：1/1–2兩店休，1/3新宿09:30–18:30、日本橋本館10:00–19:00及南館10:30–19:00。",
    highlightTag: "兩店開門時間不同・1/1–2休",
    floorNotes: "新宿通常10:30–19:30；日本橋12/29–30本館10:00–19:30、南館10:30–19:30。12/31新宿B1食品09:30開、本館10:00–18:00；日本橋南館10:30–18:00。日本橋官表：https://www.takashimaya.co.jp/nihombashi/departmentstore/businesshours/",
    insiderTip: "請按實際分店及樓層規劃，不將新宿時段當日本橋時段；獨立商戶如寶可夢中心另計。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "新宿 10:30–19:30", "note": "日本橋本館10:00–19:30，南館10:30–19:30"},
      "2026-12-30": {"status": "open", "hours": "新宿 10:30–19:30", "note": "日本橋本館10:00–19:30，南館10:30–19:30"},
      "2026-12-31": {"status": "short", "hours": "新宿 10:00–18:00", "note": "新宿B1 09:30–18:00；日本橋本館10:00–18:00、南館10:30–18:00"},
      "2027-01-01": {"status": "closed", "hours": "兩店休館"},
      "2027-01-02": {"status": "closed", "hours": "兩店休館"},
      "2027-01-03": {"status": "hatsuuri", "hours": "新宿 09:30–18:30", "note": "日本橋本館10:00–19:00、南館10:30–19:00，本館餐廳11:00–21:00"},
      "2027-01-04": {"status": "open", "hours": "新宿 10:30–19:30", "note": "日本橋本館及南館按其官表"},
      "2027-01-05": {"status": "open", "hours": "新宿 10:30–19:30", "note": "日本橋本館及南館按其官表"},
    },
  },

  'tyo-ginza-six': {
    officialUrl: "https://www.ginza6.tokyo/news/detail/info/224396/",
    verificationNote: "GINZA SIX官方：12/31商店10:30–18:00，1/1–2店休，1/3 10:30–20:00；庭園、三原露台、銀座通道及車場仍通常開放。",
    highlightTag: "1/1–2商店休・屋頂花園仍開",
    floorNotes: "12/31餐廳11:00–21:00，1/3餐廳11:00–22:30；滑冰場1/1–2休。",
    insiderTip: "勿將店舖休業當整座建築關閉。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "10:30–20:30", "note": "商店通常"},
      "2026-12-30": {"status": "open", "hours": "10:30–20:30", "note": "商店通常"},
      "2026-12-31": {"status": "short", "hours": "10:30–18:00", "note": "餐廳11:00–21:00"},
      "2027-01-01": {"status": "closed", "hours": "商店休業", "note": "屋頂花園、露台、通道及車場仍通常開；滑冰場休"},
      "2027-01-02": {"status": "closed", "hours": "商店休業", "note": "屋頂花園、露台、通道及車場仍通常開；滑冰場休"},
      "2027-01-03": {"status": "hatsuuri", "hours": "10:30–20:00", "note": "餐廳11:00–22:30"},
      "2027-01-04": {"status": "open", "hours": "10:30–20:30", "note": "商店通常"},
      "2027-01-05": {"status": "open", "hours": "10:30–20:30", "note": "商店通常"},
    },
  },

  'tyo-matsuya-ginza': {
    officialUrl: "https://www.matsuyaginza.com/jp/ginza/notice/hatsuuri-20261226",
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
    officialUrl: "https://www.daimaru.co.jp/tokyo/news/15240.html",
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
    officialUrl: "https://www.mistore.jp/store/nihombashi/news/news_detail01.html",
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
    officialUrl: "https://mitsui-shopping-park.com/urban/muromachi/information/index.html",
    verificationNote: "官方：12/29物販11:00–20:00，12/30物販10:00–20:00；12/31物販10:00–18:00、餐11:00–15:00；1/1原則休但指定店開，1/2–3物販10:00–20:00。",
    highlightTag: "除夕餐飲15:00關・元旦指定店例外",
    floorNotes: "1/1 TOHO Cinema日本橋、VINOSITY maxime、水戯庵開；餐廳與COREDO室町2 B1另計。",
    insiderTip: "1/2–3餐飲11:00–21:00，1/4一般。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "11:00–20:00", "note": "餐廳一般11:00–23:00"},
      "2026-12-30": {"status": "special", "hours": "10:00–20:00", "note": "餐飲11:00–23:00"},
      "2026-12-31": {"status": "short", "hours": "10:00–18:00", "note": "餐飲11:00–15:00"},
      "2027-01-01": {"status": "closed", "hours": "主體休館", "note": "TOHO影城、VINOSITY maxime、水戯庵例外"},
      "2027-01-02": {"status": "hatsuuri", "hours": "10:00–20:00", "note": "餐飲11:00–21:00"},
      "2027-01-03": {"status": "hatsuuri", "hours": "10:00–20:00", "note": "餐飲11:00–21:00"},
      "2027-01-04": {"status": "open", "hours": "11:00–20:00", "note": "餐廳一般11:00–23:00"},
      "2027-01-05": {"status": "open", "hours": "11:00–20:00", "note": "餐廳一般11:00–23:00"},
    },
  },

  'tyo-kitte-marunouchi': {
    officialUrl: "https://marunouchi.jp-kitte.jp/gb/item_eventnews.jsp?id=291",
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
    officialUrl: "https://www.tokyo-midtown.com/jp/news/8259/",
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
    officialUrl: "https://shibuya.parco.jp/pnews/detail/?id=39457",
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
    officialUrl: "https://www.tokyu-dept.co.jp/season/nenmatsunenshi/index.html",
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
    officialUrl: "https://www.lumine.ne.jp/pdf/lumine-est_2026-2027-business-hours.pdf",
    verificationNote: "LUMINE EST官方PDF：12/30 11:00–21:00、12/31 11:00–18:00、1/1休、1/2–3 10:30–21:00。",
    highlightTag: "元旦主體休館（指定店例外）",
    floorNotes: "1/1 Fruit Couture Takano 11:00–16:00營業；餐廳12/30及1/2–3 11:00–22:00，12/31 11:00–18:00。",
    insiderTip: "指定店時間與館體不同。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "11:00–21:00", "note": "一般平日時段"},
      "2026-12-30": {"status": "open", "hours": "11:00–21:00", "note": "一般平日時段"},
      "2026-12-31": {"status": "short", "hours": "11:00–18:00"},
      "2027-01-01": {"status": "closed", "hours": "主體休館", "note": "Fruit Couture Takano 11:00–16:00例外"},
      "2027-01-02": {"status": "hatsuuri", "hours": "10:30–21:00", "note": "餐廳11:00–22:00"},
      "2027-01-03": {"status": "hatsuuri", "hours": "10:30–21:00", "note": "餐廳11:00–22:00"},
      "2027-01-04": {"status": "open", "hours": "11:00–21:00", "note": "一般平日時段"},
      "2027-01-05": {"status": "open", "hours": "11:00–21:00", "note": "一般平日時段"},
    },
  },

  'tyo-newoman-shinjuku': {
    officialUrl: "https://www.lumine.ne.jp/pdf/newoman-shinjuku_2026-2027-business-hours.pdf",
    verificationNote: "NEWoMan官方按日分區表；1/1本館1–4F休，但2F站內食品甜品9–16營業。",
    highlightTag: "1/1本館休・站內部分餐飲營業",
    floorNotes: "12/30本館11:00–20:30；12/31 11:00–18:00；1/2 10:30–20:30；1/3 10:30–20:00。1/1站內Food Hall沢村07:00–18:00，NewDays06:30–22:00。",
    insiderTip: "餐廳、站內及站外商戶按官PDF。",
    schedule: {
      "2026-12-29": {"status": "unverified", "hours": "未能驗證", "note": "當日確切時刻未確認，請核對官網"},
      "2026-12-30": {"status": "open", "hours": "本館 11:00–20:30", "note": "站內食品08:00–21:00、甜品09:00–21:00"},
      "2026-12-31": {"status": "short", "hours": "本館 11:00–18:00", "note": "站內食品08:00–18:00、甜品09:00–18:00"},
      "2027-01-01": {"status": "closed", "hours": "本館1–4F休", "note": "站內食品／甜品09:00–16:00；沢村07:00–18:00"},
      "2027-01-02": {"status": "hatsuuri", "hours": "本館 10:30–20:30", "note": "站內食品08:00–21:00、甜品09:00–21:00"},
      "2027-01-03": {"status": "special", "hours": "本館 10:30–20:00", "note": "站內食品08:00–20:30、甜品09:00–20:30"},
      "2027-01-04": {"status": "unverified", "hours": "未能驗證", "note": "當日確切時刻未確認，請核對官網"},
      "2027-01-05": {"status": "unverified", "hours": "未能驗證", "note": "當日確切時刻未確認，請核對官網"},
    },
  },

  'tyo-odakyu-shinjuku': {
    officialUrl: "https://www.odakyu-dept.co.jp/shinjuku/hour_acces/",
    verificationNote: "新宿小田急官方：12/31與1/2–3至18:00，1/1休，1/4起通常。",
    highlightTag: "1/1休・1/2–3縮時至18:00",
    floorNotes: "通常B2–2F 10:00–20:30（週日/假日至20:00），其他樓層各自。12/31 Chanel休，部分店另計。",
    insiderTip: "以新宿西口HALC營業告為準。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "10:00–20:30", "note": "B2–2F通常；其他樓層獨立"},
      "2026-12-30": {"status": "open", "hours": "10:00–20:30", "note": "B2–2F通常；其他樓層獨立"},
      "2026-12-31": {"status": "short", "hours": "10:00–18:00", "note": "個別店另計"},
      "2027-01-01": {"status": "closed", "hours": "休業"},
      "2027-01-02": {"status": "hatsuuri", "hours": "10:00–18:00"},
      "2027-01-03": {"status": "short", "hours": "10:00–18:00"},
      "2027-01-04": {"status": "open", "hours": "10:00–20:30", "note": "B2–2F通常；其他樓層獨立"},
      "2027-01-05": {"status": "open", "hours": "10:00–20:30", "note": "B2–2F通常；其他樓層獨立"},
    },
  },

  'tyo-keio-shinjuku': {
    officialUrl: "https://www.keionet.com/info/shinjuku/hours/",
    verificationNote: "京王官方：12/31大部分樓層10:00–18:00；B1/MB食品及7F指定年菜09:30開。1/1休；1/2全館09:30–18:00。",
    highlightTag: "12/31部分09:30開・1/2全館09:30初売り",
    floorNotes: "平日B1–2F 10:00–20:30、3F以上10:00–20:00，週日B1–2F至20:00。",
    insiderTip: "12/31不要把食品開店時間當全館。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "10:00–20:00／20:30", "note": "B1–2F至20:30；3F以上至20:00"},
      "2026-12-30": {"status": "open", "hours": "10:00–20:00／20:30", "note": "B1–2F至20:30；3F以上至20:00"},
      "2026-12-31": {"status": "short", "hours": "10:00–18:00", "note": "B1/MB食品及7F指定年菜09:30–18:00"},
      "2027-01-01": {"status": "closed", "hours": "店休"},
      "2027-01-02": {"status": "hatsuuri", "hours": "09:30–18:00", "note": "全館"},
      "2027-01-03": {"status": "open", "hours": "10:00–20:00", "note": "週日一般"},
      "2027-01-04": {"status": "open", "hours": "10:00–20:00／20:30", "note": "B1–2F至20:30；3F以上至20:00"},
      "2027-01-05": {"status": "open", "hours": "10:00–20:00／20:30", "note": "B1–2F至20:30；3F以上至20:00"},
    },
  },

  'tyo-omotesando-hills': {
    officialUrl: "https://www.omotesandohills.com/information/opening_hour.html",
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
    officialUrl: "https://www.tokyu-plaza.com/harakado/information/detail/84",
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
    officialUrl: "https://www.sogo-seibu.jp/ikebukuro/topics/nenmatsunenshi-2026-2027",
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
    officialUrl: "https://www.tobu-dept.jp/ikebukuro/event/detail/2887",
    verificationNote: "12/25東武池袋正式公告：12/30食品09:00–20:00、12/31食品09:00–19:00其他10:00–18:00；1/1–2休、1/3 09:30–19:00。",
    highlightTag: "1/1–2休・1/3 09:30初売り",
    floorNotes: "通常B2–3F10:00–20:00、4–8F10:00–19:00，指定店及餐廳另計。12/31餐11:00–19:00，1/3餐10:30–21:00。",
    insiderTip: "開門入口按12/25官告，切勿在關閉的地下通道排隊。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "10:00–19:00／20:00", "note": "B2–3F至20:00，4–8F至19:00"},
      "2026-12-30": {"status": "special", "hours": "一般營業", "note": "B2/B1食品09:00–20:00"},
      "2026-12-31": {"status": "short", "hours": "10:00–18:00", "note": "B2/B1食品09:00–19:00；餐11:00–19:00"},
      "2027-01-01": {"status": "closed", "hours": "休業"},
      "2027-01-02": {"status": "closed", "hours": "休業"},
      "2027-01-03": {"status": "hatsuuri", "hours": "09:30–19:00", "note": "餐10:30–21:00"},
      "2027-01-04": {"status": "open", "hours": "10:00–19:00／20:00", "note": "B2–3F至20:00，4–8F至19:00"},
      "2027-01-05": {"status": "open", "hours": "10:00–19:00／20:00", "note": "B2–3F至20:00，4–8F至19:00"},
    },
  },

  'tyo-sunshine-city': {
    officialUrl: "https://sunshinecity.jp/news/entry-39574.html",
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
    officialUrl: "https://mitsui-shopping-park.com/divercity-tokyo/info/3717113.html",
    verificationNote:
      '已驗證（mitsui-shopping-park.com 2026–2027 官方公告）：12/26–30 10:00–21:00、12/31 10:00–19:00、1/1 12:00–19:00、1/2–3 10:00–21:00',
    highlightTag: '1/1 12:00 才開門（12:00–19:00）；獨角獸鋼彈完整立像已退役',
    floorNotes:
      '通常平日物販 11:00–20:00（假日 10:00–21:00）、美食街 11:00–21:00（假日 10:00–22:00）、餐廳 11:00–22:00；12/31 餐廳與美食街至 20:00；1/1 物販 12:00–19:00、餐飲與美食街 12:00–20:00；6–7F Round1 跨年 24 小時營業。獨角獸鋼彈全身立像2026/8/31結束展示，僅頭部臨時展至2027/1/4（Symbol Promenade Park Center Promenade）；原定12/18–31 17:00–22:00夜間點燈，不含元旦，12/31仍須查戶外天候及最新活動公告。Gundam Base東京店12/31 10:00–19:00、1/1 12:00–19:00，1/1–2預先抽選12/27已截止；如有未滿／退回空枠，官方系統可能於開店前2小時發放整理券。部分普通入場區仍可能受人流限制，餘位及商品庫存未確認。',
    insiderTip:
      '2027 年元旦 DiverCity 延後至中午 12:00 開館；勿期待全身鋼彈或者元旦點燈。僅在確認戶外展覽及通行安全後才前往頭部展示；台場已取消的倒數活動不能以此取代。',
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
    officialUrl: "https://aquacity.jp/news/detail.php?id=64337",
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
    officialUrl: "https://www.premiumoutlets.co.jp/gotemba/information/info245.html",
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
    officialUrl: "https://mitsui-shopping-park.com/mop/kisarazu/hour/",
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
    officialUrl: "https://www.tokyo-skytree.jp/lp/first-sunrise2027/",
    verificationNote: "晴空塔官方2027時刻：12/29–31 09:00–22:30、1/1–2 08:00–22:00、1/3起09:00–22:00。",
    highlightTag: "1/1–2 08:00開；1/3起09:00",
    floorNotes: "展望台12/29–31末21:30，1/1起末21:00。元旦05:30–07:30初日出專場採抽選，不等於08:00一般入場。Solamachi 12/31物販10:00–19:00、飲食11:00–21:00；元旦物販預定10:00開；個別店另查：https://www.tokyo-solamachi.jp/event/nenmatsunenshi/",
    insiderTip: "先分清展望台與商場，初日出特票和普通票不能互換。",
    schedule: {
      "2026-12-29": {"status": "special", "hours": "09:00–22:30", "note": "最終21:30"},
      "2026-12-30": {"status": "special", "hours": "09:00–22:30", "note": "最終21:30"},
      "2026-12-31": {"status": "special", "hours": "09:00–22:30", "note": "塔最終21:30；Solamachi物販10:00–19:00、飲食11:00–21:00"},
      "2027-01-01": {"status": "special", "hours": "08:00–22:00", "note": "05:30–07:30抽選初日出專票；商場物販預定10:00開"},
      "2027-01-02": {"status": "special", "hours": "08:00–22:00", "note": "展望台最終21:00"},
      "2027-01-03": {"status": "open", "hours": "09:00–22:00", "note": "展望台最終入場21:00"},
      "2027-01-04": {"status": "open", "hours": "09:00–22:00", "note": "展望台最終入場21:00"},
      "2027-01-05": {"status": "open", "hours": "09:00–22:00", "note": "展望台最終入場21:00"},
    },
  },

  'tokyo-shibuya-sky': {
    officialUrl: "https://www.shibuya-scramble-square.com/sky/sunrise/",
    verificationNote: "SHIBUYA SKY官方元旦無一般入場、05:30–08:30先到先得特票（末06:30）；官網另公告12/31、1/2–3縮時。",
    highlightTag: "1/1僅初日出特票・1/2–3縮時",
    floorNotes: "12/31 展望台10:00–21:00（末20:00）；1/2–3官方標明縮時，東急票商指出10:00–11:20不可入、JTB為11:20–22:30（末21:20），入場請核對票面。https://www.q-skip.tokyu.co.jp/tickets/73",
    insiderTip: "普通門票不能進元旦日出專場；商場餐廳另計。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "10:00–22:30", "note": "最終21:20"},
      "2026-12-30": {"status": "open", "hours": "10:00–22:30", "note": "最終21:20"},
      "2026-12-31": {"status": "short", "hours": "10:00–21:00", "note": "展望台末20:00；商場另計"},
      "2027-01-01": {"status": "closed", "hours": "一般入場休業", "note": "僅05:30–08:30先到先得特票，06:30最終入場"},
      "2027-01-02": {"status": "short", "hours": "縮時（按票面）", "note": "東急售票指10:00–11:20不可入；票商列11:20–22:30，請核對場館"},
      "2027-01-03": {"status": "short", "hours": "縮時（按票面）", "note": "東急售票指10:00–11:20不可入；票商列11:20–22:30，請核對場館"},
      "2027-01-04": {"status": "open", "hours": "10:00–22:30", "note": "最終21:20"},
      "2027-01-05": {"status": "open", "hours": "10:00–22:30", "note": "最終21:20"},
    },
  },

  'tokyo-teamlab-planets': {
    officialUrl: 'https://art.team-lab.cn/zh-hant/e/planets/?autoplay=true',
    verificationNote:
      '已驗證（teamLab Planets 官方繁體中文營業表）：12/31–1/2 縮短為 08:00–20:30（最終入場 19:30），跨年期間無休（1/14 休館）',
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
    officialUrl: "https://www.tokyodisneyresort.jp/tdr/calendar/202612/",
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
    officialUrl: "https://www.tokyodisneyresort.jp/tdr/calendar/202612/",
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
    officialUrl: "https://www.wbstudiotour.jp/plan-your-visit/opening-times/",
    verificationNote: "已核對官方互動營運日曆全部8日；1/1特別10:30開門，並非08:30。",
    highlightTag: "12/31 19:00關・1/1 10:30–20:00",
    floorNotes: "須事前指定時間購票；首末場與開、閉館時間不同。12/31及1/4–5末場15:00；1/1末場16:00；12/29–30及1/2–3末17:00。",
    insiderTip: "按票面時間到達，最後導覽開始時間不是最後入館。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "08:30–21:00", "note": "首場09:00；末場17:00"},
      "2026-12-30": {"status": "open", "hours": "08:30–21:00", "note": "首場09:00；末場17:00"},
      "2026-12-31": {"status": "short", "hours": "08:30–19:00", "note": "首場09:00；末場15:00"},
      "2027-01-01": {"status": "special", "hours": "10:30–20:00", "note": "首場11:00；末場16:00"},
      "2027-01-02": {"status": "open", "hours": "08:30–21:00", "note": "首場09:00；末場17:00"},
      "2027-01-03": {"status": "open", "hours": "08:30–21:00", "note": "首場09:00；末場17:00"},
      "2027-01-04": {"status": "short", "hours": "08:30–19:00", "note": "首場09:00；末場15:00"},
      "2027-01-05": {"status": "short", "hours": "08:30–19:00", "note": "首場09:00；末場15:00"},
    },
  },

  'tyo-azabudai-hills': {
    officialUrl: "https://www.azabudai-hills.com/topics/202612/topic_0003.html?page=1&pagemax=30",
    verificationNote: "官方：Market 12/31 10:00–18:00、1/1–3休；teamLab Borderless無休，12/29–30 08:30–22:00、12/31–1/5 08:30–21:00。",
    highlightTag: "Market休館不等於Borderless休館",
    floorNotes: "商店1/1原則休、1/2–3部分休；Dining 33與Sky Room 1/1休、1/2起營業；Market 1/4起10:00–20:00。Borderless須指定時間預約，正常最終20:00；延長至22:00之日最終21:00。https://www.teamlab.art/zh-hant/e/tokyo/",
    insiderTip: "元旦可以參觀teamLab Borderless，商業區及Market另計。",
    schedule: {
      "2026-12-29": {"status": "special", "hours": "Borderless 08:30–22:00", "note": "Market通常10:00–20:00"},
      "2026-12-30": {"status": "special", "hours": "Borderless 08:30–22:00", "note": "Market通常10:00–20:00"},
      "2026-12-31": {"status": "special", "hours": "Borderless 08:30–21:00", "note": "Market 10:00–18:00"},
      "2027-01-01": {"status": "special", "hours": "Borderless 08:30–21:00", "note": "Market及大多數商店休；Borderless須預約"},
      "2027-01-02": {"status": "special", "hours": "Borderless 08:30–21:00", "note": "Market休，部分餐飲和商店開"},
      "2027-01-03": {"status": "special", "hours": "Borderless 08:30–21:00", "note": "Market休，部分餐飲和商店開"},
      "2027-01-04": {"status": "open", "hours": "Borderless 08:30–21:00", "note": "Market通常10:00–20:00，各店另計"},
      "2027-01-05": {"status": "open", "hours": "Borderless 08:30–21:00", "note": "Market通常10:00–20:00，各店另計"},
    },
  },

  'tyo-roppongi-hills': {
    officialUrl: "https://www.mori.art.museum/jp/news/2026/12/9192/",
    verificationNote: "森美術館、City View 2026年12/2官方年末告，兩者時刻不同。",
    highlightTag: "City View 10:00–22:00；森美週二至17:00",
    floorNotes: "展望台全期10:00–22:00（末21:30）；森美術館12/29與1/5週二10:00–17:00（末16:30），其餘10:00–22:00。森Arts Center Gallery10:00–20:00。",
    insiderTip: "商場1/1主體休但展望台、美術館與影城開；獨立商戶另計。",
    schedule: {
      "2026-12-29": {"status": "special", "hours": "City View 10:00–22:00", "note": "森美術館10:00–17:00（末16:30）"},
      "2026-12-30": {"status": "open", "hours": "City View 10:00–22:00", "note": "森美術館10:00–22:00"},
      "2026-12-31": {"status": "special", "hours": "City View 10:00–22:00", "note": "森美照常；商場11:00–19:00"},
      "2027-01-01": {"status": "special", "hours": "City View 10:00–22:00", "note": "森美術館10:00–22:00；商場主體休"},
      "2027-01-02": {"status": "special", "hours": "City View 10:00–22:00", "note": "森美照常；商場11:00–19:00"},
      "2027-01-03": {"status": "special", "hours": "City View 10:00–22:00", "note": "森美照常；商場11:00–19:00"},
      "2027-01-04": {"status": "open", "hours": "City View 10:00–22:00", "note": "森美術館10:00–22:00"},
      "2027-01-05": {"status": "special", "hours": "City View 10:00–22:00", "note": "森美術館10:00–17:00（末16:30）"},
    },
  },

  'tyo-tokyo-tower': {
    officialUrl: "https://www.tokyotower.co.jp/event/hatsuhinokai2027/",
    verificationNote:
      '已驗證（tokyotower.co.jp 與 asoview.com 2026–2027 官方公告）：通常 09:00–23:00，2027/01/01 05:50–08:30 為完全預約制「東京タワー初日の会 2027」，09:00 起一般開館；12/30核對6類主展望台個人專票售罄，Top Deck及團體套票餘位未確認，無當日特別票。',
    highlightTag: '元旦初日出主展望台6類個人專票售罄・一般09:00起',
    floorNotes:
      '主展望台通常 09:00–23:00（最終入場 22:30）；1/1 05:50–08:30 僅限事前購票「初日の会 2027」清場專用，08:30 結束清場後於 09:00 開放一般購票入場。12/31無跨年倒數及年份電光顯示；1/1 00:30熄燈、04:00預定再亮。https://www.tokyotower.co.jp/information/2026.12.31/',
    schedule: mkVerified({ status: 'open', hours: '09:00–23:00', note: '最終入場 22:30' }, {
      '2026-12-31': { status: 'open', hours: '09:00–23:00', note: '沒有跨年倒數或年份電光顯示；最終入場22:30' },
      '2027-01-01': { status: 'special', hours: '09:00–23:00', note: '05:50–08:30完全預約特別場；6類主展望台個人專票已售罄，Top Deck餘位未確認；一般09:00起' },
    }),
  },

  'tyo-tokyo-dome-city': {
    officialUrl: "https://www.tokyo-dome.co.jp/schedule?date=2026-12-31",
    verificationNote: "直接核對Tokyo Dome City每日營業表8日。遊樂園12/29–30及1/2–5 10:00–20:00，12/31 10:00–19:00，1/1 11:00–20:00。",
    highlightTag: "巨蛋城遊樂園・LaQua・TeNQ時刻分開",
    floorNotes: "LaQua商店12/31 11:00–19:00、其他7日11:00–21:00；餐11:00–22:00各店。TeNQ 12/29–30及1/2–3 10:00–21:00，12/31及1/1 10:00–19:00，1/4–5 11:00–21:00。Spa及個別餐飲另計。",
    insiderTip: "遊樂園時間不等於商場或其他設施；每日官表可選日期。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "遊樂園 10:00–20:00", "note": "LaQua商店11:00–21:00、TeNQ10:00–21:00"},
      "2026-12-30": {"status": "open", "hours": "遊樂園 10:00–20:00", "note": "LaQua商店11:00–21:00、TeNQ10:00–21:00"},
      "2026-12-31": {"status": "short", "hours": "遊樂園 10:00–19:00", "note": "LaQua商店11:00–19:00、TeNQ10:00–19:00"},
      "2027-01-01": {"status": "special", "hours": "遊樂園 11:00–20:00", "note": "LaQua商店11:00–21:00、TeNQ10:00–19:00"},
      "2027-01-02": {"status": "open", "hours": "遊樂園 10:00–20:00", "note": "LaQua商店11:00–21:00、TeNQ10:00–21:00"},
      "2027-01-03": {"status": "open", "hours": "遊樂園 10:00–20:00", "note": "LaQua商店11:00–21:00、TeNQ10:00–21:00"},
      "2027-01-04": {"status": "open", "hours": "遊樂園 10:00–20:00", "note": "LaQua商店11:00–21:00、TeNQ11:00–21:00"},
      "2027-01-05": {"status": "open", "hours": "遊樂園 10:00–20:00", "note": "LaQua商店11:00–21:00、TeNQ11:00–21:00"},
    },
  },

  'tyo-ueno-park-zoo': {
    officialUrl: "https://www.tokyo-zoo.net/ueno/news/14309/index.html",
    verificationNote: "動物園12/28–1/1休、1/2–3開、1/4週一休、1/5開；上野恩賜公園不是動物園。",
    highlightTag: "動物園休園≠上野恩賜公園休園",
    floorNotes: "此日表只指上野動物園，公園戶外步道及園內其他設施按各自規定。",
    insiderTip: "勿按動物園休館時間判斷整個公園。",
    schedule: {
      "2026-12-29": {"status": "closed", "hours": "動物園休園", "note": "上野公園另計"},
      "2026-12-30": {"status": "closed", "hours": "動物園休園", "note": "上野公園另計"},
      "2026-12-31": {"status": "closed", "hours": "動物園休園", "note": "上野公園另計"},
      "2027-01-01": {"status": "closed", "hours": "動物園休園", "note": "上野公園另計"},
      "2027-01-02": {"status": "open", "hours": "動物園 09:30–17:00", "note": "最終入園16:00"},
      "2027-01-03": {"status": "open", "hours": "動物園 09:30–17:00", "note": "最終入園16:00"},
      "2027-01-04": {"status": "closed", "hours": "動物園週一休園", "note": "上野公園另計"},
      "2027-01-05": {"status": "open", "hours": "動物園 09:30–17:00", "note": "最終入園16:00"},
    },
  },

  'tyo-tokyo-national-museum': {
    officialUrl: "https://www.tnm.jp/modules/r_free_page/index.php?id=113+&lang=ja",
    verificationNote: "官告12/26–31休，1/1 12:00–20:00；1/2週六09:30–20:00，1/3和1/5 09:30–17:00，1/4休。",
    highlightTag: "1/1 12:00開・1/2夜間至20:00",
    floorNotes: "元旦最終19:30；1/2週六通常夜間開館（末19:30）；特展時間另查。部分展示室臨時閉室。",
    insiderTip: "入館安檢及行李限制以官網為準。",
    schedule: {
      "2026-12-29": {"status": "closed", "hours": "年末休館"},
      "2026-12-30": {"status": "closed", "hours": "年末休館"},
      "2026-12-31": {"status": "closed", "hours": "年末休館"},
      "2027-01-01": {"status": "special", "hours": "12:00–20:00", "note": "最終19:30"},
      "2027-01-02": {"status": "special", "hours": "09:30–20:00", "note": "週六夜間開館，最終19:30"},
      "2027-01-03": {"status": "open", "hours": "09:30–17:00", "note": "末16:30"},
      "2027-01-04": {"status": "closed", "hours": "週一休館"},
      "2027-01-05": {"status": "open", "hours": "09:30–17:00", "note": "末16:30"},
    },
  },

  'tyo-national-museum-western-art': {
    officialUrl: "https://www.nmwa.go.jp/jp/visit/",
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
    officialUrl: "https://www.zojoji.or.jp/event/ev_hatsumoude.html",
    verificationNote: "增上寺初詣官告：12/31除夜鐘21:45–約23:00，不跨午夜；三解脫門12/31 19:00–1/3 17:00通行禁止及停車管制。",
    highlightTag: "除夜鐘21:45・三門封閉",
    floorNotes: "12/31 20:00法要、21:30鐘法要、21:45起敲鐘；安國殿及札所12/31 22:00–1/1 18:00，境內和本堂門禁另計。",
    insiderTip: "不要將授與所時間或祭典當作本堂全天開放證據；跟隨改道安排。",
    schedule: {
      "2026-12-29": {"status": "unverified", "hours": "未能驗證", "note": "年末年始本堂精確參拜時段未確認"},
      "2026-12-30": {"status": "unverified", "hours": "未能驗證", "note": "年末年始本堂精確參拜時段未確認"},
      "2026-12-31": {"status": "special", "hours": "敲鐘 21:45–約23:00", "note": "安國殿札所22:00起；19:00起三門封閉"},
      "2027-01-01": {"status": "special", "hours": "札所至18:00", "note": "00:00修正會；三門及停車場封閉"},
      "2027-01-02": {"status": "special", "hours": "初詣（本堂時刻另查）", "note": "三門封閉；祈願09:30–16:00"},
      "2027-01-03": {"status": "special", "hours": "初詣（本堂時刻另查）", "note": "三門及停車場封閉至17:00；祈願09:30–16:00"},
      "2027-01-04": {"status": "special", "hours": "祈願10:00–16:00", "note": "每小時；本堂另查"},
      "2027-01-05": {"status": "special", "hours": "祈願10:00–16:00", "note": "每小時；本堂另查"},
    },
  },

  'tyo-kanda-myojin': {
    officialUrl: "https://www.kandamyoujin.or.jp/event/detail/?id=2",
    verificationNote: "令和9年御神札、御守及文化交流館官方時刻；境內一般可自由參拜，但神門及授與另計。",
    highlightTag: "授與所1/1 00:00–20:50",
    floorNotes: "1/1神門00:00開門迎歲旦祭；授與與昇殿祈願各自時間。",
    insiderTip: "不應把境內通常24h當作神門及授與所24h。",
    schedule: {
      "2026-12-29": {"status": "unverified", "hours": "未能驗證", "note": "當日特殊授與及開門時間未確認"},
      "2026-12-30": {"status": "unverified", "hours": "未能驗證", "note": "當日特殊授與及開門時間未確認"},
      "2026-12-31": {"status": "special", "hours": "授與所 09:00–18:00", "note": "年內祈願09:00–16:00"},
      "2027-01-01": {"status": "special", "hours": "授與所 00:00–20:50", "note": "神門0時開；昇殿祈願00:00–18:00"},
      "2027-01-02": {"status": "special", "hours": "授與所 06:30–20:30", "note": "昇殿祈願08:00–18:00"},
      "2027-01-03": {"status": "special", "hours": "授與所 06:30–20:15", "note": "昇殿祈願08:00–18:00"},
      "2027-01-04": {"status": "special", "hours": "授與所 06:40–20:15", "note": "昇殿祈願07:00–19:00"},
      "2027-01-05": {"status": "special", "hours": "授與所 06:55–20:15", "note": "境內／神門時間另查"},
    },
  },

  // ======================== 美食市場 ========================
  'tyo-toyosu-senkyaku': {
    officialUrl: "https://www.toyosu-senkyakubanrai.jp/eventnews/2026nenmatsueigyou",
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
    officialUrl: "https://www.tsukiji.or.jp/calendar/",
    verificationNote: "官網明確為東京都中央批發市場休市日曆：12/31及1/1–4休、1/5初市；築地場外各店另有營業時間。",
    highlightTag: "批發市場休市≠築地場外全店休",
    floorNotes: "12/29–30批發水產開市；12/31–1/4批發休；1/5初市只指批發，不能保證場外各店開門。",
    insiderTip: "先核對擬前往的餐廳與零售商，9:00前是仕入人優先時間。",
    schedule: {
      "2026-12-29": {"status": "special", "hours": "批發開市／場外各店另計"},
      "2026-12-30": {"status": "special", "hours": "批發水產開市／場外各店另計"},
      "2026-12-31": {"status": "special", "hours": "批發休市／場外各店未確認", "note": "各零售商獨立營業"},
      "2027-01-01": {"status": "special", "hours": "批發休市／場外各店未確認", "note": "各零售商獨立營業"},
      "2027-01-02": {"status": "special", "hours": "批發休市／場外各店未確認", "note": "各零售商獨立營業"},
      "2027-01-03": {"status": "special", "hours": "批發休市／場外各店未確認", "note": "各零售商獨立營業"},
      "2027-01-04": {"status": "special", "hours": "批發休市／場外各店未確認", "note": "各零售商獨立營業"},
      "2027-01-05": {"status": "special", "hours": "批發初市／場外各店未確認"},
    },
  },

  // ======================== 藥妝家電 ========================
  'tyo-bic-camera-yurakucho': {
    officialUrl: "https://www.biccamera.co.jp/shopguide/news/newyear/2026-2027/index.html",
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


  'tokyo-sensoji': {
    officialUrl: "https://www.senso-ji.jp/manager/wp-content/uploads/2026/11/kitoujikan2027.pdf",
    verificationNote: "令和9年本堂祈禱官表列1/1零時首場及日別閉堂時間；1/2起06:30首場不等於開堂鐘點。",
    highlightTag: "本堂1/1 00:00首場・20:30閉堂",
    floorNotes: "本堂冬季通常06:30–17:00，境內各區、仲見世商店及御守授與獨立；勿假設除夕全夜開堂。https://www.senso-ji.jp/visit/",
    insiderTip: "東京 Metro及都營地鐵不通宵，深夜參拜前查返程。",
    schedule: {
      "2026-12-29": {"status": "unverified", "hours": "未能驗證", "note": "本年度假期本堂特殊時刻未確認；冬季通常06:30–17:00"},
      "2026-12-30": {"status": "unverified", "hours": "未能驗證", "note": "本年度假期本堂特殊時刻未確認；冬季通常06:30–17:00"},
      "2026-12-31": {"status": "unverified", "hours": "未能驗證", "note": "本年度假期本堂特殊時刻未確認；冬季通常06:30–17:00"},
      "2027-01-01": {"status": "special", "hours": "00:00 首場／閉堂20:30", "note": "本堂祈禱；仲見世各店另計"},
      "2027-01-02": {"status": "special", "hours": "06:30 首場／閉堂19:30", "note": "首場不等於確切開堂時刻"},
      "2027-01-03": {"status": "special", "hours": "06:30 首場／閉堂19:00", "note": "首場不等於確切開堂時刻"},
      "2027-01-04": {"status": "special", "hours": "06:30 首場／閉堂18:30", "note": "首場不等於確切開堂時刻"},
      "2027-01-05": {"status": "special", "hours": "06:30 首場／閉堂18:00", "note": "首場不等於確切開堂時刻"},
    },
  },
  'tyo-shibuya-109': {
    officialUrl: "https://shibuya109.jp/access/",
    verificationNote: "官方一般元旦休館；2026/12/17公司公告1/2–11冬季SALE 10:00–21:00，個別店另計。",
    highlightTag: "1/1休館・1/2–11 10:00–21:00",
    floorNotes: "12/31特殊時段未確認，不套用MAGNET by SHIBUYA109另一館。官方冬季檔期公告：https://www.shibuya109.co.jp/wp-content/uploads/2026/12/261217%E3%80%90PressRelease%E3%80%91SHIBUYA109%C3%97Stray-_Kids_WINTER_SALE-CAMPAIGN_HP.pdf",
    insiderTip: "請按渋谷店官頁查個別店舖。",
    schedule: {
      "2026-12-29": {"status": "unverified", "hours": "未能驗證", "note": "一般10:00–21:00；特別時刻未確認"},
      "2026-12-30": {"status": "unverified", "hours": "未能驗證", "note": "一般10:00–21:00；特別時刻未確認"},
      "2026-12-31": {"status": "unverified", "hours": "未能驗證", "note": "一般10:00–21:00；特別時刻未確認"},
      "2027-01-01": {"status": "closed", "hours": "元旦休館"},
      "2027-01-02": {"status": "hatsuuri", "hours": "10:00–21:00"},
      "2027-01-03": {"status": "hatsuuri", "hours": "10:00–21:00"},
      "2027-01-04": {"status": "hatsuuri", "hours": "10:00–21:00"},
      "2027-01-05": {"status": "hatsuuri", "hours": "10:00–21:00"},
    },
  },
  'tyo-miyashita-park': {
    officialUrl: "https://www.miyashita-park.tokyo/news",
    verificationNote: "官方商場及市立宮下公園：屋頂公園與運動設施12/29–1/3閉園；商場12/31縮時，1/1休，1/2重開。",
    highlightTag: "屋頂公園12/29–1/3休・商場1/2重開",
    floorNotes: "商場12/31 11:00–18:00，1/2 11:00–21:00，1/3通常；公園及運動設施按其官網。飯店專用電梯、停車場獨立。https://www.seibu-la.co.jp/park/miyashita-park/about/",
    insiderTip: "切勿把商場營業當作屋頂公園開放。",
    schedule: {
      "2026-12-29": {"status": "special", "hours": "屋頂公園休園", "note": "商場通常營業，個別店另查"},
      "2026-12-30": {"status": "special", "hours": "屋頂公園休園", "note": "商場通常營業，個別店另查"},
      "2026-12-31": {"status": "short", "hours": "商場 11:00–18:00", "note": "屋頂公園休園"},
      "2027-01-01": {"status": "closed", "hours": "商場及屋頂公園休", "note": "飯店另走電梯"},
      "2027-01-02": {"status": "hatsuuri", "hours": "商場 11:00–21:00", "note": "屋頂公園及運動設施仍休"},
      "2027-01-03": {"status": "special", "hours": "商場通常營業", "note": "屋頂公園及運動設施仍休"},
      "2027-01-04": {"status": "unverified", "hours": "未能驗證", "note": "商場特殊時刻未確認；公園1/4起按一般規則"},
      "2027-01-05": {"status": "unverified", "hours": "未能驗證", "note": "商場特殊時刻未確認；公園1/4起按一般規則"},
    },
  },
  'tyo-yodobashi-akiba': {
    officialUrl: "https://www.yodobashi.com/ec/support/news/2612040033654/index.html",
    verificationNote: "Yodobashi官方年末表：Akiba12/31 09:30–21:00、1/1 08:00–21:00、1/2–3 09:30–21:00，1/4起通常09:30–22:00。",
    highlightTag: "元旦08:00開門",
    floorNotes: "家電店營業與網購店取24小時分開，其他租戶另查。",
    insiderTip: "福袋與個別櫃檯時間另計。",
    schedule: {
      "2026-12-29": {"status": "open", "hours": "09:30–22:00"},
      "2026-12-30": {"status": "open", "hours": "09:30–22:00"},
      "2026-12-31": {"status": "short", "hours": "09:30–21:00"},
      "2027-01-01": {"status": "hatsuuri", "hours": "08:00–21:00"},
      "2027-01-02": {"status": "short", "hours": "09:30–21:00"},
      "2027-01-03": {"status": "short", "hours": "09:30–21:00"},
      "2027-01-04": {"status": "open", "hours": "09:30–22:00"},
      "2027-01-05": {"status": "open", "hours": "09:30–22:00"},
    },
  },
  'tyo-tokyo-ichibangai': {
    officialUrl: "https://www.tokyoeki-1bangai.co.jp/news/detail/261211.html",
    verificationNote: "東京站一番街12/25更新官方逐店PDF，不能用一個統一時間代表全站。",
    highlightTag: "元旦部分商戶營業・請查分區官表",
    floorNotes: "Character Street多數12/31 10:00–20:00，1/1部分10:00或11:00–18:00，1/2 10:00–20:00，1/3 10:00–20:30。六厘舍12/31–1/3 07:30–23:00；其他拉麵、手信及咖啡各店不同。",
    insiderTip: "個別店按官表；不要依賴全館統一鐘點。",
    schedule: {
      "2026-12-29": {"status": "unverified", "hours": "未能驗證", "note": "各商戶特別時刻請查看店別官表"},
      "2026-12-30": {"status": "unverified", "hours": "未能驗證", "note": "各商戶特別時刻請查看店別官表"},
      "2026-12-31": {"status": "special", "hours": "各店特別營業", "note": "Character Street多數10:00–20:00；六厘舍07:30–23:00"},
      "2027-01-01": {"status": "special", "hours": "各店特別營業", "note": "Character Street部分10:00或11:00–18:00；六厘舍07:30–23:00"},
      "2027-01-02": {"status": "special", "hours": "各店特別營業", "note": "Character Street多數10:00–20:00；六厘舍07:30–23:00"},
      "2027-01-03": {"status": "special", "hours": "各店特別營業", "note": "Character Street多數10:00–20:30；六厘舍07:30–23:00"},
      "2027-01-04": {"status": "unverified", "hours": "未能驗證", "note": "各商戶特別時刻請查看店別官表"},
      "2027-01-05": {"status": "unverified", "hours": "未能驗證", "note": "各商戶特別時刻請查看店別官表"},
    },
  },
  'tyo-nezu-shrine': {
    officialUrl: "https://nedujinja.or.jp/category/oshirase/",
    verificationNote: "根津神社12/21令和9年初詣公告：唐門1/1 00:00–19:00、1/2起06:00–17:00。",
    highlightTag: "元旦唐門00:00–19:00",
    floorNotes: "1/1太鼓12:00及14:00（天氣容許）；1/1–3臨時授與所時刻未列。12/31大祓16:00不是門禁。",
    insiderTip: "唐門、授與所及儀式分開。",
    schedule: {
      "2026-12-29": {"status": "unverified", "hours": "未能驗證", "note": "當日確切時刻未確認，請核對官網"},
      "2026-12-30": {"status": "unverified", "hours": "未能驗證", "note": "當日確切時刻未確認，請核對官網"},
      "2026-12-31": {"status": "unverified", "hours": "未能驗證", "note": "大祓16:00，唐門確切時間未確認"},
      "2027-01-01": {"status": "special", "hours": "唐門 00:00–19:00", "note": "臨時授與所另查"},
      "2027-01-02": {"status": "special", "hours": "唐門 06:00–17:00"},
      "2027-01-03": {"status": "special", "hours": "唐門 06:00–17:00"},
      "2027-01-04": {"status": "open", "hours": "唐門 06:00–17:00"},
      "2027-01-05": {"status": "open", "hours": "唐門 06:00–17:00"},
    },
  },
}
