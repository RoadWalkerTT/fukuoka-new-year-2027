import { mkVerified, UV, type VerifiedVenueRecord } from './types'

/**
 * 2026–2027 (令和 8 年末至令和 9 年始) 官方驗證資料庫：沖繩 / 仙台 / 廣島
 * 核對基準日：2026-12-15
 * 星期校驗基準：2026/12/29(火), 12/30(水), 12/31(木), 2027/01/01(金), 01/02(土), 01/03(日), 01/04(月), 01/05(火)
 */
export const OKINAWA_SENDAI_HIROSHIMA_VERIFIED: Record<string, VerifiedVenueRecord> = {
  // ======================== 沖繩 OKINAWA (16 newly verified) ========================
  'okinawa-aeon-rycom': {
    verificationNote:
      '已驗證（aeonmall.jp 2026–2027 官方公告）：12/31(木) 專賣店 10:00–21:00／餐廳 11:00–22:00；1/1(金) 專賣店 09:00–22:00／餐廳 10:00–23:00；12/30 前與 1/2(土) 起恢復通常營業',
    highlightTag: '元旦 09:00 提早初売り・12/31 營業至 21:00',
    floorNotes:
      '12/31 AEON STYLE 2F 08:00–23:00、3–4F 09:00–22:00；1/1 AEON STYLE 2F 08:00–23:00、3–4F 08:00–22:00；電影院與部分專櫃時段依官網為準。',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:00', note: '餐廳 11:00–23:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–21:00', note: '餐廳街 11:00–22:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–22:00', note: '元旦提早 1 小時初売り・餐廳 10:00–23:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–22:00', note: '恢復通常營業時段' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–22:00' },
    }),
  },
  'okinawa-ryubo': {
    verificationNote:
      '已驗證（ryubo.jp 2026–2027 官方行事曆）：12/31(木) 全館 19:00 閉館、1/1(金) 店休日、1/2(土) 09:30 正面入口開門至 19:30 展開初売り',
    highlightTag: '1/1 全館休館・1/2 09:30 初売り',
    floorNotes: '通常 B1F–2F 10:00–20:30、3F–8F 10:00–20:00；個別餐飲與專櫃於年末年始可能有異動。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: 'B1F–2F 至 20:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '全館 19:00 閉館' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '元旦店休日' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:30–19:30', note: '正面入口 09:30 開門初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: 'B1F–2F 至 20:30' },
    }),
  },
  'oka-sana-main-place': {
    verificationNote:
      '已驗證（san-a.co.jp 2026–2027 官方公告）：San-A 全店 12/31(木) 與 1/1(金) 皆無休營業並統一於 22:00 閉館（部分專櫃、餐廳與影城時段另行公告）',
    highlightTag: '跨年元旦無休・12/31 與 1/1 營業至 22:00',
    floorNotes: '通常衣料與專櫃 09:00–22:00、食品館 09:00–23:00；12/31 與 1/1 食品館亦提早至 22:00 結束。',
    schedule: mkVerified({ status: 'open', hours: '09:00–22:00', note: '食品館至 23:00' }, {
      '2026-12-31': { status: 'short', hours: '09:00–22:00', note: '食品館提早至 22:00 閉館' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–22:00', note: '元旦無休營業至 22:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–22:00', note: '食品館至 23:00' },
    }),
  },
  'oka-prefectural-museum': {
    verificationNote:
      '已驗證（okimu.jp 與 okinawastory.jp 2026–2027 官方公告）：2026/12/28(月) 至 2027/01/04(月) 連續休館（含 12/29–1/3 年末年始休館與前後週一定休），1/5(火) 恢復開館',
    highlightTag: '地雷警告：12/28–1/4 連休 8 日，1/5 始開館',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-04': { status: 'closed', hours: '週一休館日', note: '銜接年末年始休館連休至 1/4' },
      '2027-01-05': { status: 'open', hours: '09:00–18:00', note: '新年開館首日・最終入館 17:30' },
    }),
  },
  'oka-shikinaen': {
    verificationNote:
      '已驗證（city.naha.okinawa.jp 那霸市官方設施規定）：12/29–1/3 為年末年始休園日；通常每週三公休，1/4(月) 與 1/5(火) 適用冬期 09:00–17:30（最終入園 17:00）',
    highlightTag: '12/29–1/3 年末年始休園・1/4 起開園',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休園' }, {
      '2027-01-04': { status: 'open', hours: '09:00–17:30', note: '新年開園・最終入園 17:00' },
      '2027-01-05': { status: 'open', hours: '09:00–17:30', note: '最終入園 17:00' },
    }),
  },
  'oka-gokoku-shrine': {
    verificationNote:
      '已驗證（rurubu.jp 與 jalan.net 2027 初詣資訊）：1/1–1/3 終日 24 小時開放參拜、2027/01/01 06:30 歲旦祭、12/31–1/15 境內提燈點燈（授與所確切時刻依 okinawa-gokoku.jp 公告）',
    highlightTag: '1/1–1/3 24 小時初詣開放・06:30 歲旦祭',
    insiderTip: '三日初詣人潮極大且周邊停車場壅塞，建議搭乘單軌電車至奧武山公園站或壺川站步行 5 分鐘。',
    schedule: mkVerified(UV('當日授與所確切時刻尚未公布，請核對官網'), {
      '2026-12-31': { status: 'special', hours: '終日開放參拜', note: '12/31 起提燈點燈・授與所時刻見官網' },
      '2027-01-01': { status: 'special', hours: '24 小時開放', note: '06:30 歲旦祭・授與所時刻見官網' },
      '2027-01-02': { status: 'special', hours: '24 小時開放', note: '初詣人潮高峰' },
      '2027-01-03': { status: 'special', hours: '24 小時開放', note: '初詣三日最終日' },
    }),
  },
  'oka-okinawa-world': {
    verificationNote:
      '已驗證（gyokusendo.co.jp 與 okinawastory.jp 官方資訊）：全年無休，12/31 與元旦三日照常營業 09:00–17:30（最終入場受理 16:00）',
    highlightTag: '全年無休・跨年元旦照常營業（最終入園 16:00）',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:30', note: '最終入場受理 16:00' }, {
      '2027-01-01': { status: 'open', hours: '09:00–17:30', note: '元旦照常營業・最終受理 16:00' },
    }),
  },
  'oka-sefa-utaki': {
    verificationNote:
      '已驗證（city.nanjo.okinawa.jp 與 sefa.okinawa 2026–2027 官方公告）：保存修理工事自 2026/11/02(月) 至 2027/01/05(火) 實施立入限制，僅開放至御門口與久高島遙拜所（無法進入三庫理），期間免費入場且無年末年始休業',
    highlightTag: '重大變動：2026/11/02–2027/01/05 局部封閉但免費入場',
    insiderTip:
      '跨年期間正逢排水路保存修理工事，御門口以內（含大庫理與三庫理）禁止進入，但免門票可看久高島遙拜所；冬期 09:00–17:30（最終入場 17:00）。',
    schedule: mkVerified(
      { status: 'special', hours: '09:00–17:30', note: '工事局部管制（僅至御門口）・免費入場' },
      {},
    ),
  },
  'oka-murasaki-mura': {
    verificationNote:
      '已驗證（jaf.or.jp 與 lantan.ryukyu 2026–2027 活動公告）：琉球燈籠祭 2026–2027（2026/12/01–2027/03/31）年末年始無休，每晚 17:30–22:00 點燈（最終入場 21:30；日間個別體驗工房依現場公告）',
    highlightTag: '琉球燈籠祭 2026–2027 每日無休 17:30–22:00',
    schedule: mkVerified(
      { status: 'special', hours: '夜間 17:30–22:00', note: '琉球燈籠祭無休・最終入場 21:30（日間依各工房）' },
      {},
    ),
  },
  'oka-manzamo': {
    verificationNote:
      '已驗證（manzamo.jp 與 okinawastory.jp 官方資訊）：全年無休（惡劣天候除外），11 月至 2 月冬期開放 08:00–19:00（遊步道觀覽至日落，觀覽費 100 日圓）',
    highlightTag: '全年無休・冬期 08:00–19:00',
    schedule: mkVerified({ status: 'open', hours: '08:00–19:00', note: '遊步道至日落・觀覽費 100 日圓' }, {}),
  },
  'oka-southeast-botanical': {
    verificationNote:
      '已驗證（southeast-botanical.jp、rts21.co.jp 與 churatoku.net 2026–2027 公告）：南國燈飾 2026–2027 每日 09:30–22:00（17:00 點燈、最終入園 21:30）；2026/12/19–2027/01/03 為特別夜期間，僅售 1DAY 通票 2,850 日圓（停售單獨夜票）',
    highlightTag: '12/19–1/3 特別夜 1DAY 票制（2,850 日圓）・每日至 22:00',
    insiderTip: '12/19 至 1/3 停售 17:00 後單獨夜間入園券，無論日夜入園皆須購買 1DAY 通票；園內餐廳 PEACE 常規週二、三公休。',
    schedule: mkVerified({ status: 'open', hours: '09:30–22:00', note: '17:00 點燈・最終入園 21:30' }, {
      '2026-12-29': { status: 'special', hours: '09:30–22:00', note: '特別夜期間・一律 1DAY 通票 2,850 日圓' },
      '2026-12-30': { status: 'special', hours: '09:30–22:00', note: '特別夜期間・一律 1DAY 通票 2,850 日圓' },
      '2026-12-31': { status: 'special', hours: '09:30–22:00', note: '特別夜期間・一律 1DAY 通票 2,850 日圓' },
      '2027-01-01': { status: 'special', hours: '09:30–22:00', note: '元旦無休・特別夜 1DAY 通票制' },
      '2027-01-02': { status: 'special', hours: '09:30–22:00', note: '特別夜 1DAY 通票制' },
      '2027-01-03': { status: 'special', hours: '09:30–22:00', note: '特別夜最終日・1/4 起恢復夜票' },
    }),
  },
  'oka-nago-pineapple': {
    verificationNote:
      '已驗證（nagopine.com 官方資訊）：全年無休（惡劣天候除外），跨年與元旦照常營業 10:00–18:00（最終入園受理 17:30）',
    highlightTag: '全年無休・10:00–18:00（最終入園 17:30）',
    schedule: mkVerified({ status: 'open', hours: '10:00–18:00', note: '最終入園 17:30' }, {}),
  },
  'oka-orion-happy-park': {
    verificationNote:
      '已驗證（watabi.org 2026–2027 休業彙整）：2026/12/28(月) 至 2027/01/04(月) 全館休業（含工廠見學、餐廳與賣店），2027/01/05(火) 起恢復營業（見學須事前預約）',
    highlightTag: '地雷警告：12/28–1/4 全館休業，1/5 復業',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館', note: '工廠見學、餐廳與商店全休' }, {
      '2027-01-05': { status: 'open', hours: '恢復營業（須預約）', note: '新年首開・見學場次依官網預約頁' },
    }),
  },
  'oka-kouri-ocean-tower': {
    verificationNote:
      '已驗證（kouri-oceantower.com 官方資訊）：全年無休（強烈颱風等惡劣天候除外），10:00–18:00（最終入園 17:30；餐廳 11:00–18:00、正餐 L.O. 17:00）',
    highlightTag: '全年無休・10:00–18:00',
    schedule: mkVerified({ status: 'open', hours: '10:00–18:00', note: '最終入園 17:30' }, {}),
  },
  'oka-tropical-dream': {
    verificationNote:
      '已驗證（oki-park.jp 2026–2027 官方公告）：2026/07/01–2027/03/31 實施每週三部分設施休館試行，故 2026/12/30(水) 休館；其餘跨年日期配合冬季特別活動照常開館 08:30–17:30（最終入館 17:00）',
    highlightTag: '重要陷阱：2026/12/30(水) 週三試行休館！其餘跨年無休',
    insiderTip: '2026/12/30 適逢海洋博公園老舊設施點檢試行週三休館日，熱帶夢想中心閉館；元旦 1/1 則正常開館。',
    schedule: mkVerified({ status: 'open', hours: '08:30–17:30', note: '最終入館 17:00・冬季特別活動期' }, {
      '2026-12-30': { status: 'closed', hours: '週三試行休館日', note: '2026/07–2027/03 週三部分閉館試行' },
      '2027-01-01': { status: 'open', hours: '08:30–17:30', note: '元旦照常開館' },
    }),
  },
  'oka-nakijin-castle': {
    verificationNote:
      '已驗證（nakijinjoseki-osi.jp 與 nakijinson.jp 令和 8–9 年官方公告）：城跡本體與交流中心年中無休 08:00–18:00（最終入場 17:30；第 1 停車場施工封閉）；隣接今歸仁村歷史文化中心 2026/12/28(月)–2027/01/04(月) 休館',
    highlightTag: '城跡無休・但歷史文化中心 12/28–1/4 休館',
    insiderTip: '城跡本體全年開放（大人 1,000 日圓），惟第 1 停車場因工程封閉須改停第 2–4 停車場，且鄰接歷史文化中心休至 1/4。',
    schedule: mkVerified({ status: 'special', hours: '08:00–18:00', note: '城跡無休（最終入場 17:30）；文化中心休館' }, {
      '2027-01-05': { status: 'open', hours: '08:00–18:00', note: '歷史文化中心恢復開館' },
    }),
  },

  // ======================== 仙台 SENDAI (18 newly verified) ========================
  'sendai-matsushima': {
    verificationNote:
      '已驗證（miyagi-kankou.or.jp 與 zuiganji.or.jp 2026–2027 官方公告）：瑞巖寺冬期日間 08:30–15:30（最終受理 15:00），12/31(木) 21:00 至 1/1(金) 04:00 舉行除夜之鐘與火鈴呪法，1/1–1/3 修正會',
    highlightTag: '12/31 21:00–04:00 除夜之鐘與火鈴呪法・冬期 15:30 閉門',
    schedule: mkVerified({ status: 'open', hours: '08:30–15:30', note: '最終受理 15:00・大人 1,000 日圓' }, {
      '2026-12-31': { status: 'special', hours: '08:30–15:30 / 21:00 起敲鐘', note: '21:00–翌 04:00 除夜之鐘與火鈴呪法免費參拜' },
      '2027-01-01': { status: 'special', hours: '00:00–04:00 / 08:30–15:30', note: '修正會初詣（日間最終受理 15:00）' },
      '2027-01-02': { status: 'special', hours: '08:30–15:30', note: '修正會期間' },
      '2027-01-03': { status: 'special', hours: '08:30–15:30', note: '修正會最終日' },
    }),
  },
  'sdj-parco-2': {
    verificationNote:
      '已驗證（sendai.parco.jp、akomeya.jp、vegalta.co.jp 與 entamerush.jp 2026–2027 公告）：12/31(木) 10:00–18:00、1/1(金) 全館休館（TOHO 影城等個別設施除外）、1/2(土) 08:00–19:00 展開仙台初売り與 PARCO GRAND BAZAR',
    highlightTag: '1/1 休館・1/2 08:00 仙台初売り＋GRAND BAZAR',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '部分餐飲營業至 23:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '大晦日縮短營業' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: 'TOHO 影城等部分設施依個別公告' },
      '2027-01-02': { status: 'hatsuuri', hours: '08:00–19:00', note: '08:00 仙台初売り＋GRAND BAZAR（至 1/11）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'sdj-aer': {
    verificationNote:
      '已驗證（sendai-aer.jp、honto.jp 丸善與 office-vender.com 2026–2027 官方公告）：商業區 12/31(木) 與 1/1(金) 連休兩日（含 31F 展望露台元旦閉鎖），1/2(土) 09:00–20:00 初売り（丸善與文具之杜 09:00–19:00）',
    highlightTag: '重大注意：12/31 與 1/1 連休兩日・1/2 09:00 初売り',
    insiderTip: '不同於多數車站商場 12/31 仍縮時營業，AER 商業區（含丸善與文具之杜）於 12/31 即全館休館，切勿撲空。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '31F 展望露台 10:00–20:00' }, {
      '2026-12-31': { status: 'closed', hours: '商業區全館休館', note: '丸善與文具之杜等休業' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '含 31F 展望露台閉鎖' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–20:00', note: '仙台初売り（丸善至 19:00）' },
      '2027-01-03': { status: 'open', hours: '10:00–20:00', note: '恢復通常營業' },
    }),
  },
  'sdj-asaichi': {
    verificationNote:
      '已驗證（sendaiasaichi.com 2026–2027 官方休業行事曆）：12/21–12/31 年末無休營業，2027/01/01(金) 至 01/04(月) 全市場休市 4 日，1/5(火) 啟動仙台朝市新春初売り',
    highlightTag: '地雷警告：1/1–1/4 連休 4 日・1/5 始開市初売り',
    insiderTip: '仙台百貨雖於 1/2 開戰初売り，但仙台朝市固定休至 1/4，僅個別自營餐廳可能零星開店，安排覓食務必避開 1/1–1/4。',
    schedule: mkVerified({ status: 'open', hours: '08:00–17:00', note: '依各店鋪售完為止' }, {
      '2026-12-31': { status: 'short', hours: '08:00–售完收攤', note: '年末最終營業日・午後陸續收攤' },
      '2027-01-01': { status: 'closed', hours: '市場休市' },
      '2027-01-02': { status: 'closed', hours: '市場休市' },
      '2027-01-03': { status: 'closed', hours: '市場休市' },
      '2027-01-04': { status: 'closed', hours: '市場休市', note: '明日 1/5 開市' },
      '2027-01-05': { status: 'hatsuuri', hours: '08:00–17:00', note: '仙台朝市新春初売り開市' },
    }),
  },
  'sdj-zuihoden': {
    verificationNote:
      '已驗證（zuihoden.com 2026–2027 官方公告）：12/30(水) 通常開館、12/31(木) 終日閉館、1/1(金) 08:30–16:20 僅瑞鳳殿區免費公開（感仙殿、善應殿、賣店與資料館閉鎖）、1/2(土) 起恢復冬期通常 09:00–16:20',
    highlightTag: '12/31 休館・1/1 08:30 起瑞鳳殿區免費公開',
    schedule: mkVerified({ status: 'open', hours: '09:00–16:20', note: '最終入館 16:00' }, {
      '2026-12-31': { status: 'closed', hours: '終日休館' },
      '2027-01-01': { status: 'special', hours: '08:30–16:20', note: '僅瑞鳳殿區免費公開；資料館與賣店休' },
      '2027-01-02': { status: 'open', hours: '09:00–16:20', note: '恢復冬期通常開館（最終入館 16:00）' },
    }),
  },
  'sdj-city-museum': {
    verificationNote:
      '已驗證（city.sendai.jp 2026–2027 官方公告）：2026/12/28(月) 至 2027/01/04(月) 全館休館，2027/01/05(火) 起恢復開館 09:00–16:45（最終入館 16:15）',
    highlightTag: '12/28–1/4 連休 8 日・1/5 始恢復開館',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-05': { status: 'open', hours: '09:00–16:45', note: '新年開館首日・最終入館 16:15' },
    }),
  },
  'sdj-miyagi-art': {
    verificationNote:
      '已驗證（pref.miyagi.jp 2026–2027 官方行事曆）：2026/06/20 翻新重新開館，但 2026/12/26(土) 至 2027/01/06(水) 為維護暨年末年始全館休館期',
    highlightTag: '全期休館：2026/12/26–2027/01/06 維護暨年末年始閉館',
    schedule: mkVerified({ status: 'closed', hours: '維護暨年末年始休館', note: '休館至 2027/01/06(水)' }, {}),
  },
  'sdj-izumi-premium-outlets': {
    verificationNote:
      '已驗證（premiumoutlets.co.jp 2026–2027 官方公告）：全國唯一元旦 1/1(金) 休館之 Premium Outlets 分館，2027/01/02(土)–01/03(日) 舉辦 New Year Sale（12/31 與 1/2 確切時刻待官網更新）',
    highlightTag: '全國唯一元旦休館・1/2–1/3 New Year Sale',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': UV('12/31 縮短營業或休館確切時刻尚未公布，請核對官網'),
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '全國唯一元旦休館分館' },
      '2027-01-02': { status: 'hatsuuri', hours: 'New Year Sale 首日', note: '開門時刻依官網最新公告（往年 09:00）' },
      '2027-01-03': { status: 'hatsuuri', hours: 'New Year Sale', note: '確切時刻見官網' },
    }),
  },
  'sdj-aeon-shinrifu': {
    verificationNote:
      '已驗證（aeonmall.jp 2026–2027 官方公告）：12/31(木) 專賣店與美食街 10:00–19:00（餐廳 11:00–19:00、ザ・ビッグ 08:00–20:00）；1/1(金) 專賣店、美食街與直營賣場 08:00–21:00（餐廳 10:00–21:00）',
    highlightTag: '元旦 08:00 無休初売り・12/31 19:00 閉館',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '餐廳 11:00–19:00・超市 08:00–20:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '08:00–21:00', note: '元旦 08:00 提早初売り・餐廳 10:00–21:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00' },
    }),
  },
  'sdj-aeon-natori': {
    verificationNote:
      '已驗證（aeonmall.jp 2026–2027 官方公告）：12/31(木) 專賣店 10:00–19:00（餐廳 11:00–19:00、AEON STYLE 食品 08:00–21:00）；1/1(金) 專賣店 08:00–21:00（餐廳 09:00–21:00、直營全層 07:00–21:00）；1/2(土) 起恢復通常營業',
    highlightTag: '仙台機場線直結・元旦 08:00 初売り（超市 07:00）',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '餐廳 11:00–19:00・1F 食品 08:00–21:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '08:00–21:00', note: '元旦 08:00 初売り・餐廳 09:00–21:00' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: '恢復通常營業（初売り至 1/4）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00' },
      '2027-01-04': { status: 'hatsuuri', hours: '10:00–21:00', note: '初売り最終日' },
    }),
  },
  'sdj-yagiyama-zoo': {
    verificationNote:
      '已驗證（city.sendai.jp 2026–2027 官方公告）：12/28(月)–1/1(金) 與 1/4(月) 休園；2027/01/02(土)–01/03(日) 舉辦「正月開園」10:00–16:00（最終入園 15:00）；1/5(火) 恢復通常開園 09:00–16:00',
    highlightTag: '12/28–1/1 與 1/4 休園・僅 1/2–1/3 正月特別開園',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休園' }, {
      '2027-01-02': { status: 'special', hours: '10:00–16:00', note: '正月特別開園・最終入園 15:00' },
      '2027-01-03': { status: 'special', hours: '10:00–16:00', note: '正月特別開園・最終入園 15:00' },
      '2027-01-04': { status: 'closed', hours: '年末年始休園' },
      '2027-01-05': { status: 'open', hours: '09:00–16:00', note: '恢復通常冬期開園・最終入園 15:00' },
    }),
  },
  'sdj-toshogu': {
    verificationNote:
      '已驗證（s-toshogu.jp 令和 9 年未年初詣官方公告）：授與所 1/1 00:00–21:00、1/2 07:30–20:00、1/3 07:30–19:00、1/4–5 08:30–17:30（1/1–3 官網實況直播；12/25 起至 1/15 御朱印僅提供書置）',
    highlightTag: '1/1 00:00 起開門初詣・1/4–5 暫停個人祈禱',
    insiderTip: '1/4–1/5 個人祈禱停收（僅公司團體預約）；御朱印直書須至 1/16 起才恢復，正月期間僅提供未年限定書置紙。',
    schedule: mkVerified(UV('12/29–31 授與所確切時刻尚未公布，請核對官網'), {
      '2027-01-01': { status: 'special', hours: '授與所 00:00–21:00', note: '祈禱 00:00–03:00、08:30–17:30' },
      '2027-01-02': { status: 'special', hours: '授與所 07:30–20:00', note: '祈禱 08:00–16:30' },
      '2027-01-03': { status: 'special', hours: '授與所 07:30–19:00', note: '祈禱 08:00–16:30' },
      '2027-01-04': { status: 'open', hours: '授與所 08:30–17:30', note: '僅公司團體祈禱（無個人祈禱）' },
      '2027-01-05': { status: 'open', hours: '授與所 08:30–17:30', note: '僅公司團體祈禱' },
    }),
  },
  'sdj-gokoku-shrine': {
    verificationNote:
      '已驗證（gokokujinja.org 令和 9 年 2027 初詣官方公告）：12/31 授與所 09:00–16:00；1/1–1/3 開門 00:00–18:00（授與所 1/1 00:00–18:00、1/2–3 08:00–18:00）；1/4 起恢復通常 07:00–16:30',
    highlightTag: '仙台城跡內・1/1 00:00–18:00 跨年初詣',
    schedule: mkVerified({ status: 'open', hours: '07:00–16:30', note: '授與所 09:00–16:30' }, {
      '2026-12-31': { status: 'special', hours: '07:00–16:30 / 深夜預備', note: '授與所 09:00–16:00・元旦 00:00 開門' },
      '2027-01-01': { status: 'special', hours: '00:00–18:00', note: '授與所 00:00–18:00・09:00 歲旦祭' },
      '2027-01-02': { status: 'special', hours: '00:00–18:00', note: '授與所 08:00–18:00' },
      '2027-01-03': { status: 'special', hours: '00:00–18:00', note: '授與所 08:00–18:00・09:00 元始祭' },
    }),
  },
  'sdj-takekoma-shrine': {
    verificationNote:
      '已驗證（takekomajinja.jp 令和 9 年 2027 初詣官方公告）：12/31 22:00 至 1/1 18:00 周邊交通管制，新春初祈禱 1/1 00:00–17:30、1/2–3 08:00–17:00、1/4–5 08:30–16:00（御朱印僅書置）',
    highlightTag: '日本三稻荷・元旦 00:00 起初祈禱與周邊交管',
    schedule: mkVerified(UV('12/29–30 社務所確切時刻尚未公布，請核對官網'), {
      '2026-12-31': { status: 'special', hours: '22:00 起周邊交管', note: '跨年初詣準備・確切授與時刻見官網' },
      '2027-01-01': { status: 'special', hours: '00:00–17:30 初祈禱', note: '交管至 18:00・御朱印僅書置' },
      '2027-01-02': { status: 'special', hours: '08:00–17:00 初祈禱', note: '每整點一場・御朱印僅書置' },
      '2027-01-03': { status: 'special', hours: '08:00–17:00 初祈禱', note: '每整點一場' },
      '2027-01-04': { status: 'open', hours: '08:30–16:00 祈禱受理' },
      '2027-01-05': { status: 'open', hours: '08:30–16:00 祈禱受理' },
    }),
  },
  'sdj-zao-fox-village': {
    verificationNote:
      '已驗證（zao-fox-village.com 2026–2027 官方資訊）：年末年始無休營業，包含常規公休日 2026/12/30(水) 亦照常開放；冬季 09:00–16:00（最終入場 15:30，僅收現金，暴風雪可能臨時縮時）',
    highlightTag: '12/30(水) 照常開園・跨年無休 09:00–16:00（僅收現金）',
    insiderTip: '冬季路面結冰須配備雪胎或防滑鏈，門票僅收日圓現金不設預售，且 15:30 即截止入場。',
    schedule: mkVerified({ status: 'open', hours: '09:00–16:00', note: '最終入場 15:30・僅收現金' }, {
      '2026-12-30': { status: 'special', hours: '09:00–16:00', note: '週三特別照常營業（最終入場 15:30）' },
      '2027-01-01': { status: 'open', hours: '09:00–16:00', note: '元旦無休・最終入場 15:30' },
    }),
  },
  'sdj-zao-ropeway': {
    verificationNote:
      '已驗證（zaoropeway.co.jp 與 visityamagata.jp 2026–2027 官方公告）：日間冬期山麓線 08:30–17:00／山頂線 08:45–16:45（上行末班 16:00）；2026–2027 樹冰點燈於 12/30–1/3 晚間 17:00–21:00 實施（上行末班 19:45，往復 4,600 日圓）',
    highlightTag: '12/30–1/3 夜間樹冰點燈 17:00–21:00（須另購夜票）',
    insiderTip: '樹冰點燈夜間班次須另購夜間往復票（大人 4,600 日圓），山頂體感常低於零下 10 度且強風易停駛，出發前務必確認官網運轉狀態。',
    schedule: mkVerified({ status: 'open', hours: '08:30–17:00', note: '山頂線 08:45–16:45（無夜間點燈）' }, {
      '2026-12-30': { status: 'special', hours: '08:30–17:00 / 17:00–21:00 點燈', note: '樹冰點燈上行末班 19:45' },
      '2026-12-31': { status: 'special', hours: '08:30–17:00 / 17:00–21:00 點燈', note: '樹冰點燈上行末班 19:45' },
      '2027-01-01': { status: 'special', hours: '08:30–17:00 / 17:00–21:00 點燈', note: '元旦夜間樹冰點燈' },
      '2027-01-02': { status: 'special', hours: '08:30–17:00 / 17:00–21:00 點燈', note: '樹冰點燈上行末班 19:45' },
      '2027-01-03': { status: 'special', hours: '08:30–17:00 / 17:00–21:00 點燈', note: '樹冰點燈上行末班 19:45' },
    }),
  },
  'sdj-ginzan-onsen': {
    verificationNote:
      '已驗證（尾花澤市銀山溫泉マイカー規制事務局 2026–2027 公告）：2026/12/19(土) 至 2027/03/07(日) 實施冬季自駕交通管制，日歸旅客須停大正浪漫館轉乘接駁巴士（09:00–18:00 每 20 分一班，末班回程 19:30，回程綁定 90 分鐘後班次，非住客夜間禁留）',
    highlightTag: '重大新制：12/19–3/7 嚴格交通管制＋預約制接駁巴士',
    insiderTip:
      '前一日 17:00 前線上預約接駁可享優惠票價（約 700–1,200 日圓），去程後回程自動綁定約 90 分鐘後班次；未住宿者傍晚後不可逗留溫泉街。',
    schedule: mkVerified(
      { status: 'special', hours: '日歸接駁 09:00–19:30', note: '嚴格自駕管制・建議前日 17:00 前預約接駁' },
      {},
    ),
  },
  'sdj-yamadera': {
    verificationNote:
      '已驗證（rissyakuji.jp 與 rurubu.jp 2026–2027 官方資訊）：冬期入山 08:30–15:00（16:00 閉門，入山費 500 日圓僅收現金）；12/31 夜間除夜之鐘與光之道，2027/01/01 00:00 開放初詣（00:30 初護摩供、10:00 修正會）',
    highlightTag: '元旦 00:00 開門初詣・冬期 15:00 截止入山',
    insiderTip: '通往奧之院的 1,015 階石階冬季結冰極滑，務必穿著防滑雪靴並備妥日圓現金（大雪時可能提前閉門）。',
    schedule: mkVerified({ status: 'open', hours: '08:30–15:00', note: '16:00 閉門・入山費 500 日圓僅現金' }, {
      '2026-12-31': { status: 'special', hours: '08:30–15:00 / 深夜除夜敲鐘', note: '夜間光之道與除夜之鐘' },
      '2027-01-01': { status: 'special', hours: '00:00 起初詣 / 08:30–15:00', note: '00:30 初護摩供、10:00 修正會' },
    }),
  },

  // ======================== 廣島 HIROSHIMA (28 newly verified) ========================
  'hiroshima-the-outlets': {
    verificationNote:
      '已驗證（aeon.com、iko-yo.net 與 wonder-hiroshima.jp 2026–2027 公告）：AEON Mall 廣島府中 12/31(木) 專賣店 10:00–20:00、1/1(金) 09:00–21:00、1/2(土) 恢復通常；THE OUTLETS 館內 Wonder Rink 12/31 至 18:00（OUTLETS 全館確切時刻待官網更新）',
    highlightTag: 'AEON 廣島府中元旦 09:00 初売り・12/31 縮時營業',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00', note: 'OUTLETS 通常 10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–20:00', note: 'AEON 府中至 20:00；OUTLETS 部分設施至 18:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–21:00', note: 'AEON 府中 09:00 初売り；OUTLETS 確切時刻見官網' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: 'AEON 府中恢復通常營業' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00' },
    }),
  },
  'hiroshima-peace-museum': {
    officialUrl: 'https://www.city.hiroshima.lg.jp/faq/atomicbomb-peace/1001613/1002380.html',
    verificationNote:
      '已驗證（hpmmuseum.jp 與 peace-tourism.com 官方資訊）：年末年始僅 12/30 與 12/31 兩日休館，元旦 1/1 照常開館；冬期（12–2 月）07:30–18:00（最終入館 17:30，07:30–08:30 與 16:30–17:30 須線上預約）',
    highlightTag: '12/30–12/31 休館・1/1 元旦照常開館（07:30–18:00）',
    insiderTip: '多數旅客誤以為元旦休館，其實和平紀念資料館 1/1 照常開館；惟早晚時段採事前 WEB 預約制，建議先預約免排長隊。',
    schedule: mkVerified({ status: 'open', hours: '07:30–18:00', note: '最終入館 17:30・早晚時段須預約' }, {
      '2026-12-30': { status: 'closed', hours: '年末休館', note: '全年唯二休館日' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'open', hours: '07:30–18:00', note: '元旦照常開館（最終入館 17:30）；07:30–08:30及16:30–17:30須預約' },
    }),
  },
  'hiroshima-miyajima': {
    officialUrl: 'https://www.itsukushimajinja.jp/en/admission.html',
    verificationNote:
      '已驗證（itsukushimajinja.jp 與 miyajima.or.jp 官方公告）：12/31 06:30–17:00（一度閉門、18:00 鎮火祭）、1/1 00:00–18:30（00:00 御神衣獻上式、05:00 歲旦祭舞樂）、1/2–3 06:30–18:30、1/4 起 06:30–17:30',
    highlightTag: '1/1 00:00 跨年開門至 18:30・05:00 歲旦祭舞樂',
    schedule: mkVerified({ status: 'open', hours: '06:30–17:30', note: '昇殿費大人 300 日圓' }, {
      '2026-12-31': { status: 'short', hours: '06:30–17:00', note: '17:00 閉門準備跨年・18:00 鎮火祭' },
      '2027-01-01': { status: 'special', hours: '00:00–18:30', note: '00:00 御神衣獻上式・05:00 歲旦祭舞樂' },
      '2027-01-02': { status: 'special', hours: '06:30–18:30', note: '二日祭・延長閉門至 18:30' },
      '2027-01-03': { status: 'special', hours: '06:30–18:30', note: '元始祭・延長閉門至 18:30' },
    }),
  },
  'hij-minamoa': {
    verificationNote:
      '已驗證（minamoa-ekie.jp 2026–2027 官方公告）：廣島新車站大樓 minamoa 1/1(金) 與 1/2(土) 大多數專櫃休業（僅 7F MOVIX 影城、1F 部分店鋪與 1/2 起 2F 西區等例外），1/3(日) 全館正式啟動初売り',
    highlightTag: '重要注意：1/1–1/2 多數專櫃休業・1/3 正式初売り',
    insiderTip: '鄰接的 ekie 伴手禮區元旦起多數照常營業，但新館 minamoa 主體專櫃要到 1/3(日) 才全面復業與初売り，請勿混淆。',
    schedule: mkVerified(UV('當日各樓層確切時刻請核對 minamoa-ekie.jp'), {
      '2026-12-31': { status: 'short', hours: '各店縮時營業', note: '多數專櫃約 19:00–20:00 結束，見官網' },
      '2027-01-01': { status: 'closed', hours: '多數專櫃休館', note: '僅 7F MOVIX 影城與 1F 部分店鋪營業' },
      '2027-01-02': { status: 'closed', hours: '多數專櫃休館', note: '1F、2F 西區與 7F 部分營業，全館明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '全館初売り開跑', note: '多數專櫃恢復營業・確切時刻見官網' },
    }),
  },
  'hij-parco': {
    verificationNote:
      '已驗證（hiroshima.parco.jp、prtimes.jp 與 qui.tokyo 2026–2027 公告）：12/30(水) 10:00–20:30、12/31(木) 10:00–18:00、1/1(金) 全館休館、1/2(土) 09:30–20:30 初売り與 PARCO GRAND BAZAR 開跑、1/3(日) 起 10:00–20:30',
    highlightTag: '1/1 休館・1/2 09:30 提早初売り＋GRAND BAZAR',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:30–20:30', note: '提早 30 分初売り＋GRAND BAZAR（至 1/11）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:30' },
    }),
  },
  'hij-shareo': {
    verificationNote:
      '已驗證（shareo.net 2026–2027 官方公告）：2027/01/01(金) 全館定休日（休館），通常 10:00–20:00（西通り美食街 11:00–21:00；12/31 與 1/2–3 個別縮時依官網）',
    highlightTag: '1/1 全館定休日休館',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '西通り美食街 11:00–21:00' }, {
      '2026-12-31': UV('12/31 各店縮時營業確切時刻尚未公布，請核對官網'),
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '元旦全館定休日' },
      '2027-01-02': UV('1/2 個別店鋪確切時刻尚未公布，請核對官網'),
      '2027-01-03': UV('1/3 個別店鋪確切時刻尚未公布，請核對官網'),
    }),
  },
  'hij-orizuru-tower': {
    verificationNote:
      '已驗證（orizurutower.jp 與 prtimes.jp 2026–2027 官方公告）：年末年始無休 10:00–18:00（最終入場 17:30），12/31(木) 加開跨年倒數活動 20:00–25:00（最終入場 23:45），1/1–1/3 新春贈酒活動（維護休館在 2027/01/12–13）',
    highlightTag: '12/31 跨年倒數至 25:00・元旦三日無休贈酒',
    schedule: mkVerified({ status: 'open', hours: '10:00–18:00', note: '最終入場 17:30' }, {
      '2026-12-31': { status: 'special', hours: '10:00–18:00 / 20:00–25:00', note: '夜間跨年倒數最終入場 23:45' },
      '2027-01-01': { status: 'special', hours: '10:00–18:00', note: '元旦無休・展望台新春贈酒與摺紙' },
      '2027-01-02': { status: 'special', hours: '10:00–18:00', note: '新春活動期間' },
      '2027-01-03': { status: 'special', hours: '10:00–18:00', note: '新春活動最終日' },
    }),
  },
  'hij-aqua-center': {
    verificationNote:
      '已驗證（aqa-hc.com 2026–2027 官方公告）：12/31(木) 物販 10:00–18:00／7F 餐飲 10:30–18:00、1/1(金) 全館休業、1/2(土) 物販 10:00–19:00（1F 部分 09:00 開）／7F 10:30–19:00、1/3(日) 起通常營業',
    highlightTag: '1/1 全館休館・1/2 初売り（1F 部分 09:00 開）',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00', note: '7F 餐飲 10:30–19:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '7F 餐飲 10:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–19:00', note: '1F 部分專櫃 09:00 開・7F 10:30–19:00' },
    }),
  },
  'hij-hiroshima-castle': {
    verificationNote:
      '已驗證（hiroshimacastle.jp 與 hiroshima.lg.jp 2026–2027 官方公告）：天守閣已於 2026/03/22(日) 正式永久閉城（內部不開放）；二之丸復原建物 12/29–12/31 休館、1/1 起免費開館 09:00–16:30；「廣島城宵めぐり 2026」光雕 12/18–1/11 舉行（12/31–1/3 休催）',
    highlightTag: '重大警訊：天守閣已於 2026/03 永久閉城・僅外觀與二之丸可訪',
    insiderTip:
      '廣島城天守閣因老舊已於 2026 年 3 月 22 日永久關閉內部參觀；1/1 起可免費參觀二之丸（09:00–16:30），12/29–30 及 1/4–5 晚間 17:30–21:00 另有免費光雕秀。',
    schedule: mkVerified({ status: 'special', hours: '二之丸 09:00–16:30（免費）', note: '天守永久閉城・最終入館 16:00' }, {
      '2026-12-29': { status: 'special', hours: '二之丸休／17:30–21:00 光雕', note: '天守永久閉城・宵めぐり點燈舉行' },
      '2026-12-30': { status: 'special', hours: '二之丸休／17:30–21:00 光雕', note: '天守永久閉城・宵めぐり點燈舉行' },
      '2026-12-31': { status: 'closed', hours: '二之丸休館（光雕休催）', note: '天守永久閉城・僅城跡公園外觀開放' },
      '2027-01-01': { status: 'special', hours: '二之丸 09:00–16:30（免費）', note: '天守永久閉城・宵めぐり 12/31–1/3 休催' },
      '2027-01-02': { status: 'special', hours: '二之丸 09:00–16:30（免費）', note: '天守永久閉城・宵めぐり休催' },
      '2027-01-03': { status: 'special', hours: '二之丸 09:00–16:30（免費）', note: '天守永久閉城・宵めぐり休催' },
      '2027-01-04': { status: 'special', hours: '二之丸 09:00–16:30＋夜間光雕', note: '天守永久閉城・17:30–21:00 光雕復辦' },
      '2027-01-05': { status: 'special', hours: '二之丸 09:00–16:30＋夜間光雕', note: '天守永久閉城・17:30–21:00 光雕舉行' },
    }),
  },
  'hij-shukkeien': {
    verificationNote:
      '已驗證（shukkeien.jp 官方資訊）：年末年始僅 12/29–12/31 休園，元旦 1/1 起照常開園；冬期（9/16–3/15）09:00–17:00（最終入園 16:30）',
    highlightTag: '12/29–12/31 休園・1/1 元旦照常開園',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入園 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'open', hours: '09:00–17:00', note: '元旦照常開園・最終入園 16:30' },
    }),
  },
  'hij-hiroshima-art-museum': {
    verificationNote:
      '已驗證（hiroshima-museum.jp 2026–2027 官方公告）：2026/12/29(火) 至 2027/01/02(土) 休館，1/3(日) 起開館 09:00–17:00（最終入館 16:30；特展至 1/11 會期中無週一休館，1/4 照常開館）',
    highlightTag: '12/29–1/2 休館・1/3 起開館（1/4 週一照常開館）',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入館 16:30・特展會期無休' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'closed', hours: '年始休館', note: '明日 1/3 恢復開館' },
    }),
  },
  'hij-prefectural-art-museum': {
    verificationNote:
      '已驗證（hpam.jp 2026–2027 官方公告）：2026/12/25(金) 至 2027/01/01(金) 休館，1/2(土) 起開館 09:00–17:00（最終入館 16:30；1/4 週一是否配合特展臨時開館須以官網行事曆為準）',
    highlightTag: '12/25–1/1 休館・1/2 起開館',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入館 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'open', hours: '09:00–17:00', note: '新年開館首日' },
      '2027-01-04': UV('1/4 週一是否配合特展臨時開館請核對 hpam.jp 行事曆'),
    }),
  },
  'hij-moca-hiroshima': {
    verificationNote:
      '已驗證（hiroshima-moca.jp 2026–2027 官方公告）：2026/12/27(日) 至 2027/01/01(金) 休館，1/2(土)–1/3(日) 開館 10:00–17:00（最終入館 16:30），1/4(月) 週一常規休館，1/5(火) 開館',
    highlightTag: '12/27–1/1 休館・1/2 開館（1/4 週一休館）',
    schedule: mkVerified({ status: 'open', hours: '10:00–17:00', note: '最終入館 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'open', hours: '10:00–17:00', note: '新年開館首日' },
      '2027-01-04': { status: 'closed', hours: '週一休館日' },
    }),
  },
  'hij-mazda-museum': {
    verificationNote:
      '已驗證（mazda.com 2026–2027 官方公告）：冬季休館期間為 2026/12/26(土) 至 2027/01/05(火) 上午，2027/01/05(火) 下午起恢復開館（採完全事前預約制）',
    highlightTag: '地雷警告：12/26–1/5 上午全休・1/5 下午始開放預約',
    schedule: mkVerified({ status: 'closed', hours: '冬季休館' }, {
      '2027-01-05': { status: 'special', hours: '下午場起恢復開館', note: '上午休館・採完全事前預約制' },
    }),
  },
  'hij-asa-zoo': {
    verificationNote:
      '已驗證（asazoo.jp 與 ekitan.com 2026–2027 官方公告）：2026/12/29(火) 至 2027/01/01(金) 休園，1/2(土) 起通常開園 09:00–16:30（最終入園 16:00；常規週四公休故 1/2–1/5 皆開園）',
    highlightTag: '12/29–1/1 休園・1/2 起連開 4 日',
    schedule: mkVerified({ status: 'open', hours: '09:00–16:30', note: '最終入園 16:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '元旦休園' },
      '2027-01-02': { status: 'open', hours: '09:00–16:30', note: '新年開園首日' },
    }),
  },
  'hij-toshogu': {
    verificationNote:
      '已驗證（hiroshima-toshogu.or.jp 官方初詣公告）：授與所 1/1 00:00–02:00 與 07:00–19:00（祈願 00:00–01:30、07:00–17:30），1/2–1/3 09:00–18:00（祈願 09:00–17:00）；1/1–1/3 境內禁止停車',
    highlightTag: '廣島站步行圈・1/1–1/3 境內禁止車輛進入',
    schedule: mkVerified(UV('當日社務所確切時刻尚未公布，請核對官網'), {
      '2027-01-01': { status: 'special', hours: '授與所 00:00–02:00 / 07:00–19:00', note: '祈願 07:00–17:30・境內禁停車' },
      '2027-01-02': { status: 'special', hours: '授與所 09:00–18:00', note: '祈願 09:00–17:00・境內禁停車' },
      '2027-01-03': { status: 'special', hours: '授與所 09:00–18:00', note: '祈願 09:00–17:00・境內禁停車' },
    }),
  },
  'hij-gokoku-shrine': {
    verificationNote:
      '已驗證（h-gokoku.or.jp 官方初詣公告）：授與時間 1/1 00:00–23:00（00:00 初神樂、10:00 歲旦祭）、1/2–1/3 08:00–22:00、1/4–1/7 08:00–18:00（祈願 1/1 00:00–18:00、1/2–7 08:00–18:00；正月境內禁止停車）',
    highlightTag: '廣島城跡內・1/1 授與所 00:00–23:00 超長開放',
    schedule: mkVerified(UV('12/29–31 授與所確切時刻尚未公布，請核對官網'), {
      '2027-01-01': { status: 'special', hours: '授與所 00:00–23:00', note: '00:00 初神樂・10:00 歲旦祭・境內禁停車' },
      '2027-01-02': { status: 'special', hours: '授與所 08:00–22:00', note: '祈願 08:00–18:00' },
      '2027-01-03': { status: 'special', hours: '授與所 08:00–22:00', note: '祈願 08:00–18:00' },
      '2027-01-04': { status: 'open', hours: '授與所 08:00–18:00', note: '祈願 08:00–18:00' },
      '2027-01-05': { status: 'open', hours: '授與所 08:00–18:00', note: '祈願 08:00–18:00' },
    }),
  },
  'hij-miyajima-senjokaku': {
    verificationNote:
      '已驗證（itsukushimajinja.jp 官方資訊）：豐國神社千疊閣全年無休，拜觀時間 08:30–16:30（昇殿費大人 100 日圓，僅收現金）',
    highlightTag: '全年無休・08:30–16:30（僅收現金）',
    schedule: mkVerified({ status: 'open', hours: '08:30–16:30', note: '大人 100 日圓・僅收現金' }, {}),
  },
  'hij-miyajima-ropeway': {
    verificationNote:
      '已驗證（miyajima-ropeway.info 與 dive-hiroshima.com 2026–2027 官方公告）：定期點檢停駛為 2027/01/18(月)–03/01(月)，跨年期間正常運行且元旦 05:00 起初日出特別運行（確切每日首末班與特定日預約見官網）',
    highlightTag: '跨年照常運行（1/18 始檢修停駛）・元旦 05:00 初日出',
    schedule: mkVerified(UV('非檢修期照常運行，確切首末班時刻請核對官網'), {
      '2027-01-01': { status: 'special', hours: '05:00 起初日出運行', note: '確切末班與特定日預約依官網公告' },
    }),
  },
  'hij-miyajima-aquarium': {
    verificationNote:
      '已驗證（city.hatsukaichi.hiroshima.jp 二十日市市官方公告）：因建物與設備更新修繕工事，2026/12/01(火) 至 2027/03/31(水) 全館長期休館，預計 2027 年 4 月重新開放',
    highlightTag: '重大地雷：2026/12/01–2027/03/31 全館長期整修休館',
    insiderTip: '整個 2026–2027 跨年假期宮島水族館皆處於長期整修閉館狀態，切勿排入宮島行程！',
    schedule: mkVerified({ status: 'closed', hours: '長期整修休館', note: '2026/12/01–2027/03/31 全館閉館' }, {}),
  },
  'hij-yamato-museum': {
    verificationNote:
      '已驗證（yamato-museum.com 2026–2027 官方公告）：已於 2026/04/23 翻新重新開館，12/29–1/3 年末年始無休 09:00–18:00（最終入館 17:30），惟 2027/01/05(火) 為週二常規休館日',
    highlightTag: '2026/04 重新開幕・跨年無休（注意 1/5 週二休館）',
    schedule: mkVerified({ status: 'open', hours: '09:00–18:00', note: '最終入館 17:30' }, {
      '2027-01-01': { status: 'open', hours: '09:00–18:00', note: '元旦無休開館' },
      '2027-01-05': { status: 'closed', hours: '週二休館日', note: '官方明載 2027/01/05 休館' },
    }),
  },
  'hij-iron-whale': {
    verificationNote:
      '已驗證（mod.go.jp 與 kure-trip.jp 官方資訊）：年末年始 12/29–1/3 休館，常規休館日為每週二（故 2027/01/05(火) 亦休館），開館日 10:00–18:00（最終入館 17:30）',
    highlightTag: '12/29–1/3 休館・1/4 開館但 1/5 週二再休館',
    insiderTip: '跨年 8 天區間僅 1/4(月) 一天有開館！若想一次逛大和博物館與鐵鯨館，請鎖定 1/4(月) 前往吳市。',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-04': { status: 'open', hours: '10:00–18:00', note: '跨年區間唯一開館日・最終入館 17:30' },
      '2027-01-05': { status: 'closed', hours: '週二休館日' },
    }),
  },
  'hij-senkoji-ropeway': {
    verificationNote:
      '已驗證（mt-senkoji-rw.jp 與 dive-hiroshima.com 2026–2027 官方公告）：通常 09:00–17:15（每 15 分一班），2027/01/01(金) 初日出早朝 06:30–17:15 臨時運行（山頂展望台電梯 08:30 前停用）',
    highlightTag: '元旦 06:30 初日出早朝運行・先到 100 名贈月曆',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:15', note: '每 15 分鐘一班' }, {
      '2027-01-01': { status: 'special', hours: '06:30–17:15', note: '初日出臨時運行・山頂電梯 08:30 前停用' },
    }),
  },
  'hij-kousanji': {
    verificationNote:
      '已驗證（kousanji.or.jp 與 jalan.net 2027 官方資訊）：全年無休 09:00–17:00（最終入館 16:30），2027/01/01–01/03 舉行新春元旦會（元旦 09:00 法要並致贈特製繪散華）',
    highlightTag: '全年無休・1/1–1/3 元旦會法要與初詣',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入館 16:30' }, {
      '2027-01-01': { status: 'special', hours: '09:00–17:00', note: '09:00 元旦會法要・贈特製繪散華' },
      '2027-01-02': { status: 'special', hours: '09:00–17:00', note: '元旦會期間' },
      '2027-01-03': { status: 'special', hours: '09:00–17:00', note: '元旦會期間' },
    }),
  },
  'hij-kintaikyo': {
    verificationNote:
      '已驗證（iwakuni-city.net 與 jalan.net 官方資訊）：錦帶橋全年無休 24 小時開放通行，夜間與收費亭無人時段採現場投幣箱繳納入橋費',
    highlightTag: '全年 24 小時開放通行（夜間投幣箱繳費）',
    schedule: mkVerified({ status: 'open', hours: '24 小時開放通行', note: '無人時段採投幣箱繳費' }, {}),
  },
  'hij-iwakuni-castle': {
    verificationNote:
      '已驗證（iwakuni-city.net 2026–2027 官方公告）：12/31(木) 纜車 14:00 提前收班以籌備元旦早朝運行；2027/01/01(金) 初日出特別運行 06:30–17:00（岩國城 06:45–16:45）；紅葉谷登山道因土石崩塌封閉須搭纜車',
    highlightTag: '12/31 14:00 提前停駛・1/1 06:30 初日出特別運行',
    insiderTip: '12/31 下午 14:00 起纜車停駛且紅葉谷登山道因崩塌封閉，除夕下午切勿排入登城行程；元旦 06:30 即發車。',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '岩國城 09:00–16:45（最終入館 16:30）' }, {
      '2026-12-31': { status: 'short', hours: '09:00–14:00', note: '14:00 起停駛準備元旦早朝運行' },
      '2027-01-01': { status: 'special', hours: '06:30–17:00', note: '初日出特別運行・岩國城 06:45–16:45' },
    }),
  },
  'hij-fukuyama-castle': {
    verificationNote:
      '已驗證（fukuyamajo.jp 與 city.fukuyama.hiroshima.jp 2026–2027 官方公告）：2026/12/28(月) 至 12/31(木) 年末休館，1/1(金)–1/3(日) 開館 09:00–17:00（最終入館 16:30），1/4(月) 週一休館，1/5(火) 開館',
    highlightTag: '12/28–12/31 休館・1/1 元旦開館（1/4 週一休館）',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入館 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'open', hours: '09:00–17:00', note: '元旦起開館（最終入館 16:30）' },
      '2027-01-04': { status: 'closed', hours: '週一休館日' },
    }),
  },
  'hij-mononoke-museum': {
    verificationNote:
      '已驗證（miyoshi-mononoke.jp、city.miyoshi.hiroshima.jp 與 dive-hiroshima.com 2026–2027 官方公告）：2026/12/26(土) 至 2027/01/01(金) 休館，1/2(土) 起開館 09:30–17:00（最終入館 16:30）並舉辦「もののけミュージアムに初もうで 2027」',
    highlightTag: '12/26–1/1 休館・1/2 開館初詣活動（常規週三休）',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00', note: '最終入館 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'special', hours: '09:30–17:00', note: '新年開館・「妖怪博物館初詣 2027」' },
      '2027-01-03': { status: 'special', hours: '09:30–17:00', note: '新春初詣活動' },
    }),
  },
}
