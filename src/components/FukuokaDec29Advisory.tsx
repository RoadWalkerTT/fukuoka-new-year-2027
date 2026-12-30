import { fukuokaDec29Rules, fukuokaDec30Rules } from '../data/holidayRefreshDec27'

export function FukuokaDec29Advisory() {
  return (
    <aside aria-labelledby="fukuoka-dec29-title" className="border-b border-[var(--rule-strong)] bg-[var(--amber-soft)]">
      <div className="mx-auto max-w-[1380px] px-4 py-4 sm:px-6 lg:px-10">
        <h2 id="fukuoka-dec29-title" className="text-base font-bold text-[var(--ink)]">
          福岡最新交通及景點提醒
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">
          <time dateTime="2026-12-30">12/30（日本時間 JST）</time> 更新：1/1–3平地也可能積雪；JR往外地及回程列車預計擠迫，機場宜提早到達。
          福岡城展望台已公布重開但夜間入場受限；市營渡船運航資訊網站暫停服務（不等於停航）。太宰府跨年免費接駁、門司港倒數停辦及九州新幹線調整班表詳見下方。
        </p>
        <a href="#fukuoka-countdown" className="mt-2 inline-flex min-h-11 items-center rounded-sm bg-[var(--vermilion-deep)] px-3 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2">查看福岡跨年倒數 10 個活動 ↓</a>
        <details className="mt-2">
          <summary className="cursor-pointer py-2 text-sm font-bold underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2">
            福岡：最新官方公告、日期及運行資訊
          </summary>
          <ul className="mt-2 space-y-3 text-sm leading-relaxed text-[var(--ink)]">
            {[...fukuokaDec30Rules, ...fukuokaDec29Rules].map(({ id, operator, route, note }) => (
              <li key={id} className="border-t border-[var(--rule)] pt-3">
                <h3 className="font-bold">{operator} · {route}</h3>
                <p>{note.text}</p>
                {id === 'fuk-dec29-maizuru-facilities' && (
                  <p className="mt-1">12/29上午多用途／無障礙洗手間停用，第1–4號停車場約13:00前停用或延長。</p>
                )}
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {note.sources.map(({ label, url }) => (
                    <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-semibold text-[var(--vermilion-deep)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2">
                      {label}
                    </a>
                  ))}
                  {id === 'fuk-dec29-maizuru-facilities' && (
                    <a href="https://www.midorimachi.jp/maiduru/news/detail/1100" target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-semibold text-[var(--vermilion-deep)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2">12/29停車場公告</a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </aside>
  )
}
