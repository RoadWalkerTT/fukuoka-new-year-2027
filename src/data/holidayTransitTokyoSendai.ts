import type { CityId, DateKey } from '../types/almanac'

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
  return []
}
