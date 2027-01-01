import { TOKYO_COUNTDOWN_EVENTS } from '../data/tokyoCountdown'
import { CalendarDays, Clock, ExternalLink, MapPin, Sparkles } from 'lucide-react'
import { OKINAWA_COUNTDOWN_EVENTS } from '../data/okinawaCountdown'
import { OSAKA_COUNTDOWN_EVENTS } from '../data/osakaCountdown'
import { FUKUOKA_COUNTDOWN_EVENTS } from '../data/fukuokaCountdown'
import { FUKUOKA_SUBWAY_NYE } from '../data/fukuokaHolidayTransit'
import type { DateKey } from '../types/almanac'

type Props = { selectedDate: DateKey; onSelectDate: (date: DateKey) => void; city?: 'fukuoka' | 'osaka' | 'okinawa' | 'tokyo' }

export function FukuokaCountdown({ selectedDate, onSelectDate, city = 'fukuoka' }: Props) {
  const isOsaka = city === 'osaka'
  const isOkinawa = city === 'okinawa'
  const isTokyo = city === 'tokyo'
  const cityName = isTokyo ? '東京' : isOkinawa ? '沖繩' : isOsaka ? '大阪' : '福岡'
  const allEvents = isTokyo ? TOKYO_COUNTDOWN_EVENTS : isOkinawa ? OKINAWA_COUNTDOWN_EVENTS : isOsaka ? OSAKA_COUNTDOWN_EVENTS : FUKUOKA_COUNTDOWN_EVENTS
  const events = allEvents.filter(event => event.activeDates.includes(selectedDate))
  return (
    <section id={`${city}-countdown`} aria-labelledby={`${city}-countdown-title`} className="scroll-mt-24 border-y border-[var(--night-rule)] bg-[var(--night)] text-[var(--paper-card)] py-8 sm:py-12">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-baseline gap-2">
          <Sparkles aria-hidden="true" className="h-5 w-5 self-center text-[#e6c786]" />
          <h2 id={`${city}-countdown-title`} className="font-editorial text-[25px] font-extrabold sm:text-[34px]">{cityName}跨年倒數 2026 → 2027</h2>
          <span className="text-xs text-[#e6c786]">12/30 核對 · 全部日本時間 JST</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[rgba(246,242,234,0.86)]">
          {isTokyo ? '3個已公布室內活動仍須確認餘位及最新營運。台場兩場戶外活動已正式取消，沒有現場觀賞安排；條件許可才可能無觀眾午夜煙火及東京 Aqua Symphony 直播，官方12/31 約19:00 JST決定。東京塔及澀谷沒有除夕倒數。' : isOkinawa ? '7 個已公布跨年活動，分清那霸室內、名護煙火、北谷雷射與20:00煙火及和平紀念儀式；1/1晚僅北谷另有20:00煙火。餘位及實際舉辦須確認。' : isOsaka ? '3 個已公布活動，分清免費廣場、專用門票及預約遊船。各有不同時段，跨年倒數只舉辦一次；USJ 持適用票可留園至元旦21:00。票務餘位及實際舉辦仍須出發前確認。' : '10 個已公布活動，分清免費公眾、付費購票、住宿限定、點燈及真正煙火。12/31 夜至 1/1 凌晨只舉辦一次；1/1 卡片不是元旦晚再次舉辦。票務餘位及實際舉辦仍須出發前確認。'}
        </p>
        <div className="mt-3 flex gap-2">
          {(['2026-12-31','2027-01-01'] as const).map(date => (
            <button type="button" key={date} aria-pressed={selectedDate === date} onClick={() => onSelectDate(date)}
              className={`min-h-11 cursor-pointer rounded-sm border px-3 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 ${selectedDate === date ? 'border-[#e6c786] bg-[#e6c786] text-[var(--night)]' : 'border-[var(--night-rule)] bg-[var(--night-card)] text-white'}`}>
              {date === '2026-12-31' ? '12/31 跨年夜' : '1/1 元旦凌晨'}
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-sm border border-[rgba(230,199,134,0.5)] bg-[var(--night-card)] p-4 text-sm leading-relaxed">
          <h3 className="font-bold text-[#e6c786]">跨年返程與天氣</h3>
          {isTokyo ? <>
          <p className="mt-1">東京Metro及都營地鐵不通宵，JR只有6線指定路段加班。台場原定臨海線東京Teleport→大崎末班01:54（02:06抵），往新木場末班12/31 23:59；02:22不是出發或轉乘班次。百合海鷗線台場→新橋末班01:14；反向新橋00:30僅至有明，不到豐洲。均非通宵，12/30核對兩營運方未見臨時班次取消新公告；活動取消不代表臨時班次自動取消，也不保證照常，須核對最新營運方公告。台場海濱公園先前公布交通管制，目前未確認解除，不要為已取消活動前往。羽田及成田轉機、安檢與停車場預計繁忙。東京塔12/31展望台23:00閉，1/1 00:30熄燈、04:00預定再亮；沒有年份燈號或午夜倒數。</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {[
              ['JR指定加班','https://media.jreast.co.jp/articles/5331'],
              ['東京Metro假日班表','https://www.tokyometro.jp/info/225701.html'],
              ['台場公園先前管制','https://www.tptc.co.jp/park/01_02/news/detail/2522'],
              ['臨海線官方班表','https://www.twr.co.jp/Portals/0/resources/info/2026/20261211_information.pdf'],
              ['百合海鷗線官方班表','https://www.yurikamome.co.jp/company/news/8491fdde80dbe08ed719124412046cab.pdf'],
              ['羽田繁忙公告','https://tokyo-haneda.com/zh-CHT/information/2026/detail_00080.html'],
              ['成田繁忙公告','https://www.narita-airport.jp/en/news/congestion/'],
              ['東京塔營運公告','https://www.tokyotower.co.jp/information/2026.12.31/'],
              ['東京天氣','https://www.data.jma.go.jp/multi/yoho/yoho_detail.html?code=130010&lang=jp'],
            ].map(([label,url]) => <a key={url} className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}
          </div></> : isOkinawa ? <>
          <p className="mt-1">1/1 最新船況：座間味 Ferry Zamami 3 普通船及 Queen Zamami 高速船全班欠航；渡嘉敷 Marine Liner Tokashiki 高速船四班及普通 Ferry Tokashiki 兩班全部欠航。伊江島村當日表僅首班伊江港08:00、本部港09:00未標欠航，其後第2–8班雙向均欠航（包括下午），已無同日返程可依賴。僅1/1當日，1/2日後另查。歷史資料（非今日）：12/31 08:53 JST 座間味村公告：Queen Zamami 高速船全班因海況欠航，Ferry Zamami 3 按公告預定正常。渡嘉敷營運方當日表確認 Marine Liner Tokashiki 高速船四班均欠航（泊港09:00、16:00；渡嘉敷10:00、17:00）；一般 Ferry Tokashiki 預定正常（泊港10:00、渡嘉敷15:30）。以上僅12/31當日，普通船仍可能隨海況變更，並非1/1日後班次保證。另1/1–3 みつしま座間味・阿嘉–阿波連（渡嘉敷）航線按公告停航，不等於座間味–阿嘉或那霸全線停航；12/30 18:00鹿兒島出發的Marix Line改道，名瀨條件式靠港、預計12/31 15:00抵那霸，跳過徳之島、沖永良部、與論及本部港。單軌12/31–1/3假日增班，僅1/1 00:00那霸機場往牧志一班，並非通宵；那霸機場停車場12/27–1/3預計繁忙。沖繩巴士12/31–1/2祝日班次、1/3星期日班次。</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {[
              ['座間味當日船況','https://www.vill.zamami.okinawa.jp/'],
              ['渡嘉敷船況營運方','https://tokashiki-ferry.jp/Senpaku/portal'],
              ['伊江島船況','https://www.iejima.org/'],
              ['みつしま假日停航','https://www.vill.zamami.okinawa.jp/sempaku/mitsushima/'],
              ['Marix Line 12/30改道','https://marixline.com/service/downstream20261230/'],
              ['單軌跨年班次','https://www.yui-rail.co.jp/announce/13007/'],
              ['沖繩巴士','https://okinawabus.com/wp/ma_news/16316/'],
              ['那霸機場停車','https://www.naha-airport.co.jp/news/23251/'],
              ['沖繩天氣','https://www.data.jma.go.jp/multi/yoho/yoho_detail.html?code=471010&lang=jp'],
            ].map(([label,url]) => <a key={url} className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}
          </div></> : isOsaka ? <>
          <p className="mt-1">大阪Metro及南海不通宵。JR只在大阪環狀線及夢咲線（櫻島–西九條）約至03:00加班；JR難波屬大和路線，不在加班範圍。近鐵大阪難波–近鐵奈良約20–30分鐘、京阪指定路線終夜運行，其他路線另查。冬季風浪、寒潮可能影響戶外活動，預報不是停駛公告。JR西日本12/30預告1/1關西北部、北陸方向部分路線及特急可能延誤或停駛，12/31 16:30 JST預計再公布；未宣布大阪環狀線或夢咲線跨年加班取消。</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            <a className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href="https://www.westjr.co.jp/press/article/2026/10/30/items/261030_00_press_omisoka_rinji.pdf" target="_blank" rel="noopener noreferrer">JR跨年加班公告</a>
            <a className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href="https://global.trafficinfo.westjr.co.jp/en/kansai/" target="_blank" rel="noopener noreferrer">JR西日本關西運行資訊</a>
            <a className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href="https://subway.osakametro.co.jp/guide/relief_service/2026_2027_nenmatsunenshi_dia.php" target="_blank" rel="noopener noreferrer">大阪Metro班表</a>
            <a className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href="https://www.kintetsu.co.jp/railway/Dia/dia_etsunen_20261130.html" target="_blank" rel="noopener noreferrer">近鐵班表</a>
            <a className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href="https://www.keihan.co.jp/traffic/news/2026/detail/geishun.html" target="_blank" rel="noopener noreferrer">京阪班表</a>
          </div></> : <>
          <p className="mt-1">福岡市地鐵1/1凌晨0–2時段加開30班，並非通宵；各站方向末班不同。西鐵僅指定天神大牟田線／太宰府線區間終夜運行，部分班次需轉車。JR筑肥線／西鐵貝塚線不加班。請先核對末班，住宿較遠可預先安排返程。1/1–3福岡平地可能積雪、道路結冰；戶外活動須注意天候，預報不等同停駛公告。</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            <a className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href={FUKUOKA_SUBWAY_NYE.url} target="_blank" rel="noopener noreferrer">地鐵跨年公告</a>
            <a className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href={FUKUOKA_SUBWAY_NYE.timetable} target="_blank" rel="noopener noreferrer">地鐵完整末班車表</a>
            <a className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href="https://www.nishitetsu.jp/train/newyear_train2/" target="_blank" rel="noopener noreferrer">西鐵終夜班表</a>
            <a className="min-h-8 text-[#e6c786] underline focus-visible:outline-2" href="https://www.data.jma.go.jp/multi/yoho/yoho_detail.html?code=400010&lang=jp" target="_blank" rel="noopener noreferrer">福岡天氣預報</a>
          </div></>}
        </div>
        {events.length === 0 ? (
          <p className="mt-5 rounded-sm border border-[var(--night-rule)] p-4 text-sm">目前所選日期不屬跨年夜檔期。請選上方 12/31 或 1/1，查看 {allEvents.length} 個跨年活動。</p>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {events.map(event => (
              <article key={event.id} data-countdown-event={event.id} className="flex min-w-0 flex-col rounded-sm border border-[var(--night-rule)] bg-[var(--night-card)] p-4">
                <span className="self-start rounded-sm border border-[#e6c786]/50 px-2 py-1 text-xs font-bold text-[#e6c786]">{event.accessLabel}</span>
                <h3 className="font-editorial mt-3 text-xl font-bold text-white">{event.title}</h3>
                <p className="mt-1 text-xs text-[rgba(246,242,234,0.72)]">{event.jpTitle}</p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex items-start gap-2"><CalendarDays aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#e6c786]" /><dt className="sr-only">日期</dt><dd>{event.period}</dd></div>
                  <div className="flex items-start gap-2"><Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#e6c786]" /><dt className="sr-only">時間</dt><dd className="font-semibold">{event.timeText} JST</dd></div>
                  <div className="flex items-start gap-2"><MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#e6c786]" /><dt className="sr-only">地點</dt><dd>{event.location}</dd></div>
                </dl>
                <p className="mt-3 rounded-sm bg-[rgba(230,199,134,0.12)] p-3 text-sm font-semibold leading-relaxed text-[#e6c786]">{event.admission}</p>
                <p className="mt-3 text-sm leading-relaxed">{event.summary}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed">{event.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
                <p className="mt-3 text-xs leading-relaxed text-[#f0c597]">返程／注意：{event.tip}</p>
                <div className="mt-auto pt-4">
                  <a href={event.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline underline-offset-2 focus-visible:outline-2">官方活動公告 <ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
                  {event.extraSources?.map(({ label, url }) => <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="block min-h-8 text-xs text-[#e6c786] underline focus-visible:outline-2">{label}</a>)}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
