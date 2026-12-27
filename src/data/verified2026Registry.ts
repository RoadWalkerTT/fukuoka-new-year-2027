import { FUKUOKA_VERIFIED } from './verified/fukuokaVerified'
import { OKINAWA_SENDAI_HIROSHIMA_VERIFIED } from './verified/okinawaSendaiHiroshimaVerified'
import { OSAKA_VERIFIED } from './verified/osakaVerified'
import { REGIONAL_WEST_SOUTH_VERIFIED } from './verified/regionalWestSouthVerified'
import { SAPPORO_NAGOYA_VERIFIED } from './verified/sapporoNagoyaVerified'
import { TOKYO_VERIFIED } from './verified/tokyoVerified'
import {
  mkVerified,
  unverifiedSchedule,
  UV,
  type VerifiedVenueRecord,
} from './verified/types'

export { mkVerified, unverifiedSchedule, UV, type VerifiedVenueRecord }

/**
 * Core 38 verified entries for the 10 cities whose extra verification modules are additive
 * (Fukuoka, Tokyo, and Osaka modules are complete self-contained verified maps).
 */
const BASE_TEN_CITIES_VERIFIED: Record<string, VerifiedVenueRecord> = {
  // ======================== 札幌 SAPPORO (5 core) ========================
  'sapporo-daimaru': {
    verificationNote:
      '已驗證（daimaru.co.jp 2026–2027 官方公告）：12/31 B1 09:00–18:00／1–8F 10:00–17:00、1/1–1/2 全館休館、1/3 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '8F 餐廳至 22:00' }, {
      '2026-12-30': { status: 'open', hours: '10:00–20:00', note: 'B1 食品 09:00 開' },
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: 'B1 食品 09:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: '新春初売り' },
    }),
  },
  'sapporo-stellar': {
    officialUrl: 'https://www.jr-tower.jp/topics/20261218_02.html',
    verificationNote:
      '已驗證（jr-tower.jp / stellarplace.net 2026–2027 官方公告）：因基幹系統更新，12/31 與 1/1 主體休館，12/26公布指定店營業例外；1/2主入口B1／1F 10:00',
    highlightTag: '重大注意：12/31 與 1/1 主體休館（指定店舖除外）',
    insiderTip:
      'T38及商場主體休館；Stellar B1 7-Eleven 07:00–22:00、1F Starbucks 07:00–22:00兩日均開，北海道四季Marche 12/31 09:00–18:00、1/1 10:00–18:00；其他店詳見12/26公告。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '餐飲至 23:00' }, {
      '2026-12-31': { status: 'closed', hours: '主體休館', note: '指定店舖營業例外；T38休' },
      '2027-01-01': { status: 'closed', hours: '主體休館', note: '指定店舖營業例外；T38休' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '主入口B1／1F 10:00，新春初売り；店舖例外另查' },
    }),
  },
  'spk-tv-tower': {
    verificationNote:
      '已驗證（tv-tower.co.jp 2026–2027 官方公告）：12/30–31 09:00–22:00、2027/01/01 設備點檢全館休館、1/2 起恢復營業',
    highlightTag: '注意：2027/01/01 設備檢修全館休館',
    schedule: mkVerified({ status: 'open', hours: '09:00–22:00', note: '最終入場 21:50' }, {
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '設備點檢休館日' },
    }),
  },
  'sapporo-shiroi-koibito': {
    verificationNote:
      '已驗證（shiroikoibitopark.jp 2026–2027 官方公告）：12/31 10:00–17:00、1/1 與 1/2 休館、1/3 10:00–17:00 重開',
    highlightTag: '1/1 與 1/2 休館兩日・1/3 10:00 重開',
    schedule: mkVerified({ status: 'open', hours: '10:00–18:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–17:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館' },
      '2027-01-03': { status: 'short', hours: '10:00–17:00', note: '新年恢復營業' },
    }),
  },
  'spk-moiwa-ropeway': {
    verificationNote:
      '已驗證（mt-moiwa.jp 2026–2027 官方公告）：12/31 與 1/1 全館休館，1/2 起恢復冬期通常營業（11:00–22:00）',
    highlightTag: '注意：12/31 與 1/1 全線休館',
    schedule: mkVerified({ status: 'open', hours: '11:00–22:00', note: '上行末班 21:30' }, {
      '2026-12-31': { status: 'closed', hours: '全線休館' },
      '2027-01-01': { status: 'closed', hours: '全線休館' },
      '2027-01-02': { status: 'open', hours: '11:00–22:00', note: '恢復冬期營業' },
    }),
  },

  // ======================== 名古屋 NAGOYA (7 core) ========================
  'nagoya-jr-takashimaya': {
    verificationNote:
      '已驗證（jr-takashimaya.co.jp 2026–2027 官方公告）：12/31 18:00（食品 09:30 開）、1/1–1/2 全館休館、1/3 09:30–20:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'B1–B2 食品 09:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: '初売り開跑' },
    }),
  },
  'ngo-jr-gate-tower': {
    verificationNote:
      '已驗證（jr-tgm.com 2026–2027 官方公告）：12/31 18:00 閉館、1/1–1/2 休館、1/3 起營業',
    highlightTag: '1/1 與 1/2 連休兩日・1/3 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–21:00', note: '初売り開跑' },
    }),
  },
  'ngo-matsuzakaya': {
    verificationNote:
      '已驗證（matsuzakaya.co.jp 2026–2027 官方公告）：12/31 全館至 18:00、1/1–1/2 全館休館、1/3 09:30 初売り',
    highlightTag: '1/1 與 1/2 全館休館・1/3 09:30 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:30–20:00', note: '初売り開跑' },
    }),
  },
  'nagoya-castle': {
    verificationNote:
      '已驗證（nagoyajo.city.nagoya.jp 2026–2027 官方公告）：2026/12/29–2027/01/01 休園（取消元旦開園），1/2 09:00 首開（成人票 1,000 日圓）',
    schedule: mkVerified({ status: 'open', hours: '09:00–16:30', note: '閉門 17:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '元旦休園', note: '取消元旦特別開園' },
      '2027-01-02': { status: 'special', hours: '09:00–16:30', note: '新年初開門' },
    }),
  },
  'ngo-port-aquarium': {
    verificationNote:
      '已驗證（portofnagoyaaquarium.com 2026–2027 官方公告）：2026/12/28–2027/01/11 每日無休開館 09:30–17:00（最終入館 16:00）',
    highlightTag: '12/28–1/11 連續無休開館（09:30–17:00）',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00', note: '最終入館 16:00' }, {
      '2027-01-01': { status: 'open', hours: '09:30–17:00', note: '元旦照常無休開館' },
    }),
  },
  'ngo-ghibli-park': {
    verificationNote:
      '已驗證（ghibli-park.jp 2026–2027 官方公告）：2026/12/28–2027/01/03 連續休園，1/4 起恢復開園（須事前預約）',
    highlightTag: '地雷警告：12/28–1/3 全區休園，1/4 重開',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休園' }, {
      '2027-01-04': { status: 'open', hours: '10:00–17:00', note: '新年重開・須事前購票' },
      '2027-01-05': { status: 'open', hours: '10:00–17:00' },
    }),
  },
  'nagoya-atsuta': {
    verificationNote:
      '已驗證（atsutajingu.or.jp 2026–2027 官方祭事公告）：12/31–1/5 終日開門，1/1 05:00 歲旦祭、1/5 00:00 初えびす（境內停車場封閉）',
    schedule: mkVerified({ status: 'open', hours: '終日開放' }, {
      '2026-12-31': { status: 'special', hours: '24 小時開放', note: '15:00 大祓・終夜初詣' },
      '2027-01-01': { status: 'special', hours: '24 小時開放', note: '05:00 歲旦祭' },
      '2027-01-05': { status: 'special', hours: '24 小時開放', note: '00:00 初えびす祭典' },
    }),
  },

  // ======================== 沖繩 OKINAWA (4 core) ========================
  'okinawa-parco-city': {
    verificationNote:
      '已驗證（parcocity.jp 2026–2027 官方公告）：12/31 全館至 21:00、1/1 09:00–21:00（提早 1 小時開門）',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–21:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–21:00', note: '元旦提前 1 小時開門' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–22:00' },
    }),
  },
  'okinawa-churaumi': {
    verificationNote:
      '已驗證（churaumi.okinawa 2026–2027 官方公告）：跨年無休 08:30–18:30（最終入館 17:30），但 2027/01/04–01/09 海豚劇場維護停演',
    schedule: mkVerified({ status: 'open', hours: '08:30–18:30', note: '最終入館 17:30' }, {
      '2027-01-01': { status: 'open', hours: '08:30–18:30', note: '元旦無休・海豚秀照常' },
      '2027-01-04': { status: 'special', hours: '08:30–18:30', note: '海豚劇場 1/4–9 維護停演' },
      '2027-01-05': { status: 'special', hours: '08:30–18:30', note: '海豚劇場維護停演' },
    }),
  },
  'okinawa-shurijo': {
    officialUrl: 'https://oki-park.jp/shurijo/events/detail/11583',
    verificationNote:
      '已驗證（oki-park.jp 2026–2027 官方公告）：冬季收費區 08:30–18:00、免費區 08:00–18:30，1/1–1/3 舉辦「新春の宴」；正殿內部須指定時段預約，付費園區無須預約',
    schedule: mkVerified({ status: 'open', hours: '08:30–18:00' }, {
      '2027-01-01': { status: 'special', hours: '08:30–18:00', note: '10:00 朝拜御規式・正殿內部須預約' },
      '2027-01-02': { status: 'special', hours: '08:30–18:00', note: '10:00 朝拜御規式・正殿內部須預約' },
      '2027-01-03': { status: 'special', hours: '08:30–18:00', note: '國王儀式 10:00／11:00／12:00・正殿內部須預約' },
    }),
  },
  'oka-makishi-market': {
    verificationNote:
      '已驗證（city.naha.okinawa.jp 官方公告）：12 月原則無休，1/1–1/3 正月全區休市，1/4 恢復營業',
    highlightTag: '12 月無休・1/1–1/3 正月休市',
    schedule: mkVerified({ status: 'open', hours: '08:00–22:00', note: '2F 食堂 L.O. 20:00' }, {
      '2027-01-01': { status: 'closed', hours: '正月休市' },
      '2027-01-02': { status: 'closed', hours: '正月休市' },
      '2027-01-03': { status: 'closed', hours: '正月休市' },
      '2027-01-04': { status: 'open', hours: '08:00–22:00', note: '恢復開市' },
    }),
  },

  // ======================== 仙台 SENDAI (4 core) ========================
  'sendai-mitsukoshi': {
    verificationNote:
      '已驗證（mistore.jp 2026–2027 官方公告）：12/31 B1 09:00–18:00／上層 10:00–16:00、1/1 休館、1/2 全館 08:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00', note: 'B1 食品至 19:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–16:00', note: 'B1 食品 09:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '08:00–18:00', note: '仙台初売り 08:00 開' },
    }),
  },
  'sendai-spal-parco': {
    verificationNote:
      '已驗證（jreast.co.jp / parco.jp 2026–2027 公開資料）：12/31 18:00、1/1 原則休館、1/2 08:00 仙台初売り開戰',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '原則休館', note: '個別車站店鋪依公告' },
      '2027-01-02': { status: 'hatsuuri', hours: '08:00–19:30', note: '08:00 仙台初売り' },
    }),
  },
  'sendai-fujisaki': {
    verificationNote:
      '已驗證（fujisaki.co.jp 2026–2027 公開資料）：1/1 休館、1/2 09:00–18:00 展開仙台初売り（部分精品另設休業）',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': UV('大晦日各館縮時見官網'),
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–18:00', note: '仙台初売り' },
    }),
  },
  'sdj-mitsui-outlet-port': {
    verificationNote:
      '已驗證（mitsui-shopping-park.com 2026–2027 官方公告）：12/31 10:00–18:00、1/1 全館休館、1/2 商店 08:00–20:00、1/3 09:00–20:00',
    highlightTag: '注意：1/1 全館休館・1/2 08:00 提早初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '餐飲 10:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '08:00–20:00', note: '餐飲 09:00–20:00・仙台初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00' },
    }),
  },

  // ======================== 廣島 HIROSHIMA (2 core) ========================
  'hiroshima-fukuya': {
    verificationNote:
      '已驗證（fukuya-dept.co.jp 2026–2027 公開資料）：12/31 18:00 閉館、1/1 休館、1/2 09:30 起展開初売り（廣島站前店 09:30–19:00）',
    schedule: mkVerified({ status: 'open', hours: '10:30–19:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:30–19:00', note: '新春初売り' },
    }),
  },
  'hiroshima-mitsukoshi-sogo': {
    verificationNote:
      '已驗證（mistore.jp / sogo-seibu.jp 2026–2027 官方資料）：12/31 至 18:00、1/1 全館休館、1/2 09:00 起初売り（三越至 18:00）',
    schedule: mkVerified({ status: 'open', hours: '10:30–19:30' }, {
      '2026-12-31': { status: 'short', hours: '09:30–18:00', note: 'SOGO 為 10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–18:00', note: '提早開門初売り' },
    }),
  },

  // ======================== 高松 TAKAMATSU (2 core) ========================
  'takamatsu-mitsukoshi': {
    verificationNote:
      '已驗證（mistore.jp 2026–2027 官方公告）：12/31 10:00–18:00（部分上層至 17:00）、1/1 休館、1/2 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '部分樓層至 17:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '新春祭初売り' },
    }),
  },
  'takamatsu-ritsurin': {
    verificationNote:
      '已驗證（my-kagawa.jp 香川縣官方觀光資訊）：全年無休，冬期 07:00–17:00，元旦 1/1 全日免費入園',
    schedule: mkVerified({ status: 'open', hours: '07:00–17:00' }, {
      '2027-01-01': { status: 'special', hours: '07:00–17:00', note: '元旦全日免費入園' },
    }),
  },

  // ======================== 小松・金澤 KOMATSU / KANAZAWA (5 core) ========================
  'komatsu-kenrokuen': {
    verificationNote:
      '已驗證（kanazawa-kankoukyoukai.or.jp 2026–2027 公告）：12/31–1/3 免費開園（08:00–17:00）；12/31 至 1/1 08:00 終夜開園（官方註明：僅園路照明、無裝飾點燈；櫻岡口及上坂口封閉）',
    highlightTag: '12/31–1/3 免費開園＋除夕終夜開園（無夜間點燈）',
    insiderTip:
      '除夕終夜僅園路照明；想賞燈請改到金澤城公園（日落至 21:00）。請留意腳步與積雪。',
    schedule: mkVerified({ status: 'open', hours: '08:00–17:00' }, {
      '2026-12-31': { status: 'special', hours: '08:00–通宵免費開園', note: '終夜開園・僅園路照明・無裝飾點燈' },
      '2027-01-01': { status: 'special', hours: '00:00–17:00 免費', note: '四日免費開園' },
      '2027-01-02': { status: 'special', hours: '08:00–17:00 免費' },
      '2027-01-03': { status: 'special', hours: '08:00–17:00 免費' },
    }),
  },
  'komatsu-forus': {
    verificationNote:
      '已驗證（forus.co.jp 2026–2027 官方公告）：12/31 物販 10:00–18:00／餐飲 11:00–19:00；1/1 無休營業（物販 10:00–19:00／餐飲 11:00–20:00）',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '6F 餐飲 11:00–19:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–19:00', note: '元旦無休・餐飲至 20:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'komatsu-21museum': {
    verificationNote:
      '已驗證（kanazawa21.jp 2026–2027 官方公告）：12/28–1/1 全館休館（含交流區），1/2 重開（註：2027/05/06 起將長期休館 11 個月）',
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
    verificationNote:
      '已驗證（shinkomatsu-aeonmall.com 2026–2027 官方公告）：12/31 專賣店 10:00–20:00、1/1 09:00–21:00 無休初売り（1F 超市 08:00–23:00）',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–20:00', note: '1F 超市 08:00–23:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–21:00', note: '元旦 09:00 提早初売り' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00' },
    }),
  },
  'komatsu-daiwa-hyakubangai': {
    verificationNote:
      '已驗證（kanazawa-kankoukyoukai.or.jp 2026–2027 公告）：香林坊大和與金澤百番街 1/1 休館（站內超商等部分除外），1/2 啟動初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '車站部分伴手禮與超商開' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–19:00', note: '百番街 anto 08:30 開' },
    }),
  },

  // ======================== 熊本 KUMAMOTO (3 core) ========================
  'kumamoto-sakuramachi': {
    verificationNote:
      '已驗證（sakuramachi-kumamoto.jp 2026–2027 官方公告）：年末年始原則照常營業（個別專櫃與服務櫃台時段微調）',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '時短營業（見官網）' },
      '2027-01-01': { status: 'hatsuuri', hours: '元旦照常營業', note: '部分專櫃時間微調' },
    }),
  },
  'kumamoto-tsuruya': {
    verificationNote:
      '已驗證（tsuruya-dept.co.jp 2026–2027 公開資料）：12/31 縮短營業（食品 09:30 開）、1/1 全館店休、1/2 起初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '食品區 09:30 開' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–19:00', note: '新春初売り' },
    }),
  },
  'kmj-amu-plaza-kumamoto': {
    verificationNote:
      '已驗證（jrkumamotocity.com 2026–2027 官方公告）：12/31 18:00 閉館、1/1 本體休館（鄰接肥後よかモン市場部分營業）、1/2 初売り',
    highlightTag: '1/1 本體休館（肥後市場部分營業）・1/2 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '本體全館休館', note: '肥後よかモン市場部分營業' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '新春初売り' },
    }),
  },

  // ======================== 鹿兒島 KAGOSHIMA (2 core) ========================
  'kagoshima-amu': {
    officialUrl: 'https://www.jrkagoshimacity.com/newsevent/detail/?cd=002442',
    verificationNote:
      '已驗證（jrkagoshimacity.com 2026–2027 官方公告）：2026/12/31 18:00 閉館、2027/01/01 主館休館、1/2 起初売り',
    highlightTag: '更正確認：2027/01/01 主館休館・1/2 初売り',
    insiderTip:
      '2026–2027 官方已公告 12/31 18:00 閉館且 2027/01/01 為主館休館日，元旦切勿白跑，改於 1/2 參加初売り，餐廳請查各店時間。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '主館休館', note: '2027 元旦主館休館；部分店舖時段另計' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り＆福袋開跑' },
    }),
  },
  'kagoshima-yamakataya': {
    verificationNote:
      '已驗證（yamakataya.co.jp / kagoshimaniax.com 2026–2027 公開資料）：12/31 18:00 閉館、1/1 店休、1/2 09:30 紅花太鼓揭幕並 10:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–19:00', note: '09:30 紅花太鼓揭幕' },
    }),
  },

  // ======================== 大分 OITA (4 core) ========================
  'oita-tokiwa-opa': {
    verificationNote:
      '已驗證（tokiwa-dept.co.jp 2026–2027 官方公告）：12/31 09:30–18:00、1/1 店休、1/2 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '09:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り開跑' },
    }),
  },
  'oita-wasada-parkplace': {
    verificationNote:
      '已驗證（shop-parkplace.com / log-oita.com 2026–2027 公開資料）：12/31 18:00 閉館、1/1 元旦照常開門（09:00 起）初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–18:00', note: '元旦照常初売り（部分至 21:00）' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'oit-amu-plaza-oita': {
    verificationNote:
      '已驗證（jroitacity.jp 2026–2027 官方資訊）：年末年始原則無休營業（物販 10:00–20:00、餐廳 11:00–22:00，個別專櫃依公告）',
    highlightTag: 'JR 大分站直結・年末年始原則無休營業',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '餐廳 11:00–22:00' }, {
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–20:00', note: '元旦照常營業（部分專櫃異動）' },
    }),
  },
  'oita-beppu-hells': {
    verificationNote:
      '已驗證（beppu-jigoku.com 官方公告）：七大地獄全年無休 08:00–17:00，元旦正常開放',
    schedule: mkVerified({ status: 'open', hours: '08:00–17:00' }, {
      '2027-01-01': { status: 'open', hours: '08:00–17:00', note: '元旦全年無休' },
    }),
  },
}

/**
 * STRICT 2026–2027 VERIFIED WHITELIST REGISTRY (All 13 Cities Merged)
 * Every entry is backed by explicit 2026–2027 (令和 8 年末至令和 9 年始) JA/ZH/EN official or public verification.
 * Any venue NOT present here is strictly sanitized to "未能驗證" across all 8 days.
 */
export const VERIFIED_2026_REGISTRY: Record<string, VerifiedVenueRecord> = {
  ...BASE_TEN_CITIES_VERIFIED,
  ...FUKUOKA_VERIFIED,
  ...TOKYO_VERIFIED,
  ...OSAKA_VERIFIED,
  ...SAPPORO_NAGOYA_VERIFIED,
  ...OKINAWA_SENDAI_HIROSHIMA_VERIFIED,
  ...REGIONAL_WEST_SOUTH_VERIFIED,
}
