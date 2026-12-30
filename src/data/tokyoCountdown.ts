import type { NewYearEvent } from '../types/almanac'
type CountdownEvent = NewYearEvent & { accessLabel: string; admission: string; extraSources?: { label: string; url: string }[] }
const dates = ['2026-12-31','2027-01-01'] as const
export const TOKYO_COUNTDOWN_EVENTS: CountdownEvent[] = [
{
 id:'tyo-countdown-odaiba',title:'台場 TOKYO NEW YEAR’S EVE',jpTitle:'TOKYO NEW YEAR’S EVE ’26/27',period:'12/31 夜–1/1 凌晨',area:'台場',category:'跨年倒數',
 timeText:'原定12/31 22:15–1/1 00:10（23:30主節目）',location:'台場海濱公園',accessLabel:'免費抽選已截止・待天候決定',admission:'門票申請已截止；沒有即場票，無票人士勿到場、勿在周邊行人路停留觀看。',summary:'主辦方警告大風雨可能導致全部活動取消，預定12/30 16:00 JST公告決定，目前待確認。原定煙火、無人機及噴泉，非已確認舉辦。',highlights:['原定23:30官方網上直播，視活動是否舉辦'],tip:'勿假設臨時列車不受活動取消影響，先核對官方決定。',activeDates:[...dates],officialUrl:'https://tokyo-nighttime-project.jp/tny/'
},
{
 id:'tyo-countdown-reflections',title:'台場 BEACH REFLECTIONS 除夕特別場',jpTitle:'TOKYO BEACH REFLECTIONS 大みそかスペシャル',period:'12/31 傍晚（非午夜場）',area:'台場',category:'跨年倒數',
 timeText:'原定12/31 17:30–21:15（18:00開演）',location:'台場海濱公園',accessLabel:'免費優先票截止・待天候決定',admission:'優先票申請已截止；無票只在場內容量允許時可入，與午夜場無即場票不同。',summary:'原定18:00及約20:00煙火、光影表演；主辦方預告可能因大風雨取消，12/30 16:00 JST決定。',highlights:['不屬午夜場'],tip:'出發前先核對主辦方最終決定。',activeDates:['2026-12-31'],officialUrl:'https://tokyo-nighttime-project.jp/tbr/'
},
{
 id:'tyo-countdown-joypolis',title:'東京 JOYPOLIS 室內通宵',jpTitle:'JOYPOLIS ALL NIGHT 2026–2027',period:'12/31 夜–1/1 清晨',area:'台場',category:'跨年倒數',
 timeText:'12/31 21:30–1/1 05:00（最終入場04:15）',location:'DECKS Tokyo Beach 東京JOY POLIS',accessLabel:'專票¥4,000・露台套票售罄',admission:'ALL NIGHT pass ¥4,000；普通日票不適用。預售12/30 23:59 JST截止；當日票只在未售罄時出售。露台+飲品¥5,500套票已售罄，普通專票餘位未確認；未滿18歲須監護人同行。',summary:'室內遊樂設施通宵及元旦抽獎。',highlights:['Seaside Deck 21:30–約01:00預定管制，出發前查最新入場路線'],tip:'台場鐵路指定加班並非通宵；確認回程。',activeDates:[...dates],officialUrl:'https://tokyo-joypolis.com/event/all-night2026/index.html'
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
