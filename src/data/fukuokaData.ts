import { DAZAIFU_BUS_NEW_YEAR, FUKUOKA_SUBWAY_NYE, FUKUOKA_SHRINE_BUS, FUKUOKA_CITY_FERRY } from './fukuokaHolidayTransit'
export type DateKey =
  | '2026-12-29'
  | '2026-12-30'
  | '2026-12-31'
  | '2027-01-01'
  | '2027-01-02'
  | '2027-01-03'
  | '2027-01-04'
  | '2027-01-05'

export type DayStatus = 'open' | 'short' | 'hatsuuri' | 'closed' | 'special'

export type VenueArea = '博多' | '天神・中洲' | '百道濱・海灣' | '太宰府・近郊'

export type VenueCategory = '商場百貨' | '景點設施' | '神社寺廟'

export interface DaySchedule {
  status: DayStatus
  hours: string
  note?: string
}

export interface Venue {
  id: string
  name: string
  jpName: string
  area: VenueArea
  category: VenueCategory
  highlightTag: string
  transit: string
  verificationLevel: 'verified' | 'unverified'
  verificationNote: string
  officialUrl: string
  floorNotes: string
  insiderTip: string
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
  area: VenueArea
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

export const DAYS: DayMeta[] = [
  {
    key: '2026-12-29',
    shortDate: '12/29',
    weekday: '二',
    jpLabel: '年末',
    tag: '最後常規採買',
    headline: '百貨多數正常營業，美術館與庭園開始休館',
    strategy:
      '博多與天神主要商場全線正常營業，適合先完成藥妝與服飾採購。需避開已進入年末休館的福岡市美術館、大濠公園日本庭園、福岡亞洲美術館與動植物園。',
    crowdLevel: '繁忙',
  },
  {
    key: '2026-12-30',
    shortDate: '12/30',
    weekday: '三',
    jpLabel: '年末',
    tag: '年貨採買高峰',
    headline: '市區商場最後全日檔期，鳥栖 Outlets 提早閉館',
    strategy:
      '鳥栖 Premium Outlets 當日縮短至 19:00；市區百貨食品樓層擠滿採買年節御節料理的當地人。福岡市地下鐵由 12/30 至 1/3 採休日班表。',
    crowdLevel: '繁忙',
  },
  {
    key: '2026-12-31',
    shortDate: '12/31',
    weekday: '四',
    jpLabel: '大晦日',
    tag: '全城提早打烊',
    headline: '多數商場 17:00 至 18:00 閉館，夜間轉往跨年與初詣',
    strategy:
      '除夕務必在 17:00 前結束百貨購物與採買晚餐，並提前預訂除夕夜餐廳。西鐵已公布天神至太宰府的跨年通宵班次；福岡市地鐵空港線、箱崎線與七隈線於 1/1 凌晨 0 時至 2 時段合計加開 30 班（日本時間），非通宵；請按車站及方向核對回程末班車。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-01',
    shortDate: '01/01',
    weekday: '五',
    jpLabel: '元旦',
    tag: '分流關鍵日',
    headline: '天神・博多主要百貨休館（部分店例外），運河城・LaLaport・鳥栖開跑初売り',
    strategy:
      '最容易踩雷的一天。博多阪急、AMU PLAZA 主商業區（指定店例外）、岩田屋、三越、大丸、PARCO、天神地下街與 ONE FUKUOKA 均公休；請將購物集中於運河城、LaLaport、MARK IS 或鳥栖 Outlets，景點則選擇太宰府、福岡塔、海洋世界與 teamLab。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-02',
    shortDate: '01/02',
    weekday: '六',
    jpLabel: '初売り',
    tag: '全城福袋爆發日',
    headline: '天神與博多兩大商圈 10:00 同步開戰，部分商場縮短至 18:00',
    strategy:
      '博多阪急、AMU PLAZA、KITTE（丸井縮時）、岩田屋、三越、PARCO、SOLARIA 與 ONE FUKUOKA 全數啟動新年初売り，人潮達全年峰值。熱門品牌福袋現今多採線上預購，建議提前 45 分鐘排隊入場並留意 18:00 提前打烊場館。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-03',
    shortDate: '01/03',
    weekday: '日',
    jpLabel: '正月三日',
    tag: '玉取祭與錯峰折扣',
    headline: '筥崎宮 13:00 舉辦 500 年奇祭「玉せせり」，大丸常於此日開賣',
    strategy:
      '推薦上午前往大丸或鳥栖 Outlets 錯峰採買（鳥栖 09:00 開門），12:30 前抵達筥崎宮卡位觀賞 13:00 玉取祭。多數市區百貨於此日恢復正常閉館時間。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-04',
    shortDate: '01/04',
    weekday: '一',
    jpLabel: '仕事始め',
    tag: '人潮回落・留意週一休館',
    headline: '日本上班族開工日，市區商場排隊舒緩（注意週一休館潮）',
    strategy:
      '商場仍延續冬季折扣季且排隊大幅減少，適合補買商品。特別注意今日適逢週一：福岡市美術館、大濠公園日本庭園、九州國立博物館、福岡市博物館與福岡市動植物園全數休館，請排至 1/5（二）。',
    crowdLevel: '平緩',
  },
  {
    key: '2027-01-05',
    shortDate: '01/05',
    weekday: '二',
    jpLabel: '通常營業',
    tag: '全館恢復常態',
    headline: '福岡市美術館重新開館，部分商業與文化設施恢復正常',
    strategy:
      '多處休館設施重開，皿倉山纜車週二例休（未確認特殊運行），博多站前「光の街・博多」15 週年燈飾仍持續點燈至 1 月 11 日，是兼顧低人潮與冬季氛圍的理想尾聲日。',
    crowdLevel: '平緩',
  },
]

export const STATUS_META: Record<
  DayStatus,
  { label: string; shortLabel: string; bg: string; text: string; border: string; dot: string }
> = {
  open: {
    label: '正常營業',
    shortLabel: '營業',
    bg: 'bg-[var(--pine-soft)]',
    text: 'text-[var(--pine)]',
    border: 'border-[rgba(31,92,67,0.28)]',
    dot: 'bg-[var(--pine)]',
  },
  short: {
    label: '縮短營業',
    shortLabel: '時短',
    bg: 'bg-[var(--amber-soft)]',
    text: 'text-[var(--amber)]',
    border: 'border-[rgba(179,95,20,0.3)]',
    dot: 'bg-[var(--amber)]',
  },
  hatsuuri: {
    label: '初売り特賣',
    shortLabel: '初売り',
    bg: 'bg-[var(--vermilion-soft)]',
    text: 'text-[var(--vermilion-deep)]',
    border: 'border-[rgba(199,51,38,0.34)]',
    dot: 'bg-[var(--vermilion)]',
  },
  special: {
    label: '特別時段',
    shortLabel: '特別',
    bg: 'bg-[var(--gold-soft)]',
    text: 'text-[#7c581d]',
    border: 'border-[rgba(166,124,55,0.35)]',
    dot: 'bg-[var(--gold)]',
  },
  closed: {
    label: '全館休館',
    shortLabel: '休館',
    bg: 'bg-[var(--closed-bg)]',
    text: 'text-[var(--closed-text)]',
    border: 'border-[rgba(23,21,19,0.14)]',
    dot: 'bg-[#948b81]',
  },
}

export const VENUES: Venue[] = [
  {
    id: 'canal-city',
    name: '博多運河城',
    jpName: 'キャナルシティ博多',
    area: '博多',
    category: '商場百貨',
    highlightTag: '元旦照常營業＋初売り',
    transit: '地鐵七隈線「櫛田神社前站」步行 3 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '依 2026–2027 營運公告整理，個別影城與專櫃請以官網為準',
    officialUrl: 'https://canalcity.co.jp/',
    floorNotes: '商店通常 10:00–21:00；餐飲與拉麵競技場 11:00–23:00。12/31 商店至 19:00、餐飲至 21:00。',
    insiderTip:
      '元旦當日博多與天神多數百貨皆休館，運河城是市中心少數全線營業並同步舉辦 Canal Bargain 與新春水舞秀的據點，建議早上 10:00 抵達。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–21:00', note: '餐飲至 23:00' },
      '2026-12-30': { status: 'open', hours: '10:00–21:00', note: '餐飲至 23:00' },
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '餐飲 11:00–21:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–21:00', note: '元旦初売り＆特賣開跑' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: '餐飲至 23:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00', note: '新春水舞秀' },
      '2027-01-04': { status: 'open', hours: '10:00–21:00' },
      '2027-01-05': { status: 'open', hours: '10:00–21:00' },
    },
  },
  {
    id: 'lalaport-fukuoka',
    name: 'LaLaport 福岡',
    jpName: '三井ショッピングパーク ららぽーと福岡',
    area: '博多',
    category: '商場百貨',
    highlightTag: '元旦營業＋1:1 鋼彈地標',
    transit: 'JR 鹿兒島本線「竹下站」步行 9 分鐘，或博多巴士總站直達車',
    verificationLevel: 'unverified',
    verificationNote: '依三井購物園區 2026–2027 年末年始時程整理',
    officialUrl: 'https://mitsui-shopping-park.com/lalaport/fukuoka/',
    floorNotes: '12/31 物販 10:00–18:00、餐飲 11:00–18:00；1/1 物販 10:00–19:00、餐飲 11:00–20:00。',
    insiderTip:
      '元旦無休且空間寬敞，適合安排「上午看實物大 ν 鋼彈＋初売り購物＋美食街用餐」的一站式行程，避開市中心元旦無店可逛的空窗。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–21:00', note: '餐飲 11:00–22:00' },
      '2026-12-30': { status: 'open', hours: '10:00–21:00', note: '餐飲 11:00–22:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '餐飲與美食街至 18:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–19:00', note: '餐飲至 20:00，元旦初売り' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: '恢復通常時段' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00' },
      '2027-01-04': { status: 'open', hours: '10:00–21:00' },
      '2027-01-05': { status: 'open', hours: '10:00–21:00' },
    },
  },
  {
    id: 'amu-plaza-hakata',
    name: 'JR 博多城 / AMU PLAZA 博多',
    jpName: 'JR博多シティ / アミュプラザ博多',
    area: '博多',
    category: '商場百貨',
    highlightTag: '1/2 初売り核心・1/1 站內部分營業',
    transit: 'JR「博多站」直結',
    verificationLevel: 'unverified',
    verificationNote: '依 JR 博多城年末年始公告；博多 DEITOS 與銘品藏等站內部分賣場元旦照常縮時營業',
    officialUrl: 'https://www.jrhakatacity.com/',
    floorNotes: '9F–10F くうてん美食街 12/31 縮短至 11:00–15:00、1/1 休業；AMU EST 1/1 休業、1/2 10:00–20:00。',
    insiderTip:
      '元旦當天 1F–8F 與高樓層餐廳休館，但若需採購伴手禮或吃拉麵，站內 DEITOS（博多麵街道）與 B1F 部分門市仍有營業。1/2 開門時間視人潮可能提前。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–20:00' },
      '2026-12-30': { status: 'open', hours: '10:00–20:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '9–10F 餐廳至 15:00' },
      '2027-01-01': { status: 'closed', hours: '1F–8F 休館', note: '僅 B1F／DEITOS 部分營業' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り可能提前開門' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
      '2027-01-04': { status: 'open', hours: '10:00–20:00' },
      '2027-01-05': { status: 'open', hours: '10:00–20:00' },
    },
  },
  {
    id: 'hakata-hankyu',
    name: '博多阪急',
    jpName: '博多阪急',
    area: '博多',
    category: '商場百貨',
    highlightTag: '1/2 精品與食品福袋戰場',
    transit: 'JR「博多站」直結',
    verificationLevel: 'unverified',
    verificationNote: '依博多阪急 2026–2027 營運時程整理',
    officialUrl: 'https://www.hankyu-dept.co.jp/hakata/',
    floorNotes: '12/31 地下食品樓層提早於 09:30 開門（1F–8F 為 10:00），全館 18:00 閉館；1/2 全館縮短至 18:00。',
    insiderTip:
      '1/2 初売り當日閉館時間較平日提早至 18:00，務必優先攻略 B1 伴手禮限定福袋與美妝樓層，並提早至退稅櫃檯辦理免稅。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–20:00' },
      '2026-12-30': { status: 'open', hours: '10:00–20:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'B1 食品 09:30 開門' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・視人潮提前開門' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
      '2027-01-04': { status: 'open', hours: '10:00–20:00' },
      '2027-01-05': { status: 'open', hours: '10:00–20:00' },
    },
  },
  {
    id: 'kitte-hakata',
    name: 'KITTE 博多 / 博多丸井',
    jpName: 'KITTE博多 / 博多マルイ',
    area: '博多',
    category: '商場百貨',
    highlightTag: '12/31 餐飲營業至 21:00',
    transit: 'JR「博多站」博多口直結步行 1 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '依 KITTE 博多年末年始公告整理，個別餐廳最後點餐約 20:00',
    officialUrl: 'https://kitte-hakata.jp/',
    floorNotes: 'B1 與 9F–10F 為人氣美食區（包含牛腸鍋、壽司等），12/31 營業至 21:00 較周邊百貨更晚。',
    insiderTip:
      '若除夕（12/31）18:00 後在博多車站周邊找不到晚餐，KITTE 博多是重要救星，但務必留意多數店鋪 20:00 最後點餐。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–21:00', note: '餐飲至 23:00' },
      '2026-12-30': { status: 'open', hours: '10:00–21:00', note: '餐飲至 23:00' },
      '2026-12-31': { status: 'short', hours: '10:00–21:00', note: '餐廳 L.O. 約 20:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: '初売り開跑' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00' },
      '2027-01-04': { status: 'open', hours: '10:00–21:00' },
      '2027-01-05': { status: 'open', hours: '10:00–21:00' },
    },
  },
  {
    id: 'iwataya',
    name: '岩田屋本店',
    jpName: '岩田屋本店',
    area: '天神・中洲',
    category: '商場百貨',
    highlightTag: '天神旗艦百貨・1/2 初売り',
    transit: '西鐵「福岡（天神）站」步行 3 分鐘 / 地鐵「天神站」步行 5 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '依岩田屋三越 2026–2027 年末年始營業時程整理',
    officialUrl: 'https://www.iwataya-mitsukoshi.mistore.jp/iwataya.html',
    floorNotes: '12/31 本館 B1–B2 食品區 09:30 提早開門；全館 12/31 與 1/2 均於 18:00 閉館。',
    insiderTip:
      '天神精品與選物品牌最集中的百貨，1/2 初売り 18:00 便關門，建議將岩田屋與緊鄰的福岡三越排在同一天上午串聯攻略。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–20:00' },
      '2026-12-30': { status: 'open', hours: '10:00–20:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'B1–B2 食品 09:30 開' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'open', hours: '10:00–20:00' },
      '2027-01-04': { status: 'open', hours: '10:00–20:00' },
      '2027-01-05': { status: 'open', hours: '10:00–20:00' },
    },
  },
  {
    id: 'fukuoka-mitsukoshi',
    name: '福岡三越',
    jpName: '福岡三越',
    area: '天神・中洲',
    category: '商場百貨',
    highlightTag: '西鐵車站直結・1/2 初売り',
    transit: '西鐵「福岡（天神）站」直結',
    verificationLevel: 'unverified',
    verificationNote: '依岩田屋三越 2026–2027 年末年始營業時程整理',
    officialUrl: 'https://www.iwataya-mitsukoshi.mistore.jp/mitsukoshi.html',
    floorNotes: '與岩田屋同集團，12/31 B2 食品賣場 09:30 開門；1/2 初売り 10:00–18:00。',
    insiderTip:
      '與西鐵福岡（天神）站直接連通，若 1/2 早上剛從太宰府搭西鐵初詣回來，出站即可無縫進入三越與 SOLARIA 商圈。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–20:00' },
      '2026-12-30': { status: 'open', hours: '10:00–20:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'B2 食品 09:30 開' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'open', hours: '10:00–20:00' },
      '2027-01-04': { status: 'open', hours: '10:00–20:00' },
      '2027-01-05': { status: 'open', hours: '10:00–20:00' },
    },
  },
  {
    id: 'daimaru-fukuoka',
    name: '大丸 福岡天神店',
    jpName: '大丸福岡天神店',
    area: '天神・中洲',
    category: '商場百貨',
    highlightTag: '歷年錯峰 1/3 初売り熱點',
    transit: '地鐵七隈線「天神南站」步行 1 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '1/1 確定休館；1/2 是否休業並延至 1/3 啟動初売り，請依 12 月中下旬官網最終公告確認',
    officialUrl: 'https://www.daimaru-fukuoka.jp/',
    floorNotes: '本館與東館 Elgala 雙棟構成，12/31 多數賣場營業至 18:00（食品區可能提早於 09:30 開門）。',
    insiderTip:
      '大丸福岡天神店往年常採取 1/1、1/2 連休並於 1/3 09:00 壓軸開賣的策略，使 1/3 仍有機會搶到未售罄的百貨福袋。行前務必點擊官網核對最終日期。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–20:00' },
      '2026-12-30': { status: 'open', hours: '10:00–20:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '食品區多自 09:30 開' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'special', hours: '待官網確認', note: '往年多休館，1/3 初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00', note: '依往年初売り時段' },
      '2027-01-04': { status: 'open', hours: '10:00–20:00' },
      '2027-01-05': { status: 'open', hours: '10:00–20:00' },
    },
  },
  {
    id: 'one-fukuoka',
    name: 'ONE FUKUOKA BLDG.（ワンビル）',
    jpName: 'ONE FUKUOKA BLDG.',
    area: '天神・中洲',
    category: '商場百貨',
    highlightTag: '天神 Big Bang 新世代地標',
    transit: '地鐵「天神站」直結（原福大樓原址）',
    verificationLevel: 'unverified',
    verificationNote: '屬西鐵核心商業設施，1/1 全館休館；1F CHANEL 等部分精品 12/31–1/2 個別休業',
    officialUrl: 'https://onefukuoka-building.jp/',
    floorNotes: '集結潮流品牌、設計選物、餐飲與高空景觀飯店的 2025 年後天神最新地標；1/2 起全面重啟營業。',
    insiderTip:
      '2026–2027 跨年造訪天神不可錯過的新地標，1/1 公休，建議 1/2 或 1/4 排入天神核心動線並順遊中庭藝術空間。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '11:00–20:00', note: '餐飲依門市異動' },
      '2026-12-30': { status: 'open', hours: '11:00–20:00' },
      '2026-12-31': { status: 'short', hours: '依門市縮短', note: '部分精品休館' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: 'B1 等部分 10:00 開' },
      '2027-01-03': { status: 'open', hours: '11:00–20:00' },
      '2027-01-04': { status: 'open', hours: '11:00–20:00' },
      '2027-01-05': { status: 'open', hours: '11:00–20:00' },
    },
  },
  {
    id: 'fukuoka-parco',
    name: '福岡 PARCO',
    jpName: '福岡パルコ',
    area: '天神・中洲',
    category: '商場百貨',
    highlightTag: '動漫 IP・日系潮牌初売り',
    transit: '地鐵「天神站」7 號出口直結',
    verificationLevel: 'unverified',
    verificationNote: '依福岡 PARCO 2026–2027 營業時程整理',
    officialUrl: 'https://fukuoka.parco.jp/',
    floorNotes: '12/31 全館 18:00 閉館；1/2 初売り營業至 20:00（B1 美食街與餐廳至 22:00/23:00）；1/3 起恢復至 20:30。',
    insiderTip:
      '年輕潮流與吉伊卡哇／海賊王／日系雜貨重鎮。1/2 營業至 20:00，比岩田屋與三越晚 2 小時，適合安排在 1/2 下午至傍晚接續採買。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–20:30' },
      '2026-12-30': { status: 'open', hours: '10:00–20:30' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '餐廳至 22:00/23:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:30' },
      '2027-01-04': { status: 'open', hours: '10:00–20:30' },
      '2027-01-05': { status: 'open', hours: '10:00–20:30' },
    },
  },
  {
    id: 'solaria-plaza',
    name: 'SOLARIA PLAZA',
    jpName: 'ソラリアプラザ',
    area: '天神・中洲',
    category: '商場百貨',
    highlightTag: '12/31 17:00 提早打烊注意',
    transit: '西鐵「福岡（天神）站」直結',
    verificationLevel: 'unverified',
    verificationNote: '依西鐵商業設施年末年始公告整理',
    officialUrl: 'https://www.solariaplaza.com/',
    floorNotes: '12/31 物販（B1F–5F）10:00–17:00，餐廳（6F–7F）11:00–17:00；1/1 全館休館。',
    insiderTip:
      '12/31 下午 17:00 即全館關門，比多數百貨還早 1 小時，除夕下午切勿壓線前往。1/2 起全面恢復正常營業。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–20:00', note: '餐廳至 22:00' },
      '2026-12-30': { status: 'open', hours: '10:00–20:00', note: '餐廳至 22:00' },
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: '餐廳 11:00–17:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:30', note: '餐廳至 22:00/23:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:30' },
      '2027-01-04': { status: 'open', hours: '10:00–20:00' },
      '2027-01-05': { status: 'open', hours: '10:00–20:00' },
    },
  },
  {
    id: 'tenjin-chikagai',
    name: '天神地下街',
    jpName: '天神地下街（てんちか）',
    area: '天神・中洲',
    category: '商場百貨',
    highlightTag: '590 公尺歐風地下連通道',
    transit: '地鐵「天神站」與「天神南站」貫穿直結',
    verificationLevel: 'unverified',
    verificationNote: '元旦例行全區店休，通道可通行轉乘；12/31 確切縮短時刻待 12 月中旬官網最終更新',
    officialUrl: 'https://www.tenchika.com/',
    floorNotes: '平日物販 10:00–20:00、餐飲 10:00–21:00；元旦店鋪全休但地下步行通道維持開放轉乘地鐵。',
    insiderTip:
      '冬季福岡海風偏冷，天神地下街是串聯 PARCO、岩田屋、大丸與 ONE FUKUOKA 的防風動線，1/2 起約 150 間門市同步展開新春折扣。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–20:00', note: '餐飲至 21:00' },
      '2026-12-30': { status: 'open', hours: '10:00–20:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '依往年時短標準' },
      '2027-01-01': { status: 'closed', hours: '全區店休', note: '地下步行通道開放' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '新春初売り開始' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
      '2027-01-04': { status: 'open', hours: '10:00–20:00' },
      '2027-01-05': { status: 'open', hours: '10:00–20:00' },
    },
  },
  {
    id: 'mark-is-momochi',
    name: 'MARK IS 福岡ももち',
    jpName: 'マークイズ福岡ももち',
    area: '百道濱・海灣',
    category: '商場百貨',
    highlightTag: '元旦照常營業・鄰近巨蛋與福岡塔',
    transit: '地鐵空港線「唐人町站」步行 10 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '原則全年無休；12/31 與 1/1 部分專櫃與餐廳可能縮短營業時間，出發前建議核對官網公告',
    officialUrl: 'https://www.mec-markis.jp/fukuoka-momochi/',
    floorNotes: '通常物販與美食街 10:00–21:00、餐廳 11:00–21:00；與福岡 PayPay 巨蛋以空橋相連。',
    insiderTip:
      '元旦安排「福岡塔＋BOSS E・ZO / teamLab Forest」海灣一日遊時，MARK IS 是解決午餐、晚餐與採買日常服飾的最佳基地。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–21:00' },
      '2026-12-30': { status: 'open', hours: '10:00–21:00' },
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '部分專櫃提早打烊' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–21:00', note: '元旦照常營業' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00' },
      '2027-01-04': { status: 'open', hours: '10:00–21:00' },
      '2027-01-05': { status: 'open', hours: '10:00–21:00' },
    },
  },
  {
    id: 'tosu-outlets',
    name: '鳥栖 Premium Outlets',
    jpName: '鳥栖プレミアム・アウトレット',
    area: '太宰府・近郊',
    category: '商場百貨',
    highlightTag: '1/1–1/3 09:00 提早開門初売り',
    transit: '西鐵天神高速巴士總站直達巴士約 45 分鐘；JR 鳥栖站轉路線巴士 15 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '依三菱地所 Premium Outlets 2026–2027 年末年始官方時程整理',
    officialUrl: 'https://www.premiumoutlets.co.jp/tosu/',
    floorNotes: '12/30 縮短至 19:00；12/31 縮短至 18:00；1/1–1/3 舉辦 NEW YEAR SALE，提早於 09:00 開門。',
    insiderTip:
      '九州元旦最猛折扣戰場！1/1 當天市區百貨都休館，建議直接搭早班直達巴士衝鳥栖（高速公路元旦易塞車，務必搭首班車或改搭 JR 至鳥栖站轉乘）。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–20:00' },
      '2026-12-30': { status: 'short', hours: '10:00–19:00', note: '年末縮短 1 小時' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '餐廳 11:00 開' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–20:00', note: 'NEW YEAR SALE 提前開門' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–20:00', note: '提前開門・周邊易塞車' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00', note: '三日初売り最後一日' },
      '2027-01-04': { status: 'open', hours: '10:00–20:00', note: '恢復通常時段' },
      '2027-01-05': { status: 'open', hours: '10:00–20:00' },
    },
  },
  {
    id: 'teamlab-ezo',
    name: 'BOSS E・ZO / teamLab Forest 福岡',
    jpName: 'BOSS E・ZO FUKUOKA / チームラボフォレスト福岡',
    area: '百道濱・海灣',
    category: '景點設施',
    highlightTag: '元旦照常開館・需事前購票',
    transit: '地鐵空港線「唐人町站」步行 15 分鐘，或西鐵巴士至 PayPay 巨蛋前',
    verificationLevel: 'unverified',
    verificationNote: '12/24–1/4 採年末年始特別時段與旺季票價；建議務必於官網預訂指定日時票',
    officialUrl: 'https://e-zofukuoka.com/',
    floorNotes: '大晦日與元旦為 10:00–18:00；1/1–1/4 廣場舉辦「新春わくわくトレインパーク」親子活動，夜間有冬季點燈。',
    insiderTip:
      '冬季室內避寒首選！元旦期間現場票極易完售，請提前於線上預購 teamLab Forest 時段票，並搭配樓下 MLB café 或 MARK IS 用餐。',
    schedule: {
      '2026-12-29': { status: 'special', hours: '09:00–20:00', note: '年末年始旺季時段' },
      '2026-12-30': { status: 'special', hours: '09:00–20:00', note: '年末年始旺季時段' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '提早閉館・旺季票價' },
      '2027-01-01': { status: 'short', hours: '10:00–18:00', note: '廣場新春活動開始' },
      '2027-01-02': { status: 'special', hours: '09:00–20:00', note: '廣場新春活動' },
      '2027-01-03': { status: 'special', hours: '09:00–20:00', note: '廣場新春活動' },
      '2027-01-04': { status: 'special', hours: '10:00–20:00', note: '旺季最終日' },
      '2027-01-05': { status: 'open', hours: '11:00–20:00', note: '平日正常時段' },
    },
  },
  {
    id: 'fukuoka-tower',
    name: '福岡塔（百道濱展望室）',
    jpName: '福岡タワー',
    area: '百道濱・海灣',
    category: '景點設施',
    highlightTag: '元旦初日出早朝營業＋冬季滑冰',
    transit: '博多巴士總站 6 號乘車處搭西鐵巴士 306 號約 25 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '年末年始原則無休（通常 09:30–22:00，最後入場 21:30）；元旦早朝初日出開放細則請核對官網',
    officialUrl: 'https://www.fukuokatower.co.jp/',
    floorNotes: '元旦期間塔身點亮新年特別燈飾，南側廣場同步開放「Seaside Momochi ICE SKATING PARK」戶外滑冰場。',
    insiderTip:
      '福岡元旦日出約在 07:20 前後。若不想早起搶初日出，推薦 1/1 傍晚 16:45 登塔，一次收穫博多灣夕陽與新年特別燈飾。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '09:30–22:00', note: '最終入場 21:30' },
      '2026-12-30': { status: 'open', hours: '09:30–22:00' },
      '2026-12-31': { status: 'open', hours: '09:30–22:00', note: '跨年點燈' },
      '2027-01-01': { status: 'special', hours: '早朝–22:00', note: '初日出特別早開＋新年點燈' },
      '2027-01-02': { status: 'open', hours: '09:30–22:00', note: '新年點燈' },
      '2027-01-03': { status: 'open', hours: '09:30–22:00', note: '新年點燈' },
      '2027-01-04': { status: 'open', hours: '09:30–22:00' },
      '2027-01-05': { status: 'open', hours: '09:30–22:00' },
    },
  },
  {
    id: 'marine-world',
    name: '海洋世界海之中道',
    jpName: 'マリンワールド海の中道',
    area: '百道濱・海灣',
    category: '景點設施',
    highlightTag: '年末年始無休・元旦贈限量貼紙',
    transit: 'JR 香椎線「海ノ中道站」步行約 5 分鐘，或從博多埠頭搭安田產業汽船「うみなかライン」約 20 分鐘；12/29–1/5 回程末班 17:35（日本時間），出發前請查營運狀況',
    verificationLevel: 'unverified',
    verificationNote: '依海洋世界海之中道官方冬季營業公告整理，最終入館 16:00',
    officialUrl: 'https://marine-world.jp/',
    floorNotes: '全期維持冬季營業時間 10:00–17:00（最終入館 16:00）；海豚海獅秀與九州外洋大水槽照常演出。',
    insiderTip:
      '1/1 元旦入館可領取工作人員設計的原創紀念貼紙（數量有限送完為止）。非常適合親子旅客於元旦當日避開商圈休館潮。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–17:00', note: '最終入館 16:00' },
      '2026-12-30': { status: 'open', hours: '10:00–17:00' },
      '2026-12-31': { status: 'open', hours: '10:00–17:00' },
      '2027-01-01': { status: 'special', hours: '10:00–17:00', note: '元旦入館贈原創貼紙' },
      '2027-01-02': { status: 'open', hours: '10:00–17:00' },
      '2027-01-03': { status: 'open', hours: '10:00–17:00' },
      '2027-01-04': { status: 'open', hours: '10:00–17:00' },
      '2027-01-05': { status: 'open', hours: '10:00–17:00' },
    },
  },
  {
    id: 'mojiko-retro',
    name: '門司港懷舊區展望室',
    jpName: '門司港レトロ展望室',
    area: '太宰府・近郊',
    category: '景點設施',
    highlightTag: '關門海峽全景・跨年無休',
    transit: 'JR 鹿兒島本線至「門司港站」步行 8 分鐘（博多搭 Sonic 轉車約 65 分鐘）',
    verificationLevel: 'unverified',
    verificationNote: '展望室於年末年始維持 10:00–22:00 通常營業（最終入館 21:30）',
    officialUrl: 'https://www.mojiko.info/',
    floorNotes: '黑川紀章設計之 31 樓高空展望室；周邊懷舊餐廳（燒咖哩名店）元旦前後個別公休不一，建議事前查 Google Maps。',
    insiderTip:
      '若 1/1 不想在市區擠人，可安排門司港＋唐戶市場周邊散步（注意唐戶市場活きいき馬関街為週末限定，元旦漁市休市）。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '10:00–22:00' },
      '2026-12-30': { status: 'open', hours: '10:00–22:00' },
      '2026-12-31': { status: 'open', hours: '10:00–22:00' },
      '2027-01-01': { status: 'open', hours: '10:00–22:00', note: '展望室照常開放' },
      '2027-01-02': { status: 'open', hours: '10:00–22:00' },
      '2027-01-03': { status: 'open', hours: '10:00–22:00' },
      '2027-01-04': { status: 'open', hours: '10:00–22:00' },
      '2027-01-05': { status: 'open', hours: '10:00–22:00' },
    },
  },
  {
    id: 'fukuoka-art-museum',
    name: '福岡市美術館',
    jpName: '福岡市美術館',
    area: '天神・中洲',
    category: '景點設施',
    highlightTag: '重要地雷：12/28–1/4 全館休館',
    transit: '地鐵空港線「大濠公園站」步行 10 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '官方確定 2026/12/28（一）至 2027/01/04（一）全館（含商店與餐廳）年末年始休館',
    officialUrl: 'https://www.fukuoka-art-museum.jp/',
    floorNotes: '休館期間草間彌生戶外大南瓜仍可於公園外圍遠觀，但館內展覽、咖啡廳與紀念品店全數關閉。',
    insiderTip:
      '跨年行程最高頻踩雷點之一。若想參觀達利、米羅與古美術常設展，請務必排在 1/5（二）之後。',
    schedule: {
      '2026-12-29': { status: 'closed', hours: '年末年始休館' },
      '2026-12-30': { status: 'closed', hours: '年末年始休館' },
      '2026-12-31': { status: 'closed', hours: '年末年始休館' },
      '2027-01-01': { status: 'closed', hours: '年末年始休館' },
      '2027-01-02': { status: 'closed', hours: '年末年始休館' },
      '2027-01-03': { status: 'closed', hours: '年末年始休館' },
      '2027-01-04': { status: 'closed', hours: '年末年始休館' },
      '2027-01-05': { status: 'open', hours: '09:30–17:30', note: '新年開館首日' },
    },
  },
  {
    id: 'ohori-garden',
    name: '大濠公園日本庭園',
    jpName: '大濠公園日本庭園',
    area: '天神・中洲',
    category: '景點設施',
    highlightTag: '12/29–1/3 休園・大濠公園環湖免費開放',
    transit: '地鐵空港線「大濠公園站」步行 10 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '依大濠公園日本庭園官方公告，2026/12/29–2027/01/03 休園，1/4 起開放',
    officialUrl: 'https://www.ohoriteien.jp/',
    floorNotes: '付費池泉回遊式日本庭園於 12/29–1/3 關閉；但外圍大濠公園環湖步道與星巴克大濠公園店照常開放。',
    insiderTip:
      '若 12/31–1/3 造訪大濠公園，改走環湖步道散步並順訪鄰近的舞鶴公園福岡城跡，1/4 後再入庭園賞枯山水。',
    schedule: {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '年始休園' },
      '2027-01-02': { status: 'closed', hours: '年始休園' },
      '2027-01-03': { status: 'closed', hours: '年始休園' },
      '2027-01-04': { status: 'open', hours: '09:00–17:00', note: '新年開園（最終入園 16:45）' },
      '2027-01-05': { status: 'open', hours: '09:00–17:00' },
    },
  },
  {
    id: 'fukuoka-asian-art',
    name: '福岡亞洲美術館',
    jpName: '福岡アジア美術館',
    area: '天神・中洲',
    category: '景點設施',
    highlightTag: '12/26–1/1 休館・1/2 恢復開館',
    transit: '地鐵「中洲川端站」6 號出口直結（博多 Riverain 7F–8F）',
    verificationLevel: 'unverified',
    verificationNote: '依福岡市官方公報整理：12/26–1/1 休館，1/2 起開館',
    officialUrl: 'https://faam.city.fukuoka.lg.jp/',
    floorNotes: '展覽室 09:30–18:00（週五、六至 20:00）；7F 藝術咖啡廳與圖書休息區免費開放。',
    insiderTip:
      '比福岡市美術館早 3 天重開！1/2 在天神／中洲逛完初売り後，若想找安靜室內空間歇腳，這裡 1/2 週六正好開到 20:00。',
    schedule: {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'open', hours: '09:30–20:00', note: '週六夜間延長開館' },
      '2027-01-03': { status: 'open', hours: '09:30–18:00' },
      '2027-01-04': { status: 'open', hours: '09:30–18:00' },
      '2027-01-05': { status: 'open', hours: '09:30–18:00' },
    },
  },
  {
    id: 'fukuoka-zoo',
    name: '福岡市動植物園',
    jpName: '福岡市動植物園',
    area: '天神・中洲',
    category: '景點設施',
    highlightTag: '12/29–1/1 休園・1/2 新年開園',
    transit: '地鐵七隈線「藥院大通站」步行 15 分鐘，或博多／天神搭西鐵巴士直達',
    verificationLevel: 'unverified',
    verificationNote: '依福岡市動植物園官方年度休園規則（12/29–1/1 休園，遇週一休園日調整）',
    officialUrl: 'https://zoo.city.fukuoka.lg.jp/',
    floorNotes: '開園時間 09:00–17:00（最終入園 16:30）；園區結合動物園與山頂展望植物園。',
    insiderTip:
      '親子旅客請避開 12/29–1/1 四天休園期，改於 1/2 或 1/3 上午前往。留意 1/4 為週一常規休園日，行前請確認當週補休公告。',
    schedule: {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '元旦休園' },
      '2027-01-02': { status: 'open', hours: '09:00–17:00', note: '新年開園首日' },
      '2027-01-03': { status: 'open', hours: '09:00–17:00' },
      '2027-01-04': { status: 'closed', hours: '週一休園日', note: '依官方休園行事曆' },
      '2027-01-05': { status: 'open', hours: '09:00–17:00' },
    },
  },
  {
    id: 'dazaifu-tenmangu',
    name: '太宰府天滿宮（全新修復御本殿）',
    jpName: '太宰府天満宮',
    area: '太宰府・近郊',
    category: '神社寺廟',
    highlightTag: '2026/09 御本殿重啟後首度初詣',
    transit: '西鐵「太宰府站」步行 5 分鐘。' + DAZAIFU_BUS_NEW_YEAR.summary,
    verificationLevel: 'unverified',
    verificationNote: '124 年大改修後，御本殿已於 2026/09/19 重啟正面參拜',
    officialUrl: 'https://www.dazaifutenmangu.or.jp/archives/2005',
    floorNotes: '神社大門由 12/31 06:30 連續開放至 1/4 21:00（日本時間）。店舖、展館及其他服務的營業時間另計。',
    insiderTip:
      '本年度最大亮點！這是 124 年令和大改修完工後首次新年初詣，且 2027 年適逢菅原道真公逝世 1125 年式年大祭。周邊部分道路分時段實施交通管制，建議搭西鐵電車前往。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '06:30–18:30' },
      '2026-12-30': { status: 'open', hours: '06:30–18:30' },
      '2026-12-31': { status: 'special', hours: '06:30–通宵開放', note: '大晦日終夜參拜' },
      '2027-01-01': { status: 'special', hours: '24 小時開放', note: '初詣最高峰・西鐵初詣号' },
      '2027-01-02': { status: 'special', hours: '24 小時開放', note: '西鐵直通急行運行' },
      '2027-01-03': { status: 'special', hours: '24 小時開放', note: '至 20:00 左右人潮漸緩' },
      '2027-01-04': { status: 'special', hours: '延續通宵開放，21:00 關門', note: '日本時間；僅指神社大門' },
      '2027-01-05': { status: 'open', hours: '06:30–18:30' },
    },
  },
  {
    id: 'kushida-shrine',
    name: '櫛田神社',
    jpName: '櫛田神社',
    area: '博多',
    category: '神社寺廟',
    highlightTag: '博多總鎮守・跨年初詣首選',
    transit: '地鐵七隈線「櫛田神社前站」步行 2 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '正月三日延長參拜並設期間限定攤販與新年裝飾，鄰近博多運河城',
    officialUrl: 'https://www.hakatayamakasa.com/',
    floorNotes: '平時本殿開放 04:00–22:00（社務所約 09:00–17:00，新年期間延長授與御守）。',
    insiderTip:
      '博多最核心的新年初詣與「三社參り」必訪神社，除夕夜 23:30 起排隊聽除夜鐘並領取新春御朱印，元旦白天可順步 3 分鐘逛博多運河城。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '04:00–22:00' },
      '2026-12-30': { status: 'open', hours: '04:00–22:00' },
      '2026-12-31': { status: 'special', hours: '通宵開放參拜', note: '大晦日跨年初詣' },
      '2027-01-01': { status: 'special', hours: '終日開放參拜', note: '新年御守＆屋台攤位' },
      '2027-01-02': { status: 'special', hours: '04:00–22:00', note: '三社參り人潮高' },
      '2027-01-03': { status: 'special', hours: '04:00–22:00' },
      '2027-01-04': { status: 'open', hours: '04:00–22:00' },
      '2027-01-05': { status: 'open', hours: '04:00–22:00' },
    },
  },
  {
    id: 'hakozakigu',
    name: '筥崎宮',
    jpName: '筥崎宮',
    area: '博多',
    category: '神社寺廟',
    highlightTag: '1/3 13:00 五百年天下奇祭「玉せせり」',
    transit: '地鐵箱崎線「箱崎宮前站」1 號出口步行 3 分鐘',
    verificationLevel: 'unverified',
    verificationNote: '2027 年玉取祭（玉せせり）確定於 1 月 3 日（日）13:00 左右登場',
    officialUrl: 'https://www.hakozakigu.or.jp/',
    floorNotes: '日本三大八幡宮之一，主祈勝運；參道長達數百公尺，元旦至 1/3 集結大批正月限定攤販。',
    insiderTip:
      '福岡元旦最具震撼力的傳統祭典就在 1/3 13:00！競子們身著褌衣在寒冬潑水搶奪 8 公斤木球。建議 12:15 前卡位於參道至樓門路段。',
    schedule: {
      '2026-12-29': { status: 'open', hours: '06:00–19:00' },
      '2026-12-30': { status: 'open', hours: '06:00–19:00' },
      '2026-12-31': { status: 'special', hours: '通宵開放參拜', note: '元旦 0:00 跨年參拜' },
      '2027-01-01': { status: 'special', hours: '終日開放參拜', note: '三社參り必訪・勝運祈願' },
      '2027-01-02': { status: 'special', hours: '06:00–21:00' },
      '2027-01-03': { status: 'special', hours: '06:00–21:00', note: '13:00 玉取祭（玉せせり）' },
      '2027-01-04': { status: 'open', hours: '06:00–19:00' },
      '2027-01-05': { status: 'open', hours: '06:00–19:00' },
    },
  },
]

export const NEW_YEAR_EVENTS: NewYearEvent[] = [
  {
    id: 'hikari-no-machi',
    title: '光之街・博多 15 週年點燈',
    jpTitle: '光の街・博多（15周年 Hakatarium）',
    period: '2026/11/03 – 2027/01/11',
    area: '博多',
    category: '燈飾點燈',
    timeText: '每日 17:00 – 23:00',
    location: 'JR 博多站前廣場（博多口）',
    summary:
      '迎來第 15 週年的福岡冬季最具代表性燈海，今年全新推出大型象徵裝置「Hakatarium」，共計約 80 萬顆 LED 燈泡將博多站前廣場化為星河光廊。',
    highlights: [
      '持續點燈至 2027 年 1 月 11 日（成人の日連假），元旦前後每晚皆可免費欣賞',
      '2026 年全新 15 週年紀念主景「Hakatarium」與經典光之塔',
      '可由 AMU PLAZA 2F 露台俯拍全景，避開地面人潮',
    ],
    tip: '聖誕市集於 12/25 結束，但大型點燈持續至 1/11，建議 21:00 後拍攝人潮最少。',
    activeDates: [
      '2026-12-29',
      '2026-12-30',
      '2026-12-31',
      '2027-01-01',
      '2027-01-02',
      '2027-01-03',
      '2027-01-04',
      '2027-01-05',
    ],
    officialUrl: 'https://www.jrhakatacity.com/',
  },
  {
    id: 'dazaifu-reborn',
    title: '太宰府天滿宮・修復御本殿首度初詣',
    jpTitle: '太宰府天満宮 御本殿初詣',
    period: '2026/12/31 06:30 至 2027/01/04 21:00（日本時間）',
    area: '太宰府・近郊',
    category: '初詣祭典',
    timeText: '期間神社大門連續開放',
    location: '太宰府天滿宮（西鐵太宰府站步行 5 分鐘）',
    summary:
      '歷時 3 年、124 年一度的令和大改修已正式竣工，2026 年 9 月 19 日重啟國重要文化財御本殿正面參拜，本季為修復後首場新年初詣。',
    highlights: [
      '2027 年適逢菅原道真公逝世 1125 年式年大祭，歷史意義非凡',
      '12/31 深夜西鐵天神至太宰府終夜行駛；1/1–1/3 白天加開直通急行「初詣号」',
      '與櫛田神社、筥崎宮並列福岡獨有「三社參り」新年文化核心',
    ],
    tip: '1/1–1/3 10:00–15:00 參道排隊可達 60 至 90 分鐘，改在 08:00 前或 17:30 後前往體感最佳。',
    activeDates: ['2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03', '2027-01-04'],
    officialUrl: 'https://www.dazaifutenmangu.or.jp/archives/2005',
  },
  {
    id: 'tamaseseri-2027',
    title: '筥崎宮 玉取祭（玉せせり）',
    jpTitle: '筥崎宮 玉取祭（玉せせり）',
    period: '2027/01/03（日）限定一日',
    area: '博多',
    category: '初詣祭典',
    timeText: '13:00 左右起（玉洗儀式開始）',
    location: '筥崎宮參道・樓門（地鐵箱崎宮前站步行 3 分鐘）',
    summary:
      '始於室町時代、傳承逾 500 年的九州天下奇祭。數百名身著傳統褌衣的陸組與濱組男子在寒冬中沐浴勢水，激烈爭奪重達約 8 公斤的木製「陽之玉」，以占卜新一年農漁豐收。',
    highlights: [
      '僅於每年 1 月 3 日舉辦一次，2027 年正好落在週日',
      '相傳碰觸到「陽之玉」便能消除厄運、招來開運與強運',
      '沿途高溫水氣與吶喊聲極具臨場震撼感，免票自由觀賞',
    ],
    tip: '參道兩側極早滿座且有潑水飛濺，攝影設備請做好防潑水保護並於 12:15 前占位。',
    activeDates: ['2027-01-03'],
    officialUrl: 'https://www.hakozakigu.or.jp/',
  },
  {
    id: 'countdown-parties',
    title: '中洲・博多跨年倒數與飯店新春儀式',
    jpTitle: 'CANVAS COUNTDOWN 2026-27 & 新春催事',
    period: '2026/12/31 – 2027/01/02',
    area: '天神・中洲',
    category: '跨年倒數',
    timeText: '12/31 晚間至 00:30 / 1/1–1/2 日間',
    location: 'The Royal Park Canvas 福岡中洲 / Hotel New Otani 博多',
    summary:
      '福岡無戶外超大型封街煙火，在地人與旅人多以質感飯店音樂倒數派對、傳統搗麻糬儀式、新春落語與獅子舞迎新，結束後直接步行前往櫛田神社初詣。',
    highlights: [
      'Royal Park Canvas 福岡中洲：CANVAS COUNTDOWN PARTY 2026-27 by OTOJIRO（現場演奏與 DJ）',
      'Hotel New Otani 博多：12/31 搗麻糬與倒數儀式、1/1 新春落語、1/2 新春舞台演出',
      '博多運河城與主要百貨於初売り首日安排獅子舞與和太鼓賀歲演出',
    ],
    tip: '中洲與天神屋台（路邊攤）屬個人經營，12/31 至 1/3 多數不定休或縮短營業，務必事前查看目標店家 Instagram 公告，勿盲目跑空。',
    activeDates: ['2026-12-31', '2027-01-01', '2027-01-02'],
    officialUrl: 'https://www.royalparkhotels.co.jp/canvas/fukuokanakasu/',
  },
  {
    id: 'momochi-winter',
    title: '福岡塔「祝 2027」新年點燈、百道濱滑冰場與 E・ZO 冬季燈海',
    jpTitle: '福岡タワー新年イルミネーション・ICE SKATING PARK・WINTER LIGHT FANTASY',
    period: '2026/12/29 – 2027/01/05',
    area: '百道濱・海灣',
    category: '冬季體驗',
    timeText: '展望室 09:30–22:00（最遲 21:30 入場）；外牆點燈 1/1 00:00–00:30，及 1/1–1/11 每晚 17:00–23:00（日本時間）',
    location: '福岡塔南側廣場 / BOSS E・ZO FUKUOKA 周邊',
    summary:
      '百道濱海灣區為元旦重要觀光娛樂聚落。福岡塔 2027 年官方公告不舉辦早朝初日出營業，維持 09:30–22:00 正常開館並於 1/1–1/11 點亮「祝 2027」新年點燈；BOSS E・ZO 4F–RF 於 1/1 營業 10:00–18:00 並舉辦新春鐵道樂園。',
    highlights: [
      '福岡塔 1/1–1/11 晚間點亮「祝 2027」限定塔身燈飾（注意：今年無早朝初日出開放）',
      '福岡塔南側廣場冬季限定「Seaside Momochi ICE SKATING PARK」',
      'BOSS E・ZO 1/1–1/4 舉辦「新春！わくわくトレインパーク」＋外圍 WINTER LIGHT FANTASY',
    ],
    tip: '海濱區域跨年期間海風強勁且體感溫度低於市中心 3 至 4 度，請備妥防風外套與毛帽。',
    activeDates: [
      '2026-12-29',
      '2026-12-30',
      '2026-12-31',
      '2027-01-01',
      '2027-01-02',
      '2027-01-03',
      '2027-01-04',
      '2027-01-05',
    ],
    officialUrl: 'https://www.fukuokatower.co.jp/event/archives/286',
  },
  {
    id: 'canal-new-year-2027',
    title: '博多運河城新春免費活動',
    jpTitle: 'キャナル初め・新春キャナルフェス',
    period: '2027/01/01–01/03（部分節目延至 1/6、1/11）',
    area: '博多',
    category: '冬季體驗',
    timeText: '書初體驗每日11:00–17:00；元旦陀螺12:00、15:00；15:30獅子舞',
    location: '博多運河城 B1F Moon Walk／Sun Plaza Stage',
    summary: '元旦至1/3免費書初工作坊及新春舞台表演；1/1筑前博多陀螺、喜劇及獅子舞，1/2–3另有搞笑舞台與巡遊。',
    highlights: ['書初工作坊免費、適合親子', '部分舞台席位有整理券或現場規則，依各節目公告', '1/4–6 13:00、15:00、17:00仍有獅子舞巡遊'],
    tip: '節目可變更或取消；若只想參加特定活動，先看官方時間及入場要求。',
    activeDates: ['2027-01-01','2027-01-02','2027-01-03','2027-01-04','2027-01-05'],
    officialUrl: 'https://canalcity.co.jp/event/detail/246',
  },
  {
    id: 'hatsuuri-wave',
    title: '福岡雙波段初売り＆福袋攻略',
    jpTitle: '福岡初売り＆バーゲン 2027',
    period: '第一波 2027/01/01 ・ 第二波 2027/01/02–03',
    area: '博多',
    category: '初売り折扣',
    timeText: '鳥栖 09:00 起 / 市區商場 10:00 起',
    location: '博多站・天神・百道濱・鳥栖 Outlets',
    summary:
      '福岡新年折扣呈現鮮明三階段：1/1 由大型商場與 Outlets 領跑，1/2 天神與博多百貨全面開戰，1/3 則由大丸福岡天神店常態錯峰接棒。',
    highlights: [
      '第一波（1/1）：鳥栖 Outlets（09:00 開）、博多運河城、LaLaport 福岡、MARK IS',
      '第二波（1/2）：博多阪急、AMU PLAZA、KITTE（丸井縮時）、岩田屋、三越、PARCO、SOLARIA、天神地下街、ONE FUKUOKA',
      '第三波（1/3）：大丸福岡天神店 09:00 初売り（1/1–2 休業）',
    ],
    tip: '近年熱門日本服飾與美妝福袋多轉為 12 月中旬前線上預購或抽選，現場搶購請鎖定食品、伴手禮與冬季服飾 3 至 5 折現貨折扣。',
    activeDates: ['2027-01-01', '2027-01-02', '2027-01-03'],
    officialUrl: 'https://yokanavi.com/',
  },
]

export const TRANSIT_ADVISORIES: TransitAdvisory[] = [
  {
    id: 'subway-ny',
    operator: '福岡市地下鐵',
    route: '空港線・箱崎線・七隈線（假日班次與除夕加班車）',
    period: '12/30–1/3 假日班次（日本時間）',
    frequency: '1/1 凌晨 0 時至 2 時段加開 30 班',
    details: FUKUOKA_SUBWAY_NYE.summary + ' 空港線與箱崎線共 20 班、七隈線 10 班；其餘時間按假日班表。',
    warning: '不要假設有凌晨轉乘或機場接駁；出發前請查所乘路線、車站及方向的末班車。',
    sources: [
      { label: '福岡市年末年始交通公告', url: 'https://www.city.fukuoka.lg.jp/shicho/koho/fsdweb/reiwa8_dayori/1215/0701.html' },
      { label: '福岡市地鐵加班車公告', url: FUKUOKA_SUBWAY_NYE.url },
      { label: '跨年末班車完整時刻表', url: FUKUOKA_SUBWAY_NYE.timetable },
    ],
  },
  {
    id: 'nishitetsu-ny',
    operator: '西日本鐵道（西鐵電車）',
    route: '天神大牟田線・太宰府線（終夜運行＋初詣号）',
    period: '12/31 深夜通宵運行 ／ 1/1–1/3 白天直通急行',
    frequency: '跨年通宵約 30 分一班；日間班次見官方時刻表',
    details:
      '12/31 末班車後至元旦首班車前，西鐵福岡（天神）至太宰府約每 30 分鐘一班，部分班次須在西鐵二日市轉車。1/1–1/3 白天另有直通急行「初詣号」。',
    warning: DAZAIFU_BUS_NEW_YEAR.summary + ' 神社周邊部分道路分時段實施交通管制。',
    sources: [
      { label: '西鐵跨年通宵時刻表', url: 'https://www.nishitetsu.jp/train/newyear_train2/' },
      { label: '西鐵 1/1–1/3 直通急行時刻表', url: 'https://www.nishitetsu.jp/train/newyear_train3/' },
      { label: '西鐵巴士年末年始停駛安排', url: DAZAIFU_BUS_NEW_YEAR.url },
    ],
  },
  {
    id: 'uminaka-ferry',
    operator: '安田產業汽船',
    route: '博多埠頭（Bayside Place）↔ 海之中道「うみなかライン」',
    period: '12/29–1/5 按 B 班表（日本時間）',
    frequency: '船程約 20 分鐘；海之中道末班回程 17:35',
    details: '下船步行約 1 分鐘到海洋世界。這條直達線並非市營渡輪；另可搭 JR 香椎線到海ノ中道站。',
    warning: '班次可能因天氣調整，出發前查官方營運狀況。',
    sources: [{ label: '安田產業汽船官方班表', url: 'https://yasuda-gp.net/hakata/uminaka-3' }],
  },
  {
    id: 'fukuoka-shrine-bus',
    operator: '西鐵巴士・宮地嶽神社',
    route: '筥崎宮、宮地嶽神社初詣改道',
    period: '1/1–6（筥崎宮）；12/31–1/5（宮地嶽周邊）',
    frequency: '宮地嶽免費接駁1/1–3 10:00–16:00',
    details: FUKUOKA_SHRINE_BUS.hakozakiSummary + ' ' + FUKUOKA_SHRINE_BUS.miyajidakeSummary,
    warning: '筥崎宮優先搭地鐵；宮地嶽請確認接駁及臨時下車點，勿依賴通常巴士站。',
    sources: [{ label: '筥崎宮巴士改道', url: FUKUOKA_SHRINE_BUS.hakozaki }, { label: '宮地嶽交通管制', url: FUKUOKA_SHRINE_BUS.shrine }, { label: '宮地嶽 1/4 巴士迂迴', url: FUKUOKA_SHRINE_BUS.miyajidake }],
  },
  {
    id: 'fukuoka-city-ferry-ny',
    operator: '福岡市營渡船',
    route: '博多↔志賀島／姪浜↔能古島',
    period: '志賀島12/31–1/3、能古島1/1–3',
    frequency: '年末年始特別班表',
    details: FUKUOKA_CITY_FERRY.summary,
    warning: '市營渡船實時運行資訊網站暫停；依市營渡船官方公告／狀況確認，與海之中道直達船分開。',
    sources: [{ label: '福岡市營渡船公告', url: FUKUOKA_CITY_FERRY.url }, { label: '2026–2027 年末年始船期', url: FUKUOKA_CITY_FERRY.timetable }],
  },
  {
    id: 'yatai-dining',
    operator: '餐飲與屋台實戰守則',
    route: '中洲屋台・天神屋台・人氣拉麵與牛腸鍋名店',
    period: '2026/12/31 17:00 – 2027/01/03',
    frequency: '個人小店多不定休或 1/1–1/3 公休',
    details:
      '中洲與天神屋台並無統一營業規定，跨年夜雖有部分攤位通宵營業，但元旦三日停業率高。連鎖餐廳、博多站 DEITOS 麵街道、運河城與飯店餐廳為最穩定的用餐備案。',
    warning: '12/31 18:00 後多數百貨美食街關閉，除夕晚餐務必提前透過 TableCheck / Tabelog 預訂。',
  },
]

export const PRESET_ROUTES: PresetRoute[] = [
  {
    id: 'preset-jan1',
    title: '1/1 元旦零踩雷購物＋夜景線',
    dateKey: '2027-01-01',
    subtitle: '全面避開市區休館百貨，串聯初売り與百道濱海灣',
    venueIds: ['kushida-shrine', 'canal-city', 'lalaport-fukuoka', 'fukuoka-tower'],
  },
  {
    id: 'preset-jan2',
    title: '1/2 天神・博多初売り主戰場',
    dateKey: '2027-01-02',
    subtitle: '搶攻 10:00 開門首波百貨折扣與天神新地標',
    venueIds: ['hakata-hankyu', 'iwataya', 'one-fukuoka', 'fukuoka-parco'],
  },
  {
    id: 'preset-jan3',
    title: '1/3 太宰府初詣＋筥崎宮玉取祭',
    dateKey: '2027-01-03',
    subtitle: '早訪修復後太宰府御本殿，13:00 卡位 500 年天下奇祭',
    venueIds: ['dazaifu-tenmangu', 'hakozakigu', 'daimaru-fukuoka', 'amu-plaza-hakata'],
  },
]
