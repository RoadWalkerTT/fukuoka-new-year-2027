import type { NewYearEvent } from '../types/almanac'
type CountdownEvent = NewYearEvent & { accessLabel: string; admission: string; extraSources?: { label: string; url: string }[] }
const dates = ['2026-12-31','2027-01-01'] as const
export const TOKYO_COUNTDOWN_EVENTS: CountdownEvent[] = [
{
 id:'tyo-countdown-joypolis',title:'東京 JOYPOLIS 室內通宵',jpTitle:'JOYPOLIS ALL NIGHT 2026–2027',period:'12/31 夜–1/1 清晨',area:'台場',category:'跨年倒數',
 timeText:'12/31 21:30–1/1 05:00（最終入場04:15）',location:'DECKS Tokyo Beach 東京JOY POLIS',accessLabel:'專票¥4,000・露台套票售罄',admission:'ALL NIGHT pass ¥4,000；普通日票不適用。預售12/30 23:59 JST截止；當日票只在未售罄時出售。露台+飲品¥5,500套票已售罄，普通專票餘位未確認；未滿18歲須監護人同行。',summary:'室內遊樂設施通宵及元旦抽獎。',highlights:['先前Seaside Deck 21:30–約01:00預定管制，戶外活動取消後最新通行安排未確認；出發前查官方入場路線'],tip:'台場鐵路原定指定加班並非通宵；戶外活動取消後班次未確認。室內活動公告仍列通宵，露台不可當作觀賞煙火替代。',activeDates:[...dates],officialUrl:'https://tokyo-joypolis.com/event/all-night2026/index.html'
},
{
 id:'tyo-countdown-kabuki',title:'歌舞伎町 Tower 2F 室內倒數',jpTitle:'新宿カブキhall～歌舞伎横丁',period:'12/31 夜–1/1 凌晨',area:'新宿',category:'跨年倒數',
 timeText:'12/31 22:00–1/1 00:30',location:'東急歌舞伎町 Tower 2F',accessLabel:'免費入場・須點餐飲',admission:'免費入場，須點餐飲；容量未確認。',summary:'室內演出及倒數；非確認戶外廣場跨年活動。',highlights:['新宿站JR指定路段加班'],tip:'Tokyo Metro及都營地鐵不通宵，請先核對返程。',activeDates:[...dates],officialUrl:'https://prtimes.com/main/html/rd/p/000000470.000050845.html'
},
{
 id:'tyo-countdown-jam17',title:'歌舞伎町 Tower 17F JAM17 跨年派對',jpTitle:'JAM17 DINING & BAR',period:'12/31 夜–1/1 凌晨',area:'新宿',category:'跨年倒數',
 timeText:'12/31 22:30–1/1 00:30',location:'東急歌舞伎町 Tower 17F JAM17',accessLabel:'付費・毋須預約',admission:'外客¥7,000、住宿客¥6,000；毋須預約，容量未確認。',summary:'室內音樂與餐飲跨年派對。',highlights:['非戶外煙火'],tip:'先核對JR指定加班路段。',activeDates:[...dates],officialUrl:'https://prtimes.com/main/html/rd/p/000000470.000050845.html'
},
]
