import { mkVerified, UV, type VerifiedVenueRecord } from './types'

/**
 * FUKUOKA 2026–2027 VERIFIED REGISTRY (venue-specific confirmed schedules)
 * Weekday reference:
 * 2026-12-29 (Tue) | 2026-12-30 (Wed) | 2026-12-31 (Thu)
 * 2027-01-01 (Fri) | 2027-01-02 (Sat) | 2027-01-03 (Sun) | 2027-01-04 (Mon) | 2027-01-05 (Tue)
 *
 * Strict anti-fabrication policy:
 * - Only venues with explicit 2026–2027 official or confirmed public schedules are included.
 * - Any date without explicit 2026–2027 confirmation uses UV('當日確切時刻尚未公布，請核對官網').
 */
export const FUKUOKA_VERIFIED: Record<string, VerifiedVenueRecord> = {
  'canal-city': {
    officialUrl: 'https://canalcity.co.jp/information/detail/66',
    verificationNote:
      '已驗證（博多運河城 2026/12/16 官方公告）：12/31 商店 10:00–19:00、餐廳 11:00–21:00；1/1 起恢復通常營業。個別店舖另計。',
    highlightTag: '元旦照常營業',
    floorNotes: '12/31 商店 10:00–19:00、餐廳 11:00–21:00；1/1 起商店 10:00–21:00、餐廳 11:00–23:00。個別店舖時段請查官方公告。',
    insiderTip: '元旦博多與天神多家百貨休館，可改到運河城；1/1–3 11:00–17:00 免費書初體驗及免費新春舞台表演；個別節目時間見活動公告。',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00', note: '餐廳 11:00–23:00，個別店舖另計' }, {
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '餐廳 11:00–21:00，個別店舖另計' },
    }),
  },
  'lalaport-fukuoka': {
    verificationNote:
      '已驗證（mitsui-shopping-park.com 2026–2027 官方公告）：12/31（四）物販 10:00–18:00／餐飲與美食街 11:00–18:00、1/1（五）物販 10:00–19:00／餐飲與美食街 11:00–20:00、1/2（六）起恢復通常營業',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00', note: '餐飲 11:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '餐飲與美食街 11:00–18:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–19:00', note: '餐飲與美食街 11:00–20:00・ららぽーとバーゲン開跑' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–21:00', note: '恢復通常時段（餐飲至 22:00）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00', note: '餐飲至 22:00' },
    }),
  },
  'amu-plaza-hakata': {
    officialUrl: 'https://www.jrhakatacity.com/newsevent/detail/?cd=000904',
    verificationNote:
      '已驗證（jrhakatacity.com 2026–2027 官方公告）：12/31（四）B1F–8F 10:00–18:00（9–10F くうてん 11:00–15:00）、1/1（五）1F–8F 主樓及くうてん休館（B1F 部分休業、2F Starbucks 例外）、1/2（六）初売り恢復通常營業',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '9–10F くうてん 11:00–15:00' },
      '2027-01-01': { status: 'closed', hours: '1F–8F 休館', note: '9–10F 休館；B1F McDonald 11:00–21:00 等指定店及 2F Starbucks 例外；DEITOS 另行營業' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り（視人潮提前開門）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'hakata-hankyu': {
    verificationNote:
      '已驗證（hankyu-dept.co.jp 2026–2027 官方公告）：12/31（四）1F–8F 10:00–18:00／地階食品 09:30–18:00、1/1（五）全館店休、1/2（六）全館 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '地階食品 09:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館（視人潮提前開門）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'kitte-hakata': {
    officialUrl: 'https://hakata.jp-kitte.jp/event/item_eventnews.jsp?id=211',
    verificationNote:
      '已驗證（0101.co.jp、jp-kitte.jp 2026–2027 官方公告）：博多丸井 12/31（四）10:00–18:30、1/1（五）全館休館、1/2（六）10:00–18:30 初売り縮時、1/3（日）起恢復 10:00–21:00（KITTE 餐廳與個別專櫃略有差異）',
    floorNotes: '博多丸井 12/31 與 1/2 10:00–18:30；KITTE 12/31 最遲21:00，1/2餐飲樓層正常營業（各店另計）；1/1 全館休館。',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00', note: '餐飲至 23:00' }, {
      '2026-12-31': { status: 'short', hours: '丸井 10:00–18:30', note: 'KITTE 餐飲最遲21:00（各店另計）' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '丸井 10:00–18:30', note: 'KITTE 餐飲正常營業（各店另計）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–21:00', note: '恢復通常營業' },
    }),
  },
  iwataya: {
    verificationNote:
      '已驗證（iwataya-mitsukoshi.mistore.jp 2026–2027 官方公告）：12/31（四）10:00–18:00（本館 B1–B2 食品 09:30 開、新館 7F 11:00–18:00）、1/1（五）店休、1/2（六）10:00–18:00 初売り、1/3（日）起恢復通常營業',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '本館 B1–B2 食品 09:30 開・新館 7F 11:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館（新館 7F 11:00–20:00）' },
      '2027-01-03': { status: 'open', hours: '10:00–20:00', note: '恢復通常營業' },
    }),
  },
  'fukuoka-mitsukoshi': {
    verificationNote:
      '已驗證（iwataya-mitsukoshi.mistore.jp 2026–2027 官方公告）：12/31（四）10:00–18:00（B2 食品 09:30 開）、1/1（五）店休、1/2（六）10:00–18:00 初売り、1/3（日）起恢復通常營業',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'B2 食品 09:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '初売り・提前閉館' },
      '2027-01-03': { status: 'open', hours: '10:00–20:00', note: '恢復通常營業' },
    }),
  },
  'daimaru-fukuoka': {
    officialUrl: 'https://note.com/daimaru_fukuoka/n/nd0365cbd42ce',
    floorNotes: '通常本館B2–1F、東館B2–2F至20:00；本館2–8F、東館3–5F至19:00；餐廳與個別專櫃另計。1/3、1/4本館8F催場休業。',
    verificationNote:
      '已驗證（大丸福岡天神店 12/15 官方公告）：12/31（四）10:00–18:00（食品 09:30 開）、1/1（五）與 1/2（六）連休兩日、1/3（日）09:00 初売り',
    highlightTag: '1/1 與 1/2 全館休館・1/3 09:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00／20:00', note: '本館B2–1F、東館B2–2F至20:00；主要其他樓層至19:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '本館・東館 B2 食品 09:30–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'closed', hours: '全館休館', note: '連休兩日・明日初売り' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–19:00／20:00', note: '本館B2–1F、東館B2–2F至20:00；其他主要樓層至19:00；本館8F催場休' },
    }),
  },
  'one-fukuoka': {
    officialUrl: 'https://onefukuoka-building.jp/news/116',
    verificationNote: '已驗證（ONE FUKUOKA BLDG. 12/26 官方公告）：12/31 B2F 10:00–17:00、B1F／1–4F／6F 11:00–17:00；1/1 休館；1/2 B1F 10:00–23:00、B2F／1–4F／6F 10:00–20:00，1/3 通常營業。',
    floorNotes: '飯店通常營業。1F CHANEL 12/30 12:00–17:00、12/31–1/2 休；5F 天神福食堂 12/28–30 11:00–17:00、12/31–1/3 休；6F Lawson 12/30–1/3 休。1/2 B1F 部分店舖另計。',
    highlightTag: '1/1 休館・1/2 初売り 10:00 開',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00', note: '1–4F 平日；B2F 10:00–20:00、B1F 11:00–23:00' }, {
      '2026-12-31': { status: 'short', hours: '11:00–17:00', note: 'B2F 10:00 開；天神福食堂休業' },
      '2027-01-01': { status: 'closed', hours: '商業區休館', note: '飯店通常營業' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: 'B1F 10:00–23:00；部分店舖另計、天神福食堂休業' },
      '2027-01-03': { status: 'open', hours: '10:00–20:00', note: '1–4F 週日通常；天神福食堂、Lawson 休業' },
    }),
  },
  'fukuoka-parco': {
    verificationNote:
      '已驗證（konohen.media、motu-ooyama.com 2026–2027 公開資料）：12/31（四）10:00–18:00、1/1（五）全館休館、1/2（六）10:00–20:00 初売り、1/3（日）恢復 10:00–20:30；另館體預定於 2027 年 2 月 28 日閉館',
    highlightTag: '2027/02/28 閉館前最後初売り・1/1 全館休館',
    insiderTip: '福岡 PARCO 配合天神 Big Bang 再開發，將於 2027 年 2 月 28 日結束營業，本次為閉館前最後一次跨年初売り（另 1/12–1/13 休館）。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:30' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '餐飲依各店提早 L.O.' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '最後初売り（餐廳 11:00–22:00/23:00）' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:30' },
    }),
  },
  'solaria-plaza': {
    officialUrl: 'https://solariaplaza.com/news/solarianews_detail_33404.html',
    verificationNote: '已驗證（SOLARIA PLAZA 12/25 官方公告）：12/26–30 B2F 10–22、B1–5F 10–20、6–7F 11–22；12/31 全樓層至17:00；1/1 休館；1/2 B2F 09–22、B1–5F 10–20、6–7F 11–22；1/3 同 12/26–30。個別店舖另計。',
    highlightTag: '12/31 17:00 關・1/1 休・1/2 B2F 09:00 初売り',
    floorNotes: '1/2 視混雜情況可能提早開門；飯店、影城等另查。',
    schedule: mkVerified({ status: 'open', hours: '11:00–20:00', note: '平日 B1–5F；6–7F 餐廳 11:00–22:00' }, {
      '2026-12-29': { status: 'open', hours: '10:00–20:00', note: 'B2F 10:00–22:00；6–7F 11:00–22:00' },
      '2026-12-30': { status: 'open', hours: '10:00–20:00', note: 'B2F 10:00–22:00；6–7F 11:00–22:00' },
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: '6–7F 11:00–17:00' },
      '2027-01-01': { status: 'closed', hours: '休館', note: '飯店與影城另查' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: 'B2F 09:00–22:00；6–7F 11:00–22:00' },
      '2027-01-03': { status: 'open', hours: '10:00–20:00', note: 'B2F 10:00–22:00；6–7F 11:00–22:00' },
    }),
  },
  'tenjin-chikagai': {
    verificationNote:
      '已驗證（tenchika.com、konohen.media 2026–2027 公開資料）：12/31（四）物販 10:00–17:00／餐飲最早 07:00–17:00、1/1（五）全店與停車場休業、1/2（六）初売り物販 10:00–20:00／餐飲最早 08:00–23:00',
    highlightTag: '12/31 17:00 提前打烊・1/1 全店休業・1/2 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '餐飲通常 10:00–21:00（依各店不同）' }, {
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: '餐飲最早 07:00–17:00（部分至 19:00）' },
      '2027-01-01': { status: 'closed', hours: '全館休館', note: '全店與地下停車場皆休業' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り・餐飲最早 08:00–23:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00' },
    }),
  },
  'mark-is-momochi': {
    verificationNote:
      '已驗證（mec-markis.jp 2026–2027 官方公告）：12/31（四）、1/1（五）、1/2（六）連三日縮短至 18:00 閉館（元旦無入館排隊應對），1/3（日）起恢復通常營業（部分超市與診所休業）',
    highlightTag: '12/31–1/2 連三日縮時至 18:00・元旦無休營業',
    floorNotes: '12/31–1/2 全館至 18:00；1F ハローデイ超市 1/1–1/2 休業、あんず肉品直賣所 12/31–1/3 休業；本館停車場 23:00 關閉，1/1–1/3 採假日費率。',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00', note: '餐廳 11:00–22:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '全館縮短至 18:00' },
      '2027-01-01': { status: 'short', hours: '10:00–18:00', note: '元旦縮短至 18:00（1F 超市休業、無入館排隊）' },
      '2027-01-02': { status: 'short', hours: '10:00–18:00', note: '縮短至 18:00（1F 超市休業）' },
      '2027-01-03': { status: 'open', hours: '10:00–21:00', note: '恢復通常營業（餐廳 11:00–22:00）' },
    }),
  },
  'tosu-outlets': {
    verificationNote:
      '已驗證（premiumoutlets.co.jp 2026–2027 官方公告）：12/30（三）10:00–19:00、12/31（四）10:00–18:00、1/1（五）至 1/3（日）09:00–20:00 NEW YEAR SALE',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-30': { status: 'short', hours: '10:00–19:00' },
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '大晦日縮短營業' },
      '2027-01-01': { status: 'hatsuuri', hours: '09:00–20:00', note: 'NEW YEAR SALE 提前開門' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–20:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '09:00–20:00' },
    }),
  },
  'teamlab-ezo': {
    officialUrl: 'https://e-zofukuoka.com/news/info/2026113038695/',
    verificationNote:
      '已驗證（e-zofukuoka.com 2026–2027 官方公告）：4F–RF 遊樂設施（含 teamLab Forest）12/31（四）09:00–18:00、1/1（五）10:00–18:00、1/2（六）至 1/4（一）10:00–19:00（旺季費率）；12/29–30 09:00–19:00；1/5 不在特別公告範圍，請查行事曆',
    floorNotes: '12/29–30 09:00–19:00、12/31 09:00–18:00、1/1 10:00–18:00、1/2–1/4 10:00–19:00（RF 絕景三兄弟至 18:00）；1F 前廣場 1/1–1/4 舉辦新春列車活動 10:00–16:00；3F 餐飲與劇場另計。',
    schedule: mkVerified(UV('當日確切時刻尚未公布，請核對官網'), {
      '2026-12-29': { status: 'special', hours: '09:00–19:00', note: '4F–RF遊樂設施，RF至18:00' },
      '2026-12-30': { status: 'special', hours: '09:00–19:00', note: '4F–RF遊樂設施，RF至18:00' },
      '2026-12-31': { status: 'short', hours: '09:00–18:00', note: '大晦日 09:00 開館・18:00 閉館（旺季費率）' },
      '2027-01-01': { status: 'short', hours: '10:00–18:00', note: '元旦 10:00 開館・18:00 閉館（廣場新春活動 10:00–16:00）' },
      '2027-01-02': { status: 'special', hours: '10:00–19:00', note: 'RF 絕景三兄弟至 18:00・廣場新春活動' },
      '2027-01-03': { status: 'special', hours: '10:00–19:00', note: 'RF 絕景三兄弟至 18:00・廣場新春活動' },
      '2027-01-04': { status: 'special', hours: '10:00–19:00', note: 'RF 絕景三兄弟至 18:00・廣場新春活動最終日' },
    }),
  },
  'fukuoka-tower': {
    verificationNote:
      '已驗證（fukuokatower.co.jp、welcomekyushu.jp 2026–2027 官方公告）：年末年始無休通常營業 09:30–22:00（最終入館 21:30），無元旦初日出早朝營業；2027/01/01–01/11 實施新年點燈「祝 2027」',
    highlightTag: '年末年始無休・1/1 起「祝 2027」新年點燈（無早朝初日出）',
    insiderTip: '元旦不實施早朝開館，無法自展望室觀賞初日出（日出約 07:23），但 1/1 00:00–00:30 與 1/1–1/11 每晚 17:00–23:00 均有「祝 2027」外牆點燈，1/1–1/3 12:00–16:00 整點有吉祥物見面會。',
    schedule: mkVerified({ status: 'open', hours: '09:30–22:00', note: '最終入館 21:30' }, {
      '2027-01-01': { status: 'special', hours: '09:30–22:00', note: '無早朝營業・00:00–00:30 及 17:00–23:00「祝 2027」點燈' },
      '2027-01-02': { status: 'special', hours: '09:30–22:00', note: '「祝 2027」點燈・吉祥物紋付袴見面會' },
      '2027-01-03': { status: 'special', hours: '09:30–22:00', note: '「祝 2027」點燈・吉祥物紋付袴見面會' },
    }),
  },
  'marine-world': {
    verificationNote:
      '已驗證（marine-world.jp 2026–2027 官方公告）：年末年始無休營業 10:00–17:00（最終入館 16:00），元旦來館贈限量原創紀念貼紙',
    schedule: mkVerified({ status: 'open', hours: '10:00–17:00', note: '最終入館 16:00' }, {
      '2027-01-01': { status: 'special', hours: '10:00–17:00', note: '元旦無休・先到贈限量原創紀念貼紙' },
    }),
  },
  'mojiko-retro': {
    verificationNote:
      '已驗證（mojiko-retoro9.jp 2026–2027 官方公告）：年末年始無休通常營業 10:00–22:00（最終入館 21:30）；冬季定期維護休館日排定於 2027/01/19（二）',
    highlightTag: '年末年始無休通常營業 10:00–22:00',
    schedule: mkVerified({ status: 'open', hours: '10:00–22:00', note: '最終入館 21:30・年末年始無休' }, {
      '2027-01-01': { status: 'open', hours: '10:00–22:00', note: '元旦照常無休（最終入館 21:30）' },
    }),
  },
  'fukuoka-art-museum': {
    verificationNote:
      '已驗證（fukuoka-art-museum.jp 2026–2027 官方公告）：2026/12/28（一）至 2027/01/04（一）全館休館，2027/01/05（二）起開館 09:30–17:30',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-05': { status: 'open', hours: '09:30–17:30', note: '新年開館首日（最終入館 17:00）' },
    }),
  },
  'ohori-garden': {
    verificationNote:
      '已驗證（ohoriteien.jp 2026–2027 官方公告）：2026/12/29（二）至 2027/01/03（日）年末年始休園，且 2027/01/04（一）適逢週一定休休園，2027/01/05（二）起恢復開園',
    highlightTag: '注意：12/29–1/4 連休 7 日（含 1/4 週一定休）・1/5 開園',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休園' }, {
      '2027-01-04': { status: 'closed', hours: '週一定休休園', note: '1/4 逢平日週一依規休園' },
      '2027-01-05': { status: 'open', hours: '09:00–17:00', note: '新年開園首日（最終入園 16:45）' },
    }),
  },
  'fukuoka-asian-art': {
    verificationNote:
      '已驗證（faam.city.fukuoka.lg.jp 2026–2027 官方公告）：2026/12/26（六）至 2027/01/01（五）全館休館，1/2（六）起開館（週五、六延長至 20:00）',
    schedule: mkVerified({ status: 'open', hours: '09:30–18:00', note: '最終入室閉館前 30 分鐘；咖啡廳至 19:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'open', hours: '09:30–20:00', note: '新年開館（週六延長至 20:00）' },
    }),
  },
  'fukuoka-zoo': {
    verificationNote:
      '已驗證（zoo.city.fukuoka.lg.jp 2027 年 1 月官方休園行事曆）：2026/12/29（二）至 2027/01/01（五）休園，1/2（六）起開園，1/4（一）為週一定休休園日',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入園 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '元旦休園' },
      '2027-01-02': { status: 'open', hours: '09:00–17:00', note: '新年開園首日' },
      '2027-01-04': { status: 'closed', hours: '週一休園日' },
    }),
  },
  'dazaifu-tenmangu': {
    verificationNote:
      '已驗證（dazaifutenmangu.or.jp 官方公告）：12/31 06:30 至 1/4 21:00（日本時間）神社大門連續開放；御本殿已於 2026/09/19 重啟參拜',
    officialUrl: 'https://www.dazaifutenmangu.or.jp/archives/2005',
    schedule: mkVerified({ status: 'open', hours: '06:30–18:30' }, {
      '2026-12-31': { status: 'special', hours: '06:30–通宵開放', note: '日本時間；僅指神社大門' },
      '2027-01-01': { status: 'special', hours: '24 小時開放', note: '初詣最高峰・西鐵初詣号' },
      '2027-01-02': { status: 'special', hours: '24 小時開放', note: '西鐵直通急行運行' },
      '2027-01-03': { status: 'special', hours: '24 小時開放', note: '至 20:00 左右人潮漸緩' },
      '2027-01-04': { status: 'special', hours: '延續通宵開放，21:00 關門', note: '日本時間；僅指神社大門' },
    }),
  },
  hakozakigu: {
    officialUrl: 'https://hakozakigu.or.jp/2026/11/24/1126/',
    verificationNote: '已驗證（筥崎宮令和9年初詣公告）：1/1 00:00 至 1/2 21:00 連續開門，1/3 06:00–21:00，1/4 起 06:00–19:00；1/3 13:00 玉取祭。授與所 12/31 08:30–17:00，1/1 00:00 至 1/2 20:30 連續開放。',
    highlightTag: '1/1–2 連續開門・1/3 玉取祭',
    insiderTip: '1/1–6 西鐵部分巴士改道或區間停駛，建議地下鐵箱崎宮前站；1/1 凌晨回中洲川端末班 02:31，轉乘另查。',
    schedule: mkVerified({ status: 'open', hours: '06:00–19:00', note: '授與所 08:30–17:30' }, {
      '2026-12-29': UV('當年特殊參拜時間未確認'),
      '2026-12-30': UV('當年特殊參拜時間未確認'),
      '2026-12-31': { status: 'special', hours: '授與所 08:30–17:00', note: '除夕參拜開閉門未確認；元旦 00:00 開門' },
      '2027-01-01': { status: 'special', hours: '00:00 起連續開放', note: '至 1/2 21:00；授與所至 1/2 20:30' },
      '2027-01-02': { status: 'special', hours: '延續通宵至 21:00', note: '授與所至 20:30' },
      '2027-01-03': { status: 'special', hours: '06:00–21:00', note: '玉取祭 13:00 起；授與所 08:30–20:30' },
    }),
  },
  'fuk-deitos-ramen': {
    verificationNote:
      '已驗證（jrhakatacity.com 2026–2027 官方公告）：博多 DEITOS 2F 博多めん街道 12/31（四）與 1/1（五）皆營業 11:00–18:00（各店略有差異），1/2（六）起恢復通常營業',
    highlightTag: '元旦照常營業 11:00–18:00・博多站跨年救星',
    floorNotes: 'JR 博多城 DEITOS 區 12/31 與 1/1 維持營業：2F 博多めん街道 11:00–18:00、B1F 博多のごはん処與 1F ほろよい通り 11:00–20:00、1F みやげもん市場 12/31 08:00–19:00／1/1 09:00–18:00。',
    schedule: mkVerified({ status: 'open', hours: '09:00–23:30', note: '依各店而異（多數拉麵店約 10:00/11:00 起）' }, {
      '2026-12-31': { status: 'short', hours: '11:00–18:00', note: '各店營業時間略有差異' },
      '2027-01-01': { status: 'short', hours: '11:00–18:00', note: '元旦營業（AMU 本館休館時重要餐飲據點）' },
      '2027-01-02': { status: 'open', hours: '09:00–23:30', note: '恢復通常營業（依各店而異）' },
    }),
  },
  'fuk-ming-hakata': {
    officialUrl: 'https://ming.or.jp/news/detail395.html',
    floorNotes: 'MING物販12/31 09:00–19:00，1/1休館，1/2 09:00–21:00。マイング橫丁各餐廳另查12/22公告。',
    insiderTip: '1/1 買手信可改博多 DEITOS みやげもん市場；MING 1/2 09:00 初売り。',
    verificationNote:
      '已驗證（ming.or.jp 2026–2027 官方公告）：12/30（三）09:00–21:00、12/31（四）09:00–19:00、1/1（五）全館休館、1/2（六）09:00–21:00 初売り恢復通常營業',
    highlightTag: '12/31 至 19:00・1/1 全館休館・1/2 09:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '09:00–21:00', note: 'マイング橫丁等部分餐飲略有差異' }, {
      '2026-12-31': { status: 'short', hours: '09:00–19:00', note: '大晦日時短營業' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:00–21:00', note: '初売り・恢復通常營業' },
    }),
  },
  'fuk-bic-camera-tenjin': {
    verificationNote:
      '已驗證（biccamera.co.jp 2026–2027 官方年末年始營業公告）：天神 1 號館與 2 號館 12/31（四）及 1/1（五）10:00–19:00、1/2（六）及 1/3（日）10:00–20:00，其餘日通常營業 10:00–21:00',
    highlightTag: '年末年始無休・12/31 與 1/1 營業至 19:00',
    schedule: mkVerified({ status: 'open', hours: '10:00–21:00', note: '天神 1 號館・2 號館共通' }, {
      '2026-12-31': { status: 'short', hours: '10:00–19:00', note: '大晦日縮短營業' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–19:00', note: '元旦營業・提前於 19:00 閉館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '縮短至 20:00 閉館' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '縮短至 20:00 閉館' },
    }),
  },
  'fuk-nagahama-fish-market': {
    officialUrl: 'https://www.city.fukuoka.lg.jp/nosui/sengyo/life/sengyosijoukarenda_r9.html',
    floorNotes: '市批發市場12/31–1/4休市、1/5初市；市場會館餐飲屬獨立店舖，假日營業時刻未確認。',
    verificationNote:
      '已驗證（fukuoka.lg.jp 福岡市中央批發市場鮮魚市場令和 8・9 年休場日公告）：2026/12/31（四）臨時休場日、2027/01/01（五）至 01/04（一）正月休市、1/5（二）新春初市開場（市場會館餐飲依個別店家為準）',
    highlightTag: '12/31–1/4 鮮魚市場休市・1/5 初市開場',
    insiderTip: '一般市民不可購買批發水產；市場會館餐廳各自營業，請先確認欲前往之餐廳，不要將批發日曆當作全館營業時刻。',
    schedule: mkVerified({ status: 'special', hours: '批發市場休市／餐飲未確認', note: '市場會館各店獨立營業' }, {
      '2026-12-29': { status: 'open', hours: '市場年末開場', note: '市場會館各餐飲依個別時段營業' },
      '2026-12-30': { status: 'open', hours: '市場年末開場', note: '市場會館各餐飲依個別時段營業' },
      '2026-12-31': { status: 'special', hours: '批發市場休市／餐飲未確認', note: '令和8年官方臨時休場，非市場會館全館休' },
      '2027-01-05': { status: 'special', hours: '新春初市開場', note: '批發市場恢復開場；會館餐飲各店時段仍未確認' },
    }),
  },
  'fuk-maizuru-castle': {
    officialUrl: 'https://yokanavi.com/events/274536',
    verificationNote: '已驗證（福岡市官方觀光資訊）：戶外城跡步道開放，探訪館 12/29–1/3 休；付費 teamLab 福岡城跡光之祭 12/29–31 18:15–22:00、1/1–5 18:30–22:00（21:30 最終入場）。12/29–31、1/1–3 須預約指定時段票，售罄不售現場票。',
    highlightTag: '戶外步道與付費夜展分開・12/29–1/3 夜展需指定時段票',
    floorNotes: '福岡城むかし探訪館 12/29–1/3 休、1/4 起 09:00–17:00。天守台展望台12/29重開；當日1–4號停車場約13:00前停用；鴻臚館跡展示館裝修至2027年3月下旬休。夜展另計。',
    schedule: mkVerified({ status: 'special', hours: '戶外步道開放', note: '探訪館休館' }, {
      '2026-12-29': { status: 'special', hours: '光之祭 18:15–22:00', note: '天守台展望台重開；1–4號停車場約13:00前停用；付費指定時段票，最終入場21:30' },
      '2026-12-30': { status: 'special', hours: '光之祭 18:15–22:00', note: '付費指定時段票；探訪館休；最終入場21:30' },
      '2026-12-31': { status: 'special', hours: '光之祭 18:15–22:00', note: '付費指定時段票；探訪館休；最終入場21:30' },
      '2027-01-01': { status: 'special', hours: '光之祭 18:30–22:00', note: '付費指定時段票；探訪館休；最終入場21:30' },
      '2027-01-02': { status: 'special', hours: '光之祭 18:30–22:00', note: '付費指定時段票；探訪館休；最終入場21:30' },
      '2027-01-03': { status: 'special', hours: '光之祭 18:30–22:00', note: '付費指定時段票；探訪館休；最終入場21:30' },
      '2027-01-04': { status: 'open', hours: '探訪館 09:00–17:00', note: '光之祭 18:30–22:00，平日毋須預約時段但要購票' },
      '2027-01-05': { status: 'open', hours: '探訪館 09:00–17:00', note: '光之祭 18:30–22:00，平日毋須預約時段但要購票' },
    }),
  },
  'fuk-city-museum': {
    verificationNote:
      '已驗證（museum.city.fukuoka.jp 2026–2027 官方公告）：2026/12/28（一）至 2027/01/04（一）全館休館，2027/01/05（二）起開館 09:30–17:30（最終入館 17:00）',
    highlightTag: '12/28–1/4 全館休館・1/5 開館',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-05': { status: 'open', hours: '09:30–17:30', note: '新年開館首日（最終入館 17:00）' },
    }),
  },
  'fuk-kyushu-national-museum': {
    verificationNote:
      '已驗證（九州國立博物館特展及太宰府觀光協會 2027 初詣公告）：2026/12/24（四）至 12/31（四）年末休館，1/1 09:30–17:00，1/2（六）09:30–19:00（18:30 停止入館），1/4（一）休館，1/5（二）開館',
    officialUrl: 'https://www.kyuhaku.jp/exhibition/exhibition_s78.html',
    highlightTag: '1/1 即開館・1/2 夜間開館至 19:00・1/4 休館',
    insiderTip: '配合太宰府初詣，九州國立博物館 1/1 元旦起即開館並推出「德川美術館所藏 國寶 初音調度」新春特別公開，1/3 有「きゅーはくでお正月 2027」書初體驗（09:30–16:30）；但 1/4 逢平日週一休館。',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00', note: '最終入館 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'special', hours: '09:30–17:00', note: '元旦開館・國寶「初音調度」新春特別公開' },
      '2027-01-02': { status: 'special', hours: '09:30–19:00', note: '週六夜間開館・最終入館 18:30（日本時間）' },
      '2027-01-03': { status: 'special', hours: '09:30–17:00', note: 'きゅーはくでお正月 2027 書初體驗 09:30–16:30' },
      '2027-01-04': { status: 'closed', hours: '週一休館日' },
    }),
  },
  'fuk-yanagawa-river': {
    verificationNote:
      '已驗證（yanagawakk.co.jp 柳川觀光開發・松月乘船場 2026–2027 官方公告）：12/31（四）與 1/1（五）縮短營業，受理 09:30–13:00（末班船 13:10、回程接駁末班 14:30）；其餘日期冬季暖桌船通常運航 09:30–15:00（各船家略有差異）',
    highlightTag: '12/31–1/1 縮時受理至 13:00・冬季暖桌船運航中',
    insiderTip: '12/31 與 1/1 必須上午抵達松月乘船場（13:00 停止受理）；同集團名店「うなぎ処 六騎 沖端本店」12/30–1/1 休業、1/2 開工，「六騎 HANARE」12/29–12/31 休業、1/1 開工。',
    schedule: mkVerified({ status: 'open', hours: '09:30–15:00', note: '松月乘船場受理時間・冬季暖桌船（各船家略有差異）' }, {
      '2026-12-31': { status: 'short', hours: '09:30–13:00', note: '末班船 13:10 發・回程接駁巴士末班 14:30' },
      '2027-01-01': { status: 'short', hours: '09:30–13:00', note: '元旦縮時・末班船 13:10 發・接駁末班 14:30' },
    }),
  },
  'fuk-kokura-castle': {
    verificationNote:
      '已驗證（kokura-castle.jp 2026–2027 官方資訊與 2026/12 TNC 報導）：小倉城、小倉城庭園與しろテラス全年無休，冬季（11 月–3 月）09:00–19:00（最終入城 18:30）；2026/12/01–2027/01/30 庭園提供冬季限定紅豆湯',
    highlightTag: '年中無休 09:00–19:00・庭園冬季限定ぜんざい',
    insiderTip: '2026 年 12 月北九州市議會指定管理者爭議僅影響 2027 年 4 月後營運，2026–2027 年末年始照常開館；個別活動時刻變動仍請行前確認官網。',
    schedule: mkVerified({ status: 'open', hours: '09:00–19:00', note: '最終入城 18:30・年末年始無休' }, {
      '2027-01-01': { status: 'open', hours: '09:00–19:00', note: '元旦照常無休（最終入城 18:30）' },
    }),
  },
  'fuk-sarakurayama': {
    officialUrl: 'https://www.sarakurayama-cablecar.co.jp/news/jitan/',
    verificationNote:
      '已驗證（sarakurayama-cablecar.co.jp、kitakyushu.lg.jp、crossroadfukuoka.jp 2026–2027 官方公告）：12/29（二）週二運休、12/31（四）10:00–17:00、1/1（五）04:30–17:00 初日出特別運行、1/2（六）起冬季通常 10:00–20:00；1/5 適逢週二例休，未確認特別運行',
    highlightTag: '1/1 04:30 初日出早朝運行・注意 12/29 週二運休',
    insiderTip: '1/1 初日出特別運行（日出約 07:20）早朝售票時段 04:30–09:50 只收現金，山頂標高 622 公尺極寒務必做好防風保暖；強風濃霧時可能停駛。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '冬季通常營業（上行末班 19:20）' }, {
      '2026-12-29': { status: 'closed', hours: '週二定休運休', note: '固定保養檢修運休日' },
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: '大晦日縮短營業（上行末班 16:20）' },
      '2027-01-01': { status: 'special', hours: '04:30–17:00', note: '初日出特別運行（上行末班 16:20；早朝售票多限現金）' },
      '2027-01-05': { status: 'closed', hours: '週二例休（未確認特別運行）', note: '營運方通常週二停駛，出發前查官方最新安排' },
    }),
  },
  'fuk-mojiko-kaikyo-plaza': {
    verificationNote:
      '已驗證（kaikyo-plaza.com 2026–2027 官方公告）：年末年始無休營業，12/31（四）10:00–18:00，1/1（五）起照常無休（物販通常 10:00–20:00、餐飲至 20:00–22:00，各店個別調整）',
    highlightTag: '12/31 營業至 18:00・元旦照常無休',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '物販基準；餐飲 11:00–20:00/22:00（依各店）' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '大晦日縮短營業' },
      '2027-01-01': { status: 'special', hours: '元旦無休（依各店）', note: '全館不休館，各專櫃與餐廳時刻略有調整' },
    }),
  },
  'fuk-solaria-stage': {
    officialUrl: 'https://www.solariastage.com/topics/solaria_stage/12327/',
    verificationNote: '已驗證（西鐵 12/25 商業設施公告）：12/31 物販10–18、飲食11–18、Reganet 08–20；1/1 休館；1/2 物販10–20、飲食11–20、Reganet10–20；1/3 通常營業。個別店舖另計。',
    highlightTag: '元旦休館・1/2 10:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:30', note: '通常物販，餐飲11:00–22:00，各店另計' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '飲食11:00–18:00；Reganet 08:00–20:00' },
      '2027-01-01': { status: 'closed', hours: '休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '飲食11:00–20:00；Reganet 10:00–20:00' },
    }),
  },
  'fuk-mina-tenjin': {
    officialUrl: 'https://www.mina-tenjin.com/newyear/',
    verificationNote: '已驗證（mina 天神 2026–2027 官方年末年始表）：12/31 1–8F 10–18、B1F 07–18；元旦全館休業；1/2 初売り通常營業（B1F 10–22）。個別店舖另有休業。',
    highlightTag: '元旦全館休業・1/2 初売り',
    floorNotes: '1/2 8F Zero-Ten Park、黑澤樂器、足球場休；部分專櫃另計。勿把品牌元旦網上促銷當作商場開門。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '1–6F；B1F 07:00–22:00，7F至21:00、8F/RF至22:00；各店另計' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'B1F 07:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '全館休業' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: 'B1F 10:00–22:00；個別8F設施休' },
    }),
  },
  'fuk-tenjin-loft': {
    officialUrl: 'https://www.loft.co.jp/shop_list/detail.php?shop_id=29+',
    verificationNote: '已驗證（天神 LOFT 官方店舖公告）：12/30 前通常營業、12/31 10:00–18:00、1/1 休業、1/2 通常營業。',
    highlightTag: 'mina 4F・元旦休業',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00' },
      '2027-01-01': { status: 'closed', hours: '休業' },
      '2027-01-02': { status: 'open', hours: '10:00–20:00' },
    }),
  },
  'fuk-hakata-riverain': {
    officialUrl: 'https://hakata-riverainmall.jp/riverainnews/565.html',
    verificationNote: '已驗證（Riverain Mall 官方 2026–2027 公告）：12/31 及 1/1 休館；1F Starbucks、B1F 9h 住宿照常；12/31 Gold’s Gym 特別營業 12–18，其他各店另計。',
    highlightTag: '12/31–1/1 連休兩日',
    floorNotes: '個別商戶及兒童博物館另查；多間商舖有不同休業日期。',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00', note: '商場一般時刻，個別店異動' }, {
      '2026-12-31': { status: 'closed', hours: '商場休館', note: 'Starbucks、9h 及 Gold’s Gym 等特定例外' },
      '2027-01-01': { status: 'closed', hours: '商場休館', note: 'Starbucks、9h 住宿例外' },
    }),
  },
  'fuk-sumiyoshi-shrine': {
    officialUrl: 'https://www.nihondaiichisumiyoshigu.jp/news/3273/',
    verificationNote: '已驗證（博多住吉神社 12/25 令和9年公告）：1/1、1/2 全天開門；1/3 至22:00；1/4–6 06:00–19:00。1/3 09:00 三日惠比須神社例祭。',
    highlightTag: '元旦及 1/2 全天開門・1/3 09:00 祭典',
    floorNotes: '授與所12/31 23:00 起至1/1 22:00；1/2–3 08:00–22:00、1/4 07:00–18:30、1/5–6 08:00–18:30。御朱印1/1 00:00–17:00（首1小時紙本），1/2起09:00–17:00。',
    schedule: mkVerified(UV(), {
      '2026-12-31': { status: 'special', hours: '授與所 23:00 起', note: '除夕大門時段未確認' },
      '2027-01-01': { status: 'special', hours: '全天開門', note: '歲旦祭 00:00；授與所至22:00' },
      '2027-01-02': { status: 'special', hours: '全天開門', note: '授與所08:00–22:00' },
      '2027-01-03': { status: 'special', hours: '延續至22:00', note: '09:00 三日惠比須神社例祭；授與所08:00–22:00' },
      '2027-01-04': { status: 'open', hours: '06:00–19:00', note: '授與所07:00–18:30' },
      '2027-01-05': { status: 'open', hours: '06:00–19:00', note: '授與所08:00–18:30' },
    }),
  },
  'fuk-kamado-shrine': {
    officialUrl: 'https://kamadojinja.or.jp/information/1164/',
    verificationNote: '已驗證授與所（竈門神社 12/22 公告）：1/1 延續除夕開放至23:00；1/2 07:00–22:00；1/3 07:00–21:00；1/4 起通常08:30–18:00（因應人流調整）。不代表境內開閉門時段。',
    insiderTip: '1/1–1/3 まほろば社區巴士停駛；請預先核對替代交通或步行上山，切勿依賴首班車。',
    highlightTag: '授與所特別延長開放・參拜時間另查',
    schedule: mkVerified(UV('參拜、授與所當日確切時間未確認'), {
      '2026-12-31': UV('授與所延續除夕至元旦，除夕開所時間未公布'),
      '2027-01-01': { status: 'special', hours: '授與所 00:00–23:00', note: '由大晦日延續開放，參拜時間另查' },
      '2027-01-02': { status: 'special', hours: '授與所 07:00–22:00', note: '時間預定，可能調整' },
      '2027-01-03': { status: 'special', hours: '授與所 07:00–21:00', note: '時間預定，可能調整' },
      '2027-01-04': { status: 'special', hours: '授與所 08:30–18:00', note: '基本通常時間，視現場調整' },
      '2027-01-05': { status: 'special', hours: '授與所 08:30–18:00', note: '基本通常時間，視現場調整' },
    }),
  },

  'fuk-hakata-ichibangai': {
    officialUrl: 'https://hakata-1bangai.com/news/detail323.html',
    verificationNote: '博多一番街 12/21 官方公告：12/30 通常營業，12/31 多數店至20:00，1/1 只有六間營業；1/2 恢復通常（各店另計）。',
    highlightTag: '元旦只有六間餐廳營業',
    floorNotes: '元旦：因幡烏龍09:00–19:30、龍虎11:00–18:00、百菜10:00–20:00、一幸舍10:00–17:00、かなや07:00–23:00、もつ鍋おおやま11:00–23:00。',
    insiderTip: '先查個別餐廳營業時間。12/31 多數至20:00、第二一幸舍至22:00、かなや至23:00。',
    schedule: mkVerified(UV('各店當日特別時刻未確認；通常範圍07:00–23:00'), {
      '2026-12-30': { status: 'open', hours: '07:00–23:00（各店）' },
      '2026-12-31': { status: 'short', hours: '多數餐廳至20:00', note: '第二一幸舍至22:00、かなや至23:00' },
      '2027-01-01': { status: 'special', hours: '僅六間餐廳營業', note: '因幡09:00–19:30、龍虎11:00–18:00、百菜10:00–20:00、一幸舍10:00–17:00、かなや07:00–23:00、大山11:00–23:00' },
      '2027-01-02': { status: 'open', hours: '07:00–23:00（各店）', note: '兩間店21:30閉店' },
    }),
  },
  'fuk-yodobashi-hakata': {
    officialUrl: 'https://www.yodobashi.com/ec/support/news/2612040033654/index.html',
    verificationNote: 'Yodobashi 2026–2027 官方表：12/31 09:30–20:00；1/1 08:00–21:00；1/2–3 09:30–21:00；1/4起通常09:30–22:00。',
    highlightTag: '元旦08:00開門・家電店營業',
    floorNotes: '網購店取24小時與商店營業分開；Lopia及其他商戶另查。',
    insiderTip: '元旦08:00家電店開門，其他樓層商戶時間不一。',
    schedule: mkVerified({ status: 'open', hours: '09:30–22:00', note: '家電店通常營業；商場內其他店另計' }, {
      '2026-12-31': { status: 'short', hours: '09:30–20:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '08:00–21:00' },
      '2027-01-02': { status: 'short', hours: '09:30–21:00' },
      '2027-01-03': { status: 'short', hours: '09:30–21:00' },
    }),
  },
  'fuk-yanagibashi-market': {
    officialUrl: 'https://yanagibashi-rengo.net/news/2026%E5%B9%B4%E6%9C%AB%E3%81%AE%E5%96%B6%E6%A5%AD%E3%81%AE%E3%81%8A%E3%81%97%E3%82%89%E3%81%9B/',
    verificationNote: '柳橋連合市場協會12/24公告：年末營業至12/31，1/5新春初賣；1/1–4原則休市，店舖個別時刻不一。',
    highlightTag: '年末至12/31・1/5初賣',
    floorNotes: '各店開門及售罄時間另計。',
    insiderTip: '海鮮採買建議12/29–30上午，1/5起再查各店。',
    schedule: mkVerified({ status: 'closed', hours: '市場原則休市', note: '個別店另查' }, {
      '2026-12-29': { status: 'open', hours: '年末營業（各店）' },
      '2026-12-30': { status: 'open', hours: '年末營業（各店）' },
      '2026-12-31': { status: 'special', hours: '年末最終營業日（各店）' },
      '2027-01-05': { status: 'hatsuuri', hours: '新春初賣（各店）' },
    }),
  },
  'fuk-outlets-kitakyushu': {
    officialUrl: 'https://the-outlets-kitakyushu.aeonmall.com/news/detail/6847',
    verificationNote: 'THE OUTLETS KITAKYUSHU 官方年末年始表：12/31物販/food court 10:00–18:00、餐廳11:00–18:00；1/1–3物販正常10:00–20:00、food court/餐廳10:00–21:00。',
    highlightTag: '元旦10:00開門・初売り',
    floorNotes: '1/1–3 Starbucks 09:00–21:00、Doutor 09:00–20:00。Space LABO 12/29–1/1休、THE SQUASH 12/29–1/2休、GLOBAL GATEWAY 12/28–1/4休。',
    insiderTip: '注意北九州Outlet與相連AEON MALL元旦開門時間不同；先查所選店舖。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '物販通常時間，餐廳各店另計' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: 'food court10:00–18:00、餐廳11:00–18:00' },
      '2027-01-01': { status: 'hatsuuri', hours: '10:00–20:00', note: 'food court/餐廳10:00–21:00；Space LABO與THE SQUASH休' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: 'food court/餐廳10:00–21:00；THE SQUASH休' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: 'food court/餐廳10:00–21:00' },
    }),
  },
}
