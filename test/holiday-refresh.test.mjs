import assert from 'node:assert/strict'
import test from 'node:test'
import { buildSync } from 'esbuild'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const { outputFiles } = buildSync({
  stdin: { contents: "export { CITY_MAP } from './src/data/cities/index'; export { holidayItineraryNotes } from './src/data/holidayTransitTokyoSendai'; export { extraHolidayNotes } from './src/data/holidayRefreshDec27'", resolveDir: root, loader: 'ts' },
  bundle: true, format: 'esm', platform: 'node', write: false,
})
const { CITY_MAP, holidayItineraryNotes, extraHolidayNotes } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'))
const venue = (city, id) => CITY_MAP[city].venues.find(v => v.id === id)

test('Osaka effective shrine dates, restrictions and transport advice agree', () => {
  const v = venue('osaka', 'osaka-sumiyoshi')
  assert.equal(v.schedule['2027-01-01'].hours, '00:00–20:00')
  assert.equal(v.schedule['2027-01-04'].hours, '06:00–18:00')
  assert.doesNotMatch(v.schedule['2027-01-04'].note, /閉鎖/)
  assert.match(v.verificationNote, /12\/31–1\/5 無露店/)
  const c = CITY_MAP.osaka
  assert.match(c.dayStrategies['2026-12-31'].strategy, /不設通宵或延長運行/)
  assert.match(c.transitAdvisories.find(x=>x.id==='osaka-tr-1').warning, /南海電鐵不設通宵或延長運行/)
  for (const d of ['2026-12-31','2027-01-01']) {
    const n = holidayItineraryNotes('osaka', d, [v.id])
    assert.equal(n.length, 1)
    assert.match(n[0].text, /返程尾班車/)
    assert.ok(n[0].sources.some(s=>s.label==='南海電鐵'))
  }
  assert.equal(holidayItineraryNotes('osaka','2027-01-02',[v.id]).length, 0)
})
test('Kanazawa does not advertise an overnight light show in any active layer', () => {
  const c = CITY_MAP.komatsu
  assert.match(c.featureSpread.title, /無雪吊點燈/)
  assert.match(c.dayStrategies['2026-12-31'].headline, /無雪吊點燈/)
  const e = c.events.find(e=>e.id==='komatsu-ev-1')
  assert.equal(e.category,'冬季體驗')
  assert.equal(e.location,'兼六園')
  assert.match(e.summary,/金澤城公園則於 12\/29–1\/2 日落至 21:00/)
  const v = venue('komatsu','komatsu-kenrokuen')
  assert.match(v.schedule['2026-12-31'].note,/無裝飾點燈/)
  assert.match(v.verificationNote,/櫻岡口及上坂口封閉/)
})
test('Kyushu National Museum late opening only applies to Jan 2', () => {
  const v = venue('fukuoka','fuk-kyushu-national-museum')
  assert.equal(v.schedule['2027-01-01'].hours,'09:30–17:00')
  assert.equal(v.schedule['2027-01-02'].hours,'09:30–19:00')
  assert.match(v.schedule['2027-01-02'].note,/18:30/)
  assert.equal(v.schedule['2027-01-04'].status,'closed')
})
test('prior Tokyo and Sendai itinerary warnings remain scoped', () => {
  assert.match(holidayItineraryNotes('tokyo','2026-12-31',['tokyo-example'])[0].text,/尾班車不延後/)
  assert.match(holidayItineraryNotes('sendai','2027-01-01',['sdj-aoba-castle'])[0].text,/不停⑥仙台城跡/)
  assert.equal(holidayItineraryNotes('sendai','2027-01-01',['other']).length, 0)
})

test('Hokkaido Shrine closes earlier on New Year dates and itinerary warns', () => {
  const v = venue('sapporo', 'sapporo-hokkaido-jingu')
  assert.equal(v.schedule['2026-12-31'].hours, '07:00–17:00')
  assert.equal(v.schedule['2027-01-01'].hours, '00:00–18:00')
  assert.equal(v.schedule['2027-01-02'].hours, '06:00–18:00')
  assert.match(v.verificationNote, /原公告暫未能直接讀取/)
  for (const d of ['2026-12-31', '2027-01-01']) {
    const n = holidayItineraryNotes('sapporo', d, [v.id])
    assert.equal(n.length, 1)
    assert.match(n[0].text, /17:00 閉門/)
    assert.ok(n[0].sources.some(s => s.label === '札幌觀光協會'))
    assert.match(n[0].text, /00:10/)
    assert.ok(n[0].sources.some(s => s.label === '圓山公園站時刻表'))
  }
  assert.equal(holidayItineraryNotes('sapporo', '2027-01-01', ['other']).length, 0)
  assert.equal(holidayItineraryNotes('sapporo', '2027-01-02', [v.id]).length, 0)
})

test('Fukuoka refreshed official mall closure dates and floor exceptions', () => {
  const f = id => venue('fukuoka',id)
  for (const id of ['solaria-plaza','one-fukuoka','fuk-solaria-stage','fuk-mina-tenjin','fuk-tenjin-loft','fuk-hakata-riverain']) {
    assert.equal(f(id).schedule['2027-01-01'].status,'closed')
    assert.equal(f(id).verificationLevel,'verified')
  }
  assert.equal(f('solaria-plaza').schedule['2026-12-31'].hours,'10:00–17:00')
  assert.match(f('solaria-plaza').schedule['2027-01-02'].note,/09:00–22:00/)
  assert.match(f('one-fukuoka').schedule['2027-01-02'].note,/23:00/)
  assert.equal(f('fuk-hakata-riverain').schedule['2026-12-31'].status,'closed')
  assert.equal(f('fuk-mina-tenjin').schedule['2027-01-02'].status,'hatsuuri')
})
test('Fukuoka shrine opening vs gift-counter hours and access restrictions', () => {
  const f = id => venue('fukuoka',id)
  assert.equal(f('hakozakigu').schedule['2027-01-03'].hours,'06:00–21:00')
  assert.match(f('hakozakigu').schedule['2027-01-01'].note,/1\/2 21:00/)
  assert.equal(f('fuk-sumiyoshi-shrine').schedule['2027-01-02'].hours,'全天開門')
  assert.equal(f('fuk-kamado-shrine').schedule['2027-01-01'].hours,'授與所 00:00–23:00')
  assert.equal(f('fuk-miyajidake-shrine').schedule['2027-01-01'].status,'unverified')
  assert.match(f('fuk-miyajidake-shrine').verificationNote,/福間站/)
  assert.equal(f('fuk-nokonoshima-island').schedule['2027-01-01'].status,'unverified')
  assert.match(f('fuk-nokonoshima-island').verificationNote,/20:45/)
})
test('Fukuoka itinerary notices distinguish special late trains, ferry and ticket availability', () => {
  const late = holidayItineraryNotes('fukuoka','2027-01-01',['hakozakigu'])
  assert.match(late[0].text,/02:31/)
  assert.match(late[0].text,/02:19/)
  assert.match(late[0].text,/02:26/)
  assert.match(late[0].text,/貝塚線不加班/)
  assert.match(late[1].text,/29號巴士改道/)
  assert.match(holidayItineraryNotes('fukuoka','2027-01-04',['fuk-miyajidake-shrine'])[0].text,/消防會館前/)
  assert.match(holidayItineraryNotes('fukuoka','2027-01-02',['fuk-nokonoshima-island'])[0].text,/20:45/)
  assert.match(holidayItineraryNotes('fukuoka','2027-01-03',['fuk-maizuru-castle'])[0].text,/售罄不售現場票/)
  assert.equal(holidayItineraryNotes('fukuoka','2027-01-04',['fuk-maizuru-castle']).length,0)
  assert.ok(CITY_MAP.fukuoka.events.find(e=>e.id==='canal-new-year-2027'))
  assert.equal(CITY_MAP.fukuoka.venues.length,57)
})


test('Kuju actual dates survive the strict audit overlay, Jan4–5 remain unknown', () => {
  const v = venue('oita','oit-kuju-ski-resort')
  assert.equal(v.verificationLevel,'verified')
  assert.equal(v.schedule['2026-12-29'].hours,'08:30–17:30')
  assert.equal(v.schedule['2027-01-01'].hours,'08:30–20:00')
  assert.equal(v.schedule['2027-01-03'].hours,'08:30–20:00')
  assert.equal(v.schedule['2027-01-04'].status,'unverified')
  assert.match(v.verificationNote,/12\/27道路普通輪胎不能通行/)
  assert.ok(extraHolidayNotes('oita','2027-01-01',[v.id]).some(n=>n.sources.some(s=>s.url.endsWith('/166'))))
})

test('JR Tower exceptions do not imply T38 open; Shuri and Tokyo booking hours', () => {
  for (const id of ['sapporo-stellar','spk-apia']) {
    const v = venue('sapporo',id)
    assert.equal(v.schedule['2027-01-01'].status,'closed')
    assert.match(v.schedule['2027-01-01'].note,/例外/)
    assert.match(v.schedule['2027-01-02'].note,/10:00/)
  }
  assert.match(venue('okinawa','okinawa-shurijo').schedule['2027-01-03'].note,/10:00／11:00／12:00/)
  assert.match(venue('tokyo','tokyo-shibuya-sky').schedule['2027-01-01'].note,/06:30/)
  assert.equal(venue('tokyo','tokyo-meiji-jingu').schedule['2027-01-04'].hours,'06:40–17:30')
  assert.equal(venue('hiroshima','hiroshima-miyajima').schedule['2026-12-31'].hours,'06:30–17:00')
})

test('dated new transport warnings are scoped and source-linked for all changed cities', () => {
  const checks = [
    ['fukuoka','dazaifu-tenmangu',/23:21/],
    ['oita','oita-beppu-hells',/08:00–19:00/],
    ['hiroshima','hiroshima-miyajima',/22:14/],
    ['nagoya','nagoya-atsuta',/上飯田線/],
    ['okinawa','okinawa-shurijo',/00:00/],
    ['sapporo','sapporo-stellar',/四季Marche/],
    ['sendai','sdj-aoba-castle',/19:30/],
    ['takamatsu','takamatsu-kotohiragu',/04:26/],
    ['komatsu','komatsu-kenrokuen',/日祝日班表/],
    ['kumamoto','kumamoto-castle',/特別班表/],
    ['kagoshima','kagoshima-amu',/22:40/],
  ]
  for(const [city,id,pattern] of checks) {
    const notes=extraHolidayNotes(city,'2027-01-01',[id])
    assert.ok(notes.some(n=>pattern.test(n.text)),city)
    assert.ok(notes.every(n=>n.sources.length && n.sources.every(s=>s.url.startsWith('https://'))),city)
    assert.ok(CITY_MAP[city].transitAdvisories.some(a=>pattern.test(a.details)),city)
  }
  assert.equal(extraHolidayNotes('hiroshima','2027-01-02',['hiroshima-miyajima']).length,0)
  assert.equal(extraHolidayNotes('nagoya','2027-01-01',[]).length,0)
})

test('Fukuoka per-venue audit preserves exceptions and direct official clocks', () => {
  const f = id => venue('fukuoka', id)
  assert.match(f('amu-plaza-hakata').schedule['2027-01-01'].note, /2F Starbucks/)
  assert.match(f('kitte-hakata').schedule['2026-12-31'].note, /21:00/)
  assert.match(f('daimaru-fukuoka').schedule['2027-01-03'].hours, /19:00／20:00/)
  assert.equal(f('teamlab-ezo').schedule['2026-12-29'].hours, '09:00–19:00')
  assert.equal(f('teamlab-ezo').schedule['2027-01-01'].hours, '10:00–18:00')
  assert.equal(f('teamlab-ezo').schedule['2027-01-05'].status, 'unverified')
  assert.match(f('fuk-hakata-ichibangai').schedule['2027-01-01'].hours, /六間/)
  assert.equal(f('fuk-yodobashi-hakata').schedule['2027-01-01'].hours, '08:00–21:00')
  assert.equal(f('fuk-ming-hakata').schedule['2027-01-01'].status, 'closed')
  assert.doesNotMatch(f('fuk-ming-hakata').floorNotes, /元旦照常/)
  assert.equal(f('fuk-yanagibashi-market').schedule['2027-01-04'].status, 'closed')
  assert.match(f('fuk-nagahama-fish-market').schedule['2027-01-01'].hours, /餐飲未確認/)
  assert.equal(f('fuk-outlets-kitakyushu').schedule['2027-01-01'].hours, '10:00–20:00')
  assert.equal(f('fuk-sarakurayama').schedule['2027-01-05'].status, 'closed')
  assert.match(f('fuk-kamado-shrine').insiderTip, /停駛/)
  for (const id of ['fuk-donki-nakasu','fuk-donki-tenjin']) {
    assert.equal(f(id).schedule['2027-01-01'].status, 'unverified')
    assert.match(f(id).verificationNote, /通常24小時/)
  }
  assert.equal(CITY_MAP.fukuoka.venues.length, 57)
})
test('Fukuoka audit transport notes use the right date and venue scope', () => {
  const get = (date, id) => extraHolidayNotes('fukuoka',date,[id])
  assert.ok(get('2027-01-01','fuk-itoshima-futamigaura').some(n=>n.text.includes('西の浦線快速全停')))
  assert.ok(!get('2027-01-04','fuk-itoshima-futamigaura').some(n=>n.text.includes('西の浦線快速全停')))
  assert.ok(get('2026-12-29','fuk-maizuru-castle').some(n=>n.text.includes('13:00前停用')))
  assert.ok(get('2027-01-03','mojiko-retro').some(n=>n.text.includes('潮風號')))
  assert.ok(get('2027-01-01','fuk-kamado-shrine').some(n=>n.text.includes('まほろば號')))
})

test('Tokyo city audit exact per-day hours and facility scope', () => {
  const t=id=>venue('tokyo',id)
  const day='2027-01-01'
  assert.match(t('tokyo-takashimaya-shinjuku').schedule['2027-01-03'].note,/日本橋本館10:00–19:00/)
  assert.equal(t('tokyo-skytree').schedule['2027-01-05'].hours,'09:00–22:00')
  assert.equal(t('tokyo-shibuya-sky').schedule['2027-01-02'].status,'short')
  assert.match(t('tokyo-shibuya-sky').schedule['2027-01-03'].note,/11:20/)
  assert.match(t('tokyo-sensoji').schedule[day].hours,/20:30/)
  assert.equal(t('tokyo-sensoji').schedule['2026-12-31'].status,'unverified')
  assert.equal(t('tyo-harry-potter').schedule[day].hours,'10:30–20:00')
  assert.equal(t('tyo-harry-potter').schedule['2026-12-31'].hours,'08:30–19:00')
  assert.match(t('tyo-azabudai-hills').schedule[day].hours,/08:30–21:00/)
  assert.match(t('tyo-azabudai-hills').schedule[day].note,/Market.*休/)
  assert.match(t('tyo-roppongi-hills').schedule['2027-01-05'].note,/17:00/)
  assert.equal(t('tyo-shibuya-109').schedule[day].status,'closed')
  assert.match(t('tyo-miyashita-park').schedule['2027-01-02'].note,/屋頂公園.*休/)
  assert.match(t('tyo-lumine-est').schedule[day].note,/Takano/)
  assert.match(t('tyo-newoman-shinjuku').schedule[day].note,/09:00–16:00/)
  assert.equal(t('tyo-odakyu-shinjuku').schedule['2027-01-03'].hours,'10:00–18:00')
  assert.equal(t('tyo-keio-shinjuku').schedule['2026-12-31'].hours,'10:00–18:00')
  assert.equal(t('tyo-yodobashi-akiba').schedule[day].hours,'08:00–21:00')
  assert.match(t('tyo-ginza-six').schedule[day].note,/屋頂花園.*開/)
  assert.match(t('tyo-tokyo-ichibangai').schedule[day].note,/六厘舍/)
  assert.equal(t('tyo-coredo-muromachi').schedule['2026-12-30'].hours,'10:00–20:00')
  assert.match(t('tyo-tsukiji-outer-market').schedule[day].hours,/場外各店未確認/)
  assert.match(t('tyo-ueno-park-zoo').schedule[day].hours,/動物園休園/)
  assert.equal(t('tyo-tokyo-national-museum').schedule['2027-01-02'].hours,'09:30–20:00')
  assert.match(t('tyo-tokyo-dome-city').schedule['2026-12-31'].hours,/10:00–19:00/)
  assert.match(t('tyo-zojoji-temple').schedule['2026-12-31'].hours,/21:45–約23:00/)
  assert.equal(t('tyo-kanda-myojin').schedule[day].hours,'授與所 00:00–20:50')
  assert.equal(t('tyo-nezu-shrine').schedule[day].hours,'唐門 00:00–19:00')
  assert.equal(t('tyo-tobu-ikebukuro').schedule['2027-01-02'].status,'closed')
  assert.match(t('tyo-tobu-ikebukuro').schedule['2026-12-31'].note,/09:00–19:00/)
  for(const id of ['tyo-donki-shibuya','tyo-donki-shinjuku','tyo-akiba-radio-kaikan','tyo-ameyoko','tyo-takeshita-street']) assert.equal(t(id).schedule[day].status,'unverified')
  assert.equal(CITY_MAP.tokyo.venues.length,55)
})
test('Tokyo itinerary and city overview reconcile venue scope and current transport', () => {
  const c=CITY_MAP.tokyo
  assert.match(c.heroSummary,/Borderless仍開/)
  assert.match(c.dayStrategies['2027-01-03'].headline,/日本橋本館10:00/)
  assert.ok(c.events.find(e=>e.id==='tokyo-ev-hatsuuri').highlights.some(x=>/澀谷 PARCO仍休/.test(x)))
  const n=(d,id)=>extraHolidayNotes('tokyo',d,[id])
  assert.ok(n('2027-01-01','tyo-azabudai-hills').some(x=>/Market 1\/1–3休館.*Borderless/.test(x.text)))
  assert.ok(n('2027-01-03','tokyo-takashimaya-shinjuku').some(x=>x.sources.some(s=>s.url.includes('nihombashi'))))
  assert.ok(n('2027-01-02','tokyo-shibuya-sky').some(x=>/11:20/.test(x.text)))
  assert.ok(n('2027-01-01','tokyo-sensoji').some(x=>/京成跨年夜/.test(x.text)))
  assert.ok(n('2026-12-31','tokyo-meiji-jingu').some(x=>/倒數活動取消/.test(x.text)))
})

 test('Osaka individual audit verified dates and scope across the whole city',()=>{const o=id=>venue('osaka',id),d='2027-01-01';assert.equal(CITY_MAP.osaka.venues.length,55);assert.equal(o('osa-daimaru-umeda').schedule['2027-01-03'].hours,'09:30–19:00');assert.equal(o('osaka-rinku-outlets').schedule['2026-12-30'].hours,'10:00–19:00');assert.match(o('osaka-namba-parks').schedule['2026-12-31'].hours,/Q’s Mall 10:00–20:00/);assert.equal(o('osaka-kaiyukan').schedule['2027-01-02'].hours,'08:30–20:00');assert.equal(o('osaka-kaiyukan').schedule['2027-01-05'].hours,'09:00–20:00');assert.equal(o('osa-namba-walk').schedule[d].status,'closed');assert.equal(o('osa-bic-camera-namba').schedule[d].hours,'10:00–19:00');assert.match(o('osa-yodobashi-umeda').schedule[d].hours,/08:00–21:00/);assert.equal(o('osa-kizu-market').schedule['2027-01-04'].status,'closed');assert.match(o('osa-kizu-market').schedule['2027-01-05'].hours,/首市/);assert.equal(o('osa-tsutenkaku-shinsekai').schedule['2027-01-05'].hours,'09:00–21:45');assert.match(o('osa-expocity-nifrel').schedule['2027-01-05'].hours,/10:00–20:00.*09:30–19:00/);assert.match(o('osa-kyoto-fushimi-inari').verificationNote,/12\/30–1\/6/);assert.match(o('osa-kyoto-yasaka').schedule[d].note,/00:00–19:30/);assert.match(o('osa-kyoto-arashiyama').schedule['2026-12-31'].hours,/23:30/);assert.equal(o('osa-nara-kasuga').schedule['2027-01-02'].status,'unverified');assert.equal(o('osa-kobe-ikuta').schedule[d].hours,'00:00–21:00');assert.equal(o('osa-hep-five').schedule[d].status,'unverified');assert.equal(o('osa-dotonbori-donki').schedule[d].status,'unverified');assert.match(o('osa-dotonbori-donki').officialUrl,/shop_id=110/);assert.doesNotMatch(CITY_MAP.osaka.dayStrategies['2027-01-02'].headline,/大丸或/);assert.match(CITY_MAP.osaka.dayStrategies['2027-01-02'].headline,/LUCUA/);});
test('Osaka itinerary warns about date-specific transport, market and venue scope',()=>{const n=(d,id)=>extraHolidayNotes('osaka',d,[id]);assert.ok(n('2027-01-01','osa-kyoto-fushimi-inari').some(x=>/1\/6關閉/.test(x.text)));assert.ok(n('2027-01-02','osa-nara-kasuga').some(x=>x.sources.some(s=>s.url.includes('17110'))));assert.ok(n('2027-01-01','osa-yodobashi-umeda').some(x=>x.sources.some(s=>s.url.includes('links-umeda'))));assert.ok(n('2027-01-04','osa-kizu-market').some(x=>/1\/1–4休市/.test(x.text)));assert.ok(n('2027-01-01','osaka-usj').some(x=>/02–06:30/.test(x.text)));assert.ok(n('2027-01-01','osa-nara-todaiji').some(x=>/指定區間/.test(x.text)));assert.ok(!n('2027-01-02','osaka-usj').some(x=>/清場/.test(x.text)));});

test('Sapporo individual audit reconciles every material venue and unknown date',()=>{
  const v=id=>venue('sapporo',id),d='2027-01-01'
  assert.equal(CITY_MAP.sapporo.venues.length,52)
  assert.match(v('sapporo-mitsukoshi').schedule['2026-12-31'].hours,/丸井今井10:30/)
  assert.equal(v('sapporo-shiroi-koibito').schedule['2027-01-05'].hours,'10:00–19:00')
  assert.match(v('sapporo-shiroi-koibito').schedule['2027-01-03'].note,/15:30/)
  assert.equal(v('sapporo-hokkaido-jingu').schedule['2027-01-04'].status,'unverified')
  assert.match(v('sapporo-hokkaido-jingu').schedule['2027-01-04'].note,/07:00後/)
  assert.match(v('spk-cocono-susukino').schedule[d].note,/Lawson/)
  assert.match(v('spk-moyuk-aoao').schedule[d].note,/僅水族館/)
  assert.equal(v('spk-yodobashi').schedule[d].hours,'08:00–20:00')
  assert.match(v('spk-hitsujigaoka').schedule[d].note,/Rest House餐廳休/)
  assert.match(v('spk-beer-museum').schedule[d].hours,/博物館休／啤酒園11:30–21:00/)
  assert.match(v('spk-moerenuma-park').schedule['2027-01-04'].note,/玻璃金字塔休/)
  assert.equal(v('spk-jozankei-onsen').schedule[d].status,'unverified')
  assert.match(v('spk-teine-ski').schedule['2026-12-31'].hours,/夜滑至18:00/)
  assert.match(v('spk-teine-ski').schedule[d].note,/禁止步行/)
  assert.equal(v('spk-letao-main').schedule['2026-12-30'].hours,'09:00–17:00')
  assert.equal(v('spk-letao-main').schedule['2027-01-04'].status,'unverified')
  assert.equal(v('spk-sankaku-market').schedule[d].status,'closed')
  assert.match(v('spk-sankaku-market').schedule[d].note,/市政府概覽全年無休/)
  assert.match(v('spk-cts-terminal').name,/ROYCE/)
  assert.doesNotMatch(v('spk-cts-terminal').name,/哆啦/)
  assert.equal(v('spk-cts-onsen').schedule[d].status,'unverified')
  for(const id of ['spk-mega-donki-tanukikoji','spk-sakaimachi-st','spk-suwa-shrine','spk-iyahiko-shrine','spk-shikotsu-onsen']) assert.equal(v(id).schedule[d].status,'unverified')
})
test('Sapporo date-scoped transport and source links distinguish festival and travel hours',()=>{
 const n=(d,id)=>extraHolidayNotes('sapporo',d,[id])
 assert.ok(n('2027-01-01','spk-shikotsu-onsen').some(x=>x.text.includes('15:45')))
 assert.ok(!n('2027-01-02','spk-shikotsu-onsen').some(x=>x.text.includes('15:45')))
 assert.ok(n('2027-01-01','spk-teine-ski').some(x=>x.text.includes('禁止步行')))
 assert.ok(!n('2027-01-02','spk-teine-ski').some(x=>x.text.includes('禁止步行')))
 assert.ok(n('2027-01-01','spk-cts-terminal').some(x=>x.sources.some(s=>s.url.includes('20261109-7624'))))
 assert.ok(n('2027-01-01','spk-sankaku-market').some(x=>x.sources.length===2&&x.text.includes('全年無休')))
 assert.ok(n('2027-01-01','sapporo-mitsui-outlet').some(x=>x.text.includes('18:40')))
 assert.ok(CITY_MAP.sapporo.events[0].highlights.some(x=>x.includes('1/9–28')))
})

test('Nagoya individual source audit verifies 52 venues and material date corrections',()=>{
  const n=id=>venue('nagoya',id),d='2027-01-01'
  assert.equal(CITY_MAP.nagoya.venues.length,52)
  assert.equal(n('nagoya-nabana').schedule[d].hours,'10:00–22:00')
  assert.equal(n('nagoya-nabana').schedule['2027-01-05'].hours,'10:00–21:00')
  assert.match(n('nagoya-castle').schedule['2027-01-02'].note,/16:00/)
  assert.equal(n('ngo-lachic').schedule['2027-01-03'].hours,'10:00–21:00')
  assert.match(n('ngo-oasis-21').schedule[d].hours,/全店休業/)
  assert.match(n('ngo-sunshine-sakae').schedule[d].hours,/09:30–21:00/)
  assert.equal(n('ngo-donki-sakae').schedule[d].status,'unverified')
  assert.match(n('ngo-donki-sakae').officialUrl,/shop_id=348/)
  assert.equal(n('ngo-jr-gate-tower').schedule['2027-01-03'].hours,'09:30–20:00')
  assert.match(n('ngo-jr-gate-tower').schedule[d].note,/Bic 10:00–19:00/)
  assert.equal(n('ngo-bic-camera').schedule['2026-12-31'].hours,'10:00–19:00')
  assert.match(n('ngo-yodobashi').name,/名鐵名古屋/)
  assert.match(n('ngo-yodobashi').transit,/名鐵名古屋/)
  assert.equal(n('ngo-yodobashi').schedule[d].hours,'08:00–21:00')
  assert.equal(n('ngo-ekimen-dori').schedule[d].hours,'10:30–20:00')
  assert.match(n('ngo-noritake-aeon').schedule['2027-01-04'].note,/週一休/)
  assert.equal(n('ngo-toyota-commemorative').schedule['2027-01-05'].hours,'09:30–17:00')
  assert.equal(n('ngo-legoland').schedule['2026-12-29'].hours,'09:30–18:00')
  assert.equal(n('ngo-legoland').schedule['2027-01-05'].hours,'10:00–17:00')
  assert.equal(n('ngo-city-art-museum').schedule['2027-01-04'].hours,'09:30–17:00')
  assert.equal(n('ngo-city-art-museum').schedule['2027-01-05'].status,'closed')
  assert.equal(n('ngo-ghibli-park').schedule['2027-01-05'].status,'closed')
  assert.equal(n('ngo-kinshachi-yokocho').schedule['2026-12-31'].status,'unverified')
  assert.match(n('ngo-kinshachi-yokocho').schedule['2026-12-31'].note,/來源衝突/)
  assert.equal(n('ngo-ise-jingu').schedule['2027-01-04'].hours,'00:00–20:00')
  assert.equal(n('ngo-ise-jingu').schedule['2027-01-05'].hours,'05:00–20:00')
  assert.equal(n('ngo-okage-yokocho').schedule['2026-12-31'].hours,'店09:30–翌05:00')
  assert.equal(n('ngo-toki-outlet').schedule[d].hours,'09:00–20:00')
  assert.match(CITY_MAP.nagoya.dayStrategies['2027-01-02'].headline,/松坂屋1\/3才開/)
})
test('Nagoya date-specific source-linked itinerary rules distinguish transport and facilities',()=>{
  const n=(d,id)=>extraHolidayNotes('nagoya',d,[id])
  assert.ok(n('2027-01-01','nagoya-atsuta').some(x=>x.text.includes('09:30–15:30')))
  assert.ok(n('2027-01-04','ngo-ise-jingu').some(x=>x.sources.some(s=>s.url.includes('wvljw9wc'))))
  assert.ok(n('2027-01-04','ngo-noritake-aeon').some(x=>x.text.includes('1/4週一休')))
  assert.ok(n('2027-01-04','ngo-city-art-museum').some(x=>x.text.includes('メーグル')))
  assert.ok(!n('2027-01-05','ngo-city-art-museum').some(x=>x.text.includes('メーグル')))
  assert.ok(n('2026-12-31','ngo-kinshachi-yokocho').some(x=>x.text.includes('來源衝突')))
})

test('Okinawa individual source audit checks 52 venues and separate facility times',()=>{
 const o=id=>venue('okinawa',id),d='2027-01-01'
 assert.equal(CITY_MAP.okinawa.venues.length,52)
 assert.match(o('okinawa-naminoue').schedule[d].hours,/00:00–05:00/)
 assert.match(o('oka-gokoku-shrine').schedule['2027-01-05'].note,/企業.*團體/)
 assert.match(o('oka-futenmagu').schedule[d].note,/洞穴休/)
 assert.equal(o('oka-makishi-market').schedule[d].status,'closed')
 assert.equal(o('oka-fukushuen').schedule['2026-12-30'].status,'closed')
 assert.match(o('oka-fukushuen').schedule[d].hours,/18:00–21:00/)
 assert.match(o('oka-donki-kokusai').officialUrl,/shop_id=323/)
 assert.match(o('oka-donki-kokusai').schedule[d].note,/09:00–翌05:00/)
 assert.equal(o('oka-shikinaen').schedule[d].status,'unverified')
 assert.equal(o('oka-iias-toyosaki').schedule['2026-12-31'].hours,'10:00–19:00')
 assert.equal(o('oka-dmm-kariyushi').schedule[d].hours,'09:00–19:00')
 assert.equal(o('oka-awase-payao').schedule[d].status,'closed')
 assert.equal(o('oka-awase-payao').schedule['2027-01-04'].hours,'10:30–17:30')
 assert.match(o('oka-manzamo').schedule[d].note,/日落/)
 assert.match(o('oka-nakijin-castle').schedule['2027-01-04'].hours,/文化中心休/)
 assert.equal(o('oka-tropical-dream').schedule['2026-12-30'].status,'closed')
 assert.match(o('oka-sunset-beach').schedule[d].hours,/非游泳季/)
})
test('Okinawa scoped transit and attraction advisories include operator links',()=>{
 const n=(d,id)=>extraHolidayNotes('okinawa',d,[id])
 assert.ok(n('2027-01-03','oka-kokusai-dori').some(x=>x.text.includes('步行者天國取消')))
 assert.ok(!n('2027-01-02','oka-kokusai-dori').some(x=>x.text.includes('步行者天國取消')))
 assert.ok(n('2026-12-30','okinawa-churaumi').some(x=>x.text.includes('熱帶夢想中心')))
 assert.ok(n('2027-01-01','oka-futenmagu').some(x=>x.text.includes('洞穴1/1–11')))
 assert.ok(n('2027-01-01','oka-iias-toyosaki').some(x=>x.sources.some(s=>s.url.includes('/detail/134'))))
})

test('Sendai 52 individual venue checks distinguish dates and facility scopes',()=>{
 const v=id=>venue('sendai',id), d='2027-01-01'
 assert.equal(CITY_MAP.sendai.venues.length,52)
 assert.match(v('sendai-mitsukoshi').schedule['2026-12-31'].note,/09:00–18:00/)
 assert.equal(v('sendai-fujisaki').schedule['2027-01-03'].hours,'10:00–18:00')
 assert.match(v('sendai-spal-parco').schedule['2027-01-02'].hours,/08:00–20:00.*08:00–19:00/)
 assert.match(v('sendai-matsushima').schedule[d].note,/預約額滿/)
 assert.equal(v('sendai-osaki-hachimangu').schedule[d].hours,'授與所00:00–18:00')
 assert.equal(v('sdj-yodobashi').schedule[d].hours,'09:30–19:30')
 assert.equal(v('sdj-yodobashi').schedule['2027-01-02'].hours,'06:00–22:00')
 assert.equal(v('sdj-loft').schedule[d].status,'closed')
 assert.match(v('sdj-jozenji-dori').schedule[d].note,/12\/27已結束/)
 assert.match(v('sdj-donki-west').officialUrl,/shop_id=503/)
 assert.equal(v('sdj-donki-west').schedule[d].status,'unverified')
 assert.match(v('sdj-asaichi').schedule['2027-01-04'].hours,/休/)
 assert.match(v('sdj-aoba-castle').schedule[d].hours,/資料展示館休/)
 assert.match(v('sdj-aoba-castle').schedule[d].note,/餐食10始/)
 assert.equal(v('sdj-mediatheque').schedule[d].status,'closed')
 assert.match(v('sdj-mediatheque').schedule['2027-01-04'].note,/圖書館.*仍休/)
 assert.equal(v('sdj-uminomori-aquarium').schedule[d].hours,'10:00–17:00')
 assert.equal(v('sdj-izumi-premium-outlets').schedule['2026-12-30'].hours,'10:00–19:00')
 assert.equal(v('sdj-izumi-premium-outlets').schedule['2027-01-05'].hours,'10:00–19:00')
 assert.equal(v('sdj-aeon-shinrifu').schedule['2027-01-03'].hours,'09:00–21:00')
 assert.equal(v('sdj-gokoku-shrine').schedule['2027-01-02'].hours,'授與所08:00–18:00')
 assert.match(v('sdj-toshogu').schedule['2027-01-04'].note,/預約企業團體/)
 assert.equal(v('sdj-shiogama-market').schedule[d].status,'closed')
 assert.equal(v('sdj-matsushima-fish-market').schedule[d].hours,'08:00–15:00')
 assert.match(v('sdj-zao-ropeway').schedule[d].note,/未能直接核實/)
 assert.match(v('sdj-ginzan-onsen').schedule[d].note,/去程末18:00/)
 assert.equal(v('sdj-yamadera').schedule[d].status,'unverified')
})
test('Sendai date-scoped route notes carry official links and relevant risks',()=>{
 const n=(d,id)=>extraHolidayNotes('sendai',d,[id])
 assert.ok(n('2027-01-01','sendai-matsushima').some(x=>x.text.includes('05:58')&&x.sources.some(s=>s.url.includes('044141'))))
 assert.ok(!n('2027-01-02','sendai-matsushima').some(x=>x.text.includes('05:58')))
 assert.ok(n('2027-01-04','sdj-toshogu').some(x=>x.text.includes('只接受預約企業團體')))
 assert.ok(n('2027-01-01','sdj-zao-ropeway').some(x=>x.text.includes('雪上車取消至1/3')))
 assert.ok(n('2027-01-01','sdj-aoba-castle').some(x=>x.text.includes('資料館休')))
 assert.ok(n('2027-01-02','sdj-yodobashi').some(x=>x.text.includes('06:00')))
 assert.ok(n('2027-01-01','other').some(x=>x.text.includes('不設通宵')))
 assert.match(CITY_MAP.sendai.dayStrategies['2027-01-01'].strategy,/Yodobashi/)
 assert.match(CITY_MAP.sendai.presetRoutes[1].subtitle,/09:00 藤崎/)
})
