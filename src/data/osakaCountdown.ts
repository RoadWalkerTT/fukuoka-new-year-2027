import type { NewYearEvent } from '../types/almanac'

type CountdownEvent = NewYearEvent & { accessLabel: string; admission: string; extraSources?: { label: string; url: string }[] }

export const OSAKA_COUNTDOWN_EVENTS: CountdownEvent[] = [
  {
    id: 'osaka-ev-namba-countdown', title: '難波廣場跨年倒數', jpTitle: 'なんばカウントダウン2026-2027',
    period: '12/31 下午 — 1/1 凌晨', area: '難波・心齋橋', category: '跨年倒數',
    timeText: '12/31 15:00–1/1 00:15', location: 'なんば広場（南海難波站前廣場）',
    accessLabel: '公眾可入・免費', admission: '入場免費；部分攤位、內容另收費。',
    summary: '和太鼓、巨型鳥居、繪馬及大型屏幕聯動倒數；不是已確認煙火活動。',
    highlights: ['12/28官方公告', '開放式廣場，注意人潮及天候'],
    tip: '大阪Metro及南海不通宵；近鐵指定路線終夜運行。JR難波屬大和路線，並非大阪環狀線加班範圍。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://www.namba-hiroba.jp/news/1444/',
  },
  {
    id: 'osaka-ev-usj', title: 'USJ「NO LIMIT! カウントダウン 2027」', jpTitle: 'NO LIMIT! カウントダウン 2027 ～Discover U!!!～',
    period: '12/31 夜 — 1/1 晚', area: '關西機場・海灣', category: '跨年倒數',
    timeText: '12/31 19:00–1/1 21:00（最多26小時）', location: '日本環球影城',
    accessLabel: '跨年需專用 Party Pass', admission: '12/31一般票只至17:00，17:00–19:00閉園；19:00起須專用 Party Pass，1/1一般元旦票02:00起可入園；實際票務餘位未確認。',
    summary: '官方公布約5,000發跨年煙火、特別舞台與26小時派對，天候或營運狀況可能更改或中止。',
    highlights: ['任天堂區02:00–06:30保養，實際安排另查', 'JR夢咲線約03:00–05:00有停駛空檔；Stage33 03:00–05:00提供有限座位，不可小睡'],
    tip: '午夜後約00:20–01時段前半、02時段後半及05時段預計擁擠；出發前核對JR最新班表及離場時間。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://www.usj.co.jp/web/ja/jp/events/countdown-2027/no-limit-countdown-2027',
    extraSources: [{ label: 'USJ 12/31–1/1 入園及交通公告', url: 'https://www.usj.co.jp/web/ja/jp/news/2026/1207' }],
  },
  {
    id: 'osaka-ev-santamaria-countdown', title: 'Santa Maria 大阪港倒數遊船', jpTitle: 'サンタマリア カウントダウンクルーズ',
    period: '12/31 夜 — 1/1 凌晨', area: '關西機場・海灣', category: '跨年倒數',
    timeText: '12/31 23:30出航–1/1 約00:30；23:00前辦理乘船', location: '海遊館西碼頭（海遊館西はとば）',
    accessLabel: '預約限定・無當日票', admission: '成人 ¥7,500、小學生 ¥3,750（含稅）；僅接受網上預約，12/30 23:59 JST 截止或額滿即止。餘位未確認；未滿18歲須監護人陪同。',
    summary: '船上音樂演出及跨年倒數；天候或海況或致停航、改路線或時間。',
    highlights: ['12/31 23:00前須辦妥登船手續，遲到失效', '大阪港站2號出口計程車有限，船公司建議預先安排返程'],
    tip: '約00:30返抵後大阪Metro不通宵；請先預訂計程車或確認住宿與安全返程。',
    activeDates: ['2026-12-31','2027-01-01'], officialUrl: 'https://suijo-bus.osaka/cruise/cruise-637/',
  },
]
