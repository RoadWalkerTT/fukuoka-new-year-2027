import type { NewYearEvent } from '../types/almanac'
type CountdownEvent = NewYearEvent & { accessLabel: string; admission: string; extraSources?: { label: string; url: string }[] }
const dates = ['2026-12-31','2027-01-01'] as const
export const OKINAWA_COUNTDOWN_EVENTS: CountdownEvent[] = [
{
 id:'oka-countdown-estinate',title:'ESTINATE HOTEL 那霸倒數',jpTitle:'ESTINATE COUNTDOWN PARTY',period:'12/31 夜–1/1 凌晨',area:'那霸',category:'跨年倒數',
 timeText:'12/31 19:00–1/1 01:00',location:'ESTINATE HOTEL 那霸 1F',accessLabel:'外客可入・免費',admission:'免費入場、毋須預約；餐飲另計。',summary:'酒店一樓跨年派對。',highlights:['外客可參加'],tip:'單軌並非通宵；先安排返程。',activeDates:[...dates],officialUrl:'https://www.livelyhotels.com/zh-TW/en-posts/estevent261125en/'
},
{
 id:'oka-countdown-pacific',title:'Pacific Hotel 那霸跨年民謠',jpTitle:'パシフィックホテル沖縄',period:'12/31 夜',area:'那霸',category:'跨年倒數',
 timeText:'12/31 22:00 開始（結束時間未公告）',location:'Pacific Hotel Okinawa',accessLabel:'免費活動',admission:'免費民謠演出；實際場地容量另查。',summary:'沖繩民謠迎新年，不是已確認煙火。',highlights:['官方未公告結束時間'],tip:'預先安排返程。',activeDates:[...dates],officialUrl:'https://pacifichotel.jp/notice/8595/'
},
{
 id:'oka-countdown-loisir',title:'Loisir Hotel 那霸倒數',jpTitle:'ロワジールホテル 那覇',period:'12/31 夜–1/1 凌晨',area:'那霸',category:'跨年倒數',
 timeText:'12/31 22:00–1/1 00:15',location:'Loisir Hotel 那霸 1F',accessLabel:'外客可購票・20歲以上',admission:'¥3,000；現場購票，20歲以上，滿額即止，餘位未確認。',summary:'酒店室內跨年派對。',highlights:['非住宿限定'],tip:'單軌不通宵；先安排返程。',activeDates:[...dates],officialUrl:'https://www.loisir-naha.com/news/557/'
},
{
 id:'oka-countdown-southgate',title:'South Gate Hotel 跨年派對',jpTitle:'大晦日カウントダウンパーティー',period:'12/31 夜–1/1 凌晨',area:'那霸・泊港',category:'跨年倒數',
 timeText:'12/31 22:00–1/1 00:15（21:30 開場）',location:'South Gate Hotel 6F',accessLabel:'外客可購票',admission:'成人預售¥3,500／當日¥4,500；小學生¥2,000／¥2,500；未就學免費；額滿即止，餘位未確認。',summary:'室內倒數派對。',highlights:['住宿非必須'],tip:'先確認返程，不假設單軌通宵。',activeDates:[...dates],officialUrl:'https://southgatehotel.jp/topics/new%EF%BD%9C%E3%80%90%E4%B8%80%E8%88%AC%E3%83%81%E3%82%B1%E3%83%83%E3%83%88%E8%B2%A9%E5%A3%B2%E9%96%8B%E5%A7%8B%E3%80%91%E5%A4%A7%E6%99%A6%E6%97%A5%E3%82%AB%E3%82%A6%E3%83%B3%E3%83%88%E3%83%80/'
},
{
 id:'oka-countdown-kanucha',title:'Kanucha Resort 名護跨年煙火',jpTitle:'カヌチャリゾート カウントダウン',period:'12/31 夜–1/1 凌晨',area:'名護（非那霸）',category:'跨年倒數',
 timeText:'12/31 23:00–1/1 約00:30（22:30 開場）',location:'Kanucha Resort 名護',accessLabel:'事前預約・真正煙火',admission:'住宿客¥3,000、外客¥4,000；4歲以下與監護人同行免費；21:00前取票，餘位未確認。',summary:'跨年倒數及煙火，天候可能影響。',highlights:['雨天帶雨衣，禁止使用雨傘'],tip:'位於名護，未確認深夜公共交通；先安排安全住宿或來回交通。',activeDates:[...dates],officialUrl:'https://www.kanucha.jp/information/1716651'
},
{
 id:'oka-countdown-mabuni',title:'摩文仁火與鐘和平祭',jpTitle:'摩文仁・火と鐘のまつり',period:'12/31 夜–1/1 凌晨',area:'糸滿（非那霸）',category:'跨年倒數',
 timeText:'12/31 22:00–1/1 01:00',location:'沖繩和平祈念公園 摩文仁',accessLabel:'紀念活動・非煙火',admission:'和平紀念儀式，非午夜煙火。',summary:'火炬與鐘聲悼念、祈求和平。',highlights:['保持對紀念場地及儀式的尊重'],tip:'糸滿深夜返程須事前安排。',activeDates:[...dates],officialUrl:'https://visitokinawajapan.com/discover/events/mabuni-festival/'
},
{
 id:'oka-countdown-chatan',title:'北谷希爾頓雷射倒數・西海岸煙火',jpTitle:'ヒルトン沖縄北谷リゾート',period:'12/31 夜；1/1另有20:00煙火',area:'北谷（非那霸）',category:'跨年倒數',
 timeText:'12/31 23:50 雷射；12/31、1/1 20:00 西海岸煙火',location:'北谷希爾頓／北谷町西海岸',accessLabel:'雷射倒數・晚間真正煙火',admission:'酒店推薦觀賞區為餐廳露台；外客入場條件及餘位未確認。',summary:'23:50為雷射倒數，不是午夜煙火；兩晚20:00為另場真正煙火，天候可能更改。',highlights:['不要與美國村每週六煙火混淆'],tip:'北谷不在那霸單軌範圍，先安排返程。',activeDates:[...dates],officialUrl:'https://chatan.hiltonjapan.co.jp/restaurants/lp/christmas-newyear'
},
]
