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
      '各大商圈仍維持平日營業時段，適合先完成藥妝與服飾採購。需留意公營美術館、動物園與城郭自本日起陸續進入年末年始休館期。',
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
      '百貨地下食品樓層湧入採買年節御節料理的當地人潮；多數鐵道與地鐵自本日起切換土休日時刻表，銀行臨櫃將於明日關閉，建議於今日備妥日幣現金。',
    crowdLevel: '繁忙',
  },
  {
    key: '2026-12-31',
    shortDate: '12/31',
    weekday: '四',
    jpLabel: '大晦日',
    tag: '全城提早打烊',
    headline: '主要百貨 17:00 至 18:00 閉館，夜間轉往跨年與終夜初詣',
    strategy:
      '除夕當日務必於 17:00 前完成百貨購物並提前預訂晚餐，個人小店傍晚起多數打烊。深夜可善用各大城市跨年臨時鐵道前往主要神社初詣。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-01',
    shortDate: '01/01',
    weekday: '五',
    jpLabel: '元旦',
    tag: '分流關鍵日',
    headline: '市中心傳統百貨普遍公休，Outlets 與大型購物中心開跑初売り',
    strategy:
      '行程最容易踩雷的一天。請避開元旦全館休館的傳統百貨，將購物集中於 Outlets、AEON Mall、LaLaport 等大型商場，景點則鎖定神社初詣、展望台、水族館與庭園無料開園。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-02',
    shortDate: '01/02',
    weekday: '六',
    jpLabel: '初売り',
    tag: '雙派分流開戰',
    headline: '三越伊勢丹與地方商場全面初売り，高島屋・阪急梅田等則連休至 1/3',
    strategy:
      '2026–2027 年日本百貨明確分為「1/2 初売り派」與「1/3 初売り派」。出發前請先確認目標百貨所屬派別，並留意部分場館 1/2 提前至 18:00 閉館。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-03',
    shortDate: '01/03',
    weekday: '日',
    jpLabel: '正月三日',
    tag: '第二波初売り',
    headline: '高島屋、阪急梅田、大丸札幌等「1/3 派」百貨正式開賣',
    strategy:
      '元旦連休兩日的百貨集團於本日展開首波初売り與福袋販售，全城商圈人潮維持高檔，同時為多數神社正月三日初詣與傳統祭典壓軸日。',
    crowdLevel: '極高',
  },
  {
    key: '2027-01-04',
    shortDate: '01/04',
    weekday: '一',
    jpLabel: '仕事始め',
    tag: '人潮顯著回落',
    headline: '日本上班族開工日，市區商場折扣延續且排隊明顯舒緩',
    strategy:
      '適合補買冬季折扣服飾、品嚐恢復營業的人氣拉麵與在地名店；部分公營庭園與美術館自本日或明日陸續恢復開館。',
    crowdLevel: '平緩',
  },
  {
    key: '2027-01-05',
    shortDate: '01/05',
    weekday: '二',
    jpLabel: '通常營業',
    tag: '全城回歸常態',
    headline: '商業、文化設施與餐飲全面恢復正常營業，冬季燈海持續',
    strategy:
      '全線美術館、城郭與在地名店回歸常態，人潮大幅退去，多數城市大型冬季點燈仍持續至 1 月中旬至 2 月。',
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
