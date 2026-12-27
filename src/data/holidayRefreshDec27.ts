import type { CityId, DateKey, TransitAdvisory } from '../types/almanac'

type Note = { text: string; sources: { label: string; url: string }[] }
type Rule = { city: CityId; id: string; operator: string; route: string; from: DateKey; to: DateKey; ids?: string[]; note: Note }
const source = (label: string, url: string) => ({ label, url })
const rules: Rule[] = [
  { city: 'fukuoka', id: 'fuk-airport-last', operator: '福岡機場・西鐵巴士', route: '國際線 → 國內線／博多', from: '2026-12-29', to: '2027-01-05', note: {
    text: '國際線→國內線免費接駁尾班23:21；國際線→博多站筑紫口直達巴士尾班21:00。西鐵年末年始共用班表另查；若錯過接駁或轉乘尾班，請安排計程車。',
    sources: [source('機場接駁', 'https://www.fukuoka-airport.jp/access/bus2.html'), source('西鐵直達巴士', 'https://www.nishitetsu.jp/userfiles/page_contents/2870e9f25916adb1d92af8328e6b4d89.pdf'), source('西鐵假期班表', 'https://www.nishitetsu.jp/userfiles/page_contents/d48afcea421d0a4f6cb80e33eece8e5c.pdf')],
  }},
  { city: 'fukuoka', id: 'fuk-mahoroba', operator: '太宰府市', route: '社區巴士 まほろば號', from: '2027-01-01', to: '2027-01-03', ids: ['fuk-kamado-shrine','dazaifu-tenmangu'], note: {
    text: '太宰府市社區巴士「まほろば號」1/1–3停駛；不要依賴此車前往竈門神社。先核對替代交通。',
    sources: [source('太宰府官方觀光公告', 'https://dazaifu.org/events/event5692/')],
  }},
  { city: 'fukuoka', id: 'fuk-itoshima-bus', operator: '昭和巴士', route: '糸島海岸交通', from: '2026-12-30', to: '2027-01-03', ids: ['fuk-itoshima-futamigaura'], note: {
    text: '12/30–1/3 糸島サンセットライン全部停駛，西の浦線快速全停；普通班採特別班表，出發前核對站名及方向。二見浦（月と太陽糸島茶房前）返九大學研都市末18:26，PALM BEACH末18:27。',
    sources: [source('昭和巴士假期公告', 'https://www.showa-bus.jp/2026/12/17/newyear_202526/'), source('西の浦線普通班時刻表', 'https://www.showa-bus.jp/wp-content/uploads/2026/12/3_16_nishinoura_newyearholidayseason2_20261230.pdf')],
  }},
  { city: 'fukuoka', id: 'fuk-maizuru-reopening', operator: '舞鶴公園', route: '城跡展望台・停車場', from: '2026-12-29', to: '2026-12-29', ids: ['fuk-maizuru-castle'], note: {
    text: '福岡城天守台展望台12/29重開；當日1–4號停車場約13:00前停用，鴻臚館跡展示館裝修至2027年3月下旬休館。夜展另計。',
    sources: [source('舞鶴公園管理公告', 'https://www.midorimachi.jp/park/info.php?code=302001'), source('探訪館利用案內', 'https://fukuokajyo.com/facility/mukashi-tanboukan/')],
  }},
  { city: 'fukuoka', id: 'fuk-mojiko-retro-line', operator: '門司港觀光列車', route: '潮風號', from: '2026-12-29', to: '2027-01-05', ids: ['mojiko-retro','fuk-mojiko-kaikyo-plaza'], note: {
    text: '門司港懷舊觀光列車潮風號2026/12/27後停運，2027/1/9才重開；門司港展望室與海峽廣場各自營業。',
    sources: [source('潮風號官方公告', 'https://www.retro-line.net/blog/6371/')],
  }},
  { city: 'oita', id: 'oit-kuju-road', operator: '九重滑雪場', route: '冬季道路', from: '2026-12-29', to: '2027-01-05', ids: ['oit-kuju-ski-resort'], note: {
    text: '12/27官方道路狀況：普通輪胎不能通行，需冬胎或金屬防滑鏈；屬當日路況，出發前再確認道路、雪況及纜車。',
    sources: [source('九重營業公告', 'https://www.kujyuski.co.jp/media-contents/165'), source('12/27 道路公告', 'https://www.kujyuski.co.jp/media-contents/166')],
  }},
  { city: 'oita', id: 'oit-kamenoi', operator: '龜之井巴士', route: '別府路線巴士', from: '2026-12-29', to: '2027-01-03', note: {
    text: '別府龜之井巴士12/29–30假日班表；12/31–1/3特別班表，約08:00–19:00（部分路線例外），核對各線首末班。',
    sources: [source('龜之井年末年始', 'https://kamenoibus.com/archive/3300.html')],
  }},
  { city: 'hiroshima', id: 'hij-nye-ferry', operator: 'JR西日本・宮島渡輪', route: '廣島／宮島口 ↔ 宮島', from: '2026-12-31', to: '2027-01-01', ids: ['hiroshima-miyajima','hij-miyajima-ropeway','hij-miyajima-aquarium','hij-miyajima-senjokaku'], note: {
    text: '12/31夜至1/1凌晨有跨年渡輪（1/1 00:10等），不是每晚通宵。JR廣島往宮島口加班01:00、02:00、03:00、04:00；宮島口返廣島01:18、02:18、03:18、04:18。1/1晚宮島回程末班22:14，宮島口去程末班22:42；嚴島神社12/31 17:00閉門，18:00祭典不等於夜間開門，1/1 00:00重開。',
    sources: [source('JR跨年加班', 'https://www.westjr.co.jp/press/article/2026/12/04/page_31255.html'), source('宮島渡輪班表', 'https://jr-miyajimaferry.co.jp/timetable/newyear/'), source('嚴島神社入場', 'https://www.itsukushimajinja.jp/en/admission.html')],
  }},
  { city: 'nagoya', id: 'ngo-nye-subway', operator: '名古屋市營地下鐵', route: '跨年通宵', from: '2026-12-31', to: '2027-01-01', note: {
    text: '12/31夜至1/1清晨名古屋市營地下鐵除上飯田線外通宵，約30分鐘一班；鶴舞線不直通名鐵。請核對車站及方向。',
    sources: [source('名古屋市跨年地下鐵公告', 'https://www.city.nagoya.jp/houdou/3003942/3003951/3006258.html')],
  }},
  { city: 'okinawa', id: 'oka-yuirail', operator: 'Yui-Rail', route: '那霸單軌', from: '2026-12-31', to: '2027-01-03', note: {
    text: '12/31–1/3假日增班；跨年1/1 00:00僅一班那霸機場→牧志深夜臨時車，並非通宵或全線延長。以實際時刻表為準。',
    sources: [source('Yui-Rail 增班公告', 'https://www.yui-rail.co.jp/announce/13007/')],
  }},
  { city: 'okinawa', id: 'oka-shuri-ticket', operator: '首里城公園', route: '新春之宴・預約', from: '2027-01-01', to: '2027-01-03', ids: ['okinawa-shurijo'], note: {
    text: '首里城正殿內部參觀須指定時段預約；付費園區本身毋須預約。1/1–2 10:00朝拜御規式，1/3國王儀式10:00／11:00／12:00。',
    sources: [source('首里城新春之宴', 'https://oki-park.jp/shurijo/events/detail/11583')],
  }},
  { city: 'sapporo', id: 'spk-jrtower', operator: 'JR Tower', route: 'APIA／Stellar Place／T38', from: '2026-12-31', to: '2027-01-02', ids: ['sapporo-stellar','spk-apia'], note: {
    text: '12/31、1/1主體休館，部分餐飲／商店例外：APIA Lawson 07:00–23:00、Starbucks 07:00–22:00兩日營業；Stellar B1 7-Eleven 07:00–22:00；四季Marche 12/31 09:00–18:00、1/1 10:00–18:00。1/2主入口B1／1F 10:00；各店有例外。',
    sources: [source('12/26 JR Tower 店舖及入口公告', 'https://www.jr-tower.jp/topics/20261218_02.html')],
  }},
  { city: 'sendai', id: 'sdj-citybus', operator: '仙台市營巴士', route: '年末年始市營巴士', from: '2026-12-31', to: '2027-01-01', note: {
    text: '12/31市營巴士起點班次至20:30；1/1約08:00–19:30，依路線查表。地下鐵另用其班表；Loople觀光巴士改道另查。',
    sources: [source('仙台市營巴士假期班表', 'https://www.navi.kotsu.city.sendai.jp/dia0101/bustime/bus/index.cgi?MenuSelect=1')],
  }},
  { city: 'takamatsu', id: 'tak-kotohira-jr', operator: 'JR四國', route: '高松 ↔ 琴平', from: '2026-12-31', to: '2027-01-01', ids: ['takamatsu-kotohiragu'], note: {
    text: '1/1跨年加班：高松00:35→琴平01:32，琴平回程01:40及04:26。並非全線通宵。',
    sources: [source('JR四國跨年班表', 'https://www.jr-shikoku.co.jp/03_news/jr_news/assets/2026/11/25/470_jR459neWs.pdf')],
  }},
  { city: 'takamatsu', id: 'tak-yashima-bus', operator: '琴電巴士', route: '屋島山上接駁', from: '2026-12-31', to: '2027-01-02', ids: ['tak-yashimaji'], note: {
    text: '1/1屋島山上接駁加開兩對班次；12/31–1/2不設夜間班次，先確認返程。',
    sources: [source('琴電巴士假期公告', 'https://www.kotoden.co.jp/publichtm/bus/new/2026/nenmatsunenshi2026/index.html')],
  }},
  { city: 'komatsu', id: 'kmq-citybus', operator: '金澤市內交通', route: '路線巴士／城下町周遊巴士', from: '2026-12-29', to: '2027-01-03', note: {
    text: '12/29–1/3路線巴士採日祝日班表；城下町金澤周遊觀光巴士、ふらっと巴士如常運行。',
    sources: [source('金澤觀光協會假期指南', 'https://www.kanazawa-kankoukyoukai.or.jp/article/detail_486.html')],
  }},
  { city: 'kumamoto', id: 'kmj-tram', operator: '熊本市交通局', route: '熊本市電', from: '2026-12-29', to: '2027-01-03', note: {
    text: '熊本市電12/29–30及1/2採星期六班表；12/31、1/1特別班表；1/3假日班表。核對實際班次。',
    sources: [source('熊本市公告', 'https://www.city.kumamoto.jp/smart/article/pub/detail.aspx?id=18813'), source('交通局班表', 'https://www.kotsu-kumamoto.jp/kihon/pub/detail.aspx?c_id=3&id=1682&pg=1')],
  }},
  { city: 'kagoshima', id: 'koj-city-tram', operator: '鹿兒島市交通局', route: '市電、市巴士及 City View', from: '2026-12-29', to: '2027-01-03', note: {
    text: '12/29–1/3市電、市巴士採假日班表；12/31及1/1取消鹿兒島站22:40往谷山、22:30往郡元、谷山23:23往神田三班。City View 夜景班次只在1/1–2運行；櫻島渡輪班表另查。',
    sources: [source('鹿兒島交通局公告', 'https://www.kotsu-city-kagoshima.jp/topics/16697/'), source('假期班表 PDF', 'https://www.kotsu-city-kagoshima.jp/wp/wp-content/uploads/2026/12/5e5e79aba7b7e84d111ac02880bc4ae0.pdf')],
  }},
]

export function extraHolidayNotes(city: CityId, date: DateKey, venueIds: string[]): Note[] {
  if (!venueIds.length) return []
  return rules.filter(r => r.city === city && date >= r.from && date <= r.to && (!r.ids || r.ids.some(id => venueIds.includes(id)))).map(r => r.note)
}

export function extraHolidayAdvisories(city: CityId): TransitAdvisory[] {
  return rules.filter(r => r.city === city).map(r => ({
    id: r.id, operator: r.operator, route: r.route, period: r.from + ' – ' + r.to,
    frequency: '按官方年末年始公告', details: r.note.text, warning: '所有時間為日本當地時間；出發前再核對最新公告。', sources: r.note.sources,
  }))
}
