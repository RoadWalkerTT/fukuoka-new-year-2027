import type { DateKey } from '../types/almanac'

export const SETOUCHI = {
  notice: 'https://benesse-artsite.jp/news/20261222-3703.html',
  calendar: 'https://benesse-artsite.jp/calendar/monthly.html',
  ticketStatus: 'https://benesse-artsite.jp/news/20261211-3695.html',
  availability: 'https://benesse-artsite.jp/news/nenmatsunenshi_2026_27.pdf',
  bus: 'https://www.town.tonosho.kagawa.jp/gyosei/soshiki/kikaku/1/1928.html',
  crossIsland: 'https://benesse-artsite.jp/access/index.html',
  crossIslandStatus: 'https://shikokukisen.com/miyanoura-ieura-inujima-express-unko/',
  takamatsuFerry: 'https://t-ferry.com/schedule/',
  naoshimaShuttle: 'https://benesse-artsite.jp/stay/FreeBus_timetable_jp.pdf',
}

export function setouchiItineraryNotes(date: DateKey, venueIds: string[]): string[] {
  const notes: string[] = []
  if (venueIds.includes('tak-teshima-art-museum')) {
    if (date <= '2027-01-03') {
      notes.push('豐島町營巴士終日停駛（12/29–1/3）；部分單車租借休業，勿未確認替代交通便出發。 ' + SETOUCHI.bus)
    }
    if (date <= '2027-01-01' || date === '2027-01-05') {
      notes.push('豐島及犬島美術館休館，勿依賴四國汽船直島宮浦–豐島家浦航線；高松直航屬另一航線。 ' + SETOUCHI.crossIsland)
    } else {
      notes.push('跨島船與高松直航是不同航線；直島宮浦–豐島家浦請查當日運航。 ' + SETOUCHI.crossIslandStatus)
    }
    if (date === '2027-01-01') {
      notes.push('高松港直航家浦按元旦休館日班表：高松發 07:41／13:05／18:03，家浦發 07:00／12:00／17:20（日本時間）；不經直島本村，先到先上，視天候。 ' + SETOUCHI.takamatsuFerry)
    } else {
      notes.push('高松–豐島家浦冬季船期，按當日開／休館班表核對；先到先上。 ' + SETOUCHI.takamatsuFerry)
    }
  }
  if (date === '2027-01-04' && venueIds.includes('tak-benesse-house')) {
    notes.push('直島場內免費接駁車按週一休館停駛規則，與町營巴士不同；請查最新班表並安排步行或其他交通。 ' + SETOUCHI.naoshimaShuttle)
  }
  return notes
}
