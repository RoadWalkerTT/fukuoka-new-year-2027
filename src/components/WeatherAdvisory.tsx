import { AlertTriangle } from 'lucide-react'

const weatherSources = [
  { label: '氣象廳 JMA 原文', url: 'https://www.jma.go.jp/jma/press/2612/28a/20261228.html' },
  { label: '國土交通省 MLIT 原文', url: 'https://www.mlit.go.jp/report/press/mizukokudo06_hh_000369.html' },
]

const transportSources = [
  { label: 'JR 北海道運行狀況', url: 'https://www3.jrhokkaido.co.jp/webunkou/area_spo_tc.html' },
  { label: '新千歲機場當日航班（CTS）', url: 'https://www.hokkaido-airports.com/zh-CHT/new-chitose/airport/fis/' },
  { label: '北陸新幹線運行狀況', url: 'https://trafficinfo.westjr.co.jp/h_shinkansen.html' },
  { label: '小松機場香港航線（班表）', url: 'https://komatsuairport.jp/flight/hongkong.html' },
  { label: '北海道中央巴士運休資訊', url: 'https://www.chuo-bus.co.jp/support/stop/?k=3&ope=list' },
  { label: '北鐵機場巴士（班表）', url: 'https://www.hokutetsu.co.jp/airport-bus/' },
]

function SourceLinks({ links }: { links: typeof weatherSources }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2">
      {links.map(({ label, url }) => (
        <li key={url}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-1 text-sm font-semibold text-[var(--vermilion-deep)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function WeatherAdvisory() {
  return (
    <aside aria-labelledby="weather-advisory-title" className="border-b border-[var(--vermilion)] bg-[var(--vermilion-soft)]">
      <div className="mx-auto max-w-[1380px] px-4 py-4 sm:px-6 lg:px-10">
        <div className="flex items-start gap-2.5">
          <AlertTriangle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vermilion-deep)]" />
          <div className="min-w-0 flex-1">
            <h2 id="weather-advisory-title" className="text-base font-bold text-[var(--vermilion-deep)]">
              跨年天氣及交通提醒
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">
              <time dateTime="2026-12-28">12/28（日本時間 JST）</time> 官方預報：12/31–1/1 低壓急速增強，全國可能出現惡劣天氣及海面大浪。
              元旦起約一星期，北日本至西日本的日本海一側可能間歇大雪、積雪顯著增加。北海道、北陸等地旅客請預留充裕交通時間。
            </p>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--ink)]">
              除下列新公告另有調整，本指南維持原有已公布時間；天氣預報並非停駛或取消公告。出發當日請向各交通營運商查核延誤、停駛或取消，切勿冒險。
            </p>
            <div className="mt-2"><SourceLinks links={weatherSources} /></div>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--vermilion-deep)]">
              大分／別府1/1：四國往別府、臼杵及佐賀關多班渡輪確認停航，按營運者分別預定午後至晚上復航，非已恢復。別府纜車今日實際運行未確認。
            </p>
            <SourceLinks links={[{ label: '宇和島運輸今日運航', url: 'https://www.uwajimaunyu.co.jp/sp/timetable/timetable.html' }, { label: 'Orange Ferry今日運航', url: 'https://www.orange-ferry.co.jp/' }, { label: '國道九四渡輪今日運航', url: 'https://www.koku94.jp/' }]} />
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--ink)]">
              大阪1/1：南海本線及機場線可能強風停駛（非已確認，無替代巴士）；JR湖西線及北陸線部分區間已有延誤及部分停駛。關空鐵路及巴士均須即時查核。
            </p>
            <SourceLinks links={[{ label: 'JR西日本關西即時運行', url: 'https://dsosc.jriss.jp/signage/traffic.php?area=kinki&lang=ja' }, { label: '南海運行資訊', url: 'https://www.traffic.nankai.co.jp/railinfo/04.html' }]} />
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--vermilion-deep)]">
              1/1午間札幌：多條機場巴士及小樽高速巴士因封路確認停駛，天狗山纜車暫停、手稻元旦日出活動取消，不能依賴巴士替代。12/30 17:00 JST 已確認：JR北海道 12/31–1/2 札幌圈減至約六成班次，1/1 部分尾班提早（札幌往新千歲 21:49）；部分特急取消，無替代運輸，可能追加停駛。
            </p>
            <SourceLinks links={[{ label: 'JR北海道12/30計畫減班公告', url: 'https://www.jrhokkaido.co.jp/CM/Info/press/pdf/20261230_KO_snow.pdf' }]} />
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--vermilion-deep)]">
              12/31及1/1 新千歲：ANA確認部分國內航班取消；JAL亦有天候風險及12/31、1/1合資格國內票免費改期一次或退款安排，未確認JAL個別航班或香港航班取消。
            </p>
            <SourceLinks links={[{ label: 'ANA國內線運行資訊（1/1）', url: 'https://www.ana.co.jp/fs/dom/jp/?msockid=02c0089e62a8606026b21e536368610d' }, { label: 'ANA國內線運行資訊', url: 'https://www.ana.co.jp/fs/dom/en/?CONNECTION_KIND=JPN&LANG=en&rand=20240909230101' }, { label: 'JAL國內線適用航班', url: 'https://www.jal.co.jp/cms/other/ja/info.html' }, { label: '新千歲機場航班交通', url: 'https://www.hokkaido-airports.com/zh-CHT/new-chitose/airport/time/' }]} />
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--vermilion-deep)]">
              12/30 已確認：Jumbo Ferry 1/1 高松、小豆島、神戶部分航班取消；僅該營運商航線，復航時間仍視海況。高松東港16:30往坂手後，唯一預定Jumbo返高松為坂手22:40→1/2 00:05，不宜當即日往返。
            </p>
            <SourceLinks links={[{ label: 'Jumbo Ferry 12/30欠航公告', url: 'https://ferry.co.jp/news/news-76214/' }]} />
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--vermilion-deep)]">
              12/31更新：1/1高松–土庄、高松–直島宮浦高速船全日欠航，普通船上午亦確認欠航，1/1高松–池田普通船雙向首七班確認欠航；土庄普通船高松15:10、土庄15:45預定復航，四國渡輪新岡山及土庄均14:00預定復航，非已恢復；直島普通船預定15:35起由高松發，勿安排元旦即日美術館遊。瀨戶大橋JR早上至午後較早時段亦可能受強風影響，非已確認停駛。
            </p>
            <SourceLinks links={[{ label: '四國渡輪今日船況', url: 'https://www.shikokuferry.com/' }, { label: '國際兩備11:50追加欠航', url: 'https://ryobi-shodoshima.jp/news/news_5324/' }, { label: '四國渡輪最新普通船公告', url: 'https://www.shikokuferry.com/19171' }, { label: '四國汽船普通船最新公告', url: 'https://shikokukisen.com/information/important/post-4661/' }, { label: 'JR四國運行資訊', url: 'https://www.jr-shikoku.co.jp/info/' }]} />
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--ink)]">
              廣島1/1：JR宮島渡輪已確認取消原定增班，並非全日停航；改訂日間約15分鐘一班，黃底至18:10僅停車輛航送，往返仍查實況。
            </p>
            <SourceLinks links={[{ label: 'JR宮島渡輪公告', url: 'https://jr-miyajimaferry.co.jp/' }, { label: '1/1改訂日間班表', url: 'https://jr-miyajimaferry.co.jp/wp-content/uploads/2026/12/7b4aa84eb13e1a146b813b43f75afe5a.pdf' }]} />
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--ink)]">
              12/31 09:02 JST 仙台：已確認1/1特急Hitachi 13、22號磐城–仙台區間停駛，無替代運輸；其他強風警告區間仍是可能延誤或停駛。
            </p>
            <SourceLinks links={[{ label: 'JR東日本特急運行資訊', url: 'https://traininfo.jreast.co.jp/train_info/chyokyori.aspx' }, { label: 'JR東日本東北運行資訊', url: 'https://traininfo.jreast.co.jp/train_info/tohoku.aspx' }]} />
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--ink)]">
              12/30 17:16 JST 北陸：北陸新幹線 1/1 日間至 1/2 可能因強風延誤或停駛（非確定取消），區內部分鐵路亦有風雪警告。
            </p>
            <SourceLinks links={[{ label: '北陸新幹線即時資訊', url: 'https://global.trafficinfo.westjr.co.jp/en/h_shinkansen/' }, { label: '北陸地區運行資訊', url: 'https://global.trafficinfo.westjr.co.jp/en/hokuriku/' }]} />
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--vermilion-deep)]">
              沖繩1/1最新：座間味、渡嘉敷高速及普通船全部欠航；伊江島僅早上首班未標欠航，其後全數取消，無同日返程。12/31普通船曾按公告預定正常，非今天狀況。1/1–3 みつしま座間味・阿嘉–阿波連航線確認停航；12/30 鹿兒島出發一班 Marix Line 改道。非那霸所有船班停航。
            </p>
            <SourceLinks links={[{ label: '座間味村今日運航', url: 'https://www.vill.zamami.okinawa.jp/' }, { label: '渡嘉敷船況營運方', url: 'https://tokashiki-ferry.jp/Senpaku/portal' }, { label: '伊江村今日船況', url: 'https://www.iejima.org/' }, { label: '座間味村航線公告', url: 'https://www.vill.zamami.okinawa.jp/sempaku/mitsushima/' }, { label: 'Marix Line 改道公告', url: 'https://marixline.com/service/downstream20261230/' }]} />
            <details className="mt-2">
              <summary className="cursor-pointer py-2 text-sm font-bold text-[var(--ink)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2">
                北海道／北陸交通即時資訊及班表
              </summary>
              <p className="mb-2 text-xs leading-relaxed text-[var(--ink-soft)]">
                當日運行狀況與固定航線、巴士班表不同；班表並非實時運行保證。
              </p>
              <SourceLinks links={transportSources} />
            </details>
          </div>
        </div>
      </div>
    </aside>
  )
}
