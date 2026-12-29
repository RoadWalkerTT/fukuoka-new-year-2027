import type { NewYearEvent } from './fukuokaData'

export type CountdownEvent = NewYearEvent & {
  accessLabel: string
  admission: string
  extraSources?: { label: string; url: string }[]
}

// Both calendar dates denote the cross-year planning window, not a repeat event.
export const FUKUOKA_COUNTDOWN_EVENTS: CountdownEvent[] = [
  {
    id: 'fuk-countdown-lively', title: 'THE LIVELY 福岡博多・中洲遊宴夜', jpTitle: '中洲遊宴夜～THE FUKUOKA～',
    period: '12/31 夜 — 1/1 凌晨', area: '天神・中洲', category: '跨年倒數',
    timeText: '12/31 20:00–1/1 00:30', location: 'THE LIVELY 福岡博多 1F・2F',
    accessLabel: '公眾可入・免費', admission: '非住客也可免費入場，毋須預約；餐飲另付。',
    summary: '酒店休息廳有 DJ、現場音樂及藝術表演，搭配福岡小食。',
    highlights: ['非住客可參加', '以酒店公布的最新節目及現場人流為準'],
    tip: '近中洲川端站，離場前核對返程方向及末班車。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://www.livelyhotels.com/ja/posts/lvfevent261204/',
  },
  {
    id: 'fuk-countdown-canvas', title: 'Royal Park Canvas 福岡中洲', jpTitle: 'CANVAS COUNTDOWN PARTY 2026-27 by OTOJIRO',
    period: '12/31 夜 — 1/1 凌晨', area: '天神・中洲', category: '跨年倒數',
    timeText: '12/31 22:00–1/1 01:00', location: '2F Canvas Lounge',
    accessLabel: '公眾可入・付費', admission: '訪客預約 ¥4,000、當日 ¥5,000（含任飲）；住客免費入場但須點一杯飲品，當日可另付 ¥4,000 任飲。',
    summary: '現場演奏與 DJ 倒數；由獨奏至合奏迎接新年。',
    highlights: ['官網提供預約入口', '實際餘位未確認'],
    tip: '近中洲川端站；01:00 結束後不要假設轉乘或所有方向列車仍有服務。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://www.royalparkhotels.co.jp/canvas/fukuokanakasu/experience/events/lvy5oatnc/',
  },
  {
    id: 'fuk-countdown-concert', title: '福岡除夕音樂會 2026', jpTitle: '第10回福岡ジルベスターコンサート2026',
    period: '12/31 夜 — 1/1 凌晨', area: '博多', category: '跨年倒數',
    timeText: '12/31 21:00 開門，22:15 開演；1/1 00:30 預計結束', location: '博多運河城 Craftia 劇場（舊 Canal City 劇場）',
    accessLabel: '公眾可入・需購票', admission: '自由席：一般 ¥5,000、學生 ¥2,500；當日票各加 ¥500。學生票有資格規定，餘票未確認。',
    summary: '第十屆管弦樂及合唱跨年音樂會。',
    highlights: ['須購票；3歲及以上收費', '劇場活動不等於運河城商場深夜營業'],
    tip: '請先確認官方售票及櫛田神社前／博多方向末班車。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://canalcity.co.jp/theater/detail/50',
  },
  {
    id: 'fuk-countdown-hyatt', title: 'Grand Hyatt 福岡・Bar Fizz 倒數夜', jpTitle: 'カウントダウンナイト 2026-2027',
    period: '12/31 夜 — 1/1 凌晨', area: '博多', category: '跨年倒數',
    timeText: '12/31 23:15–1/1 01:00；現場演奏 23:45–00:30；最後點單 00:30', location: 'Grand Hyatt 福岡 B1 Bar Fizz',
    accessLabel: '付費方案・先查預約', admission: '官方公布站席 ¥5,000／人（含兩杯飲品）、着席任飲 ¥12,000／人、VIP ¥50,000／組（最多4人）；已含稅及服務費，餘位未確認。',
    summary: '現場 R&B 福音音樂伴隨倒數，官網提供不同付費方案。',
    highlights: ['費用以官方方案為準', '不能保證當晚臨時入場'],
    tip: '結束後確認櫛田神社前站或博多方向尾班；不要依賴凌晨轉乘。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://www.hyatt.com/grand-hyatt/ja-JP/fukgh-grand-hyatt-fukuoka/dining/bar-fizz',
  },
  {
    id: 'fuk-countdown-tower', title: '福岡塔「祝 2027」元旦午夜點燈', jpTitle: '福岡タワー 新年イルミネーション',
    period: '1/1 凌晨（12/31 跨年夜）', area: '百道濱・海灣', category: '跨年倒數',
    timeText: '1/1 00:00–00:30', location: '福岡塔外觀（由陸側觀賞）',
    accessLabel: '戶外觀賞・非煙火', admission: '塔身外觀點燈免費觀賞；不是展望室深夜入場，亦非真正煙火。',
    summary: '塔身以煙火、日出及日本國旗為主題輪流呈現光效；天候或設備情況可能改變或取消。',
    highlights: ['海側不是官方建議觀賞方向', '展望室一般 09:30–22:00，非午夜開放'],
    tip: '百道濱海邊寒風、積雪及路面結冰需留意；提前安排返程，不能假定巴士深夜營運。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://www.fukuokatower.co.jp/lightup/',
  },
  {
    id: 'fuk-countdown-dazaifu', title: '太宰府觀世音寺・戒壇院 點燈與除夜鐘', jpTitle: 'ライトアップin太宰府',
    period: '12/31 夜 — 1/1 凌晨', area: '太宰府・近郊', category: '跨年倒數',
    timeText: '12/31 約17:00–1/1 約03:00；戒壇院至約01:00', location: '太宰府市觀世音寺、戒壇院',
    accessLabel: '古寺戶外點燈', admission: '戒壇院除夜鐘限108人，冥加料每鐘 ¥1,000 起；名額未確認。',
    summary: '兩座古寺夜間點燈，戒壇院敲除夜鐘；天候可能令活動取消或變更。',
    highlights: ['觀世音寺與戒壇院點燈結束時間不同', '這不是太宰府天滿宮的參拜時間'],
    tip: '西鐵天神至太宰府指定區間有跨年終夜運行，部分班次需轉車；寺院與車站步行路段及交通管制另查。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://www.city.dazaifu.lg.jp/site/kanko/25304.html',
    extraSources: [{ label: '福岡縣官方觀光：鐘名額與費用', url: 'https://www.crossroadfukuoka.jp/feature/fukuoka_coutdown' }],
  },
  {
    id: 'fuk-countdown-chikujo', title: '築上町海岸跨年煙火（福岡市外）', jpTitle: '築上町カウントダウン花火',
    period: '1/1 凌晨（12/31 跨年夜）', area: '太宰府・近郊', category: '跨年倒數',
    timeText: '1/1 00:00 起', location: '北九州地區・築上町 浜の宮綱敷天満宮前海岸（非福岡市）',
    accessLabel: '真正煙火・免費・遠距離', admission: '免費入場；天候可導致取消。',
    summary: '福岡縣北九州地區海岸真正燃放煙火，不是博多／天神市中心煙火。',
    highlights: ['官方未確認深夜返福岡市公共交通', '不宜臨時從福岡市出發'],
    tip: '只有確定安全住宿或來回交通後才考慮前往；雪、路面結冰、大浪或取消風險需當日查核。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://www.crossroadfukuoka.jp/event/11291',
  },
  {
    id: 'fuk-countdown-newotani', title: 'New Otani 博多・跨年儀式', jpTitle: 'カウントダウンセレモニー',
    period: '12/31 夜 — 1/1 凌晨', area: '天神・中洲', category: '跨年倒數',
    timeText: '12/31 23:30–1/1 00:10；同日搗麻糬 16:00–16:45', location: '酒店4F 鶴の間（搗麻糬3F 芙蓉の間）',
    accessLabel: '新年住宿方案限定', admission: '只限持指定「お正月プラン」住宿通行手形客人；搗麻糬同樣限定，並非所有住客或公眾免費。',
    summary: '和洋音樂演奏的新年儀式。',
    highlights: ['官網列明指定新年住宿方案限定', '不建議非合資格人士前往'],
    tip: '只供已符合方案資格的住客參加，入住前向酒店確認。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://www.kys-newotani.co.jp/hakata/event/newyear-2027/',
  },
  {
    id: 'fuk-countdown-luigans', title: 'THE LUIGANS 海之中道・住宿客倒數', jpTitle: 'NEW YEAR’S CELEBRATION カウントダウンパーティー',
    period: '12/31 夜至午夜（1/1 00:00）', area: '百道濱・海灣', category: '跨年倒數',
    timeText: '12/31 21:30–1/1 00:00（預定）', location: 'THE LUIGANS Spa & Resort・海之中道',
    accessLabel: '12/31 住宿客限定・無煙火', admission: '12/31入住酒店的客人可參加；非公眾活動。',
    summary: '倒數派對、賓果及年越蕎麥麵；酒店明確公告2026→2027不燃放跨年煙火。',
    highlights: ['不可誤把手持花火體驗當成跨年煙火', '活動時間屬預定'],
    tip: '不是市中心可隨時往返的活動；非住客不宜為此專程夜訪。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://www.luigans.com/topics/nennmatsunenshi_event/',
  },
]
