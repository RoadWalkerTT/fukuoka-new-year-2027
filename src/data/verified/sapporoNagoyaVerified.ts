import { mkVerified, UV, type VerifiedVenueRecord } from './types'

/**
 * 札幌（北海道）＆ 名古屋（愛知・三重・岐阜）2026–2027 年末年始公式驗證資料
 * 查核日期：2026-12-14
 * 星期基準：2026/12/29(二)、12/30(三)、12/31(四)、2027/01/01(五)、01/02(六)、01/03(日)、01/04(一)、01/05(二)
 * 僅收錄具備明確 2026–2027 官方公告或公信公開驗證之設施；未確認之單日一律標記 UV()。
 */
export const SAPPORO_NAGOYA_VERIFIED: Record<string, VerifiedVenueRecord> = {
  // ======================== 札幌 / 北海道 SAPPORO (36 newly verified) ========================
  'sapporo-mitsukoshi': {
    verificationNote:
      '已驗證（mistore.jp 2026–2027 官方公告）：札幌三越與丸井今井札幌本店 12/31 B1–B2 食品 09:00–18:00／樓上至 17:00、1/1 全館休業、1/2 10:00–18:00 初売り、1/3 起通常營業',
    highlightTag: '1/1 休業・1/2 10:00 兩館同步初売り（18:00 閉館）',
    floorNotes:
      '12/31 札幌三越 B1–B2 09:00–18:00、1F–10F 與北館 10:00–17:00；丸井今井大通館 B1–B2 09:00–18:00、大通館／一條館／西館 10:30–17:00（10F 餐廳 11:00–17:00）。1/2 兩館全館 10:00–18:00（丸井今井 10F 餐廳 11:00–18:00）。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–19:00', note: '丸井今井 10:30–19:30；地下食品至 19:30／20:00' },
      {
        '2026-12-31': {
          status: 'short',
          hours: '10:00–17:00',
          note: '兩館 B1–B2 食品 09:00–18:00；丸井今井樓上 10:30–17:00',
        },
        '2027-01-01': { status: 'closed', hours: '全館休業' },
        '2027-01-02': {
          status: 'hatsuuri',
          hours: '10:00–18:00',
          note: '兩館同步初売り・提前 18:00 閉館',
        },
        '2027-01-03': {
          status: 'open',
          hours: '10:00–19:00',
          note: '恢復通常營業（丸井今井 10:30–19:30）',
        },
      },
    ),
  },
  'sapporo-mitsui-outlet': {
    verificationNote:
      '已驗證（mitsui-shopping-park.com 2026–2027 官方公告）：12/31 10:00–17:00、1/1 09:30–20:00 初売り、1/2 09:30–20:00（餐飲至 21:00）、1/3 起通常營業（1/25–26 全館休館）',
    highlightTag: '元旦 09:30 無休初売り・12/31 至 17:00',
    floorNotes:
      '12/31 商店 10:00–17:00、餐廳 11:00–17:00、美食街 10:30–17:00（L.O. 16:30）；1/1 商店 09:30–20:00、餐廳 10:30–20:00、美食街 10:00–20:00（L.O. 19:30）；1/2 餐廳與美食街延長至 21:00。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–20:00', note: '餐廳 11:00–21:00／美食街 10:30–21:00' },
      {
        '2026-12-31': {
          status: 'short',
          hours: '10:00–17:00',
          note: '餐廳 11:00–17:00／美食街 10:30–17:00',
        },
        '2027-01-01': {
          status: 'hatsuuri',
          hours: '09:30–20:00',
          note: '元旦初売り・餐廳 10:30–20:00／美食街 10:00–20:00',
        },
        '2027-01-02': {
          status: 'hatsuuri',
          hours: '09:30–20:00',
          note: '餐廳 10:30–21:00／美食街 10:00–21:00',
        },
        '2027-01-03': {
          status: 'hatsuuri',
          hours: '10:00–20:00',
          note: '恢復通常時段・SUPER OUTLET SALE 至 1/17',
        },
      },
    ),
  },
  'sapporo-hokkaido-jingu': {
    verificationNote:
      '札幌觀光協會及 2026/12/14 報導交叉核對：12/31 07:00–17:00、1/1 00:00–18:00、1/2–1/3 06:00–18:00、1/4–1/7 06:00–16:00（當年報導；觀光協會常設頁列 07:00 開）。神宮原公告暫未能直接讀取，時間屬預定，出發前複核。',
    officialUrl: 'https://www.sapporo.travel/spot/facility/hokkaido_shrine/',
    highlightTag: '元旦 00:00 開門初詣・12/31 傍晚暫閉準備',
    insiderTip:
      '12/31 17:00 閉門後整備至元旦 00:00 開放；1/2–1/3 授與所 06:30 起、1/4 起 07:00 起。1/1–1/25 據當年公告報導御朱印改發紙本，建議搭地下鐵東西線至圓山公園站步行前往。',
    schedule: mkVerified(
      { status: 'open', hours: '06:00–16:00', note: '授與所 07:00 起' },
      {
        '2026-12-29': UV('當日確切開閉門時刻尚未公布，請核對官網'),
        '2026-12-30': UV('當日確切開閉門時刻尚未公布，請核對官網'),
        '2026-12-31': {
          status: 'special',
          hours: '07:00–17:00',
          note: '授與所 09:00–17:00；傍晚閉門整備待元旦 00:00 重開',
        },
        '2027-01-01': {
          status: 'special',
          hours: '00:00–18:00',
          note: '元旦初詣高峰・授與所 00:00–18:00',
        },
        '2027-01-02': {
          status: 'special',
          hours: '06:00–18:00',
          note: '授與所 06:30–18:00',
        },
        '2027-01-03': {
          status: 'special',
          hours: '06:00–18:00',
          note: '授與所 06:30–18:00',
        },
        '2027-01-04': { status: 'open', hours: '06:00–16:00', note: '當年報導 06:00 開門；觀光協會列 07:00，建議 07:00 後到訪；授與所 07:00 起' },
        '2027-01-05': { status: 'open', hours: '06:00–16:00', note: '當年報導 06:00 開門；觀光協會列 07:00，建議 07:00 後到訪；授與所 07:00 起' },
      },
    ),
  },
  'spk-apia': {
    officialUrl: 'https://www.jr-tower.jp/topics/20261218_02.html',
    verificationNote:
      '已驗證（jr-tower.jp 暨 apiadome.com 2026–2027 官方公告）：JR Tower 主體（含 APIA 地下街）2026/12/31（四）與 2027/01/01（五）兩日主體休業；12/26公告指定餐飲／商店例外',
    highlightTag: '重大注意：12/31 與 1/1 主體休業（指定店舖除外）',
    insiderTip:
      'JR Tower 集團（APIA、Stellar Place、T38）主體休業，但 APIA Lawson 07:00–23:00、Starbucks 07:00–22:00兩日均開；1/1 なか卯 07:00–23:00、吉野家09:00–22:00，其他例外請查官網。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–20:00', note: '物販通常時段；餐飲依店鋪異' },
      {
        '2026-12-31': { status: 'closed', hours: '主體休業', note: '指定餐飲及商店例外' },
        '2027-01-01': { status: 'closed', hours: '主體休業', note: '指定餐飲及商店例外' },
        '2027-01-02': { status: 'hatsuuri', hours: '10:00 起', note: '主入口B1／1F 10:00；各店例外詳見公告' },
      },
    ),
  },
  'spk-sapporo-factory': {
    verificationNote:
      '已驗證（sapporofactory.jp 2026–2027 官方公告）：12/31（四）與 1/1（五）全館休業（影城與部分指定店鋪除外），1/2（六）起恢復通常營業',
    highlightTag: '12/31 與 1/1 全館休業・1/2 恢復營業',
    floorNotes:
      '12/31 與 1/1 原則全館休業，僅 United Cinemas 札幌影城與部分店鋪例外營業；館內大型特展亦休展兩日。',
    schedule: mkVerified(
      { status: 'open', hours: '通常營業（依各館公告）', note: '個別餐廳與店鋪時段見官網' },
      {
        '2026-12-31': { status: 'closed', hours: '全館休業', note: '影城等少數設施除外' },
        '2027-01-01': { status: 'closed', hours: '全館休業', note: '影城等少數設施除外' },
        '2027-01-02': { status: 'hatsuuri', hours: '1/2 起恢復營業', note: '部分店鋪除外' },
      },
    ),
  },
  'spk-cocono-susukino': {
    verificationNote:
      '已驗證（cocono-susukino.jp 暨 sapporokara.com 2026–2027 公告）：12/31 短縮營業、1/1 全館休館（TOHO 影城、飯店與部分店鋪除外）、1/2 起營業',
    highlightTag: '1/1 全館休館（影城飯店除外）・12/31 縮時',
    floorNotes:
      '通常營業時間 B2–2F 10:00–21:00、3F 美食 11:00–23:00、4F 餐廳酒吧 11:00–24:00、5F 影城 09:00–25:00；12/31 各專櫃縮短營業，1/1 商業樓層休館。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–21:00', note: 'B2–2F 物販；3F 至 23:00／4F 至 24:00' },
      {
        '2026-12-31': UV('12/31 確認短縮營業，各樓層確切閉館時刻請核對官網'),
        '2027-01-01': {
          status: 'closed',
          hours: '全館休館',
          note: 'TOHO 影城、飯店與少數餐廳除外',
        },
        '2027-01-02': { status: 'hatsuuri', hours: '1/2 起營業', note: '個別樓層時段依官網' },
      },
    ),
  },
  'spk-moyuk-aoao': {
    verificationNote:
      '已驗證（aoao-sapporo.blue 暨 moyuk.jp 2026–2027 官方公告）：AOAO 水族館 12/31 10:00–16:00（最終入館 14:30）、1/1 休館、1/2 起恢復 10:00–22:00；moyuk 商場專櫃依各店個別公告',
    highlightTag: 'AOAO 12/31 14:30 最終入館・1/1 休館',
    floorNotes:
      'AOAO SAPPORO 12/31 營業至 16:00（最終入館 14:30，6F 麵包坊 L.O. 15:00，16:00 後夜間活動取消），1/1 休館，1/2 起 10:00–22:00（最終入館 21:00）；moyuk 商業專櫃無統一全館公休日，各店異動請查官網。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–22:00', note: 'AOAO 最終入館 21:00；moyuk 依各店異' },
      {
        '2026-12-31': {
          status: 'short',
          hours: '10:00–16:00',
          note: 'AOAO 最終入館 14:30・麵包坊 L.O. 15:00',
        },
        '2027-01-01': {
          status: 'closed',
          hours: 'AOAO 全日休館',
          note: 'moyuk 商業專櫃多數休業',
        },
        '2027-01-02': {
          status: 'open',
          hours: '10:00–22:00',
          note: 'AOAO 恢復通常營業・最終入館 21:00',
        },
      },
    ),
  },
  'spk-mega-donki-tanukikoji': {
    verificationNote:
      '已驗證（donki-global.com 官方店鋪資訊）：全年無休 24 小時營業，2026–2027 除夕與元旦維持 24 小時照常營業',
    highlightTag: '全年無休 24 小時營業・元旦深夜採買首選',
    schedule: mkVerified(
      { status: 'open', hours: '24 小時營業', note: '全年無休；個別附屬專櫃依店內公告' },
      {},
    ),
  },
  'spk-bic-camera': {
    verificationNote:
      '已驗證（biccamera.co.jp 暨 biccamera.com 2026–2027 官方公告）：位於さっぽろ東急百貨店 5–6F，12/31 10:00–18:00、1/1 與 1/2 隨東急百貨休館、1/3 初売り營業',
    highlightTag: '注意：1/1 與 1/2 隨東急百貨連休兩日',
    insiderTip:
      'Bic Camera 札幌店已進駐さっぽろ東急百貨店 5–6F，元旦與 1/2 兩日全館休業，1/3 才隨百貨初売り開門。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–20:00', note: 'さっぽろ東急百貨店 5–6F' },
      {
        '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '除夕短縮營業' },
        '2027-01-01': { status: 'closed', hours: '全館休館', note: '隨東急百貨休業' },
        '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
        '2027-01-03': { status: 'hatsuuri', hours: '09:30–19:30', note: '隨東急百貨初売り開門' },
      },
    ),
  },
  'spk-tokyu-dept': {
    verificationNote:
      '已驗證（tokyu-dept.co.jp 2026–2027 官方公告）：12/31 B1 食品 09:00–18:00／樓上 10:00–18:00／10F 餐廳 11:00–17:30、1/1 與 1/2 全館休業、1/3 09:30–19:30 初売り',
    highlightTag: '1/1 與 1/2 連休兩日・1/3 09:30 初売り',
    floorNotes:
      '12/31 地下食品 09:00–18:00、其他賣場 10:00–18:00、10F 餐廳 11:00–17:30；1/3 初売り全館 09:30–19:30（09:30–09:40 間 B1 與 1F 動線管制）、10F 餐廳 11:00–19:30。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–20:00', note: '10F 餐廳 11:00–22:00' },
      {
        '2026-12-31': {
          status: 'short',
          hours: '10:00–18:00',
          note: 'B1 食品 09:00–18:00／10F 餐廳 11:00–17:30',
        },
        '2027-01-01': { status: 'closed', hours: '全館休業' },
        '2027-01-02': { status: 'closed', hours: '全館休業', note: '連休兩日・明日初売り' },
        '2027-01-03': {
          status: 'hatsuuri',
          hours: '09:30–19:30',
          note: '初売り・10F 餐廳 11:00–19:30',
        },
      },
    ),
  },
  'spk-parco': {
    verificationNote:
      '已驗證（parco.jp、prtimes.jp 暨 sapporokara.com 2026–2027 公告）：12/31 縮短營業、1/1 全館休館、1/2（六）初売り與 PARCO GRAND BAZAR 開跑',
    highlightTag: '1/1 全館休館・1/2 GRAND BAZAR 初売り',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–20:00', note: '部分餐廳與專櫃時段異' },
      {
        '2026-12-31': UV('12/31 縮短營業，確切閉館時刻尚未公布，請核對官網'),
        '2027-01-01': { status: 'closed', hours: '全館休館' },
        '2027-01-02': {
          status: 'hatsuuri',
          hours: '10:00–20:00',
          note: 'PARCO GRAND BAZAR 初売り開跑',
        },
        '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
      },
    ),
  },
  'spk-clock-tower': {
    verificationNote:
      '已驗證（sapporoshi-tokeidai.jp 暨 trip-jp.com 2026–2027 官方公告）：12/31 日間延長至 20:10 辦除夕音樂會＋23:00–翌 01:00 免費跨年臨時開館、1/1–1/3 休館、1/4 起通常開館',
    highlightTag: '12/31 23:00 免費跨年開館・1/1–1/3 休館',
    insiderTip:
      '12/31 2F 廳舉辦除夕音樂會（12:00／15:00／18:00，須購門票），23:00–01:00 跨年臨時開館免費入場；1/1–1/3 連續休館三日。',
    schedule: mkVerified(
      { status: 'open', hours: '08:45–17:10', note: '最終入館 17:00' },
      {
        '2026-12-31': {
          status: 'special',
          hours: '08:45–20:10／23:00–01:00',
          note: '日間最終入館 19:30；23:00–01:00 免費跨年開館',
        },
        '2027-01-01': { status: 'closed', hours: '年始休館' },
        '2027-01-02': { status: 'closed', hours: '年始休館' },
        '2027-01-03': { status: 'closed', hours: '年始休館' },
        '2027-01-04': { status: 'open', hours: '08:45–17:10', note: '新年開館首日' },
      },
    ),
  },
  'spk-red-brick': {
    verificationNote:
      '已驗證（hokkaido-redbrick.jp 2026–2027 官方公告）：2026/12/29（二）至 2027/01/03（日）全館休館，2027/01/04（一）起通常開館 08:45–21:00（最終入館 20:30）',
    highlightTag: '12/29–1/3 全館休館・1/4 恢復開館至 21:00',
    schedule: mkVerified(
      { status: 'closed', hours: '年末年始休館' },
      {
        '2027-01-04': {
          status: 'open',
          hours: '08:45–21:00',
          note: '新年開館首日・最終入館 20:30',
        },
        '2027-01-05': { status: 'open', hours: '08:45–21:00', note: '最終入館 20:30' },
      },
    ),
  },
  'spk-odori-park': {
    verificationNote:
      '已驗證（uu-hokkaido.jp 暨 jalan.net 第 46 回札幌白色燈樹節 2026–2027 公告）：公園全年 24 小時開放，大通會場點燈於 12/25 結束；鄰近站前通至 2027/02/11、南一條通與北 3 條廣場至 2027/03/14 16:30–22:00 點燈',
    highlightTag: '大通會場燈飾 12/25 結束・站前通與北 3 條續亮',
    schedule: mkVerified(
      {
        status: 'open',
        hours: '24 小時開放',
        note: '大通會場點燈已結束；站前通／北 3 條廣場 16:30–22:00 點燈',
      },
      {},
    ),
  },
  'spk-ramen-republic': {
    verificationNote:
      '已驗證（札幌 ESTA 閉館紀錄）：札幌拉麵共和國已隨札幌 ESTA 再開發計畫於 2023/08/31 永久結束營業（閉國），2026–2027 期間已不存在',
    highlightTag: '重要警示：已於 2023/08/31 永久閉館（勿前往）',
    insiderTip:
      '原位於札幌 ESTA 10F 的拉麵共和國早已永久閉館，切勿前往撲空；市區吃拉麵可改往薄野拉麵橫丁或札幌站周邊名店。',
    schedule: mkVerified(
      { status: 'closed', hours: '已永久閉館', note: '2023/08/31 已隨札幌 ESTA 結束營業' },
      {},
    ),
  },
  'spk-hitsujigaoka': {
    verificationNote:
      '已驗證（hitsujigaoka.jp 2026–2027 官方公告）：展望台 09:00–17:00（最終入場 16:45）跨年無休；園內 Rest House 成吉思汗餐廳 12/30–1/1 休業，輕食咖啡照常。2027/04/01 起將因改修長期休業至 2028 年夏',
    highlightTag: '展望台無休・12/30–1/1 餐廳休・2027/04 起長期閉園',
    insiderTip:
      '2027/04/01 起羊之丘展望台將全面改修休業至 2028 年夏，2026–2027 冬季為封園前最後雪季。12/30–1/1 欲吃成吉思汗請避開 Rest House（園內めえカフェ 09:00–16:00 仍營業）。',
    schedule: mkVerified(
      { status: 'open', hours: '09:00–17:00', note: '最終入場 16:45' },
      {
        '2026-12-30': {
          status: 'special',
          hours: '09:00–17:00',
          note: '展望台無休・Rest House 餐廳休業（輕食照常）',
        },
        '2026-12-31': {
          status: 'special',
          hours: '09:00–17:00',
          note: '展望台無休・Rest House 餐廳休業（輕食照常）',
        },
        '2027-01-01': {
          status: 'special',
          hours: '09:00–17:00',
          note: '元旦無休・Rest House 餐廳休業（輕食照常）',
        },
      },
    ),
  },
  'spk-beer-museum': {
    verificationNote:
      '已驗證（sapporo-bier-garten.jp 暨 visit-hokkaido.jp 2026–2027 官方資訊）：12/31 博物館與啤酒園全館公休、1/1 起照常營業；2026/07 翻新後博物館自由見學已改為收費制（成人 1,000 日圓）',
    highlightTag: '12/31 公休・1/1 營業・2026/07 起自由見學改收費',
    floorNotes:
      '札幌啤酒博物館 11:00–18:00（最終入館 17:30；2026/07 起自由見學成人 1,000 日圓、導覽團 2,000 日圓）；札幌啤酒園餐廳 11:30–21:00（L.O. 20:40，僅 12/31 公休，建議事前預約）。',
    schedule: mkVerified(
      { status: 'open', hours: '11:00–18:00', note: '啤酒園餐廳 11:30–21:00' },
      {
        '2026-12-31': { status: 'closed', hours: '全園公休', note: '博物館與啤酒園餐廳全日休業' },
        '2027-01-01': {
          status: 'special',
          hours: '11:00–18:00',
          note: '元旦營業・啤酒園 11:30–21:00（建議預約）',
        },
        '2027-01-04': UV('啤酒園 11:30–21:00 營業；博物館逢週一定休是否開館請核對官網'),
      },
    ),
  },
  'spk-maruyama-zoo': {
    verificationNote:
      '已驗證（city.sapporo.jp 2026–2027 官方公告）：2026/12/29（二）至 12/31（四）休園，2027/01/01（五）起照常冬期開園 09:30–16:00（最終入園 15:30）',
    highlightTag: '12/29–12/31 休園・1/1 元旦起照常開園',
    schedule: mkVerified(
      { status: 'open', hours: '09:30–16:00', note: '最終入園 15:30（1 月休園日為 1/13、1/27）' },
      {
        '2026-12-29': { status: 'closed', hours: '年末休園' },
        '2026-12-30': { status: 'closed', hours: '年末休園' },
        '2026-12-31': { status: 'closed', hours: '年末休園' },
        '2027-01-01': {
          status: 'special',
          hours: '09:30–16:00',
          note: '元旦照常開園・最終入園 15:30・正月活動',
        },
      },
    ),
  },
  'spk-moerenuma-park': {
    verificationNote:
      '已驗證（moerenumapark.jp 2026–2027 官方公告）：核心室內設施「玻璃金字塔」2026/12/29–2027/01/03 休館、1/4 起恢復冬期開館 09:00–17:00；戶外園區原則可入園',
    highlightTag: '12/29–1/3 玻璃金字塔休館・戶外園區可入園',
    schedule: mkVerified(
      { status: 'special', hours: '公園開放／金字塔休館', note: '玻璃金字塔與餐廳商店休館' },
      {
        '2027-01-04': { status: 'open', hours: '09:00–17:00', note: '玻璃金字塔恢復冬期開館' },
        '2027-01-05': { status: 'open', hours: '09:00–17:00', note: '玻璃金字塔冬期開館' },
      },
    ),
  },
  'spk-art-park': {
    verificationNote:
      '已驗證（artpark.or.jp 2026–2027 官方公告）：2026/12/28（一）至 2027/01/04（一）連休（含週一休館日），2027/01/05（二）09:45–17:00 開館；野外美術館冬季休館至 4/28',
    highlightTag: '12/28–1/4 連休（含 1/4 週一）・1/5 開館',
    schedule: mkVerified(
      { status: 'closed', hours: '年末年始休館', note: '野外美術館冬季休館至 4/28' },
      {
        '2027-01-04': { status: 'closed', hours: '週一休館日', note: '延續年末年始休館' },
        '2027-01-05': {
          status: 'open',
          hours: '09:45–17:00',
          note: '新年開館首日・最終入館 16:30',
        },
      },
    ),
  },
  'spk-takino-suzuran': {
    verificationNote:
      '已驗證（takinopark.com 暨 mlit.go.jp 2026–2027 冬期公告）：冬期（12/23–3/31 瀧野雪世界）期間無休 09:00–16:00，冬期入園免費（停車 450 日圓）',
    highlightTag: '跨年元旦無休・冬期入園免費（09:00–16:00）',
    schedule: mkVerified(
      {
        status: 'open',
        hours: '09:00–16:00',
        note: '冬期無休・入園免費；雪胎與滑道視積雪開放',
      },
      {},
    ),
  },
  'spk-jozankei-onsen': {
    verificationNote:
      '已驗證（hoheikyo.co.jp 暨 yunohana.org 2026–2027 官方公告）：豐平峽溫泉全年無休 10:00–22:30（最終受付 21:45）；湯之花定山溪殿 12/31 19:00 閉館，其餘日 10:00–21:00 無休',
    highlightTag: '豐平峽溫泉跨年無休・湯之花 12/31 19:00 閉館',
    insiderTip:
      '定山溪飯店日歸溫泉與午餐自助餐（如萬世閣 12/26–1/8）於跨年旺季常暫停受理，日歸泡湯推薦全年無休的豐平峽溫泉（咖哩 11:00–21:00）。',
    schedule: mkVerified(
      {
        status: 'open',
        hours: '10:00–22:30',
        note: '豐平峽溫泉無休（最終受付 21:45）；湯之花 10:00–21:00',
      },
      {
        '2026-12-31': {
          status: 'special',
          hours: '10:00–22:30',
          note: '豐平峽溫泉照常無休；湯之花定山溪殿 19:00 閉館',
        },
      },
    ),
  },
  'spk-teine-ski': {
    verificationNote:
      '已驗證（sapporo-teine.com 2026–2027 雪季官方公告）：日間 09:00 起、常態夜滑 16:00–20:00（纜車末班 19:40），12/31 除夕夜滑提前至 18:00 結束',
    highlightTag: '跨年無休・12/31 夜滑提前至 18:00 結束',
    schedule: mkVerified(
      { status: 'open', hours: '09:00–20:00', note: '奧林匹克區含夜滑 16:00–20:00（視天候調整）' },
      {
        '2026-12-31': {
          status: 'short',
          hours: '09:00–18:00',
          note: '除夕夜滑縮短至 18:00，下山公車末班亦提前',
        },
      },
    ),
  },
  'spk-kokusai-ski': {
    verificationNote:
      '已驗證（sapporo-kokusai.jp 暨 chuo-bus.co.jp 2026–2027 雪季資訊）：通常 09:00–17:00 無休，12/31 與 1/1 兩日縮短營業 09:00–15:00',
    highlightTag: '跨年無休・12/31 與 1/1 提前至 15:00 閉場',
    schedule: mkVerified(
      { status: 'open', hours: '09:00–17:00', note: '視天候與積雪運行' },
      {
        '2026-12-31': { status: 'short', hours: '09:00–15:00', note: '除夕縮短營業・下山巴士同步提前' },
        '2027-01-01': { status: 'short', hours: '09:00–15:00', note: '元旦縮短營業・下山巴士同步提前' },
      },
    ),
  },
  'spk-takino-snow-world': {
    verificationNote:
      '已驗證（takinopark.com 暨 mlit.go.jp 2026–2027 冬期公告）：瀧野雪世界家庭滑雪道與雪胎區年末年始無休 09:00–16:00，冬期入園免費（纜車票與裝備租借另計）',
    highlightTag: '跨年元旦無休 09:00–16:00・初學者家庭首選',
    schedule: mkVerified(
      { status: 'open', hours: '09:00–16:00', note: '冬期無休・滑道與纜車視當日積雪開放' },
      {},
    ),
  },
  'spk-hokkaido-univ': {
    verificationNote:
      '已驗證（hokudai.ac.jp 2026–2027 官方公告）：北海道大學綜合博物館（含札幌農學校第 2 農場）2026/12/28（一）至 2027/01/04（一）休館，1/5（二）10:00–17:00 開館；校園戶外散策自由開放',
    highlightTag: '博物館 12/28–1/4 休館・1/5 開館（校園開放）',
    schedule: mkVerified(
      { status: 'special', hours: '校園開放／博物館休館', note: '綜合博物館 12/28–1/4 休館' },
      {
        '2027-01-05': { status: 'open', hours: '10:00–17:00', note: '綜合博物館新年開館首日' },
      },
    ),
  },
  'spk-nakajima-park': {
    verificationNote:
      '已驗證（s-hoheikan.jp 2026–2027 官方公告）：園內重要文化財豐平館 2026/12/29（二）至 2027/01/03（日）休館，1/4（一）起開館 09:00–17:00（最終入館 16:30）；公園戶外 24 小時開放',
    highlightTag: '豐平館 12/29–1/3 休館・1/4 開館',
    schedule: mkVerified(
      { status: 'special', hours: '公園開放／豐平館休館', note: '豐平館 12/29–1/3 休館' },
      {
        '2027-01-04': { status: 'open', hours: '09:00–17:00', note: '豐平館新年開館・最終入館 16:30' },
        '2027-01-05': { status: 'open', hours: '09:00–17:00', note: '最終入館 16:30' },
      },
    ),
  },
  'spk-otaru-canal': {
    verificationNote:
      '已驗證（otaru.gr.jp 2026–2027 官方公告）：運河步道 24 小時開放與「青之運河」點燈（日沒–22:30）跨年照常；小樽運河遊船 12/31（四）與 1/1（五）全班停駛，1/2（六）起復航',
    highlightTag: '步道與點燈無休・運河遊船 12/31–1/1 停駛',
    schedule: mkVerified(
      { status: 'open', hours: '步道 24h／遊船運航', note: '青之運河點燈至 22:30；遊船視天候調整' },
      {
        '2026-12-31': {
          status: 'special',
          hours: '步道 24h／遊船停駛',
          note: '運河點燈照常；遊船除夕全日停航',
        },
        '2027-01-01': {
          status: 'special',
          hours: '步道 24h／遊船停駛',
          note: '運河點燈照常；遊船元旦全日停航',
        },
        '2027-01-02': {
          status: 'open',
          hours: '步道 24h／遊船復航',
          note: '1/2 起遊船恢復運航（視天候調整）',
        },
      },
    ),
  },
  'spk-otaru-orgel': {
    verificationNote:
      '已驗證（otaru-orgel.co.jp 暨 otaruconoha.com 2026–2027 官方資訊）：年末年始無休，12/31 09:00–17:00、1/1 10:00–16:00、1/2 起恢復 09:00–18:00',
    highlightTag: '跨年元旦無休・1/1 縮短至 10:00–16:00',
    schedule: mkVerified(
      { status: 'open', hours: '09:00–18:00' },
      {
        '2026-12-31': { status: 'short', hours: '09:00–17:00', note: '除夕提前 17:00 閉館' },
        '2027-01-01': { status: 'short', hours: '10:00–16:00', note: '元旦縮短營業' },
      },
    ),
  },
  'spk-kitaichi-glass': {
    verificationNote:
      '已驗證（kitaichiglass.co.jp 2026–2027 官方公告）：年末年始無休，12/31 09:00–17:00、1/1 11:00–17:00、1/2–1/3 10:00–17:00、1/4 起恢復 09:00–18:00',
    highlightTag: '跨年元旦無休・1/1 11:00–17:00（北一廳照常）',
    floorNotes:
      '北一廳煤油燈咖啡館 12/31 09:00–17:00（L.O. 16:30）、1/1 11:00–17:00（L.O. 16:30）；三號館露台 12/31 10:00–17:00、1/1 11:00–17:00。',
    schedule: mkVerified(
      { status: 'open', hours: '09:00–18:00', note: '北一廳通常至 17:30（L.O. 17:00）' },
      {
        '2026-12-31': { status: 'short', hours: '09:00–17:00', note: '北一廳 L.O. 16:30' },
        '2027-01-01': { status: 'short', hours: '11:00–17:00', note: '元旦延後開門・北一廳 L.O. 16:30' },
        '2027-01-02': { status: 'short', hours: '10:00–17:00', note: '正月短縮營業' },
        '2027-01-03': { status: 'short', hours: '10:00–17:00', note: '正月短縮營業' },
      },
    ),
  },
  'spk-letao-main': {
    verificationNote:
      '已驗證（letao-brand.jp 2026–2027 官方公告）：年末年始無休，12/31 09:00–17:00、1/1 10:00–17:00、1/2–1/3 09:00–17:00（2F 喫茶 L.O. 均為 16:30），1/4 起恢復通常營業',
    highlightTag: '跨年元旦無休・12/31–1/3 均 17:00 閉館',
    schedule: mkVerified(
      { status: 'open', hours: '09:00–18:00' },
      {
        '2026-12-31': { status: 'short', hours: '09:00–17:00', note: '2F 喫茶 L.O. 16:30' },
        '2027-01-01': { status: 'short', hours: '10:00–17:00', note: '元旦 10:00 開・喫茶 L.O. 16:30' },
        '2027-01-02': { status: 'short', hours: '09:00–17:00', note: '2F 喫茶 L.O. 16:30' },
        '2027-01-03': { status: 'short', hours: '09:00–17:00', note: '2F 喫茶 L.O. 16:30' },
      },
    ),
  },
  'spk-sankaku-market': {
    verificationNote:
      '已驗證（otaru-takinami.com 2026–2027 官方公告）：場內指標店瀧波商店／食堂 12/31 07:00–15:00、1/1 休業（市場多數鮮魚與食堂元旦休業）、1/2–1/3 08:00–16:00',
    highlightTag: '注意：1/1 多數鮮魚店與食堂休業・1/2 重開',
    insiderTip:
      '市場個別攤商時段不一，以上以指標店瀧波商店／食堂公告為準；年末年始人潮擁擠，熱門海鮮丼食堂常提早截止候位。',
    schedule: mkVerified(
      { status: 'open', hours: '07:00–17:00', note: '依各店鋪（指標店約 07:00／08:00–17:00）' },
      {
        '2026-12-31': { status: 'short', hours: '07:00–15:00', note: '瀧波商店／食堂至 15:00；各店提早打烊' },
        '2027-01-01': { status: 'closed', hours: '多數店鋪休業', note: '瀧波商店／食堂等主要食堂公休' },
        '2027-01-02': { status: 'short', hours: '08:00–16:00', note: '指標店新年營業・客滿恐提早截單' },
        '2027-01-03': { status: 'short', hours: '08:00–16:00', note: '指標店新年營業・客滿恐提早截單' },
      },
    ),
  },
  'spk-tenguyama-ropeway': {
    verificationNote:
      '已驗證（chuo-bus.co.jp 暨 otaru.gr.jp 2026–2027 冬期官方公告）：冬期通常 09:00–20:00（上行末班 19:48），12/31 09:00–17:00、1/1 09:00–16:00（另設清晨初日出班次）、1/2–1/3 09:00–17:00',
    highlightTag: '1/1強風纜車暫停・原班表1/1 16:00下行末班',
    insiderTip:
      '12/31 與 1/2–1/3 下行末班提前至 17:00，1/1原班表16:00末班，但午間強風纜車與吊椅暫停、巴士9號停駛，雪公園、咖啡店及商店休業。不要依賴原時刻；後續日子另查。',
    schedule: mkVerified(
      { status: 'open', hours: '09:00–20:00', note: '上行末班 19:48／下行末班 20:00' },
      {
        '2026-12-31': { status: 'short', hours: '09:00–17:00', note: '除夕縮短・下行末班 17:00' },
        '2027-01-01': {
          status: 'special',
          hours: '纜車暫停／復航未確認',
          note: '1/1強風暫停，原下行末班16:00不保證；巴士亦停駛',
        },
        '2027-01-02': { status: 'short', hours: '09:00–17:00', note: '下行末班 17:00' },
        '2027-01-03': { status: 'short', hours: '09:00–17:00', note: '下行末班 17:00' },
      },
    ),
  },
  'spk-otaru-aquarium': {
    verificationNote:
      '已驗證（otaru.gr.jp 2026–2027 冬期營業公告）：冬期（2026/12/12–2027/02/23）年末年始無休，每日 10:00–16:00（最終入館 15:30）；海獸公園與遊樂園冬季封閉',
    highlightTag: '跨年元旦無休 10:00–16:00・企鵝雪中散步',
    schedule: mkVerified(
      {
        status: 'open',
        hours: '10:00–16:00',
        note: '冬期無休・最終入館 15:30（海獸公園冬季休止）',
      },
      {},
    ),
  },
  'spk-cts-terminal': {
    verificationNote:
      '已驗證（hokkaido-airports.com 暨 hre-net.com）：國內線航廈 05:00–23:30 跨年無休（商場餐廳多數營業，個別專櫃依官網）；哆啦A夢空中樂園已於 2025/07/14 永久閉館',
    highlightTag: '重要變更：哆啦A夢樂園已於 2025/07 永久閉館',
    insiderTip:
      '「哆啦A夢空中樂園」已於 2025/07/14 結束營業，切勿安排該景點。國內線伴手禮街與拉麵道場跨年元旦多數照常營業，但 12/31–1/3 機場極度擁擠，建議提早抵達。',
    schedule: mkVerified(
      {
        status: 'special',
        hours: '航廈 05:00–23:30',
        note: '多數商場餐廳無休（個別店鋪依官網）；哆啦A夢樂園已永久閉館',
      },
      {},
    ),
  },
  'spk-cts-onsen': {
    verificationNote:
      '已驗證（1000sai-chitose.or.jp 暨 visit-hokkaido.jp）：國內線航廈 4F 全年無休，跨年與元旦照常 10:00–翌 09:00 營業（最終受付 07:30，大浴場至 08:00）',
    highlightTag: '全年無休 10:00–翌 09:00（跨年過夜首選）',
    insiderTip:
      '深夜 01:00 後加收深夜費；航廈主廳夜間 23:30 左右閉館時須由指定夜間通道與電梯出入，年末年始人潮多可能啟動入場管制。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–翌 09:00', note: '全年無休・最終受付 07:30（大浴場至 08:00）' },
      {},
    ),
  },

  // ======================== 名古屋 / 愛知・三重 NAGOYA (32 newly verified) ========================
  'nagoya-parco': {
    verificationNote:
      '已驗證（parco.jp、nagoyajin.nagoya、chiikawabakery.jp 暨 prtimes.jp 2026–2027 公告）：12/31（四）與 1/1（五）全館休館、1/2（六）09:00–20:00 初売り；另南館將於 2027/02/28 結束營業',
    highlightTag: '重大注意：12/31 與 1/1 連休兩日・南館 2027/02 閉館',
    insiderTip:
      '名古屋 PARCO 除夕與元旦兩日全館休館，1/2 09:00 起開跑 PARCO GRAND BAZAR 與多檔快閃店。南館將於 2027/02/28 結束營業，西館、東館與 PARCO midi 持續營業。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–20:00', note: '餐廳與部分專櫃時段依各館異' },
      {
        '2026-12-30': UV('部分樓層與特展有短縮營業，確切閉館時刻請核對官網'),
        '2026-12-31': { status: 'closed', hours: '全館休館' },
        '2027-01-01': { status: 'closed', hours: '全館休館' },
        '2027-01-02': {
          status: 'hatsuuri',
          hours: '09:00–20:00',
          note: '09:00 初売り＆PARCO GRAND BAZAR 開跑',
        },
        '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '恢復通常營業' },
      },
    ),
  },
  'nagoya-nagashima-outlet': {
    verificationNote:
      '已驗證（三井 Outlet Park 2026–2027 公告 via eek.jp）：12/31 10:00–17:00、1/1 09:00–20:00 初売り、1/2–1/3 09:00–21:00 延長營業',
    highlightTag: '元旦 09:00 初売り・1/2–1/3 延長至 21:00',
    floorNotes:
      '美食街 12/31 10:30–17:00（L.O. 16:30）、1/1 10:00–20:00（L.O. 19:30）、1/2–1/3 10:00–21:00（L.O. 20:30）；個別餐廳時段依店鋪異。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–20:00' },
      {
        '2026-12-31': { status: 'short', hours: '10:00–17:00', note: '美食街 10:30–17:00（L.O. 16:30）' },
        '2027-01-01': {
          status: 'hatsuuri',
          hours: '09:00–20:00',
          note: '元旦提前 1 小時初売り・美食街 10:00–20:00',
        },
        '2027-01-02': {
          status: 'hatsuuri',
          hours: '09:00–21:00',
          note: '延長營業至 21:00・美食街 10:00–21:00',
        },
        '2027-01-03': {
          status: 'hatsuuri',
          hours: '09:00–21:00',
          note: '延長營業至 21:00・美食街 10:00–21:00',
        },
      },
    ),
  },
  'nagoya-nabana': {
    verificationNote:
      '已驗證（nagashima-onsen.co.jp 2026–2027 官方公告）：年末年始無休點燈，12/28–31 比照假日 10:00–22:00（餐廳 L.O. 21:00），1/2 17:10 舉辦彼得兔點燈式；2027/01/06–07 維護休業',
    highlightTag: '跨年元旦無休點燈・12/29–31 開至 22:00（1/6–7 休）',
    insiderTip:
      '入村受理至閉園前 30 分鐘；年末年始窗口排隊時間長，建議提前於便利商店購票。2027/01/06（三）與 01/07（四）維護休業。',
    schedule: mkVerified(
      {
        status: 'special',
        hours: '照常營業點燈（閉園見官網）',
        note: '日沒後點燈（通常至 21:00 或 22:00）；1/6–1/7 維護休園',
      },
      {
        '2026-12-29': { status: 'special', hours: '10:00–22:00', note: '比照假日延長・最終入村 21:30' },
        '2026-12-30': { status: 'special', hours: '10:00–22:00', note: '比照假日延長・最終入村 21:30' },
        '2026-12-31': { status: 'special', hours: '10:00–22:00', note: '餐廳 L.O. 21:00・最終入村 21:30' },
        '2027-01-01': {
          status: 'special',
          hours: '元旦無休點燈（閉園見官網）',
          note: '日沒後點燈・建議超商預購門票',
        },
        '2027-01-02': {
          status: 'special',
          hours: '10:00–22:00',
          note: '週六假日延長・17:10 彼得兔點燈式',
        },
      },
    ),
  },
  'ngo-mitsukoshi-sakae': {
    verificationNote:
      '已驗證（mistore.jp 2026–2027 官方公告）：12/31 B1 食品 09:00–18:00／其他樓層 10:00–18:00、1/1 全館休業、1/2 全館 09:00–19:00 初売り',
    highlightTag: '1/1 休業・1/2 09:00 提早開門初売り',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–20:00', note: 'B2–3F 與 9F 餐廳至 20:00；4–9F 物販至 19:00' },
      {
        '2026-12-31': {
          status: 'short',
          hours: '10:00–18:00',
          note: 'B1 食品 09:00–18:00；全館 18:00 閉館',
        },
        '2027-01-01': { status: 'closed', hours: '全館休業' },
        '2027-01-02': {
          status: 'hatsuuri',
          hours: '09:00–19:00',
          note: '09:00 初売り（視人潮恐提早開門）',
        },
        '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '恢復通常營業' },
      },
    ),
  },
  'ngo-lachic': {
    verificationNote:
      '已驗證（lachic.jp 暨 machikiji.com 2026–2027 公告）：12/31 全館 11:00–18:00、1/1 全館休業、1/2 B1–6F 09:00–19:00／7–8F 餐廳 11:00–20:00、1/3 起通常營業',
    highlightTag: '1/1 休業・1/2 09:00 初売り（餐廳 11:00 開）',
    schedule: mkVerified(
      { status: 'open', hours: '11:00–21:00', note: '7–8F 餐廳 11:00–22:00' },
      {
        '2026-12-31': { status: 'short', hours: '11:00–18:00', note: '全館 18:00 閉館' },
        '2027-01-01': { status: 'closed', hours: '全館休業' },
        '2027-01-02': {
          status: 'hatsuuri',
          hours: '09:00–19:00',
          note: 'B1–6F 09:00 初売り；7–8F 餐廳 11:00–20:00',
        },
        '2027-01-03': { status: 'hatsuuri', hours: '11:00–21:00', note: '7–8F 餐廳至 22:00' },
      },
    ),
  },
  'ngo-chunichi-building': {
    verificationNote:
      '已驗證（chunichi-bldg.co.jp 暨 chunichi-building.jp 2026–2027 官方公告）：商業區 12/31 至 18:00、1/1 全館休業、1/2 起通常營業（商店 10:00–20:00／餐廳 11:00–23:00）；全國物產觀光中心多為 12/29–1/3 休業',
    highlightTag: '12/31 至 18:00・1/1 休業・1/2 恢復通常營業',
    schedule: mkVerified(
      {
        status: 'open',
        hours: '10:00–20:00',
        note: '餐廳 11:00–23:00；全國物產觀光中心 12/29–1/3 休業',
      },
      {
        '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '商業區提前至 18:00 閉館' },
        '2027-01-01': { status: 'closed', hours: '全館休業', note: '飯店內餐廳等依個別公告' },
        '2027-01-02': {
          status: 'hatsuuri',
          hours: '10:00–20:00',
          note: '商業區恢復通常營業・餐廳至 23:00',
        },
      },
    ),
  },
  'ngo-oasis-21': {
    verificationNote:
      '已驗證（shachihoko.news 暨 hiroset.com 2026–2027 大規模整修公告）：屋頂「水之宇宙船」自 2026/11/04 至 2027/04/30 全面封閉施工無法登頂，地上與地下部分區域封閉；部分商店、觀光案內所與夜間點燈照常',
    highlightTag: '重大施工警示：屋頂「水之宇宙船」封閉至 2027/04/30',
    insiderTip:
      '綠洲 21 正進行開業以來最大規模整修，跨年期間無法登上屋頂「水之宇宙船」拍照，但外觀夜間點燈每日照常亮燈，地下東西通道與觀光案內所仍開放。',
    schedule: mkVerified(
      {
        status: 'special',
        hours: '屋頂封閉／點燈照常',
        note: '水之宇宙船 2026/11/04–2027/04/30 全面封閉；部分店鋪營業',
      },
      {},
    ),
  },
  'ngo-mirai-tower': {
    verificationNote:
      '已驗證（nagoya-tv-tower.co.jp 暨 kuronekoshop.jp 2026–2027 官方公告）：展望台日間 10:00–16:00、夜間 NAKED 光雕 17:00–21:00（週六 1/2 至 21:40）；1/1 06:00–08:00 限預約專票初日出營業',
    highlightTag: '1/1 06:00 預約制初日出・日夜分場無休（16–17 時清場）',
    floorNotes:
      '日間 10:00–16:00（最終入場 15:40），16:00–17:00 換場清場暫停入場；夜間 NAKED 光雕秀 17:00–21:00（最終入場 20:40，週六至 21:40／21:20，成人 1,800 日圓）。1/1 初日出專場須事前於 Boo-Woo 購票，無當日券。',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–16:00／17:00–21:00', note: '16:00–17:00 清場；夜間光雕特別票價' },
      {
        '2027-01-01': {
          status: 'special',
          hours: '10:00–16:00／17:00–21:00',
          note: '06:00–08:00 僅限預約專票初日出；日夜一般營業照常',
        },
        '2027-01-02': {
          status: 'special',
          hours: '10:00–16:00／17:00–21:40',
          note: '週六夜間延長至 21:40（最終入場 21:20）',
        },
      },
    ),
  },
  'ngo-donki-sakae': {
    verificationNote:
      '已驗證（nagoya-info.jp 暨 ppih.co.jp 官方資訊）：唐吉訶德榮本店原則全年無休 24 小時營業，2026–2027 跨年與元旦維持 24 小時營業',
    highlightTag: '全年無休 24 小時營業・榮商圈跨夜補貨首選',
    schedule: mkVerified(
      { status: 'open', hours: '24 小時營業', note: '全年無休（如遇大樓點檢或管制依現場公告）' },
      {},
    ),
  },
  'ngo-meitetsu-dept': {
    verificationNote:
      '已驗證（e-meitetsu.com 暨 meitetsu.co.jp 官方公告）：名鐵百貨店本店已於 2026/02/28（六）正式結束 71 年營業（永久閉店）；跡地名鐵大樓 B1F–4F 已由 Yodobashi 名鐵名古屋店進駐',
    highlightTag: '重大變更：已於 2026/02/28 永久閉店（勿撲空）',
    insiderTip:
      '名鐵百貨店本店已於 2026 年 2 月底走入歷史，2026–2027 跨年期間已不存在；原名鐵大樓低樓層現為 2026/09 新開幕的 Yodobashi 名鐵名古屋店。',
    schedule: mkVerified(
      {
        status: 'closed',
        hours: '已於 2026/02 永久閉店',
        note: '名鐵百貨店本店已結束營業；跡地已由 Yodobashi 進駐',
      },
      {},
    ),
  },
  'ngo-midland-square': {
    verificationNote:
      '已驗證（midland-square.com 暨 pc-k.co.jp 2026–2027 官方公告）：展望台 12/31 11:00–18:00、1/1 僅 05:30–08:30 預約制初日出專場（無當日券／日間休館）、1/2 起 11:00–22:00；商業區 1/1 休、1/2 僅餐飲與部分精品、1/3 初売り',
    highlightTag: '1/1 展望台僅限預約初日出（日間休館）・1/2 恢復',
    floorNotes:
      'Sky Promenade 展望台 12/31 11:00–18:00（最終入場 17:30）、1/1 05:30–08:30（最終入場 08:00，限事前購票無當日券，其餘時段休館）、1/2 起 11:00–22:00（最終入場 21:30）。館內商業區 1/1 全館休館（影城無休），1/2 僅餐飲食物販與 1F 部分精品營業，1/3 全面初売り。',
    schedule: mkVerified(
      { status: 'open', hours: '11:00–22:00', note: 'Sky Promenade 最終入場 21:30' },
      {
        '2026-12-31': {
          status: 'short',
          hours: '11:00–18:00',
          note: '最終入場 17:30；館內商店至 18:00／餐廳僅午餐',
        },
        '2027-01-01': {
          status: 'special',
          hours: '05:30–08:30（僅預約初日出）',
          note: '無當日券；日間展望台與商業區休館（影城無休）',
        },
        '2027-01-02': {
          status: 'open',
          hours: '11:00–22:00',
          note: '展望台通常營業；商場僅餐飲與部分精品開',
        },
        '2027-01-03': {
          status: 'hatsuuri',
          hours: '11:00–22:00',
          note: '展望台與全館商業區全面恢復初売り',
        },
      },
    ),
  },
  'ngo-esca': {
    verificationNote:
      '已驗證（esca-sc.com 2026–2027 官方公告）：2027/01/01（五）全館休業（停車場 06:00–24:00 照常），12/31 多數店鋪縮短營業，1/2 起恢復營業',
    highlightTag: '1/1 全館休業・12/31 多數餐飲縮時',
    schedule: mkVerified(
      { status: 'open', hours: '依各店通常營業', note: '個別餐廳與土產店時段依官網' },
      {
        '2026-12-31': {
          status: 'short',
          hours: '大晦日多數縮短營業',
          note: '部分餐廳約至 19:00（L.O. 18:00），依各店公告',
        },
        '2027-01-01': { status: 'closed', hours: '全館休業', note: '僅 ESCA 停車場 06:00–24:00 照常' },
        '2027-01-02': { status: 'hatsuuri', hours: '1/2 恢復營業', note: '部分餐廳採正月特別時段' },
      },
    ),
  },
  'ngo-bic-camera': {
    verificationNote:
      '已驗證（biccamera.co.jp 暨 biccamera.com 2026–2027 官方公告）：12/31 10:00–21:00、1/1 元旦 10:00–19:00（縮短 2 小時）、1/2 與 1/3 10:00–21:00 照常營業',
    highlightTag: '元旦照常營業 10:00–19:00・跨年無休',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–21:00' },
      {
        '2026-12-31': { status: 'open', hours: '10:00–21:00', note: '除夕維持通常時段' },
        '2027-01-01': { status: 'short', hours: '10:00–19:00', note: '元旦照常營業・提前至 19:00 閉館' },
        '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00' },
        '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00' },
      },
    ),
  },
  'ngo-yodobashi': {
    verificationNote:
      '已驗證（yodobashi.com 暨 ryutsuu.biz 2026 官方資訊）：原名古屋松坂屋店已於 2026/02/01 閉店，2026/09/16 搬遷開幕為「Yodobashi 名鐵名古屋店」（舊名鐵百貨店本館 B1F–4F，通常 09:30–22:00，2027/01/02–03 舉辦新春活動）',
    highlightTag: '重要搬遷：松坂屋店已閉店・2026/09 遷至名鐵名古屋大樓',
    insiderTip:
      '切勿前往松坂屋找 Yodobashi！新門市「マルチメディア名鉄名古屋店」位於名鐵名古屋站直結之舊名鐵百貨本館 B1F–4F；2026–2027 為新店首個跨年，12/31 與 1/1 確切縮時請查官網最新公告。',
    schedule: mkVerified(
      {
        status: 'open',
        hours: '09:30–22:00',
        note: '已遷移至名鐵名古屋店（舊名鐵百貨本館 B1F–4F）',
      },
      {
        '2026-12-31': UV('原松坂屋店已閉店；名鐵名古屋新店除夕確切縮時時刻請核對官網'),
        '2027-01-01': UV('原松坂屋店已閉店；名鐵名古屋新店元旦初売り確切時刻請核對官網'),
        '2027-01-02': {
          status: 'special',
          hours: '新店營業（確切時刻見官網）',
          note: '名鐵名古屋店舉辦新春紀念攝影會',
        },
        '2027-01-03': {
          status: 'special',
          hours: '新店營業（確切時刻見官網）',
          note: '名鐵名古屋店舉辦新春紀念攝影會',
        },
      },
    ),
  },
  'ngo-osu-kannon': {
    verificationNote:
      '已驗證（osu-kannon.jp 官方初詣公告）：12/31 深夜起至元旦晚間連續參拜、1/1 00:00 除夜之鐘與元朝護摩、1/1–1/3 10:00–17:00 新年初護摩祈禱會（三日限由仁王門排隊；御朱印採紙朱印）',
    highlightTag: '12/31 跨夜參拜・1/1–1/3 限由仁王門進場',
    insiderTip:
      '1/1–1/3 參拜動線僅限自仁王門排隊進入本堂，境內不設屋台露店；授與所約 09:00–17:00 開放，御朱印一律改發紙朱印。',
    schedule: mkVerified(UV('當日確切時刻尚未公布，請核對官網'), {
      '2026-12-31': {
        status: 'special',
        hours: '深夜起連續開門',
        note: '00:00 除夜之鐘（鐘つき券限額預售）與元朝護摩',
      },
      '2027-01-01': {
        status: 'special',
        hours: '通宵至晚間參拜',
        note: '10:00–17:00 初護摩祈禱・授與所約 09:00–17:00',
      },
      '2027-01-02': {
        status: 'special',
        hours: '日間至約 19:00',
        note: '10:00–17:00 初護摩祈禱・限仁王門排隊',
      },
      '2027-01-03': {
        status: 'special',
        hours: '日間至約 19:00',
        note: '10:00–17:00 初護摩祈禱・限仁王門排隊',
      },
    }),
  },
  'ngo-asunal-kanayama': {
    verificationNote:
      '已驗證（asunal.jp 2026–2027 官方公告）：2027/01/01（五）全館休館，12/31 各店多縮短營業，1/2 起新年營業（各專櫃時刻依官網）',
    highlightTag: '1/1 全館休館・1/2 新年營業',
    schedule: mkVerified(
      { status: 'open', hours: '依各專櫃通常營業', note: '個別餐廳與店鋪時段見官網' },
      {
        '2026-12-31': { status: 'short', hours: '大晦日多數縮短營業', note: '確切閉館時刻依各店公告' },
        '2027-01-01': { status: 'closed', hours: '全館休館', note: '部分設施例外' },
        '2027-01-02': { status: 'hatsuuri', hours: '1/2 起營業', note: '初売り與正月時段依各店公告' },
      },
    ),
  },
  'ngo-noritake-aeon': {
    verificationNote:
      '已驗證（aeonmall.jp 暨 noritake.co.jp 2026–2027 官方公告）：AEON Mall 跨年無休（12/31 專門店 10:00–20:00、1/1 09:00–21:00）；則武之森工藝中心與博物館 12/26–1/3 休館（1/4 重開）',
    highlightTag: 'AEON 元旦 09:00 無休・則武之森博物館 12/26–1/3 休館',
    floorNotes:
      'AEON Mall Nagoya Noritake Garden：12/31 專門店／美食街 10:00–20:00、餐廳 11:00–20:00、超市 08:00–20:30；1/1 專門店／美食街 09:00–21:00、餐廳 11:00–22:00、超市 09:00–22:00；1/2 起恢復通常。則武之森：博物館／工藝中心／畫廊／Kiln 餐廳 12/26–1/3 休館；商店 12/31 至 16:00、1/1–1/2 休；咖啡廳 12/28–1/2 休。',
    schedule: mkVerified(
      {
        status: 'open',
        hours: 'AEON 10:00–21:00',
        note: '餐廳 11:00–22:00；則武之森博物館 1/4 起開館',
      },
      {
        '2026-12-29': {
          status: 'special',
          hours: 'AEON 10:00–21:00',
          note: '則武之森博物館與餐廳休館（商店營業）',
        },
        '2026-12-30': {
          status: 'special',
          hours: 'AEON 10:00–21:00',
          note: '則武之森博物館與餐廳休館（商店營業）',
        },
        '2026-12-31': {
          status: 'short',
          hours: 'AEON 10:00–20:00',
          note: '超市至 20:30；則武之森商店至 16:00／博物館休',
        },
        '2027-01-01': {
          status: 'hatsuuri',
          hours: 'AEON 09:00–21:00',
          note: '元旦初売り・餐廳至 22:00；則武之森設施全面休',
        },
        '2027-01-02': {
          status: 'hatsuuri',
          hours: 'AEON 10:00–21:00',
          note: 'AEON 通常營業；則武之森博物館與商店仍休',
        },
        '2027-01-03': {
          status: 'special',
          hours: 'AEON 10:00–21:00',
          note: '則武之森博物館休館（明日 1/4 重開）',
        },
      },
    ),
  },
  'ngo-toyota-commemorative': {
    verificationNote:
      '已驗證（tcmit.org、miniiku-trip.jp 暨 trip-jp.com 2026–2027 官方公告）：2026/12/26（六）至 2027/01/04（一）連續休館（含年末週末與週一休館日）',
    highlightTag: '地雷警告：12/26–1/4 長期休館（涵蓋整個跨年）',
    schedule: mkVerified(
      { status: 'closed', hours: '年末年始休館', note: '2026/12/26–2027/01/04 連續休館' },
      {
        '2027-01-05': UV(
          '本館原則 1/5 起開館 09:30–17:00，惟官網試作工場等預約系統標示 1/5 休館，行前請核對官網行事曆',
        ),
      },
    ),
  },
  'ngo-scmaglev-park': {
    verificationNote:
      '已驗證（jr-central.co.jp、pref.aichi.jp 暨 pc-k.co.jp 2026–2027 官方行事曆）：2026/12/28（一）至 2027/01/01（五）休館，1/2（六）至 1/4（一）開館 10:00–17:30，1/5（二）逢週二常規休館',
    highlightTag: '12/28–1/1 休館・1/2–1/4 開館・1/5 週二休館',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–17:30', note: '最終入館 17:00' },
      {
        '2026-12-29': { status: 'closed', hours: '年末休館' },
        '2026-12-30': { status: 'closed', hours: '年末休館' },
        '2026-12-31': { status: 'closed', hours: '年末休館' },
        '2027-01-01': { status: 'closed', hours: '元旦休館' },
        '2027-01-02': { status: 'special', hours: '10:00–17:30', note: '新年開館首日・新春活動' },
        '2027-01-05': { status: 'closed', hours: '週二休館日' },
      },
    ),
  },
  'ngo-legoland': {
    verificationNote:
      '已驗證（legoland.jp 暨 prtimes.jp 2026–2027 官方活動公告）：年末年始無休營業（10:00–18:00，部分日 09:30 開），12/31 17:40 舉辦兒童跨年倒數、1/1–1/12 舉辦 Happy New Year 2027',
    highlightTag: '跨年元旦無休・12/31 17:40 兒童跨年倒數秀',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–18:00', note: '部分旺季日 09:30 開園，詳見官網行事曆' },
      {
        '2026-12-31': {
          status: 'special',
          hours: '10:00–18:00',
          note: '17:40 起兒童跨年倒數秀（觀賞區恐須預約）',
        },
        '2027-01-01': {
          status: 'special',
          hours: '10:00–18:00',
          note: '元旦無休・Happy New Year 2027 開跑',
        },
        '2027-01-02': { status: 'special', hours: '10:00–18:00', note: '新春限定秀與繪馬體驗' },
        '2027-01-03': { status: 'special', hours: '10:00–18:00', note: '新春限定秀與繪馬體驗' },
      },
    ),
  },
  'ngo-tokugawa-en': {
    verificationNote:
      '已驗證（tokugawaen.aichi.jp 暨 tokugawa-art-museum.jp 2026–2027 官方公告）：德川園 12/28–1/1 休園、1/2–1/3 開園（冬牡丹）、1/4 週一休園、1/5 開園；德川美術館 12/14–1/4 長期休館、1/5 10:00 開館',
    highlightTag: '重要落差：德川園 1/2 開・德川美術館休至 1/4',
    insiderTip:
      '德川園與德川美術館休館日程不同！1/2–1/3 僅日本庭園開放賞冬牡丹，德川美術館須待 1/5（二）10:00 才開館，且 1/4（一）兩處皆休。',
    schedule: mkVerified(
      { status: 'closed', hours: '德川園＆美術館雙休' },
      {
        '2027-01-02': {
          status: 'special',
          hours: '園 09:30–17:30／館休',
          note: '德川園冬牡丹開園（最終入園 17:00）；美術館休館至 1/4',
        },
        '2027-01-03': {
          status: 'special',
          hours: '園 09:30–17:30／館休',
          note: '德川園開園；德川美術館休館至 1/4',
        },
        '2027-01-04': { status: 'closed', hours: '德川園＆美術館雙休', note: '逢週一雙邊休館' },
        '2027-01-05': {
          status: 'open',
          hours: '園 09:30–17:30／館 10:00 開',
          note: '德川美術館新年開館首日',
        },
      },
    ),
  },
  'ngo-science-museum': {
    verificationNote:
      '已驗證（city.nagoya.jp 暨 pc-k.co.jp 2026–2027 官方行事曆）：因 12/28 與 1/4 均逢週一休館日與年末年始休館（12/29–1/3）銜接，12/28–1/4 連續休館 8 天，1/5（二）09:30–17:00 開館',
    highlightTag: '地雷警告：12/28–1/4 連休 8 天・1/5 開館',
    schedule: mkVerified(
      { status: 'closed', hours: '年末年始休館', note: '12/28–1/4 連休 8 日（含週一休館）' },
      {
        '2027-01-05': {
          status: 'open',
          hours: '09:30–17:00',
          note: '新年開館首日・最終入館 16:30',
        },
      },
    ),
  },
  'ngo-city-art-museum': {
    verificationNote:
      '已驗證（city.nagoya.jp 暨 prtimes.jp 2026–2027 官方公告）：12/29–1/2 休館，1/3（日）與 1/4（一）特別開館 09:30–17:00（最終入館 16:30），1/5（二）振替休館',
    highlightTag: '1/3–1/4 特別開館・注意 1/5（二）振替休館',
    insiderTip:
      '同在白川公園內，名古屋市科學館休至 1/4，但名古屋市美術館 1/3 與 1/4（週一）特別開館，反而於 1/5（週二）振替休館，行程切勿混淆。',
    schedule: mkVerified(
      { status: 'closed', hours: '年末年始休館' },
      {
        '2027-01-03': {
          status: 'special',
          hours: '09:30–17:00',
          note: '新年特別開館・最終入館 16:30（OSAMU GOODS 展）',
        },
        '2027-01-04': {
          status: 'special',
          hours: '09:30–17:00',
          note: '週一特別開館・最終入館 16:30',
        },
        '2027-01-05': { status: 'closed', hours: '振替休館日', note: '因應 1/4 週一開館補休' },
      },
    ),
  },
  'ngo-higashiyama-zoo': {
    verificationNote:
      '已驗證（city.nagoya.jp、pc-k.co.jp 暨 8agarage.co.jp 2026–2027 官方行事曆）：2026/12/28（一）至 2027/01/01（五）休園，1/2–1/3 開園 09:00–16:50，1/4（一）週一休園，1/5（二）開園',
    highlightTag: '12/28–1/1 休園・1/2–1/3 開園・1/4 週一休園',
    schedule: mkVerified(
      { status: 'open', hours: '09:00–16:50', note: '入園售票至 16:30' },
      {
        '2026-12-29': { status: 'closed', hours: '年末休園' },
        '2026-12-30': { status: 'closed', hours: '年末休園' },
        '2026-12-31': { status: 'closed', hours: '年末休園' },
        '2027-01-01': { status: 'closed', hours: '元旦休園' },
        '2027-01-02': { status: 'special', hours: '09:00–16:50', note: '新年開園・新春活動' },
        '2027-01-03': { status: 'special', hours: '09:00–16:50', note: '新春活動・明日週一休園' },
        '2027-01-04': { status: 'closed', hours: '週一休園日' },
      },
    ),
  },
  'ngo-aichi-art-museum': {
    verificationNote:
      '已驗證（apmoa.museum 暨 pref.aichi.jp 2026–2027 官方展期與休館公告）：12/28–1/3 年末年始休館、1/4 週一休館，且 2026/12/14 至 2027/01/28 為換展整理休館期（下檔企劃展 1/29 開幕）',
    highlightTag: '地雷警告：跨年至 1 月下旬因換展與年末年始全期休館',
    schedule: mkVerified(
      {
        status: 'closed',
        hours: '年末年始／換展休館',
        note: '全館整理期休館，下檔企劃展 2027/01/29 開幕',
      },
      {},
    ),
  },
  'ngo-kinshachi-yokocho': {
    verificationNote:
      '已驗證（kinshachi-yokocho.com 2026–2027 官方公告）：配合名古屋城休園，12/29–1/1 原則休業，僅矢場とん與鳥開（12/31–1/1 10:30–17:30）、あんかけ太郎（12/29–1/1 11:00–21:00）等少數店鋪特別營業；1/2 起全面復業',
    highlightTag: '12/29–1/1 多數休業（少數名店特開）・1/2 全面復業',
    schedule: mkVerified(
      { status: 'open', hours: '1/2 起恢復通常營業', note: '配合名古屋城初開門；個別公休依店鋪' },
      {
        '2026-12-29': {
          status: 'special',
          hours: '多數休業（少數店開）',
          note: '那古野茶屋、あんかけ太郎等少數特別營業',
        },
        '2026-12-30': {
          status: 'special',
          hours: '多數休業（少數店開）',
          note: '那古野茶屋、あんかけ太郎等少數特別營業',
        },
        '2026-12-31': {
          status: 'special',
          hours: '多數休業（少數店開）',
          note: '矢場とん、鳥開 10:30–17:30 等少數特別營業',
        },
        '2027-01-01': {
          status: 'special',
          hours: '多數休業（少數店開）',
          note: '矢場とん、鳥開 10:30–17:30 等少數特別營業',
        },
      },
    ),
  },
  'ngo-inuyama-castle': {
    verificationNote:
      '已驗證（city.inuyama.aichi.jp 暨 inuyama-castle.jp 2026–2027 官方公告）：12/29–12/31 休城、1/1 元旦起照常開城 09:00–17:00（最終入場 16:30）；2027/01/04 起天守展開修理工程，部分入場受限',
    highlightTag: '12/29–31 休城・1/1 元旦開城・1/4 起天守修理限流',
    insiderTip:
      '國寶犬山城於元旦即開城，是 1/1 少數正常開放的重量級文化景點；2027/01/04 起因天守修理工程有部分入場限制，建議優先安排 1/1–1/3 造訪。',
    schedule: mkVerified(
      { status: 'open', hours: '09:00–17:00', note: '最終入場 16:30' },
      {
        '2026-12-29': { status: 'closed', hours: '年末休城' },
        '2026-12-30': { status: 'closed', hours: '年末休城' },
        '2026-12-31': { status: 'closed', hours: '年末休城' },
        '2027-01-01': { status: 'special', hours: '09:00–17:00', note: '元旦照常開城・最終入場 16:30' },
        '2027-01-04': {
          status: 'special',
          hours: '09:00–17:00',
          note: '1/4 起天守修理工程，部分區域入場受限',
        },
        '2027-01-05': {
          status: 'special',
          hours: '09:00–17:00',
          note: '天守修理工程期間，部分區域入場受限',
        },
      },
    ),
  },
  'ngo-meiji-mura': {
    verificationNote:
      '已驗證（meijimura.com 暨 pc-k.co.jp 2026–2027 官方行事曆）：12/30 照常開村、12/31（四）與 1/1（五）休村兩日、1/2 起開村 10:00–16:00（最終入村 15:30）',
    highlightTag: '12/31 與 1/1 休村・1/2 起 10:00–16:00 開村',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–16:00', note: '冬期時段・最終入村 15:30' },
      {
        '2026-12-31': { status: 'closed', hours: '年末休村' },
        '2027-01-01': { status: 'closed', hours: '元旦休村' },
        '2027-01-02': { status: 'open', hours: '10:00–16:00', note: '新年開村・最終入村 15:30' },
      },
    ),
  },
  'ngo-nagashima-spaland': {
    verificationNote:
      '已驗證（nagashima-onsen.co.jp 2026–2027 官方資訊）：年末年始無休（冬期通常 09:30–17:00，依每日公式行事曆），已不再舉辦跨年通宵倒數與煙火；湯あみの島元旦 09:30–23:00 營業',
    highlightTag: '跨年無休・不辦跨年通宵倒數・湯あみの島 09:30–23:00',
    schedule: mkVerified(
      { status: 'open', hours: '09:30–17:00', note: '依每日官網行事曆；最終入園閉園前 1 小時' },
      {
        '2026-12-31': {
          status: 'special',
          hours: '09:30–17:00',
          note: '無跨年通宵與煙火活動（確切開閉園以官網日曆為準）',
        },
        '2027-01-01': {
          status: 'special',
          hours: '元旦無休（依公式日曆）',
          note: '湯あみの島 09:30–23:00（入浴 10:00 起／受付 22:00 止）',
        },
        '2027-01-02': { status: 'special', hours: '09:30–17:00', note: '園內彼得兔見面會活動' },
      },
    ),
  },
  'ngo-ise-jingu': {
    verificationNote:
      '已驗證（impress.co.jp 暨 tobamarche.jp 2026–2027 伊勢神宮年末年始參拜公告）：12/31 05:00 開門〜終日通宵、1/1–1/4 24 小時終日參拜、1/5 連續開放至 20:00 閉門（09:00–15:00 左右有警方隨身物品安檢）',
    highlightTag: '12/31 05:00 至 1/5 20:00 連續開放（無夜間閉門）',
    insiderTip:
      '神域雖終日開放，但授與所與御朱印夜間恐休止；1/5 日間實施警方手提行李安檢，且元旦期間交流道實施出口管制與 Park & Bus Ride 接駁，建議搭近鐵電車前往。',
    schedule: mkVerified(UV('當日確切時刻尚未公布，請核對官網（12 月冬季通常 05:00–17:00）'), {
      '2026-12-31': { status: 'special', hours: '05:00–通宵開放', note: '內宮外宮自清晨起終夜開放' },
      '2027-01-01': { status: 'special', hours: '24 小時開放', note: '初詣最高峰・周邊大幅交管' },
      '2027-01-02': { status: 'special', hours: '24 小時開放', note: '建議搭近鐵電車避開車潮' },
      '2027-01-03': { status: 'special', hours: '24 小時開放', note: '授與所時段依現場公告' },
      '2027-01-04': { status: 'special', hours: '24 小時開放', note: '終日參拜持續' },
      '2027-01-05': {
        status: 'special',
        hours: '00:00–20:00',
        note: '延續通宵至 20:00 閉門；日間 09:00–15:00 左右實施警方安檢',
      },
    }),
  },
  'ngo-okage-yokocho': {
    verificationNote:
      '已驗證（okageyokocho.com 2026–2027 官方特別營業公告）：2026/12/26（六）至 2027/01/05（二）實施年末年始特別營業，12/31 21:00 左右起終夜跨年營業延續至元旦晚間（個別店鋪與凌晨整備休息時間異）',
    highlightTag: '12/31 跨夜營業至元旦・12/26–1/5 特別營業期間',
    schedule: mkVerified(
      { status: 'special', hours: '年末年始特別營業', note: '12/26–1/5 期間各店依官網特別時刻' },
      {
        '2026-12-31': {
          status: 'special',
          hours: '約 09:30–17:00／21:00 起跨夜',
          note: '傍晚多數整備休息後於夜間起終夜營業',
        },
        '2027-01-01': {
          status: 'special',
          hours: '跨夜延續至約 19:30',
          note: '凌晨 03:00–05:00 部分店鋪暫休整備，各店時段異',
        },
      },
    ),
  },
  'ngo-tokoname-aeon': {
    verificationNote:
      '已驗證（aeonmall.jp 2026–2027 官方公告）：12/31 專門店 10:00–20:00（餐廳 11:00–21:00／超市 09:00–21:00）、1/1 專門店 09:00–21:00（餐廳 10:00–22:00／超市 08:00–21:00）、1/2 起恢復通常營業',
    highlightTag: '元旦 09:00 提早初売り・跨年無休（鄰近中部機場）',
    schedule: mkVerified(
      { status: 'open', hours: '10:00–21:00', note: '專門店街；餐廳與超市時段依官網' },
      {
        '2026-12-31': {
          status: 'short',
          hours: '10:00–20:00',
          note: '餐廳 11:00–21:00／AEON Style 09:00–21:00',
        },
        '2027-01-01': {
          status: 'hatsuuri',
          hours: '09:00–21:00',
          note: '元旦初売り・餐廳 10:00–22:00／超市 08:00–21:00',
        },
        '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: '恢復通常營業' },
        '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00' },
      },
    ),
  },
}
