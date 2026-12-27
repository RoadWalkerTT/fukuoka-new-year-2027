import type { DayMeta, DayStatus, SuspendedRouteNote } from '../types/almanac'

export const BASE_DAYS: DayMeta[] = [
  {
    key: '2026-12-29',
    shortDate: '12/29',
    weekday: '二',
    jpLabel: '年末',
    tag: '最後常規採買',
    headline: '多數商場正常營業，公營美術館與城郭開始進入年末休館',
    strategy:
      '已驗證百貨與商場仍維持平日營業時段；公營美術館、動物園與部分城郭自本日起陸續進入年末休館。標示「未能驗證」之地點請先點選官網查證。',
    crowdLevel: '繁忙',
  },
  {
    key: '2026-12-30',
    shortDate: '12/30',
    weekday: '三',
    jpLabel: '年末',
    tag: '年貨採買高峰',
    headline: '市區商場最後全日檔期，部分 Outlets 與鐵道切換假日時刻',
    strategy:
      '百貨地下食品樓層湧入年節採買人潮；多數鐵道與地鐵自本日起切換土休日時刻表，銀行臨櫃將於明日關閉，建議於今日備妥日幣現金。',
    crowdLevel: '繁忙',
  },
  {
    key: '2026-12-31',
    shortDate: '12/31',
    weekday: '四',
    jpLabel: '大晦日',
    tag: '全城提早打烊',
    headline: '主要百貨 17:00 至 18:00 閉館，個別商場與纜車全館公休',
    strategy:
      '除夕當日務必於 17:00 前完成百貨購物並提前預訂晚餐。請特別留意如札幌 Stellar Place 主體（指定店舖例外）與藻岩山纜車於 12/31 休館，勿以平日印象判斷。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-01',
    shortDate: '01/01',
    weekday: '五',
    jpLabel: '元旦',
    tag: '分流關鍵日',
    headline: '市中心傳統百貨普遍公休，已驗證 Outlets 與大型商場開跑初売り',
    strategy:
      '行程最容易踩雷的一天。請優先使用「只看已驗證」篩選確認 2026–2027 官方公告有營業的據點，切勿依往年或平日經驗直接前往未驗證店家。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-02',
    shortDate: '01/02',
    weekday: '六',
    jpLabel: '初売り',
    tag: '雙派分流開戰',
    headline: '三越伊勢丹與地方商場全面初売り，高島屋・阪急梅田・大丸多連休至 1/3',
    strategy:
      '2026–2027 年日本百貨明確分為「1/2 初売り派」與「1/3 初売り派」。出發前請核對已驗證時刻，避免誤衝 1/2 仍休館的高島屋、阪急梅田、大丸或松坂屋名古屋店。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-03',
    shortDate: '01/03',
    weekday: '日',
    jpLabel: '正月三日',
    tag: '第二波初売り',
    headline: '高島屋、阪急梅田、大丸、松坂屋名古屋等「1/3 派」百貨正式開賣',
    strategy:
      '元旦連休兩日的百貨集團於本日展開首波初売り與福袋販售，全城商圈人潮維持高檔，同時為多數神社正月三日初詣壓軸日。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-04',
    shortDate: '01/04',
    weekday: '一',
    jpLabel: '仕事始め',
    tag: '人潮顯著回落',
    headline: '日本上班族開工日，吉卜力公園、麻布台之丘與庭園等恢復開放',
    strategy:
      '適合補買冬季折扣服飾與安排前幾日休館的文化景點；留意部分公立動植物園（如上野動物園、福岡市動植物園）遇週一常規休園。',
    crowdLevel: '平緩',
  },
  {
    key: '2027-01-05',
    shortDate: '01/05',
    weekday: '二',
    jpLabel: '通常營業',
    headline: '商業、美術館與文化設施全面回歸常態',
    tag: '全城回歸常態',
    strategy:
      '多數休館設施全面重開，人潮大幅退去，冬季點燈仍持續至 1 月中旬至 2 月。',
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
  unverified: {
    label: '未能驗證',
    shortLabel: '未驗證',
    bg: 'bg-[#f1eee9]',
    text: 'text-[#6c655d]',
    border: 'border-dashed border-[rgba(23,21,19,0.28)]',
    dot: 'bg-[#a69e94]',
  },
}

export const SUSPENDED_ROUTES_2026: SuspendedRouteNote[] = [
  {
    city: '靜岡',
    airportCode: 'FSZ',
    status: '2026 冬季暫停直飛',
    note: 'HK Express 自 2025/10 起暫停定期直航，旅客可改飛東京（NRT/HND）或名古屋（NGO）轉乘新幹線。',
  },
  {
    city: '米子・德島',
    airportCode: 'YGJ / TKS',
    status: '2026 冬季暫停直飛',
    note: '大灣區航空自 2025/09 起暫停定期航線，前往山陰或四國建議改由大阪（KIX）、廣島（HIJ）或高松（TAK）進出。',
  },
  {
    city: '石垣・宮古・旭川・函館',
    airportCode: 'ISG / SHI / AKJ / HKD',
    status: '季節性或未設常態冬季直航',
    note: '2026 冬季主要改以沖繩那霸（OKA）或札幌新千歲（CTS）為門戶轉乘日本國內線。',
  },
]
