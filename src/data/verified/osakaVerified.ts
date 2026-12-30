import { mkVerified, UV, type VerifiedVenueRecord } from './types'

/**
 * 大阪＆關西（京都／奈良／神戶）2026–2027（令和 8 年末至令和 9 年始）官方驗證時刻表
 * 星期基準：2026/12/31（四）、2027/01/01（五）、2027/01/02（六）、2027/01/03（日）、2027/01/04（一）、2027/01/05（二）
 * 僅收錄具備明確 2026–2027 官方公告或公開驗證資料之場館；未查獲者刻意省略以維持「未能驗證」。
 */
export const OSAKA_VERIFIED: Record<string, VerifiedVenueRecord> = {
  // ======================== 大阪百貨＆商業設施 OSAKA MALLS ========================
  'osaka-hankyu-umeda': {
    officialUrl: "https://www.hankyu-dept.co.jp/honten/map/index.html",
    verificationNote: '已驗證（hankyu-dept.co.jp、ktv.jp 2026–2027 官方公告）：12/31 全館 18:00 閉館（B2–B1 食品 09:30 開），1/1 與 1/2 連休兩日，1/3 初売り（B2–B1 09:30 開、1–11F 10:00–19:00）',
    highlightTag: '1/1 與 1/2 全館休館・1/3 提早初売り',
    floorNotes: '12/31 B2–B1 食品 09:30–18:00、1–11F 10:00–18:00、12–13F 餐廳 11:00–18:00；1/3 B2–B1 09:30–19:00、1–11F 10:00–19:00、12–13F 餐廳 10:30–20:00。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'B2–B1 食品 09:30–18:00；12–13F 餐廳 11:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–19:00', note: 'B2–B1 食品 09:30–19:00；12–13F 餐廳 10:30–20:00' },
    }),
  },
  'osa-hanshin-umeda': {
    officialUrl: "https://www.hanshin-dept.jp/hshonten/map/index.html",
    verificationNote: '已驗證（hanshin-dept.jp、prtimes.jp、H2O Retailing 2026–2027 官方公告）：12/31 全館 18:00 閉館，1/1 與 1/2 全館休館，1/3 09:30 開門初売り',
    highlightTag: '1/1 與 1/2 全館休館・1/3 09:30 初売り',
    floorNotes: '12/30 B1・1F 09:30–20:00；12/31 B1・1F 09:30–18:00、2–8F 10:00–18:00、B2・9F 餐廳 11:00–18:00；1/3 B1 及 1–8F 09:30–19:00（B1 Snack Park 與 1F Shake Shack 至 20:00）、B2・9F 餐廳 10:30–20:00。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-30': { status: 'open', hours: '10:00–20:00', note: 'B1・1F 食品 09:30–20:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'B1・1F 09:30–18:00；B2・9F 餐廳 11:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–19:00', note: 'B1 Snack Park 至 20:00；B2・9F 餐廳 10:30–20:00' },
    }),
  },
  'osa-daimaru-umeda': {
    verificationNote: '已驗證（daimaru-matsuzakaya.com、daimaru.co.jp、lmaga.jp 2026–2027 公告）：1/1 與 1/2 全館休館，1/3 B2–13F 09:30 開門初売り；12/31 確切閉館時刻請核對官網',
    highlightTag: '1/1 與 1/2 全館休館・1/3 09:30 初売り',
    floorNotes: '12/31 地下食品樓層 09:30 起開門、1–13F 與 15F 10:00 起開門（縮時閉館時刻請核對官網）；1/3 B2–13F 09:30 起初売り，餐廳樓層另訂。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': UV('大晦日縮短營業（B2–B1 09:30 開），確切閉館時刻請核對官網'),
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: 'B2–13F 09:30 初売り（餐廳樓層另訂）' },
    }),
  },
  'osa-lucua-osaka': {
    verificationNote: '已驗證（lucua.jp、osakastationcity.com 2026–2027 官方公告）：12/31 全館 18:00 閉館，1/1 全館休館，1/2 LUCUA 與 LUCUA 1100 恢復營業（LUCUA South 休館）',
    highlightTag: '1/1 全館休・1/2 LUCUA / 1100 初売り（South 休）',
    floorNotes: '12/31 購物樓層與餐飲統一 18:00 閉館；1/1 全館休館；1/2 LUCUA 與 LUCUA 1100 展開初売り，LUCUA South 休館。個別餐飲與 B2F バルチカ依官網公告。',
    schedule: mkVerified({ status: 'open', hours: '10:30–20:30' }, {
      '2026-12-31': { status: 'short', hours: '10:30–18:00', note: '全館 18:00 閉館' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:30–20:30', note: '本館與 1100 初売り；LUCUA South 休館' },
    }),
  },
  'osa-grand-front': {
    officialUrl: "https://www.gfo-sc.jp/eigyojikan2026-2027/",
    verificationNote: '已驗證（gfo-sc.jp 及館內品牌 quil-fait-bon.com、katoji.co.jp、rdcgroup.co.jp 2026–2027 公告）：12/31 11:00–18:00 縮短營業，1/1 全館休館，1/2 起恢復通常營業',
    highlightTag: '12/31 18:00 閉館・1/1 全館休・1/2 恢復營業',
    floorNotes: '平時商店 11:00–21:00、餐廳 11:00–23:00；12/31 多數店鋪與餐廳 11:00–18:00；1/1 全館休館；部分餐廳與飯店設施依各店公告。',
    schedule: mkVerified({ status: 'open', hours: '11:00–21:00', note: '餐廳 11:00–23:00' }, {
      '2026-12-31': { status: 'short', hours: '11:00–18:00', note: '商店與餐廳縮短至 18:00（部分店鋪不同）' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '11:00–21:00', note: '恢復通常營業・初売り開跑' },
    }),
  },
  'osa-kitte-osaka': {
    officialUrl: "https://osaka.jp-kitte.jp/gb/item_eventnews.jsp?id=47",
    verificationNote: '已驗證（osaka.jp-kitte.jp、japanpost.jp 2026–2027 官方公告）：12/31 18:00 閉館，1/1 全館休館（僅 B1F 全家便利商店與 6F 劇場營業），1/2 恢復通常營業＆初売り',
    highlightTag: '12/31 18:00 閉館・1/1 休館・1/2 初売り',
    floorNotes: '平時商店 11:00–20:00、餐飲 11:00–23:00；1/1 除 B1F 全家便利商店與 6F Sky Theater MBS 外全館休館，館內 2F 與 6F 寄物櫃於休館日與閉館後無法使用。',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00', note: '餐飲 11:00–23:00' }, {
      '2026-12-31': { status: 'short', hours: '11:00–18:00', note: '全館 18:00 閉館（部分餐飲不同）' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '僅 B1F 全家與 6F Sky Theater MBS 營業' },
      '2027-01-02': { status: 'hatsuuri', hours: '11:00–20:00', note: '初売り＆福袋開賣；餐飲至 23:00' },
    }),
  },
  'osa-hep-five': {
    verificationNote: '已驗證（hepfive.jp、palcloset.jp 2026–2027 官方公告）：12/31 與 1/1 連續兩日全館休館（紅色摩天輪同步停運），1/2 起恢復營業初売り',
    highlightTag: '避雷警報：12/31 與 1/1 全館＆摩天輪連休兩日',
    floorNotes: '平時商店 11:00–21:00、7F 餐廳 TAMLO 11:00–22:30、娛樂設施至 23:00、紅色摩天輪 11:00–22:45（最終搭乘）；12/31 與 1/1 包含摩天輪在內全日休館。',
    insiderTip: '計畫在梅田搭 HEP FIVE 紅色摩天輪的旅客，請務必避開 12/31 與 1/1 兩日全館休館日。',
    schedule: mkVerified({ status: 'open', hours: '11:00–21:00', note: '摩天輪 11:00–22:45・餐廳至 22:30' }, {
      '2026-12-31': { status: 'closed', hours: '全館休館', note: '紅色摩天輪同步全日停運' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '紅色摩天輪同步全日停運' },
      '2027-01-02': { status: 'hatsuuri', hours: '11:00–21:00', note: '初売り開跑・摩天輪恢復營運' },
    }),
  },
  'osaka-takashimaya': {
    verificationNote: '已驗證（takashimaya.co.jp 2026–2027 官方公告）：1/1 與 1/2 全館休館（含なんばダイニングメゾン），1/3 起初売り；12/31 與 1/3 確切時刻請核對官網',
    highlightTag: '1/1 與 1/2 全館休館・1/3 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': UV('大晦日縮短營業，確切閉館時刻尚未於官網明示，請核對官網'),
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '含樓上餐飲街同步休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '初売り再開（時刻見官網）', note: '確切開門時刻請核對官網' },
    }),
  },
  'osa-daimaru-shinsaibashi': {
    officialUrl: "https://www.daimaru.co.jp/shinsaibashi/hours.html",
    verificationNote: '已驗證（daimaru.co.jp、daimaru-matsuzakaya.com、familiar.co.jp、lmaga.jp 2026–2027 公告）：12/31 10:00–18:00，1/1 與 1/2 全館休館，1/3 10:00–20:00 初売り',
    highlightTag: '12/31 至 18:00・1/1 與 1/2 全館休館・1/3 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '全館縮短營業（部分餐廳不同）' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '新春初売り開跑' },
    }),
  },
  'osa-shinsaibashi-parco': {
    officialUrl: "https://shinsaibashi.parco.jp/pnews/detail/?id=35200",
    verificationNote: '已驗證（prtimes.jp、lmaga.jp、parcocity.jp 2026–2027 公告）：12/31 18:00 閉館，1/1 與 1/2 全館休館（僅 12F 影城營業），1/3 10:00 起初売り與 PARCO GRAND BAZAR',
    highlightTag: '重大注意：1/1 與 1/2 連休兩日・1/3 10:00 初売り',
    floorNotes: '12/31 全館與餐飲樓層營業至 18:00；1/1 與 1/2 配合毗鄰大丸心齋橋連休兩日，僅 12F シアタス心齋橋影城依放映場次開放；1/3 10:00 起展開初売り與冬季大型特賣。',
    insiderTip: '別拿福岡或東京 PARCO 的經驗套用！心齋橋 PARCO 1/2 一樣休館，1/3 才開門初売り。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '餐飲至 21:00–23:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '全館與餐飲至 18:00（12F 影城例外）' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '僅 12F 影城依場次營業' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・僅 12F 影城營業' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り＆PARCO GRAND BAZAR 開跑' },
    }),
  },
  'osaka-namba-parks': {
    verificationNote: '已驗證（nambaparks.com、godotonbori.com、qs-mall.jp 2026–2027 公告）：難波 Parks 12/31 與 1/1 全館休館、1/2 10:00 初売り；阿倍野 Q’s Mall 12/31 多至 20:00、1/1 全館休館、1/2 初売り',
    highlightTag: '避雷警報：難波 Parks 12/31 與 1/1 連休兩日',
    floorNotes: '難波 Parks：12/31 與 1/1 全館休館（影城與部分店鋪除外），1/2 物販 10:00–21:00、餐飲 11:00–22:00；阿倍野 Q’s Mall：12/31 多數店鋪縮短至 20:00，1/1 全館休館，1/2 初売り（視人潮提早開門）。',
    insiderTip: '除夕當天想在難波逛街務必避開難波 Parks（12/31 休館），可改逛大丸心齋橋或鄰近阿倍野 Q’s Mall。',
    schedule: mkVerified({ status: 'open', hours: '11:00–21:00', note: '餐廳 11:00–22:00（Q’s Mall 10:00–21:00）' }, {
      '2026-12-31': { status: 'closed', hours: 'Parks 全館休館', note: '阿倍野 Q’s Mall 縮時營業（多至 20:00）' },
      '2027-01-01': { status: 'closed', hours: '兩館均全館休館', note: 'Parks 影城等少數設施除外' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: 'Parks 提早 1 小時初売り・餐飲 11:00–22:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '11:00–21:00', note: '恢復通常營業' },
    }),
  },
  'osa-namba-city': {
    officialUrl: "https://nambacity.com/new/494",
    verificationNote: '已驗證（nambacity.com、godotonbori.com、locapop.jp 2026–2027 公告）：12/31 與 1/1 連續兩日休館，1/2 物販 10:00–21:00 提早開門初売り，1/3 起恢復通常營業',
    highlightTag: '避雷警報：12/31 與 1/1 連休兩日・1/2 10:00 初売り',
    floorNotes: '與難波 Parks 採相同連休日程：12/31 與 1/1 全館休館（部分外部與個別店鋪除外）；1/2 物販 10:00–21:00、餐飲 11:00–22:00；1/3 起恢復通常時段。',
    schedule: mkVerified({ status: 'open', hours: '11:00–21:00', note: '餐飲至 22:00' }, {
      '2026-12-31': { status: 'closed', hours: '全館休館', note: '除夕休館（個別店鋪依官網）' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: '提早 1 小時開門初売り・餐飲 11:00–22:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '11:00–21:00', note: '恢復通常營業' },
    }),
  },
  'osa-abeno-harukas': {
    verificationNote: '已驗證（d-kintetsu.co.jp、abenoharukas-300.jp 2026–2027 官方公告）：近鐵本店 12/31 1–11F 10:00–18:00（地階 09:15–19:00）、1/1 休館、1/2 09:30–19:00；HARUKAS 300 展望台 1/1 08:30–22:00 開放',
    highlightTag: '1/1 百貨休但展望台 08:30 開・1/2 百貨 09:30 初売り',
    floorNotes: '近鐵本店 12/31 地階食品 09:15–19:00、1–11F 10:00–18:00、12–14F 餐廳 11:00–18:00、塔館 B2F 市場食堂 10:00–19:00；1/2 地階至 11F 09:30–19:00、12–14F 餐廳 11:00–21:00。展望台 1/1 08:30–22:00（最終入場 21:30，當日券 08:20 開賣）。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '展望台 09:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '地階食品 09:15–19:00；12–14F 餐廳 11:00–18:00' },
      '2027-01-01': { status: 'special', hours: '百貨休／展望台 08:30–22:00', note: '早朝另設06:00–08:30初日出專票，12/31 18:00 JST預售截止或先售罄，餘票未確認；展望台最終入場 21:30' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:30–19:00', note: '近鐵初売り・餐廳 11:00–21:00；展望台 09:00–22:00' },
    }),
  },
  'osa-tennoji-mio': {
    officialUrl: "https://www.tennoji-mio.co.jp/index.php/access",
    verificationNote: '已驗證（westjr.co.jp、tennoji-mio.co.jp 2026–2027 官方公告）：12/31 與 1/1 本館及 Plaza 館休館（僅少數店鋪例外），1/2 10:30 起通常營業與初売り福袋',
    highlightTag: '避雷警報：12/31 與 1/1 本館＆Plaza 館連休兩日',
    floorNotes: '12/31 與 1/1 原則全館休館，僅部分咖啡廳及車站連通店鋪例外營業；1/2 10:30 起恢復通常營業並開賣新春福袋。',
    schedule: mkVerified({ status: 'open', hours: '10:30–20:30' }, {
      '2026-12-31': { status: 'closed', hours: '全館休館', note: '本館・Plaza 館休館（僅少數店鋪例外）' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '本館・Plaza 館休館（僅少數店鋪例外）' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:30–20:30', note: '初売り＆福袋 10:30 開賣' },
    }),
  },
  'osaka-rinku-outlets': {
    verificationNote: '已驗證（premiumoutlets.co.jp 2026–2027 官方公告）：12/31 全店鋪 10:00–18:00，1/1–1/3 09:00–20:00（08:00 開放進場），1/4 恢復 10:00–20:00',
    floorNotes: '1/1–1/3 商店與美食街 09:00–20:00、餐廳 10:00–21:00，08:00 起開放進場排隊。12/30 確切縮時與否請核對官網最新日曆。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-30': UV('12/30 確切閉館時刻尚未於 2026 官網明示，請核對官網'),
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '全店鋪縮短營業' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–20:00', note: '08:00 開放進場；餐廳 10:00–21:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–20:00', note: '餐廳 10:00–21:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00', note: '餐廳 10:00–21:00' },
    }),
  },
  'osa-mitsui-kadoma': {
    officialUrl: "https://mitsui-shopping-park.com/lalaport/kadoma/hour/",
    verificationNote: '已驗證（mitsui-shopping-park.com 2026–2027 官方公告）：12/31 10:00–18:00，1/1 09:30–19:00，1/2–1/3 09:30–21:00，元旦無休營業',
    highlightTag: '元旦無休 09:30 提早開門・Outlet＋LaLaport 複合逛',
    floorNotes: '12/31 商店與美食街 10:00–18:00（美食街 L.O. 17:30）、餐廳 11:00–18:00；1/1 商店 09:30–19:00、餐廳 10:30–20:00、美食街 10:00–19:00（L.O. 18:30）；1/2–1/3 商店 09:30–21:00、餐廳 10:30–22:00、美食街 10:00–21:00。',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00', note: '餐廳 11:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '餐廳 11:00–18:00；美食街 L.O. 17:30' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:30–19:00', note: '元旦提前開門・餐廳 10:30–20:00；美食街 10:00–19:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:30–21:00', note: '餐廳 10:30–22:00；美食街 10:00–21:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–21:00', note: '餐廳 10:30–22:00；美食街 10:00–21:00' },
    }),
  },

  // ======================== 大阪景點＆博物館＆神社 OSAKA ATTRACTIONS ========================
  'osaka-usj': {
    officialUrl: "https://www.usj.co.jp/web/ja/jp/events/countdown-2027/no-limit-countdown-2027",
    verificationNote: '已驗證（usj.co.jp、l-tike.com、prtimes.jp 2026–2027 官方公告）：NO LIMIT! カウントダウン 2027 於 12/31 19:00 至 1/1 21:00 舉行（26 小時派對專票）；12/31 一般營業至 17:00，1/1 一般票 02:00 起入場',
    highlightTag: '12/31 一般 17:00 結束・19:00 跨年專場（須專票）',
    floorNotes: '12/31 17:00–19:00 園區清場暫閉；持 2027/01/01 一般 1 日券或適用年票者，可於 1/1 凌晨 02:00 起提早入園至 21:00。',
    schedule: mkVerified({ status: 'open', hours: '依每日官網行事曆', note: '開閉園時刻請查官網當日行事曆' }, {
      '2026-12-31': { status: 'special', hours: '一般至 17:00／19:00 跨年專場', note: '17:00–19:00 清場；跨年須派對專票' },
      '2027-01-01': { status: 'special', hours: '02:00–21:00', note: '跨年專票延續至 21:00；一般元旦票 02:00 起可入場' },
    }),
  },
  'osaka-kaiyukan': {
    verificationNote: '已驗證（kaiyukan.com、osakaaquarium.org 2026–2027 官方公告）：12/29–12/31 08:30–20:30、1/1 09:00–20:00，年末年始無休（2027 檢修休館日為 1/13–1/14）；自 2026/06/15 起全面取消再入館制度',
    highlightTag: '年末年始無休・2026/06 起取消再入館＆禁帶大行李',
    floorNotes: '最終入館皆為閉館前 1 小時；1/2–1/5 照常無休開館，但每日開館時刻會於 08:30–10:30 間浮動，須依官網日曆並預約 15 分鐘指定時段電子票。三邊合計超過 120 cm 或單邊超過 70 cm 行李禁止攜入。',
    insiderTip: '2026 年 6 月起已取消中途蓋章出館再入館，請先用完餐或寄放大型行李後再進館。',
    schedule: mkVerified({ status: 'open', hours: '照常無休（時刻見官網日曆）', note: '最終入館為閉館前 1 小時・須預約指定時段票' }, {
      '2026-12-29': { status: 'special', hours: '08:30–20:30', note: '提早開館・最終入館 19:30' },
      '2026-12-30': { status: 'special', hours: '08:30–20:30', note: '提早開館・最終入館 19:30' },
      '2026-12-31': { status: 'special', hours: '08:30–20:30', note: '提早開館・最終入館 19:30' },
      '2027-01-01': { status: 'open', hours: '09:00–20:00', note: '元旦無休・最終入館 19:00' },
    }),
  },
  'osa-expocity-nifrel': {
    verificationNote: '已驗證（mitsui-shopping-park.com、nifrel.jp、kaiyukan.com、krispykreme.jp、only.co.jp 2026–2027 公告）：12/31 商場與 NIFREL 均 10:00–18:00，1/1 商場 10:00–19:00、NIFREL 10:00–18:00，1/2–1/3 商場 10:00–21:00、NIFREL 09:30–19:00',
    highlightTag: '元旦無休・NIFREL 12/31 與 1/1 至 18:00',
    floorNotes: 'NIFREL 12/28–12/30 與 1/2–1/5 均為 09:30–19:00（最終入館 18:00），12/31 與 1/1 為 10:00–18:00（最終入館 17:00）。LaLaport EXPOCITY 12/26–1/3 停車場全面採假日費率；年度檢修全館休館為 2027/01/19–01/20（NIFREL 為 01/18–01/19）。',
    schedule: mkVerified({ status: 'open', hours: 'NIFREL 09:30–19:00（商場見官網）', note: 'NIFREL 最終入館 18:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'LaLaport 與 NIFREL 均至 18:00（NIFREL 最終入館 17:00）' },
      '2027-01-01': { status: 'hatsuuri', hours: '商場 10:00–19:00／NIFREL 10:00–18:00', note: 'LaLaport 新年特賣開跑；NIFREL 最終入館 17:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '商場 10:00–21:00／NIFREL 09:30–19:00', note: '餐廳 11:00–22:00；NIFREL 最終入館 18:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '商場 10:00–21:00／NIFREL 09:30–19:00', note: '餐廳 11:00–22:00；NIFREL 最終入館 18:00' },
    }),
  },
  'osa-umeda-sky': {
    officialUrl: "https://www.skybldg.co.jp/new/2494.html",
    verificationNote: '已驗證（skybldg.co.jp、kobebrighten.com 2026–2027 官方公告）：通常營業 09:30–22:30（最終入場 22:00），2027/01/01 06:00–08:00 舉辦初日出特別營業（WEB 預購限量 250 名，已售罄）；12/31 夜間延長與否請核對官網',
    highlightTag: '元旦 06:00–08:00 初日出 WEB 限定 250 名專票已售罄',
    floorNotes: '2027/01/01 清晨 06:00–08:00 初日出特別場僅限網路預購 250 名且已售罄（附限定檜木升、御朱印與蕨餅兌換券），一般門票須待白天通常時段 09:30 起入場；B1F 滝見小路各店休假日不同。',
    schedule: mkVerified({ status: 'open', hours: '09:30–22:30', note: '最終入場 22:00' }, {
      '2026-12-31': UV('大晦日是否延長營業至深夜尚未於 2026 官網明示，請核對官網'),
      '2027-01-01': { status: 'special', hours: '09:30–22:30（早朝初日出 06:00–08:00）', note: '初日出 250 名專票已售罄；一般入場 09:30 起' },
    }),
  },
  'osa-tsutenkaku-shinsekai': {
    verificationNote: '已驗證（tsutenkaku.co.jp 2026–2027 官方公告）：12/31 09:00–19:00（最終入場 18:30，無跨年深夜營業），1/1 起 10:00–20:00；12/30–1/3 採年末年始特別票價（成人 1,800 日圓）且全面採入場時間預約制',
    highlightTag: '12/31 19:00 閉館無跨年・12/30–1/3 特別票價 1,800 日圓',
    floorNotes: '12/31 一般展望台最終入場 18:30、特別屋外展望台最終入場 18:50、各賣店至 18:30；1/1 起展望台 10:00–20:00（最終入場 19:30、屋外展望台 19:50）。持大阪周遊卡者須現場預約當日入場時段。',
    insiderTip: '12/31 晚上 19:00 就關門（18:30 截止入場），無法在通天閣跨年倒數。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '最終入場 19:30・全面採時間預約制' }, {
      '2026-12-30': { status: 'special', hours: '10:00–20:00', note: '12/30–1/3 特別票價（成人 1,800 日圓）' },
      '2026-12-31': { status: 'short', hours: '09:00–19:00', note: '最終入場 18:30・無跨年深夜營業・特別票價' },
      '2027-01-01': { status: 'special', hours: '10:00–20:00', note: '最終入場 19:30・年末年始特別票價' },
      '2027-01-02': { status: 'special', hours: '10:00–20:00', note: '最終入場 19:30・年末年始特別票價' },
      '2027-01-03': { status: 'special', hours: '10:00–20:00', note: '最終入場 19:30・年末年始特別票價最終日' },
    }),
  },
  'osa-osaka-castle': {
    officialUrl: "https://osakacastle.net/",
    verificationNote: '已驗證（osakacastle.net、osakacastlepark.jp 2026–2027 官方公告）：天守閣與豐臣石垣館 12/28–1/1 休館，1/2 起 09:00–18:00 開館（最終入館 17:30，成人 1,200 日圓）；大阪城御座船 12/28–1/3 停航',
    highlightTag: '天守閣 12/28–1/1 休館・1/2 09:00–18:00 重開',
    floorNotes: '大阪城公園與外圍廣場全年 24 小時免費開放（西之丸庭園大阪城 Illuminage 年末年始無休）；大阪城御座船 12/28–1/3 停航，1/4 復航。',
    schedule: mkVerified({ status: 'open', hours: '09:00–18:00', note: '最終入館 17:30（含豐臣石垣館）' }, {
      '2026-12-29': { status: 'closed', hours: '天守閣休館（公園開放）', note: '12/28–1/1 休館；御座船停航' },
      '2026-12-30': { status: 'closed', hours: '天守閣休館（公園開放）', note: '12/28–1/1 休館；御座船停航' },
      '2026-12-31': { status: 'closed', hours: '天守閣休館（公園開放）', note: '12/28–1/1 休館；御座船停航' },
      '2027-01-01': { status: 'closed', hours: '天守閣休館（公園開放）', note: '明日 1/2 重新開館；御座船停航' },
      '2027-01-02': { status: 'special', hours: '09:00–18:00', note: '新年開館＆迎春活動（御座船停航至 1/3）' },
      '2027-01-03': { status: 'special', hours: '09:00–18:00', note: '迎春活動（御座船停航最終日）' },
      '2027-01-04': { status: 'open', hours: '09:00–18:00', note: '大阪城御座船今日復航' },
    }),
  },
  'osa-history-museum': {
    officialUrl: "https://www.osakamushis.jp/about/faq.html",
    verificationNote: '已驗證（osakamushis.jp 2026–2027 官方公告）：2026/12/28（一）至 2027/01/04（一）年末年始休館，且 2027/01/05（二）逢每週二常規公休日，跨年 8 日全數休館至 1/6（三）重開',
    highlightTag: '重大地雷：12/28–1/5 連休 9 日（1/6 才開館）',
    insiderTip: '2027/01/05 適逢每週二公休日，接續 12/28–1/4 年末年始休館，整個跨年檔期 8 天全數閉館，務必改排 1/6 以後。',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-05': { status: 'closed', hours: '週二常規休館日', note: '1/6（三）起恢復開館' },
    }),
  },
  'osa-nakanoshima-museum': {
    verificationNote: '已驗證（nakka-art.jp、osaka-info.jp、hankyu.co.jp 2026–2027 展期官方公告）：「大英博物館江戶繪畫展」12/29–30 及 1/2–3 開館（10:00–17:00），12/31、1/1 休館，1/4（一）逢每週一例行休館',
    highlightTag: '12/31、1/1 及 1/4（一）休館・1/2–3 正常開館',
    floorNotes: '展覽室 10:00–17:00（最終入場 16:30）；「大英博物館日本美術收藏 百花繚亂」展期至 2027/01/31。館內商店與餐廳（HAY OSAKA 等）休假日可能與展覽室不同。',
    schedule: mkVerified({ status: 'open', hours: '10:00–17:00', note: '最終入場 16:30' }, {
      '2026-12-31': { status: 'closed', hours: '年末年始休館' },
      '2027-01-01': { status: 'closed', hours: '年末年始休館' },
      '2027-01-02': { status: 'open', hours: '10:00–17:00', note: '新年開館首日・最終入場 16:30' },
      '2027-01-04': { status: 'closed', hours: '週一休館日', note: '每週一例行休館' },
    }),
  },
  'osa-tempozan-wheel': {
    verificationNote: '已驗證（tempozan-kanransya.com、osaka-info.jp 2026–2027 官方營業日曆）：2026/12/25–2027/01/03 每日 10:00–22:00 無休，1/4–1/5 平日 10:00–21:00（最終搭乘為結束前 15 分鐘）',
    highlightTag: '跨年元旦無休・12/29–1/3 延長至 22:00',
    floorNotes: '摩天輪 12/29–1/3 售票與最終搭乘至 21:45、1/4–1/5 至 20:45；鄰接天保山 Marketplace 商場年末年始原則無休（商店約 11:00–20:00、餐廳至 21:00），但なにわ食いしんぼ横丁可能因整修調整。',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:00', note: '最終搭乘 21:45（Marketplace 約 11:00–20:00）' }, {
      '2027-01-01': { status: 'open', hours: '10:00–22:00', note: '元旦無休・最終搭乘 21:45' },
      '2027-01-04': { status: 'open', hours: '10:00–21:00', note: '平日營業時間・最終搭乘 20:45' },
      '2027-01-05': { status: 'open', hours: '10:00–21:00', note: '平日營業時間・最終搭乘 20:45' },
    }),
  },
  'osa-solaniwa-onsen': {
    officialUrl: "https://solaniwa.com/news/fukufuku_matsuri_27/",
    verificationNote: '已驗證（solaniwa.com、baytower.jp 2026–2027 官方資訊）：年末年始照常無休 11:00–23:00（最終入館 22:00、大浴場至 22:30），4F 天空庭園「光の庭園」點燈至 2027/03/09（17:00–22:30）',
    highlightTag: '跨年元旦無休 11:00–23:00・冬季光之庭園點燈',
    floorNotes: '不可跨夜住宿，23:00 準時閉館；年末年始適用特別浮動票價（另加泡湯稅 150 日圓）；館內部分美容沙龍（如 fufu）於 12/31–1/2 休息，溫泉與餐飲照常營業。',
    schedule: mkVerified({ status: 'open', hours: '11:00–23:00', note: '最終入館 22:00・光之庭園 17:00–22:30' }, {
      '2026-12-31': { status: 'special', hours: '11:00–23:00', note: '無跨夜營業・年末年始特別票價' },
      '2027-01-01': { status: 'special', hours: '11:00–23:00', note: '元旦照常無休・新春特別公演' },
    }),
  },
  'osaka-sumiyoshi': {
    verificationNote: '已驗證（住吉大社令和 9 年初詣公告）：12/31 22:00 再開門至 1/1 20:00，1/2–1/3 06:00–19:00，1/4–1/5 06:00–18:00；12/31–1/5 無露店，12/31–1/3 五大力石及神社停車場關閉',
    officialUrl: "https://sumiyoshitaisha.net/newyear/",
    highlightTag: '12/31 22:00 通宵開門・五大力石 12/31–1/3 閉鎖',
    floorNotes: '12/31 傍晚常規閉門後於 22:00 重新開門至 1/1 20:00；1/1 05:00 若水之儀、06:00 歲旦祭；1/4 13:00 踏歌神事。12/31–1/5 不設露店、12/31–1/3 神社停車場關閉。',
    insiderTip: '想撿「五・大・力」許願石請改排 1/4 以後（12/31–1/3 五所御前閉鎖）；南海除夕不通宵或延長運行，建議 1/1 日間初詣。',
    schedule: mkVerified({ status: 'open', hours: '06:30–17:00' }, {
      '2026-12-31': { status: 'special', hours: '22:00 起通宵開門', note: '傍晚一度閉門後 22:00 再開；五大力石閉鎖' },
      '2027-01-01': { status: 'special', hours: '00:00–20:00', note: '06:00 歲旦祭・無攤販・五大力石閉鎖' },
      '2027-01-02': { status: 'special', hours: '06:00–19:00', note: '初詣高峰・五大力石閉鎖' },
      '2027-01-03': { status: 'special', hours: '06:00–19:00', note: '初詣高峰・五大力石閉鎖' },
      '2027-01-04': { status: 'special', hours: '06:00–18:00', note: '13:00 踏歌神事・無露店' },
      '2027-01-05': { status: 'special', hours: '06:00–18:00', note: '初詣延長開門' },
    }),
  },
  'osa-shitennoji': {
    officialUrl: "https://www.shitennoji.or.jp/%E9%99%A4%E5%A4%9C%E3%81%AE%E9%90%98-%E6%8B%9B%E7%A6%8F%E3%81%AE%E9%90%98-%E9%96%8B%E9%81%8B%E3%81%AE%E9%90%98/",
    verificationNote: '已驗證（shitennoji.or.jp 2026–2027 官方公告）：2026/12/31 23:00 發放除夜之鐘整理券（北鐘堂・鼓樓・南鐘堂各限量 108 名，23:30 開始），1/1–1/14 修正會（殿堂 08:30 開堂），令和 8/12/31–令和 9/1/3 納骨受理休止',
    highlightTag: '12/31 23:00 除夜鐘發券（共 324 名）・1/1 修正會',
    floorNotes: '境內全年 24 小時可通行（跨年夜禁止大聲喧嘩倒數），中心伽藍與各堂冬季開放 08:30–16:00；12/31 除夜之鐘 108 響結束後，00:00–03:00 北鐘堂「開運之鐘」與鼓樓「招福之鐘」開放自由撞鐘。無免費甘酒或跨年蕎麥麵提供。',
    schedule: mkVerified({ status: 'open', hours: '08:30–16:00（境內 24 小時）', note: '冬季堂宇開放時間' }, {
      '2026-12-31': { status: 'special', hours: '08:30–16:00／23:00 除夜鐘發券', note: '23:30 撞鐘（三處各 108 名）；納骨受理休止' },
      '2027-01-01': { status: 'special', hours: '08:30–16:00（00:00–03:00 自由撞鐘）', note: '修正會開跑・新春特別祈禱（納骨休止）' },
      '2027-01-02': { status: 'special', hours: '08:30–16:00', note: '修正會期間（納骨受理休止）' },
      '2027-01-03': { status: 'special', hours: '08:30–16:00', note: '修正會期間（納骨受理休止）' },
    }),
  },

  // ======================== 京都 KYOTO ========================
  'osa-kyoto-isetan': {
    officialUrl: "https://www.mistore.jp/store/kyoto/news_list/news_detail0123.html",
    verificationNote: '已驗證（mistore.jp、pierreherme.co.jp 2026–2027 官方公告）：12/31 10:00–18:00（地下食品部分 09:30 開），1/1 全館休館，1/2 初売り與 1/3 皆縮短營業至 18:00，1/4 恢復 10:00–20:00',
    highlightTag: '1/1 休館・1/2 與 1/3 均縮短至 18:00 閉館',
    floorNotes: '12/31 地下食品部分專櫃 09:30–18:00，全館 10:00–18:00；1/2 初売り與 1/3 皆營業至 18:00（較平常早 2 小時打烊）；餐廳與咖啡廳個別時段請見官網。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '地下食品部分專櫃 09:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り開跑・提早至 18:00 閉館' },
      '2027-01-03': { status: 'short', hours: '10:00–18:00', note: '縮短營業至 18:00（1/4 恢復至 20:00）' },
    }),
  },
  'osa-kyoto-takashimaya': {
    officialUrl: "https://www.takashimaya.co.jp/kyoto/departmentstore/info/13_1_20251225162204/",
    verificationNote: '已驗證（takashimaya.co.jp 2026–2027 官方公告）：通常 10:30–20:00，12/31 10:30–18:00，1/1 與 1/2 全館休館（含 T8 專門店與京回廊餐廳），1/3 10:30–20:00 初売り',
    highlightTag: '1/1 與 1/2 連休兩日（含 T8）・1/3 10:30 初売り',
    floorNotes: '平時 10:30 開館（非 10:00）；12/31 含 T8 專門店統一 10:30–18:00（3F 鼎泰豐與無碍山房 L.O. 17:00）；1/3 起 T8 成城石井與 EAT8 營業至 22:00、6F 京都蔦屋書店 10:30–20:00。',
    schedule: mkVerified({ status: 'open', hours: '10:30–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:30–18:00', note: '含 T8 專門店；部分餐飲 L.O. 17:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '含 T8 專門店與京回廊餐廳' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日 10:30 初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:30–20:00', note: '初売り開跑（T8 EAT8 至 22:00）' },
    }),
  },
  'osa-kyoto-opa': {
    officialUrl: "https://www.opa-club.com/kawaramachi/news-event/contents/243033",
    verificationNote: '已驗證（opa-club.com 2026–2027 官方公告）：年末年始無休，12/31 與 1/1 縮短營業 11:00–19:00，1/2 起恢復通常營業 11:00–21:00',
    highlightTag: '京都河原町少數元旦照常營業商場（11:00–19:00）',
    floorNotes: 'B1F 星巴克、甜點吃到飽與 8F BOOKOFF PLUS 等個別租戶時段可能異於全館標準，出發前請核對官網。',
    schedule: mkVerified({ status: 'open', hours: '11:00–21:00' }, {
      '2026-12-31': { status: 'short', hours: '11:00–19:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '11:00–19:00', note: '元旦無休縮時營業' },
      '2027-01-02': { status: 'hatsuuri', hours: '11:00–21:00', note: '恢復通常營業' },
    }),
  },
  'osa-kyoto-kiyomizu': {
    officialUrl: "https://www.kiyomizudera.or.jp/access/",
    verificationNote: '已驗證（kiyomizudera.or.jp、kyototravel.info 2026–2027 資訊）：開門 06:00–18:00（授與所 08:00 起），12/31 無跨年夜終夜參拜，1/1–1/7 舉行修正會',
    highlightTag: '12/31 18:00 閉門無跨年通宵・元旦 06:00 起初詣',
    insiderTip: '清水寺跨年夜不通宵開放，跨年參拜請改往步行約 15–20 分鐘的八坂神社，清水寺建議排在白天 06:00 後前往。',
    schedule: mkVerified({ status: 'open', hours: '06:00–18:00', note: '御守與御朱印授與約 08:00 起' }, {
      '2026-12-31': { status: 'open', hours: '06:00–18:00', note: '無跨年夜終夜開放（異動以官網為準）' },
      '2027-01-01': { status: 'special', hours: '06:00–18:00', note: '修正會開跑（1/1–1/7）' },
      '2027-01-02': { status: 'special', hours: '06:00–18:00', note: '修正會期間' },
      '2027-01-03': { status: 'special', hours: '06:00–18:00', note: '修正會期間' },
    }),
  },
  'osa-kyoto-fushimi-inari': {
    verificationNote: '已驗證（inari.jp、kyoto.lg.jp、impress.co.jp 2026–2027 官方公告）：境內全年 24 小時終日開放，12/30–1/5 境內停車場全面封閉並實施周邊交通管制，正月三賀日御朱印僅採紙本書き置き授與',
    highlightTag: '境內 24 小時開放・12/30–1/5 停車場封閉＆交通管制',
    floorNotes: '12/31 跨年夜至正月三賀日授與所延長服務，確切夜間結束時刻依官網公告；京阪電車大晦日提供終夜運行，強烈建議搭 JR 奈良線或京阪本線前往。',
    schedule: mkVerified({ status: 'open', hours: '24 小時開放', note: '境內終日參拜' }, {
      '2026-12-30': { status: 'special', hours: '24 小時開放', note: '境內停車場起封閉至 1/5' },
      '2026-12-31': { status: 'special', hours: '24 小時開放', note: '跨年終夜初詣・周邊交通管制' },
      '2027-01-01': { status: 'special', hours: '24 小時開放', note: '初詣最高峰・御朱印僅紙本授與' },
      '2027-01-02': { status: 'special', hours: '24 小時開放', note: '周邊交通管制・御朱印僅紙本授與' },
      '2027-01-03': { status: 'special', hours: '24 小時開放', note: '周邊交通管制・御朱印僅紙本授與' },
    }),
  },
  'osa-kyoto-kinkakuji': {
    officialUrl: "https://www.shokoku-ji.jp/kinkakuji/access/",
    verificationNote: '已驗證（shokoku-ji.jp、kyoto.travel 官方資訊）：全年無休 09:00–17:00（無跨年夜間特別參拜），成人參拜費 500 日圓',
    highlightTag: '全年無休 09:00–17:00・無夜間參拜',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '全年無休・建議 16:30 前入場' }, {
      '2027-01-01': { status: 'open', hours: '09:00–17:00', note: '元旦照常開放（無夜間參拜）' },
    }),
  },
  'osa-kyoto-yasaka': {
    verificationNote: '已驗證（yasaka-jinja.or.jp、kyoto.travel 官方祭事資訊）：境內終日開放，12/31 15:00 大祓式、19:00 除夜祭、19:30 至翌晨 05:00 通宵舉行「をけら詣り」，1/1 05:00 白朮祭，1/3 09:00 初能奉納與歌留多始式',
    highlightTag: '12/31 19:30 通宵「をけら詣り」火繩祈福',
    insiderTip: '京都市營公車與地鐵跨年夜無終夜運行，參加をけら詣り請預留步行或京阪電車返程方案。',
    schedule: mkVerified({ status: 'open', hours: '24 小時開放', note: '境內終日參拜' }, {
      '2026-12-31': { status: 'special', hours: '24 小時開放', note: '19:00 除夜祭・19:30 起通宵をけら詣り' },
      '2027-01-01': { status: 'special', hours: '24 小時開放', note: '05:00 白朮祭・初詣最高峰' },
      '2027-01-03': { status: 'special', hours: '24 小時開放', note: '09:00 初能奉納＆歌留多始式' },
    }),
  },
  'osa-kyoto-arashiyama': {
    verificationNote: '已驗證（tenryuji.com、kyoto.travel 官方資訊）：渡月橋與竹林小徑屬 24 小時開放公共景區，鄰接天龍寺庭園年末年始無休 08:30–17:00（最終受理 16:50），12/31 23:15 發放除夜之鐘 108 組整理券',
    highlightTag: '渡月橋＆竹林 24 小時開放・天龍寺 12/31 除夜鐘',
    floorNotes: '天龍寺諸堂 08:30–16:45（受理至 16:30）、法堂雲龍圖 09:00–16:30（部分法會日可能停開，請見官網）；12/31 除夜之鐘 23:15 發放 108 組整理券、23:30 開始（夜間不開放停車）。',
    schedule: mkVerified({ status: 'open', hours: '景區 24 小時／天龍寺 08:30–17:00', note: '天龍寺最終受理 16:50' }, {
      '2026-12-31': { status: 'special', hours: '景區 24 小時／23:15 天龍寺除夜鐘發券', note: '限前 108 組・23:30 開始撞鐘' },
      '2027-01-01': { status: 'open', hours: '景區 24 小時／天龍寺 08:30–17:00', note: '元旦照常開放' },
    }),
  },

  // ======================== 奈良＆神戶 NARA & KOBE ========================
  'osa-nara-todaiji': {
    officialUrl: "https://www.todaiji.or.jp/ritual-261204/",
    verificationNote: '已驗證（todaiji.or.jp、narashikanko.or.jp、nara-kankou.or.jp 2026–2027 官方公告）：大佛殿冬期通常 08:00–17:00，2027/01/01 00:00–08:00 中門免費參拜並開啟正面「觀相窗（桟唐戶）」，12/31 22:30 發放除夜之鐘整理券',
    highlightTag: '元旦 00:00–08:00 免費參拜＋年僅兩次大佛觀相窗開放',
    floorNotes: '奈良公園終日開放；東大寺除夜之鐘 12/31 22:30 起發放約 800 名整理券（8 人一組撞 108 響）；1/1 08:00 後恢復付費入堂至 17:00。',
    schedule: mkVerified({ status: 'open', hours: '08:00–17:00', note: '大佛殿冬期開放時間（奈良公園終日開放）' }, {
      '2026-12-31': { status: 'special', hours: '08:00–17:00／22:30 除夜鐘發券', note: '午夜 00:00 開中門免費參拜' },
      '2027-01-01': { status: 'special', hours: '00:00–08:00 免費＋觀相窗／08:00–17:00 有料', note: '大佛殿正面觀相窗一年僅開放兩次' },
    }),
  },
  'osa-nara-kasuga': {
    verificationNote: '已驗證（kasugataisha.or.jp、narashikanko.or.jp 2026–2027 官方公告）：12/31 07:00–17:00 後 23:45 再開門，1/1 00:00–20:00，1/2–1/3 07:00–19:00，1/4–1/5 07:00–18:00；12/20–1/7 御本殿特別參拜（回廊內）因祭典暫停',
    highlightTag: '12/31 23:45 再開門・12/20–1/7 回廊特別參拜暫停',
    floorNotes: '1/1 05:00 歲旦祭、1/2 10:00 日供始式、1/3 11:00 神樂始式；授與所通常 09:00 至閉門；正月三賀日奈良公園周邊實施交通管制，請搭公車或步行前往。',
    schedule: mkVerified({ status: 'open', hours: '07:00–17:00', note: '12/20–1/7 御本殿特別參拜暫停' }, {
      '2026-12-31': { status: 'special', hours: '07:00–17:00／23:45 再開門', note: '傍晚閉門整備，23:45 起跨年開門' },
      '2027-01-01': { status: 'special', hours: '00:00–20:00', note: '05:00 歲旦祭・回廊特別參拜暫停' },
      '2027-01-02': { status: 'special', hours: '07:00–19:00', note: '10:00 日供始式・回廊特別參拜暫停' },
      '2027-01-03': { status: 'special', hours: '07:00–19:00', note: '11:00 神樂始式・回廊特別參拜暫停' },
      '2027-01-04': { status: 'special', hours: '07:00–18:00', note: '回廊特別參拜暫停至 1/7' },
      '2027-01-05': { status: 'special', hours: '07:00–18:00', note: '回廊特別參拜暫停至 1/7' },
    }),
  },
  'osa-kobe-port-tower': {
    officialUrl: "https://umie.jp/news/detail/15303",
    verificationNote: '已驗證（kobe-port-tower.com、umie.jp、oricon.co.jp 2026–2027 官方公告）：神戶港塔無休 09:00–23:00（最終入場 22:30）；umie 與 MOSAIC 12/31 縮短至 19:00、1/1 恢復通常營業；MOSAIC 將於 2027/01/31 因建物改裝暫時閉館',
    highlightTag: '兩區元旦無休・MOSAIC 2027/01/31 改裝前最後跨年',
    floorNotes: '神戶港塔展望區須買日時指定門票。umie 12/31 North/South Mall 與 MOSAIC 物販 10:00–19:00、MOSAIC 餐飲 11:00–19:00、AEON Style 09:30–21:30；1/1 起恢復通常（商場 10:00–20:00、MOSAIC 餐飲至 22:00、摩天輪 10:00–22:00）；12/26–1/3 停車場採假日費率。',
    insiderTip: '神戶 MOSAIC 預定 2027 年 1 月 31 日起暫時閉館全面整修，這是改裝前最後一次造訪舊貌的跨年檔期。',
    schedule: mkVerified({ status: 'open', hours: '港塔 09:00–23:00／umie 10:00–20:00', note: '港塔最終入場 22:30；MOSAIC 餐飲至 22:00' }, {
      '2026-12-31': { status: 'short', hours: '港塔 09:00–23:00／umie・MOSAIC 至 19:00', note: 'MOSAIC 餐飲 11:00–19:00；摩天輪照常 10:00–22:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '港塔 09:00–23:00／umie 10:00–20:00', note: '兩區元旦無休照常營業；MOSAIC 改裝前最後新年' },
    }),
  },
  'osa-kobe-marine-pia': {
    officialUrl: "https://mitsui-shopping-park.com/mop/kobe/hour/",
    verificationNote: '已驗證（mitsui-shopping-park.com、prtimes.jp、akashi-journal.com 2026–2027 官方公告）：12/31 全館 10:00–18:00，1/1–1/3 商店提早至 09:30–20:00，1/4 恢復 10:00–20:00；SUPER OUTLET SALE 自 12/26 至 1/17',
    highlightTag: '元旦無休 09:30 提早開門・SUPER OUTLET SALE',
    floorNotes: '12/28–1/3 停車場全面適用假日費率；館內兒童設施（Bornelund Kid-O-Kid）12/31 至 17:00（最終受理 16:30）、1/1–1/3 至 19:00（最終受理 18:30）。個別餐廳依官網公告。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '全館 18:00 閉館' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:30–20:00', note: '元旦提早 30 分鐘開門・新春福袋' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:30–20:00', note: '提早 30 分鐘開門・SUPER OUTLET SALE' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: '提早 30 分鐘開門・停車場假日費率最終日' },
    }),
  },
  'osa-arima-kinnoyu': {
    verificationNote: '已驗證（arima-onsen.com、arimaspa-kingin.jp 2026–2027 官方公告）：12/25–12/31 08:00–22:00，2027/01/01（五）全日休館，2027/01/02（六）延後至 11:00–22:00，1/3 起恢復 08:00–22:00（1/5 為第 1 個週二照常營業）',
    highlightTag: '避雷警報：1/1 全日休館・1/2 延後至 11:00 開館',
    floorNotes: '所有營業日最終入館皆為 21:30；年末年始期間採繁忙日通常票價（成人 800 日圓、兒童 350 日圓）。金之湯公休日為第 2・第 4 週二，故 1/5（第 1 週二）照常營業（但姊妹館銀之湯公休第 1・第 3 週二，1/5 休館）。',
    insiderTip: '元旦去有馬溫泉泡外湯請特別注意：金之湯與銀之湯 1/1 皆公休，且金之湯 1/2 上午要到 11:00 才開門！',
    schedule: mkVerified({ status: 'open', hours: '08:00–22:00', note: '最終入館 21:30・繁忙日成人 800 日圓' }, {
      '2027-01-01': { status: 'closed', hours: '元旦全館休館', note: '金之湯與銀之湯元旦皆休館' },
      '2027-01-02': { status: 'special', hours: '11:00–22:00', note: '延後 3 小時開館（最終入館 21:30）' },
      '2027-01-05': { status: 'open', hours: '08:00–22:00', note: '第 1 週二金之湯照常營業（銀之湯今日公休）' },
    }),
  },
}
