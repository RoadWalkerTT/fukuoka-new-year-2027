import type { CityId, DateKey } from '../types/almanac'
import { FUKUOKA_SUBWAY_NYE, FUKUOKA_SHRINE_BUS, FUKUOKA_CITY_FERRY } from './fukuokaHolidayTransit'

export const TOKYO_NYE_TRANSIT = {
  jr: 'https://www.jreast.co.jp/press/2026/20261022_ho.pdf#page=8',
  toei: 'https://www.kotsu.metro.tokyo.jp/pickup_information/news/subway/2026/sub_i_2026113012915_h.html',
  metro: 'https://www.tokyometro.jp/lang_en/news/225706.html',
  summary: '12/31 尾班車後至 1/1 清晨：只有 JR 東日本指定 6 路線／路段加班；都營地鐵（含淺草線）及 Tokyo Metro 均不通宵、尾班車不延後。山手線約 01:00–04:50、10–30 分鐘一班，其他路線班距不同；去淺草寺前先安排返程。',
}

export const SENDAI_LOOPLE_NY = {
  notice: 'https://loople-sendai.jp/news/1396/',
  access: 'https://www.city.sendai.jp/shisekichosa/sendaijoaccess.html',
  summary: '1/1–1/3 Loople 仙台站前 09:00–16:00 所有班次改道，不停⑥仙台城跡、⑦青葉山站、⑧理學部自然史標本館前。前往仙台城跡及宮城縣護國神社，請搭地鐵東西線至國際中心站，再步行上本丸約 20 分鐘；清晨出發先確認首班車及路況。',
}

export const OSAKA_NYE_TRANSIT = {
  nankai: 'https://www.nankai.co.jp/news/261201_1.html',
  metro: 'https://subway.osakametro.co.jp/guide/relief_service/2026_2027_nenmatsunenshi_dia.php',
  jr: 'https://www.westjr.co.jp/press/article/2026/10/30/items/261030_00_press_omisoka_rinji.pdf',
  keihan: 'https://www.keihan.co.jp/traffic/news/2026/detail/geishun.html',
  kintetsu: 'https://www.kintetsu.co.jp/railway/Dia/dia_etsunen_20261130.html',
  shrine: 'https://sumiyoshitaisha.net/newyear/',
  summary: '12/31 除夕至 1/1 清晨：南海電鐵不設通宵或延長運行；Osaka Metro／New Tram 不通宵。住吉大社 22:00 再開門不代表有通宵列車，請先確認去程及返程尾班車，或改 1/1 日間初詣。1/1–1/3 指定空港急行臨時停住吉大社站，不代表加開深夜列車。',
}

export const SAPPORO_SHRINE_NY = {
  tourism: 'https://www.sapporo.travel/spot/facility/hokkaido_shrine/',
  notice: 'https://www.hokkaidojingu.or.jp/news/pdf/R081214_heimon.jpg',
  report: 'https://www.sapporooh.com/life/hokkaido-jingu-new-year-2027-notice/',
  subwayHoliday: 'https://www.city.sapporo.jp/s014/242541.html',
  maruyamaStation: 'https://www.city.sapporo.jp/st/s110/94273.html',
  summary: '北海道神宮 12/31 預定 17:00 閉門，1/1 00:00 重開至 18:00；並非通宵開放。札幌觀光協會與 2026/12/14 公告報導一致，神宮原圖暫未能直接讀取，出發前請複核。札幌市公布假日地鐵班表；圓山公園站往大通／新札幌常規尾班 00:10，步行約 15 分鐘，午夜參拜勿依賴常規尾班，建議元旦日間前往或預先安排返程。尚未查獲當年延長運行公告。時間為日本當地時間。',
}

export function holidayItineraryNotes(city: CityId, date: DateKey, venueIds: string[]) {
  if (!venueIds.length) return []
  if (city === 'tokyo' && (date === '2026-12-31' || date === '2027-01-01')) {
    return [{
      text: TOKYO_NYE_TRANSIT.summary,
      sources: [{ label: 'JR 東日本', url: TOKYO_NYE_TRANSIT.jr }, { label: '都營地鐵', url: TOKYO_NYE_TRANSIT.toei }, { label: 'Tokyo Metro', url: TOKYO_NYE_TRANSIT.metro }],
    }]
  }
  if (city === 'sendai' && date >= '2027-01-01' && date <= '2027-01-03' &&
      venueIds.some((id) => id === 'sdj-aoba-castle' || id === 'sdj-gokoku-shrine')) {
    return [{
      text: SENDAI_LOOPLE_NY.summary,
      sources: [{ label: 'Loople 改道公告', url: SENDAI_LOOPLE_NY.notice }, { label: '仙台市交通指引', url: SENDAI_LOOPLE_NY.access }],
    }]
  }
  if (city === 'osaka' && (date === '2026-12-31' || date === '2027-01-01') &&
      venueIds.includes('osaka-sumiyoshi')) {
    return [{
      text: OSAKA_NYE_TRANSIT.summary,
      sources: [{ label: '南海電鐵', url: OSAKA_NYE_TRANSIT.nankai }, { label: 'Osaka Metro', url: OSAKA_NYE_TRANSIT.metro }, { label: '住吉大社', url: OSAKA_NYE_TRANSIT.shrine }],
    }]
  }
  if (city === 'sapporo' && (date === '2026-12-31' || date === '2027-01-01') &&
      venueIds.includes('sapporo-hokkaido-jingu')) {
    return [{
      text: SAPPORO_SHRINE_NY.summary,
      sources: [{ label: '札幌觀光協會', url: SAPPORO_SHRINE_NY.tourism }, { label: '神宮公告原圖（待複核）', url: SAPPORO_SHRINE_NY.notice }, { label: '12/14 公告報導', url: SAPPORO_SHRINE_NY.report }, { label: '札幌市年末年始交通', url: SAPPORO_SHRINE_NY.subwayHoliday }, { label: '圓山公園站時刻表', url: SAPPORO_SHRINE_NY.maruyamaStation }],
    }]
  }
  if (city === 'fukuoka') {
    const notes: { text: string; sources: { label: string; url: string }[] }[] = []
    if (date === '2026-12-31' || date === '2027-01-01') {
      notes.push({ text: FUKUOKA_SUBWAY_NYE.summary, sources: [{ label: '福岡地鐵完整跨年時刻表', url: FUKUOKA_SUBWAY_NYE.timetable }] })
    }
    if (date >= '2027-01-01' && venueIds.includes('hakozakigu')) {
      notes.push({ text: FUKUOKA_SHRINE_BUS.hakozakiSummary, sources: [{ label: '西鐵筥崎宮巴士改道', url: FUKUOKA_SHRINE_BUS.hakozaki }] })
    }
    if (date >= '2026-12-31' && venueIds.includes('fuk-miyajidake-shrine')) {
      notes.push({ text: FUKUOKA_SHRINE_BUS.miyajidakeSummary, sources: [{ label: '宮地嶽神社交通管制', url: FUKUOKA_SHRINE_BUS.shrine }, { label: '西鐵巴士改道', url: FUKUOKA_SHRINE_BUS.miyajidake }] })
    }
    if (date >= '2026-12-31' && date <= '2027-01-03' && venueIds.some(id => id === 'fuk-shikaumi-shrine' || id === 'fuk-nokonoshima-island')) {
      notes.push({ text: FUKUOKA_CITY_FERRY.summary, sources: [{ label: '福岡市營渡船時刻表', url: FUKUOKA_CITY_FERRY.timetable }] })
    }
    if (date <= '2027-01-03' && venueIds.includes('fuk-maizuru-castle')) {
      notes.push({ text: 'teamLab 福岡城跡光之祭：12/29–31及1/1–3需預約指定時段票，售罄不售現場票；最終入場21:30。', sources: [{ label: '福岡市官方活動資訊', url: 'https://yokanavi.com/events/274536' }] })
    }
    return notes
  }
  return []
}
