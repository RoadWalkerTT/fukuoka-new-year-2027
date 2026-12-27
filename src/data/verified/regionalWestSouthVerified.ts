import { sakurajimaFerryNote } from '../kagoshimaHolidayTransit'
import { mkVerified, UV, type VerifiedVenueRecord } from './types'

/**
 * 2026–2027 (令和 8 年末至令和 9 年始) 官方實證資料庫：
 * 涵蓋高松、小松・金澤、熊本、鹿兒島、大分五大區域。
 * 所有收錄據點皆經 2026–2027 官網公告、年度開館日曆或自治體官方資訊核實，
 * 並已完成星期校對（2026/12/31 木、2027/01/01 金、01/02 土、01/03 日、01/04 月、01/05 火）。
 */
export const REGIONAL_WEST_SOUTH_VERIFIED: Record<string, VerifiedVenueRecord> = {
  // ======================== 高松 TAKAMATSU (18 verified) ========================
  'tak-tamamo-park': {
    verificationNote: '已驗證（高松市公式資訊 city.takamatsu.kagawa.jp / tamamopark.com）：12/29–12/31 全園休園；1/1–1/3 新春免費開放（西門 07:00–17:00、東門 08:30–17:00）',
    highlightTag: '12/29–12/31 休園・1/1–1/3 免費入園與特別公開',
    insiderTip: '年底 12/29 至 12/31 無法入園；元旦至 1/3 免費開園並開放披雲閣與月見櫓特別參觀，建議改排正月三日造訪。',
    schedule: mkVerified({ status: 'open', hours: '07:00–17:00', note: '西門 07:00 開／東門 08:30 開' }, {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '大晦日休園' },
      '2027-01-01': { status: 'special', hours: '07:00–17:00 免費', note: '新春免費開放・披雲閣特別公開' },
      '2027-01-02': { status: 'special', hours: '07:00–17:00 免費', note: '新春免費開放' },
      '2027-01-03': { status: 'special', hours: '07:00–17:00 免費', note: '新春免費開放最終日' },
    }),
  },
  'tak-art-museum': {
    verificationNote: '已驗證（高松市美術館 city.takamatsu.kagawa.jp 2026–2027 展期公告）：12/29（火）至 1/3（日）年末年始休館、1/4（月）週一常規休館，1/5（火）開館',
    highlightTag: '12/29–1/4 連休 7 日・1/5 新年開館',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-04': { status: 'closed', hours: '週一休館日' },
      '2027-01-05': { status: 'open', hours: '09:30–17:00', note: '典藏展第 4 期開幕（最終入室 16:30）' },
    }),
  },
  'tak-kagawa-museum': {
    verificationNote: '已驗證（香川縣立博物館 pref.kagawa.lg.jp 2026–2027 官方展期）：12/21（月）至 1/1（金）休館；1/2（土）至 1/17（日）特別展「第 73 回日本傳統工藝展」會期中無休開館',
    highlightTag: '1/2 起特別展會期無休（含 1/4 週一開館）',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入館 16:30・特別展會期無休' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'special', hours: '09:00–17:00', note: '第 73 回日本傳統工藝展開幕' },
      '2027-01-04': { status: 'open', hours: '09:00–17:00', note: '特別展會期中週一照常開館' },
    }),
  },
  'tak-shikokumura': {
    verificationNote: '已驗證（四國村博物館 shikokumura.or.jp 2026 年度休村日曆與迎春公告）：12/23（水）至 1/4（月）連續無休營業（含 12/29 週二）；1/5（火）為週二休村日',
    highlightTag: '12/23–1/4 連續無休（含 12/29）・1/5 休村',
    insiderTip: '通常週二公休，但 12/29 特別開村並舉辦「2027 迎春」古民家正月飾品展；跨年過後 1/5（火）恢復休村。',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00', note: '最終入村與藝廊 16:30' }, {
      '2026-12-29': { status: 'special', hours: '09:30–17:00', note: '週二特別開村・2027 迎春飾品展' },
      '2027-01-01': { status: 'special', hours: '09:30–17:00', note: '元旦照常開村・2027 迎春展' },
      '2027-01-05': { status: 'closed', hours: '週二休村日' },
    }),
  },
  'tak-shikoku-aquarium': {
    verificationNote: '已驗證（四國水族館 shikoku-aquarium.jp 2027 新春福袋官方公告）：年末年始無休 09:00–18:00（最終入館 17:30），1/1（金）至 1/3（日）販售限量新春福袋與紅豆麻糬雜煮',
    highlightTag: '跨年元旦無休・1/1–1/3 限量福袋與紅豆雜煮',
    schedule: mkVerified({ status: 'open', hours: '09:00–18:00', note: '最終入館 17:30' }, {
      '2027-01-01': { status: 'special', hours: '09:00–18:00', note: '2027 福袋現場限量 20 組・限定雜煮' },
      '2027-01-02': { status: 'special', hours: '09:00–18:00', note: '正月限定紅豆麻糬雜煮' },
      '2027-01-03': { status: 'special', hours: '09:00–18:00', note: '正月限定活動最終日' },
    }),
  },
  'tak-new-yashima-aquarium': {
    verificationNote: '已驗證（新屋島水族館官方與地方媒體 ksb.co.jp / yasasea.com 公告）：本館自 2025/04/07 起改建長期休館至 2027 年春；臨時「市場水族館」亦已於 2026/09/28 閉館',
    highlightTag: '地雷警告：全館改建休館至 2027 年春（市場館亦已閉館）',
    insiderTip: '2026–2027 跨年期間無論屋島本館或高松市場臨時館皆未營業，切勿安排前往，建議改訪宇多津四國水族館。',
    schedule: mkVerified({ status: 'closed', hours: '改建長期休館', note: '預計 2027 年春重新開幕' }, {}),
  },
  'tak-manno-park': {
    verificationNote: '已驗證（國營讚岐滿濃公園 sanukimannopark.jp 2026–2027 冬季點燈公告）：12/29（火）至 1/1（金）休園；1/2–1/3 09:30–21:00；1/4（月）平日 14:00–21:00；1/5（火）週二休園',
    highlightTag: '12/29–1/1 休園・1/2 起冬季點燈至 21:00（1/5 休）',
    insiderTip: '1/4（月）屬平日場次，開園時間為下午 14:00 起，切勿上午抵達；1/5（火）逢週二常規休園日。',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休園' }, {
      '2027-01-02': { status: 'special', hours: '09:30–21:00', note: 'Winter Fantasy 點燈約 16:30 起' },
      '2027-01-03': { status: 'special', hours: '09:30–21:00', note: 'Winter Fantasy 點燈（最終入園 20:30）' },
      '2027-01-04': { status: 'special', hours: '14:00–21:00', note: '平日午後開園・點燈至 21:00' },
      '2027-01-05': { status: 'closed', hours: '週二休園日' },
    }),
  },
  'tak-marugame-castle': {
    verificationNote: '已驗證（丸龜市公式資訊 city.marugame.lg.jp / marugame-castle.jp）：天守原則全年無休 09:00–16:30；丸龜市立資料館 2026/12/18–2027/01/04 休館，本丸鋪裝工程 2026/12–2027/02/26 實施中',
    highlightTag: '天守無休 09:00–16:30（資料館休至 1/4・本丸施工管制）',
    insiderTip: '天守閣照常開放，但平日 08:00–17:00 本丸區域有鋪裝工程通行管制，且市立資料館休館至 1/4，收集百名城印章請先確認領取處。',
    schedule: mkVerified({ status: 'open', hours: '09:00–16:30', note: '最終受付 16:00・平日有鋪裝管制' }, {
      '2027-01-01': { status: 'open', hours: '09:00–16:30', note: '天守照常開城（資料館休館中）' },
      '2027-01-02': { status: 'open', hours: '09:00–16:30', note: '資料館休館至 1/4' },
      '2027-01-03': { status: 'open', hours: '09:00–16:30', note: '資料館休館至 1/4' },
      '2027-01-04': { status: 'open', hours: '09:00–16:30', note: '資料館休館最終日' },
    }),
  },
  'tak-seto-ohashi-park': {
    verificationNote: '已驗證（香川縣觀光協會 my-kagawa.jp / sakaide-kankou.com）：瀨戶大橋紀念館 12/29（火）至 1/1（金）休館，1/2（土）起開館 09:00–17:00（戶外公園照常開放）',
    highlightTag: '紀念館 12/29–1/1 休館・1/2 重開（戶外公園常時開放）',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入館 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '紀念館休館', note: '戶外公園自由散策' },
      '2026-12-30': { status: 'closed', hours: '紀念館休館', note: '戶外公園自由散策' },
      '2026-12-31': { status: 'closed', hours: '紀念館休館', note: '戶外公園自由散策' },
      '2027-01-01': { status: 'closed', hours: '紀念館休館', note: '戶外公園自由散策' },
      '2027-01-02': { status: 'open', hours: '09:00–17:00', note: '新年開館首日' },
      '2027-01-04': UV('1/4 為週一常規休館日，紀念館是否休館請核對官網'),
    }),
  },
  'tak-chichu-art-museum': {
    verificationNote: '官曆及 12/22 公告：1/1、1/4 休館；12/31 15:00 閉館（14:00 最後入館）；網上新票暫停，開館日 10:00 起現場售票。',
    highlightTag: '12/31 15:00 閉館・1/1、1/4 休館',
    officialUrl: 'https://benesse-artsite.jp/news/20261222-3703.html',
    schedule: mkVerified({ status: 'open', hours: '10:00–17:00', note: '最終入館 16:00；網上售票未恢復前，10:00 起現場售新票（額滿即止）；已購票有效' }, {
      '2026-12-31': { status: 'short', hours: '10:00–15:00', note: '最終入館 14:00；網上售票未恢復前，10:00 起現場售新票（額滿即止）' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-04': { status: 'closed', hours: '週一休館日' },
    }),
  },
  'tak-benesse-house': {
    verificationNote: '已驗證（Benesse Art Site 直島 benesse-artsite.jp 2026–2027 開館日曆）：年末年始照常開館 08:00–21:00（最終入館 20:00）；定期維護休館訂於 2027/01/12–01/18',
    highlightTag: '跨年元旦無休開館 08:00–21:00',
    schedule: mkVerified({ status: 'open', hours: '08:00–21:00', note: '最終入館 20:00' }, {
      '2026-12-31': { status: 'special', hours: '08:00–21:00', note: '館內餐廳 12/31–1/3 採特別菜單' },
      '2027-01-01': { status: 'special', hours: '08:00–21:00', note: '元旦無休開館' },
      '2027-01-04': { status: 'open', hours: '08:00–21:00', note: '最終入館 20:00；場內免費接駁車按週一休館停駛規則，請查最新班表並安排步行或其他交通' },
    }),
  },
  'tak-art-house-project': {
    verificationNote: '官曆及 12/22 公告：1/1、1/4 各屋休館；12/29–31、1/5 きんざ休；1/2–3 きんざ截至 12/21 已售罄；南寺新票暫時只在開館日 09:30 起現場出售。',
    highlightTag: '南寺暫售即日現場票・1/1、1/4 休館',
    officialUrl: 'https://benesse-artsite.jp/news/20261222-3703.html',
    floorNotes: '角屋・石橋・はいしゃ 10:00–12:00 及 13:00–16:30；護王神社・碁會所 10:00–13:00 及 14:00–16:30；南寺 10:00–16:30（最終受付 16:05）。',
    schedule: mkVerified({ status: 'open', hours: '10:00–16:30', note: '各屋時段不同；南寺網售未恢復前 09:30 起於本村 Lounge & Archive 即日售票，額滿即止' }, {
      '2026-12-29': { status: 'open', hours: '10:00–16:30', note: 'きんざ休館；南寺網售未恢復前 09:30 起現場售票' },
      '2026-12-30': { status: 'open', hours: '10:00–16:30', note: 'きんざ休館；南寺網售未恢復前 09:30 起現場售票' },
      '2026-12-31': { status: 'special', hours: '大部分屋開放', note: 'きんざ休；各屋按官曆；南寺網售未恢復前 09:30 起現場售票' },
      '2027-01-01': { status: 'closed', hours: '元旦各屋休館' },
      '2027-01-02': { status: 'open', hours: '10:00–16:30', note: 'きんざ截至 12/21 公告已售罄；南寺網售未恢復前 09:30 起現場售票，額滿即止' },
      '2027-01-03': { status: 'open', hours: '10:00–16:30', note: 'きんざ截至 12/21 公告已售罄；南寺網售未恢復前 09:30 起現場售票，額滿即止' },
      '2027-01-04': { status: 'closed', hours: '週一休館日' },
      '2027-01-05': { status: 'open', hours: '10:00–16:30', note: 'きんざ休館；南寺網售未恢復前 09:30 起現場售票' },
    }),
  },
  'tak-teshima-art-museum': {
    verificationNote: '官曆及 12/22 公告：12/29–1/1、1/5 休館，1/2–4 開館；新票網售暫停，開館日 10:00 起現場售票；12/29–1/3 町營巴士停駛。',
    highlightTag: '1/2–4 開館・1/2–3 町營巴士停駛',
    officialUrl: 'https://benesse-artsite.jp/news/20261222-3703.html',
    schedule: mkVerified({ status: 'open', hours: '10:00–16:00', note: '最終入館 15:30；網售未恢復前 10:00 起現場售新票，額滿即止；已購票有效' }, {
      '2026-12-29': { status: 'closed', hours: '冬期週二休館' },
      '2026-12-30': { status: 'closed', hours: '冬期週三休館' },
      '2026-12-31': { status: 'closed', hours: '冬期週四休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'open', hours: '10:00–16:00', note: '網售未恢復前 10:00 起現場售票；町營巴士終日停駛，單車等交通須先確認' },
      '2027-01-03': { status: 'open', hours: '10:00–16:00', note: '網售未恢復前 10:00 起現場售票；町營巴士終日停駛，單車等交通須先確認' },
      '2027-01-05': { status: 'closed', hours: '冬期週二休館' },
    }),
  },
  'tak-kankakei-ropeway': {
    verificationNote: '已驗證（寒霞溪纜車 kankakei.co.jp / 小豆島觀光協會 shodoshima.or.jp）：年末年始無休運行，冬期 08:30–16:30（約每 12 分鐘一班，天候強風積雪時另計）',
    highlightTag: '跨年元旦無休運行（冬期 08:30–16:30）',
    schedule: mkVerified({ status: 'open', hours: '08:30–16:30', note: '約每 12 分鐘發車・視天候調整' }, {
      '2027-01-01': { status: 'special', hours: '08:30–16:30', note: '元旦照常運行・山頂山路留意結冰' },
    }),
  },
  'tak-olive-park': {
    verificationNote: '已驗證（小豆島橄欖公園 olive-pk.jp / 小豆島觀光協會 shodoshima.or.jp）：公園園區與橄欖紀念館・賣店全年無休 08:30–17:00（園內溫泉與餐廳另有個別公休日）',
    highlightTag: '全年無休 08:30–17:00（免費魔法掃帚照常借出）',
    schedule: mkVerified({ status: 'open', hours: '08:30–17:00', note: '園區與賣店無休・溫泉餐廳另計' }, {}),
  },
  'tak-24-eyes-movie-studio': {
    verificationNote: '已驗證（二十四隻眼睛電影村 24hitomi.or.jp）：全年無休 09:00–17:00，2027/01/01–01/03 舉辦「故鄉的新年」傳統童玩活動',
    highlightTag: '跨年元旦無休・1/1–1/3 傳統正月童玩活動',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00' }, {
      '2027-01-01': { status: 'special', hours: '09:00–17:00', note: '故鄉的新年・免費借用風箏與陀螺' },
      '2027-01-02': { status: 'special', hours: '09:00–17:00', note: '故鄉的新年活動' },
      '2027-01-03': { status: 'special', hours: '09:00–17:00', note: '故鄉的新年活動最終日' },
    }),
  },
  'tak-yadon-park': {
    verificationNote: '已驗證（香川縣觀光協會 my-kagawa.jp）：戶外公園全年無休免費開放 07:00–20:00（鄰近伴手禮店「ひだまりテラス綾川」年末年始另有調整）',
    highlightTag: '戶外公園全年無休 07:00–20:00 免費開放',
    schedule: mkVerified({ status: 'open', hours: '07:00–20:00', note: '戶外免費開放・周邊賣店時段另計' }, {}),
  },
  'tak-tamura-shrine': {
    verificationNote: '已驗證（田村神社 tamura-jinja.com 官方正月祈禱公告）：1/1 授與所與祈禱 00:00–17:00（約 06:30 販售年明け烏龍麵）；1/2–1/7 正月大祈禱期間 08:30–16:30',
    highlightTag: '讃岐國一宮・元旦 00:00 開放授與與年明け烏龍麵',
    schedule: mkVerified({ status: 'special', hours: '08:30–16:30', note: '正月大祈禱期間（境內自由參拜）' }, {
      '2026-12-29': UV('當日社務所確切時刻請核對官網（境內自由參拜）'),
      '2026-12-30': UV('當日社務所確切時刻請核對官網（境內自由參拜）'),
      '2026-12-31': UV('大晦日社務所時刻請核對官網（深夜起迎初詣）'),
      '2027-01-01': { status: 'special', hours: '00:00–17:00', note: '授與所與祈禱受付・約 06:30 販售年明け烏龍麵' },
    }),
  },

  // ======================== 小松・金澤 KOMATSU / KANAZAWA (25 verified) ========================
  'kmq-kanazawa-mza': {
    verificationNote: '已驗證（金澤市觀光協會 kanazawa-kankoukyoukai.or.jp 2026–2027 年末年始營業資訊）：1/1（金）全館休業（僅 1F 星巴克等部分店鋪除外）、1/2（土）展開初売り',
    highlightTag: '1/1 全館休業・1/2 初売り開跑',
    schedule: mkVerified({ status: 'open', hours: '通常營業（詳見官網）' }, {
      '2026-12-31': UV('大晦日縮短營業，確切閉館時刻請核對官網'),
      '2027-01-01': { status: 'closed', hours: '全館休業', note: '僅 1F 部分咖啡店除外' },
      '2027-01-02': { status: 'hatsuuri', hours: '初売り開跑（時刻見官網）', note: '新春初売り與特賣活動' },
    }),
  },
  'kmq-katamachi-kirara': {
    verificationNote: '已驗證（片町 Kirara katamachi-kirara.com 官方公告）：原則僅 1/1（金）全館休館，其餘日子營業（通常 10:00–20:00），1/2 起展開初売り',
    highlightTag: '僅 1/1 休館・1/2 起初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': UV('大晦日部分專櫃縮短營業，確切時刻請核對官網'),
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '新春初売り（個別店鋪依公告）' },
    }),
  },
  'kmq-crossgate-kanazawa': {
    verificationNote: '已驗證（Cross Gate 金澤 ore-sc.jp 官網資訊）：設施本體原則無休營業（1F 10:00–20:00、2F 餐飲 11:00–23:00），12/31 與 1/1 依各進駐店鋪個別調整或店休',
    highlightTag: '金澤站西口直結・設施原則無休（各店個別縮時）',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '2F 餐飲 11:00–23:00' }, {
      '2026-12-31': { status: 'special', hours: '10:00–20:00', note: '大晦日各店個別縮時或店休' },
      '2027-01-01': { status: 'special', hours: '10:00–20:00', note: '元旦部分店鋪營業／部分店休' },
    }),
  },
  'kmq-omicho-market': {
    verificationNote: '已驗證（金澤市觀光協會 kanazawa-kankoukyoukai.or.jp / 近江町市場 ohmicho-ichiba.com）：12/31 售完即打烊（市場館 2F/B1F 至 17:00）；1/1–1/4 多數店鋪休市（僅約 20–40 店營業）；1/5 全面初売り',
    highlightTag: '1/1–1/4 多數鮮魚店休市（僅約 20–40 店開）・1/5 全面開市',
    insiderTip: '12/31 午後生鮮店多已售罄打烊，務必上午前往；1/1 至 1/4 大多數鮮魚與蔬果店休市，僅少數海鮮丼餐廳與無休店營業，1/5 起全面恢復熱鬧。',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '各店營業時間略有差異' }, {
      '2026-12-31': { status: 'short', hours: '早朝–17:00', note: '鮮魚售完即打烊・建議上午造訪' },
      '2027-01-01': { status: 'special', hours: '多數休市（部分營業）', note: '約 20–40 間餐飲與無休店營業' },
      '2027-01-02': { status: 'special', hours: '多數休市（部分營業）', note: '鮮魚攤多數休市至 1/4' },
      '2027-01-03': { status: 'special', hours: '多數休市（部分營業）', note: '僅部分餐飲與土產店營業' },
      '2027-01-04': { status: 'special', hours: '多數休市（部分營業）', note: '明日中央市場初競後全面開市' },
      '2027-01-05': { status: 'hatsuuri', hours: '09:00–17:00', note: '配合批發市場初競全面開市' },
    }),
  },
  'kmq-kanazawa-castle': {
    verificationNote: '已驗證（金澤市觀光協會 kanazawa-kankoukyoukai.or.jp / 石川縣 pref.ishikawa.jp 2026–2027 公告）：全年無休（冬期 08:00–17:00），12/31 至 1/1 08:00 終夜開園，12/29–1/2 實施夜間點燈至 21:00（玉泉庵 12/29–1/3 休業）',
    highlightTag: '12/31 終夜開園＋12/29–1/2 夜間點燈至 21:00',
    insiderTip: '與兼六園不同，金澤城公園於 12/29 至 1/2 每日日落至 21:00 有夜間點燈；12/31 終夜開園期間部分出入口封閉，且玉泉庵休至 1/3。',
    schedule: mkVerified({ status: 'open', hours: '08:00–17:00', note: '冬期開園時段' }, {
      '2026-12-29': { status: 'special', hours: '08:00–21:00', note: '日落至 21:00 點燈（玉泉庵休業）' },
      '2026-12-30': { status: 'special', hours: '08:00–21:00', note: '日落至 21:00 點燈（玉泉庵休業）' },
      '2026-12-31': { status: 'special', hours: '08:00–通宵開園', note: '夜間點燈至 21:00・終夜開園至元旦 08:00' },
      '2027-01-01': { status: 'special', hours: '00:00–21:00', note: '接續終夜開園＋日落至 21:00 點燈' },
      '2027-01-02': { status: 'special', hours: '08:00–21:00', note: '夜間點燈最終日（玉泉庵休業）' },
      '2027-01-03': { status: 'open', hours: '08:00–17:00', note: '玉泉庵休業最終日' },
    }),
  },
  'kmq-myoryuji-ninja': {
    verificationNote: '已驗證（妙立寺 myouryuji.or.jp / 金澤市觀光協會 kanazawa-kankoukyoukai.or.jp 2026–2027 公告）：1/1（金）與 1/2（土）堂內拜觀與電話預約休業、1/3（日）09:00 恢復；2026/12/01 起調整拜觀料（成人 1,300 日圓）',
    highlightTag: '1/1–1/2 堂內拜觀休業・2026/12 起票價調漲（須電話預約）',
    insiderTip: '1/1 與 1/2 無法入內參觀且暫停電話預約，僅可於境內外部參拜；未就學兒童禁止入場，請務必提前致電預約。',
    schedule: mkVerified({ status: 'open', hours: '09:00–16:00', note: '須事前電話預約（成人 1,300 日圓）' }, {
      '2027-01-01': { status: 'closed', hours: '堂內拜觀休業', note: '僅境內參拜・電話預約暫停' },
      '2027-01-02': { status: 'closed', hours: '堂內拜觀休業', note: '僅境內參拜・電話預約暫停' },
      '2027-01-03': { status: 'open', hours: '09:00–16:00', note: '新年恢復堂內拜觀' },
    }),
  },
  'kmq-nomura-house': {
    verificationNote: '已驗證（金澤市觀光協會 kanazawa-kankoukyoukai.or.jp 2026–2027 公告）：1/1（金）與 1/2（土）休館；12/29–12/31 及 1/3（日）起照常開放（冬期 08:30–16:30）',
    highlightTag: '1/1–1/2 休館・12/29–31 與 1/3 起正常開放',
    schedule: mkVerified({ status: 'open', hours: '08:30–16:30', note: '冬期時段・最終入館 16:00' }, {
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'closed', hours: '年始休館' },
      '2027-01-03': { status: 'open', hours: '08:30–16:30', note: '新年開館首日' },
    }),
  },
  'kmq-dt-suzuki-museum': {
    verificationNote: '已驗證（鈴木大拙館 kanazawa-museum.jp 2026–2027 官方公告）：2026/12/28（月）至 2027/01/04（月）全館休館，1/5（火）恢復開館 09:30–17:00；松風閣庭園 12/25–2027/03/19 冬季閉園',
    highlightTag: '12/28–1/4 全館休館・1/5 開館（松風閣庭園冬季閉園）',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-05': { status: 'open', hours: '09:30–17:00', note: '新年開館首日（最終入館 16:30）' },
    }),
  },
  'kmq-ishikawa-art-museum': {
    verificationNote: '已驗證（石川縣立美術館 ishibi.pref.ishikawa.jp / kanazawa-kankoukyoukai.or.jp 2026–2027 公告）：12/29（火）至 1/3（日）展示室休館（咖啡廳 10:00–16:00 營業）；1/4（月）起開館',
    highlightTag: '12/29–1/3 展室休館（咖啡廳開）・1/4 開館',
    schedule: mkVerified({ status: 'closed', hours: '展示室休館', note: '館內咖啡廳 10:00–16:00（商店 1/1–3 休）' }, {
      '2027-01-04': { status: 'open', hours: '09:30–17:30', note: '新年開館・冬期典藏展至 17:30' },
      '2027-01-05': { status: 'open', hours: '09:30–17:30', note: '最終入室 17:00' },
    }),
  },
  'kmq-national-crafts-museum': {
    verificationNote: '已驗證（國立工藝館 momat.go.jp / kanazawa-kankoukyoukai.or.jp 2026–2027 公告）：12/28（月）至 1/1（金）與 1/4（月）休館；1/2（土）、1/3（日）與 1/5（火）開館 09:30–17:30',
    highlightTag: '1/2–1/3 正月開館・12/28–1/1 與 1/4 休館',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:30', note: '最終入館 17:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'open', hours: '09:30–17:30', note: '新年開館首日' },
      '2027-01-04': { status: 'closed', hours: '週一休館日' },
    }),
  },
  'kmq-ishikawa-history-museum': {
    verificationNote: '已驗證（石川縣立歷史博物館 ishikawa-rekihaku.jp / kanazawa-kankoukyoukai.or.jp 2026–2027 公告）：12/28（月）至 1/3（日）全館休館，1/4（月）起恢復開館 09:00–17:00',
    highlightTag: '12/28–1/3 全館休館・1/4 開館',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-04': { status: 'open', hours: '09:00–17:00', note: '新年開館首日（最終入室 16:30）' },
      '2027-01-05': { status: 'open', hours: '09:00–17:00', note: '最終入室 16:30' },
    }),
  },
  'kmq-ishikawa-library': {
    verificationNote: '已驗證（石川縣立圖書館 library.pref.ishikawa.lg.jp / kanazawa-kankoukyoukai.or.jp 2026–2027 官方公告）：因藏書點檢與系統更新，2026/12/21（月）至 2027/01/25（月）長期全館休館',
    highlightTag: '重大地雷：12/21–1/25 長期休館 36 日（系統更新與藏書點檢）',
    insiderTip: '整個跨年與元月多數時間均全館封閉（僅還書箱可用），切勿安排參觀百萬石書牆，建議改至 2027/01/26 後造訪。',
    schedule: mkVerified({ status: 'closed', hours: '長期休館中', note: '12/21–1/25 系統更新與藏書點檢' }, {}),
  },
  'kmq-kanazawa-noh-museum': {
    verificationNote: '已驗證（金澤市觀光協會 kanazawa-kankoukyoukai.or.jp 2026–2027 公告）：12/28–1/1 及 1/3–1/4 休館；僅 1/2（土）特別開館舉辦新春活動（限額 100 名預約優先）；1/5（火）恢復通常開館',
    highlightTag: '僅 1/2 特別開館（1/3–1/4 再度休館）',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-02': { status: 'special', hours: '10:00–18:00', note: '新春特別活動開館（限額 100 名預約優先）' },
      '2027-01-03': { status: 'closed', hours: '年始休館' },
      '2027-01-04': { status: 'closed', hours: '週一休館日' },
      '2027-01-05': { status: 'open', hours: '10:00–18:00', note: '恢復通常開館（最終入館 17:30）' },
    }),
  },
  'kmq-kanazawa-bungeikan': {
    verificationNote: '已驗證（金澤文藝館 kanazawa-museum.jp 2026–2027 公告）：12/29（火）至 1/3（日）休館；1/4（月）恢復開館 10:00–18:00；1/5（火）為週二常規休館日',
    highlightTag: '12/29–1/3 休館・1/4 開館・1/5 週二休館',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-04': { status: 'open', hours: '10:00–18:00', note: '新年開館首日（最終入館 17:30）' },
      '2027-01-05': { status: 'closed', hours: '週二休館日' },
    }),
  },
  'kmq-kaikaro': {
    verificationNote: '已驗證（懷華樓 kaikaro.jp / kanazawa-kankoukyoukai.or.jp 2026–2027 營業日曆）：12/29（火）休業；12/30（水）至 1/4（月）跨年正月無休營業 10:00–17:00；1/5（火）至 1/7（木）連休',
    highlightTag: '12/30–1/4 跨年無休・12/29 與 1/5–1/7 休業',
    schedule: mkVerified({ status: 'open', hours: '10:00–17:00' }, {
      '2026-12-29': { status: 'closed', hours: '年末休業日' },
      '2027-01-01': { status: 'open', hours: '10:00–17:00', note: '元旦照常日間營業' },
      '2027-01-05': { status: 'closed', hours: '年始休業（至 1/7）' },
    }),
  },
  'kmq-ochaya-shima': {
    verificationNote: '已驗證（重要文化財志摩 ochaya-shima.com / kanazawa-kankoukyoukai.or.jp 2026–2027 公告）：全年無休，冬期（12 月至 2 月）09:30–17:00 照常開放',
    highlightTag: '全年無休・冬期 09:30–17:00',
    schedule: mkVerified({ status: 'open', hours: '09:30–17:00', note: '冬期開館時段' }, {}),
  },
  'kmq-kanazawa-port-terminal': {
    verificationNote: '已驗證（金澤港郵輪碼頭 kanazawa-cruise.jp 2026–2027 公告）：12/29（火）至 1/3（日）全館休館；1/4（月）起恢復開館 09:00–21:00',
    highlightTag: '12/29–1/3 全館休館・1/4 重開',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-04': { status: 'open', hours: '09:00–21:00', note: '學習體驗室 09:00–17:00' },
      '2027-01-05': { status: 'open', hours: '09:00–21:00', note: '學習體驗室 09:00–17:00' },
    }),
  },
  'kmq-aviation-plaza': {
    verificationNote: '已驗證（石川縣立航空廣場 pref.ishikawa.jp 2026–2027 公告）：12/29（火）至 1/3（日）全館休館；1/4（月）09:00 起恢復開館（09:00–17:00）',
    highlightTag: '12/29–1/3 休館・1/4 起開館（免費入場）',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-04': { status: 'open', hours: '09:00–17:00', note: '新年開館首日' },
      '2027-01-05': { status: 'open', hours: '09:00–17:00' },
    }),
  },
  'kmq-science-hills-komatsu': {
    verificationNote: '已驗證（科學之丘小松 science-hills-komatsu.jp 2026–2027 公告）：12/29（火）至 1/3（日）年末年始休館；1/5（火）通常開館 10:00–17:00',
    highlightTag: '12/29–1/3 休館（1/4 週一請核對日曆）',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-04': UV('1/4 為週一常規休館日，實際開館與否請核對官網日曆'),
      '2027-01-05': { status: 'open', hours: '10:00–17:00', note: '付費觀覽最終受付 16:30' },
    }),
  },
  'kmq-yunokuni-no-mori': {
    verificationNote: '已驗證（加賀傳統工藝村湯之國之森 yunokuninomori.jp 2026–2027 公告）：2026/12/25（金）至 2027/01/06（水）連續無休營業 09:00–16:30（最終入村 16:00）',
    highlightTag: '12/25–1/6 連續無休・傳統工藝與正月干支活動',
    schedule: mkVerified({ status: 'open', hours: '09:00–16:30', note: '最終入村 16:00（部分工坊體驗個別休）' }, {
      '2027-01-01': { status: 'special', hours: '09:00–16:30', note: '元旦照常開村・新春干支活動' },
    }),
  },
  'komatsu-oyama-shrine': {
    verificationNote: '已驗證（金澤市觀光協會 kanazawa-kankoukyoukai.or.jp 2026–2027 初詣資訊）：1/1 00:00–21:00（00:00 報鼓、08:00 歲旦祭）；1/2–1/3 06:00–21:00（1/3 09:00 元始祭）',
    highlightTag: '1/1 00:00 起開門初詣・三日周邊交通管制',
    schedule: mkVerified(UV('常日授與所時刻請核對官網（境內自由參拜）'), {
      '2027-01-01': { status: 'special', hours: '00:00–21:00', note: '00:00 報鼓・08:00 歲旦祭・周邊交管' },
      '2027-01-02': { status: 'special', hours: '06:00–21:00', note: '初詣人潮高峰' },
      '2027-01-03': { status: 'special', hours: '06:00–21:00', note: '09:00 元始祭' },
    }),
  },
  'kmq-natadera-temple': {
    verificationNote: '已驗證（那谷寺 natadera.com 官方初詣公告）：1/1 00:00–17:00（00:00–08:30 僅開放金堂）與 1/2 08:30–17:00 免費拜觀；1/3 起恢復通常收費拜觀 09:15–16:00',
    highlightTag: '1/1 與 1/2 免費拜觀・1/3 起恢復收費',
    schedule: mkVerified({ status: 'open', hours: '09:15–16:00', note: '冬期收費拜觀' }, {
      '2027-01-01': { status: 'special', hours: '00:00–17:00 免費', note: '00:00–08:30 僅開金堂・08:30 起開本殿' },
      '2027-01-02': { status: 'special', hours: '08:30–17:00 免費', note: '正月二日免費拜觀' },
      '2027-01-03': { status: 'open', hours: '09:15–16:00', note: '恢復通常收費拜觀' },
    }),
  },
  'kmq-shirayama-hime': {
    verificationNote: '已驗證（白山比咩神社 shirayama.or.jp 官方初詣公告）：12/31 23:00 開放新年祈禱受理；1/1 00:00–19:30（受理至 19:00）；1/2–1/3 07:00–18:00（受理至 17:30）',
    highlightTag: '加賀國一之宮・12/31 23:00 起初祈禱（建議搭北鐵石川線）',
    schedule: mkVerified(UV('常日授與所時刻請核對官網（境內自由參拜）'), {
      '2026-12-31': { status: 'special', hours: '23:00 起初祈禱受理', note: '大晦日迎跨年初詣' },
      '2027-01-01': { status: 'special', hours: '00:00–19:30', note: '授與與祈禱受理至 19:00・周邊嚴重大塞車' },
      '2027-01-02': { status: 'special', hours: '07:00–18:00', note: '授與與祈禱受理至 17:30' },
      '2027-01-03': { status: 'special', hours: '07:00–18:00', note: '授與與祈禱受理至 17:30' },
    }),
  },
  'kmq-yamashiro-kosoyu': {
    verificationNote: '已驗證（石川縣觀光資訊 hot-ishikawa.jp）：冬期（12 月至 2 月）與正月三日（1/1–1/3）皆為無休營業 07:00–21:00',
    highlightTag: '跨年元旦無休・冬期 07:00–21:00',
    schedule: mkVerified({ status: 'open', hours: '07:00–21:00', note: '冬期與正月三日共通時段' }, {}),
  },
  'kmq-katayamazu-soyu': {
    verificationNote: '已驗證（石川縣觀光資訊 hot-ishikawa.jp / katayamazu-spa.or.jp）：公眾溫泉全年無休 06:00–22:00（2F 咖啡廳週四公休，年末年始個別調整）',
    highlightTag: '全年無休 06:00–22:00',
    schedule: mkVerified({ status: 'open', hours: '06:00–22:00', note: '2F 咖啡廳週四休且年末年始另計' }, {}),
  },

  // ======================== 熊本 KUMAMOTO (19 verified) ========================
  'kumamoto-castle': {
    verificationNote: '已驗證（熊本市公式資訊 city.kumamoto.jp / castle.kumamoto-guide.jp 2026–2027 公告）：12/29（火）全年唯一休園日；12/30–31 開園（12/31 終夜點燈）；1/1（金）免費開園；1/2 起通常收費',
    officialUrl: 'https://www.kumamoto-guide.mom/kumamoto-castle/news/detail/1504',
    highlightTag: '12/29 休園・1/1 免費開園、北入南出',
    insiderTip: '熊本城一年僅休 12/29 一天，切勿白跑；12/31 夜間行幸坂開放與全白終夜點燈，1/1 上午 09:00 免費入園並有武將隊開門口上；北口入、南口出。',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入園 16:00・天守最終登閣 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '全年唯一休園日' },
      '2026-12-31': { status: 'special', hours: '09:00–17:00', note: '夜間行幸坂開放＋終夜全白點燈' },
      '2027-01-01': { status: 'special', hours: '09:00–17:00 免費', note: '元旦免費入園・09:00 武將隊開門口上・最後入園 16:00', accessWarning: '北口入園、南口退園；行幸坂僅可下行，前往二之丸須由城彩苑側繞道。' },
    }),
  },
  'kmj-wakuwakuza': {
    officialUrl: 'https://sakuranobaba-johsaien.jp/about_wakuwakuza/',
    verificationNote: '館方年末年始常設說明：12/29 休館、12/30–31 臨時開館、1/1 免費；一般開館 09:00–17:30（最後入館 17:00）。熊本市今季公告確認 1/2–4 於 2F 演出「細川家名君傳」，11:00、13:00、15:00 各一場（需入館費）。特別時段如有變動請查館方。',
    highlightTag: '12/29 休館・1/1 免費（館方常設說明）・1/2–4 新春演出',
    insiderTip: '1/2–4 演出已獲熊本市公告確認，全年一般開館時間不等於逐日特別營業時間；出發前核對館方。',
    schedule: mkVerified(UV('通常 09:00–17:30、最後入館 17:00；未見當日獨立公告'), {
      '2026-12-29': { status: 'closed', hours: '休館' },
      '2026-12-30': { status: 'unverified', hours: '館方稱臨時開館', note: '一般 09:00–17:30；當日獨立時段未公布' },
      '2026-12-31': { status: 'unverified', hours: '館方稱臨時開館', note: '一般 09:00–17:30；當日獨立時段未公布' },
      '2027-01-01': { status: 'unverified', hours: '館方稱免費開館', note: '一般 09:00–17:30；當日獨立時段未公布' },
      '2027-01-02': { status: 'special', hours: '演出 11:00／13:00／15:00', note: '需入館費；全日營業時段未獨立確認' },
      '2027-01-03': { status: 'special', hours: '演出 11:00／13:00／15:00', note: '需入館費；全日營業時段未獨立確認' },
      '2027-01-04': { status: 'special', hours: '演出 11:00／13:00／15:00', note: '需入館費；全日營業時段未獨立確認' },
    }),
  },
  'kmj-johsaien': {
    verificationNote: '已驗證（櫻之馬場城彩苑 sakuranobaba-johsaien.jp / 1592.jp）：「櫻之小路」飲食與伴手禮區年末年始無休營業（12/29–1/3 各店時段微調；館內湧湧座獨立營業、觀光案內所 12/30–31 休業）',
    highlightTag: '櫻之小路跨年無休（湧湧座另查）',
    schedule: mkVerified({ status: 'open', hours: '09:00–18:00', note: '餐飲 11:00–18:00（12/29–1/3 個別微調）' }, {
      '2026-12-30': { status: 'special', hours: '09:00–18:00', note: '綜合觀光案內所休業・餐飲與賣店開' },
      '2026-12-31': { status: 'special', hours: '09:00–18:00', note: '綜合觀光案內所休業・部分店鋪縮時' },
      '2027-01-01': { status: 'special', hours: '09:00–18:00', note: '元旦商店照常營業（湧湧座另查）' },
    }),
  },
  'kmj-kumamon-square': {
    verificationNote: '已驗證（熊本熊官方網站 kumamon-land.jp 2026–2027 公告）：12/26–12/30 通常營業（每日部長舞台）；12/31（木）至 1/2（土）休館；1/3（日）重開但無部長舞台；1/4（月）起恢復新春活動',
    highlightTag: '12/31–1/2 休館・1/3 開館但無熊本熊舞台！',
    insiderTip: '想看熊本熊現場表演切勿排 1/3（當日僅開館賣商品、無部長見面舞台），建議安排 12/29–30 或 1/4（含書初企劃）前往。',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00', note: '每日熊本熊舞台活動' }, {
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'closed', hours: '年始休館' },
      '2027-01-03': { status: 'special', hours: '10:00–19:00', note: '新年開館（當日無熊本熊舞台）' },
      '2027-01-04': { status: 'special', hours: '10:00–19:00', note: '新春書初與正月特別企劃' },
    }),
  },
  'kmj-suizenji-jojuen': {
    verificationNote: '已驗證（水前寺成趣園 suizenji.or.jp）：全年無休 08:30–17:00（最終入園 16:30）；12/31（木）23:00 起至正月三日（1/1–1/3）免費開園',
    highlightTag: '12/31 23:00 至 1/3 免費入園（配合出水神社初詣）',
    schedule: mkVerified({ status: 'open', hours: '08:30–17:00', note: '最終入園 16:30' }, {
      '2026-12-31': { status: 'special', hours: '08:30–17:00 / 23:00 起免費', note: '23:00 夜間免費開放迎初詣' },
      '2027-01-01': { status: 'special', hours: '00:00–17:00 免費', note: '正月三日免費入園' },
      '2027-01-02': { status: 'special', hours: '08:30–17:00 免費', note: '正月三日免費入園' },
      '2027-01-03': { status: 'special', hours: '08:30–17:00 免費', note: '正月三日免費入園最終日' },
    }),
  },
  'kmj-izumi-shrine': {
    verificationNote: '已驗證（水前寺成趣園・出水神社 suizenji.or.jp）：12/31 23:00 起夜間免費開放至 1/3，元旦 06:30 舉行歲旦祭與初詣祈願',
    highlightTag: '12/31 23:00 起免費入園參拜・元旦 06:30 歲旦祭',
    schedule: mkVerified({ status: 'open', hours: '08:30–17:00', note: '依水前寺成趣園開園時間' }, {
      '2026-12-31': { status: 'special', hours: '23:00 起夜間開放', note: '免費入園迎初詣' },
      '2027-01-01': { status: 'special', hours: '00:00–17:00 免費', note: '06:30 歲旦祭・祈願與授與所開放' },
      '2027-01-02': { status: 'special', hours: '08:30–17:00 免費', note: '正月三日免費入園參拜' },
      '2027-01-03': { status: 'special', hours: '08:30–17:00 免費', note: '正月三日免費入園參拜' },
    }),
  },
  'kmj-hosokawa-gyobutei': {
    verificationNote: '已驗證（熊本縣官方資訊 pref.kumamoto.jp / kumamoto-icb.or.jp）：因熊本地震受災復原整備中，目前長期休館不對外開放',
    highlightTag: '地雷警告：震災復原工程長期休館中',
    schedule: mkVerified({ status: 'closed', hours: '長期休館中', note: '熊本地震復原工程暫停開放' }, {}),
  },
  'kmj-camk-museum': {
    verificationNote: '已驗證（熊本市現代美術館 camk.jp / kumamoto-guide.jp 2026–2027 行事曆）：12/29（火）至 1/3（日）休館；1/4（月）開館 10:00–20:00；1/5（火）週二常規休館',
    highlightTag: '12/29–1/3 休館・1/4 開館・1/5 週二休館',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-04': { status: 'open', hours: '10:00–20:00', note: '新年開館首日（展覽入場至 19:30）' },
      '2027-01-05': { status: 'closed', hours: '週二休館日' },
    }),
  },
  'kmj-prefectural-art-museum': {
    verificationNote: '已驗證（熊本縣立美術館 pref.kumamoto.jp 2026–2027 官方公告）：本館 2026/12/25（金）至 2027/01/07（木）休館（分館 12/21–1/4 休館且另有震災復原工程）',
    highlightTag: '地雷警告：本館 12/25–1/7 全期間休館',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館', note: '本館休館至 2027/01/07' }, {}),
  },
  'kmj-zoo-botanical': {
    verificationNote: '已驗證（熊本市動植物園 ezooko.jp / city.kumamoto.jp 2026–2027 行事曆）：12/29（火）因第 4 週一 12/28 開園而補休；12/30–1/1 休園；1/2（土）起開園（含 1/4 週一開園）',
    highlightTag: '12/29–1/1 連休 4 日・1/2 起開園（1/4 週一照開）',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入園 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '補休休園日', note: '12/28 第 4 週一開園之補休' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '元旦休園' },
      '2027-01-02': { status: 'special', hours: '09:00–17:00', note: '新年開園・新春兒童祭' },
      '2027-01-04': { status: 'special', hours: '09:00–17:00', note: '新春兒童祭期間週一特別開園' },
    }),
  },
  'kmj-soseki-residence': {
    verificationNote: '已驗證（熊本市公式資訊 city.kumamoto.jp）：12/29（火）至 1/3（日）年末年始休館；1/5（火）通常開館 09:30–16:30',
    highlightTag: '12/29–1/3 休館（1/4 週一請核對公告）',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休館' }, {
      '2027-01-04': UV('1/4 為週一常規休館日，實際開館與否請核對官網'),
      '2027-01-05': { status: 'open', hours: '09:30–16:30' },
    }),
  },
  'kmj-tsutaya-sannenzaka': {
    verificationNote: '已驗證（蔦屋書店熊本三年坂 sannenzaka.jp）：2027/01/01（金）元旦店休，通常營業 10:00–23:00（12/31 與 1/2 縮短時刻依官網直前公告）',
    highlightTag: '1/1 元旦休館・通常營業至 23:00',
    schedule: mkVerified({ status: 'open', hours: '10:00–23:00' }, {
      '2026-12-31': UV('大晦日確切縮短時刻尚未公布，請核對官網'),
      '2027-01-01': { status: 'closed', hours: '元旦店休日' },
      '2027-01-02': UV('1/2 初売り確切時刻尚未公布，請核對官網'),
    }),
  },
  'kmj-fujisaki-hachimangu': {
    verificationNote: '已驗證（藤崎八旛宮 fujisakigu.or.jp / rurubu.jp 2027 初詣資訊）：1/1 00:00–21:00（06:00 歲旦祭）、1/2 06:00–20:00、1/3 06:00–19:00（09:00 元始祭）；12/31–1/3 境內全面禁止停車',
    highlightTag: '12/31–1/3 全面禁止停車・須搭市電前往',
    schedule: mkVerified(UV('常日社務所時刻請核對官網（境內自由參拜）'), {
      '2026-12-31': UV('12/31 起境內停車場封閉，深夜迎初詣'),
      '2027-01-01': { status: 'special', hours: '00:00–21:00', note: '06:00 歲旦祭・境內禁止停車' },
      '2027-01-02': { status: 'special', hours: '06:00–20:00', note: '境內禁止停車' },
      '2027-01-03': { status: 'special', hours: '06:00–19:00', note: '09:00 元始祭・境內禁止停車' },
      '2027-01-05': { status: 'special', hours: '松囃子祭舉行', note: '社務所時刻請核對官網' },
    }),
  },
  'kmj-aso-shrine': {
    verificationNote: '已驗證（阿蘇神社 asojinja.or.jp / 2027 初詣資訊 yukoyuko.net）：2027/01/01（金）御札所 00:00–20:00、1/2（土）與 1/3（日）08:30–20:00；12/31 23:00 起實施周邊交通管制',
    highlightTag: '肥後國一之宮・1/1 00:00 開放授與與甘酒招待',
    schedule: mkVerified(UV('常日授與所時刻請核對官網（境內自由參拜）'), {
      '2026-12-31': { status: 'special', hours: '23:00 起周邊交管', note: '實施單行道與臨時停車管制' },
      '2027-01-01': { status: 'special', hours: '00:00–20:00', note: '御札所開放・09:00–15:00 甘酒招待' },
      '2027-01-02': { status: 'special', hours: '08:30–20:00', note: '御札所開放・09:00–15:00 甘酒招待' },
      '2027-01-03': { status: 'special', hours: '08:30–20:00', note: '御札所開放・09:00–15:00 甘酒招待' },
    }),
  },
  'kmj-aso-volcano-museum': {
    verificationNote: '已驗證（阿蘇火山博物館 asomuse.jp 2026–2027 公告）：年末年始無休開館 09:00–17:00（最終入館 16:30；下次維護休館為 2027/01/13），惟冬季積雪凍結可能臨時調整',
    highlightTag: '跨年元旦無休 09:00–17:00（須留意山區雪鏈）',
    insiderTip: '阿蘇草千里冬季極易降雪結冰，自駕務必租用雪胎並於出發前查閱道路通行狀態。',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入館 16:30・天候大雪可能臨時休館' }, {}),
  },
  'kmj-cuddly-dominion': {
    verificationNote: '已驗證（阿蘇卡德利動物樂園 cuddly.co.jp）：年末年始期間暫停冬期週三公休、無休營業，冬期 10:00–16:30 並舉辦正月動物秀',
    highlightTag: '跨年元旦無休・冬期 10:00–16:30',
    schedule: mkVerified({ status: 'open', hours: '10:00–16:30', note: '冬期營業時間' }, {
      '2027-01-01': { status: 'special', hours: '10:00–16:30', note: '元旦照常開園・正月動物舞台' },
    }),
  },
  'kmj-aso-farm-land': {
    verificationNote: '已驗證（阿蘇農場樂園 asofarmland.co.jp）：全年無休營業 09:00–17:00（溫泉、住宿與各體驗設施時段略有差異，積雪時可能調整戶外項目）',
    highlightTag: '全年無休 09:00–17:00',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '溫泉與各館時段另計' }, {}),
  },
  'kmj-kurokawa-onsen': {
    verificationNote: '已驗證（黑川溫泉觀光旅館協同組合 kurokawaonsen.or.jp 2026–2027 公告）：溫泉街與旅館照常營業，同步舉辦「湯あかり 2026–2027」點燈（2026/12/19–2027/03/31 17:00–21:30）及入湯手形 40 週年紀念版',
    highlightTag: '湯あかり 2026–2027 每晚 17:00–21:30 點燈',
    insiderTip: '各旅館露天風呂與入湯手形照常營運，但溫泉街個別餐飲與雜貨店於正月期間多有臨時店休或縮時，建議於旅館預約餐食。',
    schedule: mkVerified({ status: 'special', hours: '溫泉街常態／點燈 17:00–21:30', note: '湯あかり 2026–2027 期間・部分商店正月店休' }, {}),
  },
  'kmj-nabegataki-falls': {
    verificationNote: '已驗證（熊本縣小國町官方網站 town.oguni.kumamoto.jp / ogunitown.info）：年末年始固定休園日為 12/28–1/3；1/4（月）起恢復開園 09:00–17:00（須提前於官網預約入場券）',
    highlightTag: '地雷警告：12/28–1/3 休園・1/4 重開（完全預約制）',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休園' }, {
      '2027-01-04': { status: 'special', hours: '09:00–17:00', note: '新年開園・須事前線上預約（最終入園 16:30）' },
      '2027-01-05': { status: 'special', hours: '09:00–17:00', note: '須事前線上預約（最終入園 16:30）' },
    }),
  },

  // ======================== 鹿兒島 KAGOSHIMA (17 verified) ========================
  'koj-centerrace-tenmonkan': {
    verificationNote: '已驗證（CenTerrace 天文館 centerrace.com / prtimes.jp 2026–2027 官方公告）：12/31（木）10:00–17:00（晚間 1F 廣場辦 2026→2027 跨年倒數）、1/1（金）全館休館、1/2–1/3 10:00–20:00 初売り',
    highlightTag: '12/31 17:00 閉館＋晚間跨年派對・1/1 休館・1/2 初売り',
    floorNotes: '12/31 商店 10:00–17:00、餐廳 11:00–17:00；1/2–1/3 商店 10:00–20:00、餐廳 11:00–20:00；1/4 起恢復餐廳至 23:00。',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '餐廳 11:00–23:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–17:00', note: '餐廳至 17:00・晚間 1F 廣場 2026→2027 跨年倒數' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–20:00', note: '初売り開跑・餐廳 11:00–20:00' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–20:00', note: '餐廳 11:00–20:00' },
    }),
  },
  'koj-maruya-gardens': {
    verificationNote: '已驗證（Maruya Gardens maruya-gardens.com / kagoshimaniax.com / kagocine.net 2026–2027 公告）：12/31（木）10:00–18:00、1/1（金）休館、1/2（土）09:30 提早初売り（Gardens Cinema 12/29–1/1 休館）',
    highlightTag: '1/1 休館・1/2 09:30 提早開門初売り＋獅子舞',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00' }, {
      '2026-12-31': { status: 'short', hours: '10:00–18:00', note: '含 B1F 食品樓層全館 18:00 閉館' },
      '2027-01-01': { status: 'closed', hours: '全館休館' },
      '2027-01-02': { status: 'hatsuuri', hours: '09:30–20:00', note: '提早 30 分鐘初売り・撒麻糬與獅子舞' },
    }),
  },
  'kagoshima-senganen': {
    verificationNote: '已驗證（仙巖園與鹿兒島市渡輪公告）：仙巖園全年無休 09:00–17:00（大門松 12/13–1/7、冬牡丹 12/26–1/11）；渡輪取消通宵服務，12/30–1/1 特別班表、1/2 繁忙班表。',
    highlightTag: '仙巖園跨年無休・渡輪非通宵',
    insiderTip: '仙巖園在鹿兒島市區一側，遊園不必搭船；若另往櫻島，請按渡輪當日班表留意尾班與停航公告。',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入場 16:30・櫻島渡輪非通宵；請查當日班表' }, {
      '2026-12-30': { status: 'open', hours: '09:00–17:00', note: '最終入場 16:30・' + sakurajimaFerryNote('2026-12-30') },
      '2026-12-31': { status: 'open', hours: '09:00–17:00', note: '最終入場 16:30・' + sakurajimaFerryNote('2026-12-31') },
      '2027-01-01': { status: 'special', hours: '09:00–17:00', note: '元旦無休・大門松與冬牡丹展・' + sakurajimaFerryNote('2027-01-01') },
      '2027-01-02': { status: 'open', hours: '09:00–17:00', note: '最終入場 16:30・' + sakurajimaFerryNote('2027-01-02') },
    }),
  },
  'koj-ishin-furusato': {
    verificationNote: '已驗證（鹿兒島縣觀光聯盟 kagoshima-kankou.com 2026–2027 臨時休館公告）：因館內全面整修工程，2026/11/24（火）至 2027/01/22（金）長期休館',
    highlightTag: '重大地雷：11/24–1/22 全面整修長期休館',
    insiderTip: '整個跨年與元月上旬均處於翻修閉館期，預計 2027/01/23 後才重新開放，切勿白跑。',
    schedule: mkVerified({ status: 'closed', hours: '整修長期休館', note: '2026/11/24–2027/01/22 全館封閉' }, {}),
  },
  'koj-reimeikan': {
    verificationNote: '已驗證（鹿兒島縣立黎明館 pref.kagoshima.jp / kagoshima-yokanavi.jp 2026–2027 公告）：12/31（木）至 1/2（土）休館；1/3（日）開館；1/4（月）週一常規休館',
    highlightTag: '12/31–1/2 休館・1/3 開館・1/4 週一再休館',
    schedule: mkVerified({ status: 'open', hours: '09:00–18:00', note: '最終入館 17:30（企劃展「薩摩刀」）' }, {
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'closed', hours: '年始休館' },
      '2027-01-03': { status: 'open', hours: '09:00–18:00', note: '新年開館首日' },
      '2027-01-04': { status: 'closed', hours: '週一休館日' },
    }),
  },
  'koj-city-art-museum': {
    verificationNote: '已驗證（鹿兒島市立美術館 city.kagoshima.lg.jp 2026–2027 展期公告）：12/28（月）至 1/1（金）休館；1/2（土）至 1/5（火）照常開館 09:30–18:00（含 1/4 週一開館）',
    highlightTag: '12/28–1/1 休館・1/2 起連開（含 1/4 週一開館）',
    schedule: mkVerified({ status: 'open', hours: '09:30–18:00', note: '最終入館 17:30・森林家族 40 週年展' }, {
      '2026-12-29': { status: 'closed', hours: '年末休館' },
      '2026-12-30': { status: 'closed', hours: '年末休館' },
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'open', hours: '09:30–18:00', note: '新年開館首日' },
      '2027-01-04': { status: 'open', hours: '09:30–18:00', note: '官網行事曆確認週一開館' },
    }),
  },
  'koj-aquarium-ioworld': {
    verificationNote: '已驗證（鹿兒島水族館 ioworld.jp / city.kagoshima.lg.jp 2026–2027 公告）：12 月中旬設施整備休館結束後，年末年始無休營業 09:30–18:00（最終入館 17:00）',
    highlightTag: '跨年元旦無休開館 09:30–18:00',
    schedule: mkVerified({ status: 'open', hours: '09:30–18:00', note: '最終入館 17:00' }, {
      '2027-01-01': { status: 'open', hours: '09:30–18:00', note: '元旦照常無休開館' },
    }),
  },
  'koj-hirakawa-zoo': {
    verificationNote: '已驗證（平川動物公園 hirakawazoo.jp 2026–2027 公告）：12/29（火）至 1/1（金）年末年始休園；1/2（土）起恢復開園 09:00–17:00（冬季動物公園祭至 1/31）',
    highlightTag: '12/29–1/1 休園・1/2 新年開園',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入園 16:30' }, {
      '2026-12-29': { status: 'closed', hours: '年末休園' },
      '2026-12-30': { status: 'closed', hours: '年末休園' },
      '2026-12-31': { status: 'closed', hours: '年末休園' },
      '2027-01-01': { status: 'closed', hours: '元旦休園' },
      '2027-01-02': { status: 'open', hours: '09:00–17:00', note: '新年開園首日・冬季動物公園祭' },
    }),
  },
  'koj-kirishima-jingu': {
    verificationNote: '已驗證（霧島神宮 kirishimajingu.or.jp 令和 9 年／2027 正月時間表）：境內 24 小時開放；1/1 授與所 00:00–22:00、1/2 07:30–21:00、1/3 07:30–20:00、1/4 起 08:00–18:00',
    highlightTag: '國寶本殿初詣・1/1–1/3 接駁巴士多停駛須防塞車',
    insiderTip: '1/1 至 1/3 霧島神宮周邊嚴重交通管制且接駁巴士例年停駛，建議避開日間 09:00–15:00 尖峰。',
    schedule: mkVerified({ status: 'open', hours: '授與所 08:00–18:00', note: '境內 24h 開放・祈願 08:00–17:00' }, {
      '2026-12-31': { status: 'special', hours: '終夜初詣開放', note: '大晦日深夜迎跨年參拜' },
      '2027-01-01': { status: 'special', hours: '授與所 00:00–22:00', note: '祈願 00:00–19:00・周邊交管' },
      '2027-01-02': { status: 'special', hours: '授與所 07:30–21:00', note: '祈願 08:00–18:30・周邊交管' },
      '2027-01-03': { status: 'special', hours: '授與所 07:30–20:00', note: '祈願 08:00–18:00・周邊交管' },
    }),
  },
  'koj-kirishima-open-air-museum': {
    verificationNote: '已驗證（霧島藝術之森 open-air-museum.org 2026–2027 年間行事曆）：2026/12/28（月）至 2027/01/02（土）休園；1/3（日）起恢復開園 09:00–17:00（含 1/4 週一開園）',
    highlightTag: '12/28–1/2 休園・1/3 起開園（1/4 週一照開）',
    schedule: mkVerified({ status: 'closed', hours: '年末年始休園' }, {
      '2027-01-03': { status: 'open', hours: '09:00–17:00', note: '新年開園首日（最終入園 16:30）' },
      '2027-01-04': { status: 'open', hours: '09:00–17:00', note: '依官方年間行事曆週一開園' },
      '2027-01-05': { status: 'open', hours: '09:00–17:00', note: '最終入園 16:30' },
    }),
  },
  'koj-kirishima-shinwa': {
    verificationNote: '已驗證（霧島神話之里公園 shinwanosato.jp）：年末年始無休營業 09:00–17:00（餐廳於正月期間可能採限定菜單）',
    highlightTag: '跨年元旦無休 09:00–17:00',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '餐廳正月可能採限定菜單' }, {}),
  },
  'koj-ibusuki-saraku': {
    verificationNote: '已驗證（指宿砂樂會館 ibusuki-saraku.jp / ibusuki.lg.jp 2026–2027 公告）：12/14–12/18 設備檢修結束後年末年始無休營業 08:30–21:00；2026/12/29（火）至 2027/01/03（日）適用特別期間收費',
    highlightTag: '跨年無休・12/29–1/3 適用年末年始特別收費',
    schedule: mkVerified({ status: 'open', hours: '08:30–21:00', note: '最終受付 20:00' }, {
      '2026-12-29': { status: 'special', hours: '08:30–21:00', note: '年末年始特別收費期間（視人潮提前截止）' },
      '2026-12-30': { status: 'special', hours: '08:30–21:00', note: '年末年始特別收費期間' },
      '2026-12-31': { status: 'special', hours: '08:30–21:00', note: '年末年始特別收費期間' },
      '2027-01-01': { status: 'special', hours: '08:30–21:00', note: '元旦無休・特別收費期間' },
      '2027-01-02': { status: 'special', hours: '08:30–21:00', note: '特別收費期間' },
      '2027-01-03': { status: 'special', hours: '08:30–21:00', note: '特別收費期間最終日' },
    }),
  },
  'koj-tamatebako-onsen': {
    verificationNote: '已驗證（指宿市觀光協會 ibusuki.or.jp / 鹿兒島縣觀光聯盟 kagoshima-kankou.com）：年末年始暫停週四公休、無休營業；12/31 營業至 18:00（最終受付 17:30）、1/1 清晨 06:30 開門迎初日出，年末年始採特別收費（成人 1,500 日圓）',
    highlightTag: '12/31 18:00 結束・1/1 06:30 早開迎初日出',
    schedule: mkVerified({ status: 'open', hours: '09:30–19:30', note: '最終受付 19:00（年末年始特別料金 1,500 日圓）' }, {
      '2026-12-31': { status: 'short', hours: '09:30–18:00', note: '週四特別營業・最終受付 17:30' },
      '2027-01-01': { status: 'special', hours: '06:30–19:30', note: '元旦清晨 06:30 開門迎開聞岳初日出' },
    }),
  },
  'koj-tosenkyo-somen': {
    verificationNote: '已驗證（指宿市觀光協會 ibusuki.or.jp）：年末年始無休營業；冬期通常 11:00–15:30（L.O. 15:00），1/1–1/3 正月期間提早至 10:00–15:30',
    highlightTag: '跨年元旦無休・1/1–1/3 提早至 10:00 開門',
    schedule: mkVerified({ status: 'open', hours: '11:00–15:30', note: '冬期時段（L.O. 15:00）' }, {
      '2027-01-01': { status: 'special', hours: '10:00–15:30', note: '正月提早 1 小時開門' },
      '2027-01-02': { status: 'special', hours: '10:00–15:30', note: '正月提早 1 小時開門' },
      '2027-01-03': { status: 'special', hours: '10:00–15:30', note: '正月提早 1 小時開門' },
    }),
  },
  'koj-chiran-peace-museum': {
    verificationNote: '已驗證（知覽特攻平和會館 chiran-tokkou.jp / 南九州市 minamikyushu.lg.jp）：全年無休開館 09:00–17:00（最終入館 16:30；注意鄰接之「Museum 知覽」年末年始可能有休館日）',
    highlightTag: '全年無休開館 09:00–17:00',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入館 16:30' }, {}),
  },
  'koj-chiran-samurai': {
    verificationNote: '已驗證（知覽武家屋敷庭園 chiran-bukeyashiki.com / 南九州市 minamikyushu.lg.jp）：庭園全年無休開放 09:00–17:00，12/28–1/20 展出知覽獨特門松（管理事務局窗口 12/29–1/3 休業）',
    highlightTag: '庭園全年無休 09:00–17:00（12/28–1/20 限定門松）',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '展出知覽獨特多段變化門松' }, {}),
  },
  'koj-izumi-cranes': {
    verificationNote: '已驗證（出水市公式資訊 kagoshima-izumi.lg.jp / kagoshima-kankou.com）：候鳥渡冬季（11/1 至 3 月第 2 週日）無休開館 09:00–17:00（最終受付 16:30）；1/1 元旦清晨特別提前開館賞鶴群起飛',
    highlightTag: '渡冬季無休・元旦清晨約 06:30–07:00 特別開館賞鶴',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終受付 16:30' }, {
      '2027-01-01': { status: 'special', hours: '清晨特別開館–17:00', note: '約 06:30–07:00 提前開門迎初日出與鶴群起飛' },
    }),
  },

  // ======================== 大分 OITA (26 verified) ========================
  'oit-tokiwa-beppu': {
    verificationNote: '已驗證（Tokiwa 百貨 tokiwa-dept.co.jp 2026–2027 官方公告）：12/31（木）09:30–18:00、1/1（金）全館店休、1/2（土）與 1/3（日）10:00–18:00（1/2 10:00 初売り與福袋），1/4 起恢復通常營業',
    highlightTag: '1/1 全館店休・1/2 與 1/3 10:00–18:00 初売り',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00' }, {
      '2026-12-31': { status: 'short', hours: '09:30–18:00', note: '提早開門・18:00 閉館' },
      '2027-01-01': { status: 'closed', hours: '全館店休' },
      '2027-01-02': { status: 'hatsuuri', hours: '10:00–18:00', note: '新春初売り＆福袋 10:00 開賣' },
      '2027-01-03': { status: 'hatsuuri', hours: '10:00–18:00', note: '18:00 提前閉館' },
    }),
  },
  'oit-opam-museum': {
    verificationNote: '已驗證（大分縣立美術館 OPAM opam.jp 2026–2027 官方公告）：年末年始無休開館，週日至週四 10:00–19:00、週五與週六（1/1、1/2）10:00–20:00，12/31–1/3 舉辦年末年始特別工作坊',
    highlightTag: '跨年元旦無休（1/1 與 1/2 週五六延長至 20:00）',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00', note: '最終入場 18:30' }, {
      '2026-12-31': { status: 'special', hours: '10:00–19:00', note: '年末年始特別工作坊首日' },
      '2027-01-01': { status: 'special', hours: '10:00–20:00', note: '元旦無休・週五夜間開館（最終入場 19:30）' },
      '2027-01-02': { status: 'special', hours: '10:00–20:00', note: '週六夜間開館・特別工作坊' },
      '2027-01-03': { status: 'special', hours: '10:00–19:00', note: '年末年始特別工作坊最終日' },
    }),
  },
  'oit-city-art-museum': {
    verificationNote: '已驗證（大分市公式資訊 city.oita.oita.jp / i-oita.net 2026–2027 公告）：因館內整修，2026/11/16 起停辦常設展、12/21 起停辦特別展至 2027 年 4 月，且 12/28（月）至 1/4（月）全館年末年始休館',
    highlightTag: '地雷警告：館內整修休展至 2027 年 4 月（12/28–1/4 全館閉鎖）',
    insiderTip: '2026–2027 跨年期間所有展覽室均已暫停開放，大分市區看展請改訪無休的大分縣立美術館 OPAM。',
    schedule: mkVerified({ status: 'closed', hours: '整修與年末年始休館', note: '展覽室整修至 2027 年 4 月' }, {}),
  },
  'oit-oita-fragrance-museum': {
    verificationNote: '已驗證（大分香之博物館 oita-kaori.jp 2026–2027 官方公告）：12/31（木）至 1/3（日）全館休館；1/4（月）10:00 起恢復開館並舉辦先到贈禮（併設咖啡廳 12/31–1/5 休業）',
    highlightTag: '12/31–1/3 全館休館・1/4 重開（咖啡廳休至 1/5）',
    schedule: mkVerified({ status: 'open', hours: '10:00–18:00', note: '最終受付 17:30・調香體驗須預約' }, {
      '2026-12-31': { status: 'closed', hours: '年末休館' },
      '2027-01-01': { status: 'closed', hours: '元旦休館' },
      '2027-01-02': { status: 'closed', hours: '年始休館' },
      '2027-01-03': { status: 'closed', hours: '年始休館' },
      '2027-01-04': { status: 'special', hours: '10:00–18:00', note: '新年開館先到贈禮（咖啡廳休至 1/5）' },
      '2027-01-05': { status: 'open', hours: '10:00–18:00', note: '咖啡廳休業最終日' },
    }),
  },
  'oit-umitamago': {
    verificationNote: '已驗證（大分海洋宮殿水族館「海之卵」umitamago.jp 2026–2027 冬假公告）：年末年始無休開館（冬期 09:00–17:00），12/24–1/11 舉辦獅子舞潛水秀、後場見學團與 2027 正月限定魚朱印',
    highlightTag: '跨年元旦無休・獅子舞潛水秀＆2027 限定魚朱印',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '冬期時段・最終入館 16:30' }, {
      '2027-01-01': { status: 'special', hours: '09:00–17:00', note: '元旦無休・2027 正月限定魚朱印 7 款' },
    }),
  },
  'oit-takasakiyama': {
    verificationNote: '已驗證（高崎山自然動物園 takasakiyama.jp / oishiimati-oita.jp 2026–2027 公告）：年末年始無休開園 09:00–17:00（最終入園 16:30）；2027/01/01（金）至 01/03（日）每日 14:00 舉辦猴子命名權猜拳大會',
    highlightTag: '跨年無休・1/1–1/3 14:00 猴子命名權猜拳大會',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入園 16:30' }, {
      '2027-01-01': { status: 'special', hours: '09:00–17:00', note: '14:00 新春猴子命名權猜拳大會' },
      '2027-01-02': { status: 'special', hours: '09:00–17:00', note: '14:00 新春猴子命名權猜拳大會' },
      '2027-01-03': { status: 'special', hours: '09:00–17:00', note: '14:00 新春猴子命名權猜拳大會' },
    }),
  },
  'oit-beppu-ropeway': {
    verificationNote: '已驗證（別府空中纜車 beppu-ropeway.co.jp 2026–2027 官方公告）：冬期通常 09:00 起運行（上行末班 16:30、下行末班 17:00）；2027/01/01（金）實施「元旦初日出運行」清晨 05:00 開跑',
    highlightTag: '1/1 清晨 05:00 初日出特別運行（前千名贈干支土鈴）',
    insiderTip: '元旦山頂預計 07:17 日出且極度嚴寒，前 1,000 名搭乘者贈送干支土鈴與暖暖包，請務必著防風羽絨與防滑鞋。',
    schedule: mkVerified({ status: 'open', hours: '09:00–16:30', note: '上行末班 16:30・下行末班 17:00' }, {
      '2027-01-01': { status: 'special', hours: '05:00–16:30', note: '元旦初日出早朝運行・前 1,000 名贈干支土鈴' },
    }),
  },
  'oit-beppu-tower': {
    verificationNote: '已驗證（別府塔 bepputower.co.jp / 別府市觀光協會 beppu-tourism.com）：年末年始無休營業 09:30–21:30（最終入館 21:00），期間實施特別點燈',
    highlightTag: '跨年元旦無休 09:30–21:30',
    schedule: mkVerified({ status: 'open', hours: '09:30–21:30', note: '最終入館 21:00' }, {}),
  },
  'oit-takegawara-onsen': {
    verificationNote: '已驗證（別府市公式資訊 city.beppu.oita.jp 2026–2027 市營溫泉公告）：12/16 大掃除後，12/29–1/3 全期間通常營業（普通浴 06:30–22:30、砂湯 08:00–22:30），1/1–1/3 舉辦別府傳統「文旦湯（ざぼん湯）」',
    highlightTag: '跨年無休・1/1–1/3 期間限定「文旦湯」',
    schedule: mkVerified({ status: 'open', hours: '06:30–22:30', note: '砂湯 08:00–22:30（最終受付 21:30）' }, {
      '2027-01-01': { status: 'special', hours: '06:30–22:30', note: '正月限定「文旦湯（ざぼん湯）」' },
      '2027-01-02': { status: 'special', hours: '06:30–22:30', note: '正月限定「文旦湯（ざぼん湯）」' },
      '2027-01-03': { status: 'special', hours: '06:30–22:30', note: '正月限定「文旦湯（ざぼん湯）」' },
    }),
  },
  'oit-hyotan-onsen': {
    verificationNote: '已驗證（葫蘆溫泉 hyotan-onsen.com / prtimes.jp）：年末年始無休營業 09:00–隔日 01:00（最終受付 24:00；旺季期間家族風呂可能暫停事前預約）',
    highlightTag: '跨年元旦無休・深夜營業至隔日 01:00',
    schedule: mkVerified({ status: 'open', hours: '09:00–隔日 01:00', note: '最終受付 24:00・家族風呂旺季預約另計' }, {}),
  },
  'oit-jigokumushi-kannawa': {
    verificationNote: '已驗證（地獄蒸工坊鐵輪 jigokumushi.com / 別府市 city.beppu.oita.jp）：年末年始無休營業 10:00–19:00（最後點單 18:00；尖峰期可能視人潮提前截止受理）',
    highlightTag: '跨年元旦無休 10:00–19:00（尖峰建議早到）',
    schedule: mkVerified({ status: 'open', hours: '10:00–19:00', note: 'L.O. 18:00・尖峰可能提前截止受付' }, {}),
  },
  'oit-myoban-yunohana': {
    verificationNote: '已驗證（明礬溫泉湯之里 yuno-hana.jp / beppu-tourism.com）：全年無休營業（大露天岩風呂與內湯 10:00–20:00 最終受付 19:00、賣店 09:00–18:00）',
    highlightTag: '全年無休・大露天溫泉 10:00–20:00',
    schedule: mkVerified({ status: 'open', hours: '10:00–20:00', note: '溫泉最終受付 19:00・賣店 09:00–18:00' }, {}),
  },
  'oit-okamotoya-pudding': {
    verificationNote: '已驗證（岡本屋賣店 jigoku-prin.com）：年末年始無休營業 08:30–18:30（餐點 L.O. 17:30、內用至 18:00，冬季尖峰可能提早售罄）',
    highlightTag: '跨年元旦無休 08:30–18:30',
    schedule: mkVerified({ status: 'open', hours: '08:30–18:30', note: '餐點 L.O. 17:30・內用至 18:00' }, {}),
  },
  'oit-suginoi-tanayu': {
    verificationNote: '已驗證（別府溫泉杉乃井飯店 suginoi.orixhotelsandresorts.com 2026–2027 公告）：棚湯（09:00–23:00）與 Aqua Garden（11:00–22:00）年末年始無休；2026/12/28（月）至 2027/01/03（日）適用特別日歸費（成人 3,200 日圓）',
    highlightTag: '跨年無休・12/28–1/3 日歸溫泉採特別收費 3,200 日圓',
    schedule: mkVerified({ status: 'open', hours: '09:00–23:00', note: '棚湯最終入場 22:00・Aqua Garden 11:00–22:00' }, {
      '2026-12-29': { status: 'special', hours: '09:00–23:00', note: '特別日歸費：成人 3,200／兒童 2,300 日圓' },
      '2026-12-30': { status: 'special', hours: '09:00–23:00', note: '特別日歸費：成人 3,200 日圓' },
      '2026-12-31': { status: 'special', hours: '09:00–23:00', note: '特別日歸費：成人 3,200 日圓' },
      '2027-01-01': { status: 'special', hours: '09:00–23:00', note: '元旦無休・特別日歸費 3,200 日圓' },
      '2027-01-02': { status: 'special', hours: '09:00–23:00', note: '特別日歸費 3,200 日圓' },
      '2027-01-03': { status: 'special', hours: '09:00–23:00', note: '特別日歸費最終日' },
    }),
  },
  'oit-kijima-kogen': {
    verificationNote: '已驗證（城島高原遊樂園 kijimakogen-park.jp 2026–2027 冬季公告）：冬季 10:00–17:00，戶外滑冰場 2026/11/28–2027/02/23 開放、1/1–1/3 舉辦新春活動（高原遇積雪凍結可能臨時變更，當日須查官網）',
    highlightTag: '冬季戶外滑冰場開放・1/1–1/3 新春活動（視雪況調整）',
    schedule: mkVerified({ status: 'open', hours: '10:00–17:00', note: '戶外滑冰場開放中・當日請確認雪況' }, {
      '2027-01-01': { status: 'special', hours: '10:00–17:00', note: '元旦新春贈禮活動（天候積雪另計）' },
      '2027-01-02': { status: 'special', hours: '10:00–17:00', note: '新春活動期間' },
      '2027-01-03': { status: 'special', hours: '10:00–17:00', note: '新春活動期間' },
    }),
  },
  'oit-yufuin-showakan': {
    verificationNote: '已驗證（由布院溫泉觀光協會 yufuin.gr.jp 2026–2027 公告）：12/31（木）縮短營業 09:00–17:00、2027/01/01（金）全館休業、1/2（土）起恢復營業',
    highlightTag: '12/31 至 17:00・1/1 全館休業・1/2 重開',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:30' }, {
      '2026-12-31': { status: 'short', hours: '09:00–17:00', note: '大晦日縮短營業' },
      '2027-01-01': { status: 'closed', hours: '元旦全館休業' },
      '2027-01-02': { status: 'open', hours: '09:00–17:00', note: '新年恢復營業（17:00／17:30 視現場）' },
    }),
  },
  'oit-kokonoe-yume-bridge': {
    verificationNote: '已驗證（九重夢大吊橋 yumeooturihashi.com）：年末年始無休營業，11 月至 6 月為 08:30–17:00（售票至 16:30，遇大雪強風可能臨時限制登橋）',
    highlightTag: '跨年元旦無休 08:30–17:00（大雪強風時可能管制）',
    schedule: mkVerified({ status: 'open', hours: '08:30–17:00', note: '售票至 16:30・強風大雪可能臨時管制' }, {}),
  },
  'oit-kuju-ski-resort': {
    officialUrl: 'https://www.kujyuski.co.jp/media-contents/165',
    verificationNote: '12/26官方公告：12/29–31 08:30–17:30；1/1–3 08:30–20:00（夜滑）、假日費率；1/4–5不在公告內。12/27普通輪胎不能通行，須冬胎或金屬防滑鏈；出發前複核路況與雪況。',
    highlightTag: '12/29–31 08:30–17:30・1/1–3 夜滑至 20:00',
    schedule: mkVerified(UV('1/4–5未在公告內，查最新營業與路況'), {
      '2026-12-29': { status: 'open', hours: '08:30–17:30', note: '假日費率' },
      '2026-12-30': { status: 'open', hours: '08:30–17:30', note: '假日費率' },
      '2026-12-31': { status: 'open', hours: '08:30–17:30', note: '假日費率' },
      '2027-01-01': { status: 'special', hours: '08:30–20:00', note: '夜滑・假日費率' },
      '2027-01-02': { status: 'special', hours: '08:30–20:00', note: '夜滑・假日費率' },
      '2027-01-03': { status: 'special', hours: '08:30–20:00', note: '夜滑・假日費率' },
    }),
  },
  'oit-kuju-flower-park': {
    verificationNote: '已驗證（大分縣公式觀光 visit-oita.jp / hanakoen.com）：每年 12/01 至隔年 2 月底為冬季全面休園期，2026–2027 跨年期間全園關閉無法入園賞花',
    highlightTag: '地雷警告：12/01–2 月底冬季全面休園',
    insiderTip: '冬季全園休園無花可賞，切勿排入跨年行程，同區域可考慮九重夢大吊橋；九重滑雪場須先查實際營業與雪況。',
    schedule: mkVerified({ status: 'closed', hours: '冬季全面休園', note: '每年 12/01 至 2 月底休園' }, {}),
  },
  'oit-african-safari': {
    verificationNote: '已驗證（九州自然動物公園 africansafari.co.jp 2026–2027 公告）：全年無休；冬期通常受付 08:50–15:30（閉園 16:00），2027/01/01（金）至 01/03（日）提早至 08:20 開始受付',
    highlightTag: '1/1–1/3 提早 30 分鐘於 08:20 開始受付（叢林巴士現場先到制）',
    insiderTip: '元旦三日人潮極多且叢林巴士採當日現場排隊購票，建議 08:00 前抵達停車場搶首批場次。',
    schedule: mkVerified({ status: 'open', hours: '08:50–16:00', note: '受付至 15:30・野生動物區最終入園 15:00' }, {
      '2027-01-01': { status: 'special', hours: '08:20–16:00', note: '正月提早 30 分鐘受付・叢林巴士先到制' },
      '2027-01-02': { status: 'special', hours: '08:20–16:00', note: '正月提早 30 分鐘受付' },
      '2027-01-03': { status: 'special', hours: '08:20–16:00', note: '正月提早 30 分鐘受付' },
    }),
  },
  'oita-usa-jingu': {
    verificationNote: '已驗證（宇佐神宮 usajinguu.com 令和 9 年／2027 初詣官方公告）：令和 8 年 12/31（木）23:00 至令和 9 年 1/4（月）17:00 交通管制且境內單軌車停駛；上宮 1/1 00:00–20:00、1/2–1/3 06:00–20:00、1/4 起 06:00–18:00',
    highlightTag: '12/31–1/4 單軌車全面停駛＋周邊交管＆境內單向通行',
    insiderTip: '行動不便或攜長輩參拜須特別留意：12/31 至 1/4 前往本殿的單軌車（Monorail）全面停駛，須步行石階並遵守單向動線。',
    schedule: mkVerified({ status: 'open', hours: '上宮 06:00–18:00', note: '祈願受付 08:30–17:30' }, {
      '2026-12-31': { status: 'special', hours: '23:00 起交通管制', note: '單軌車停駛・深夜迎終夜初詣' },
      '2027-01-01': { status: 'special', hours: '上宮 00:00–20:00', note: '祈願 00:00–18:00・單軌車停駛＆單向通行' },
      '2027-01-02': { status: 'special', hours: '上宮 06:00–20:00', note: '祈願 07:30–18:00・單軌車停駛＆交管' },
      '2027-01-03': { status: 'special', hours: '上宮 06:00–20:00', note: '祈願 07:30–18:00・單軌車停駛＆交管' },
      '2027-01-04': { status: 'special', hours: '上宮 06:00–18:00', note: '交管至 17:00・單軌車當日仍停駛' },
    }),
  },
  'oit-usuki-stone-buddhas': {
    verificationNote: '已驗證（臼杵市公式資訊 city.usuki.oita.jp / sekibutsu.com）：國寶臼杵石佛全年無休開放 09:00–17:00（最終入場 16:30）',
    highlightTag: '國寶石佛全年無休 09:00–17:00',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入場 16:30' }, {}),
  },
  'oit-oka-castle': {
    verificationNote: '已驗證（岡城跡官方 okajou.jp / 竹田市觀光協會 taketa.guide）：12/31（木）至 1/3（日）為官方休城日禁止入城，1/4（月）起恢復開城 09:00–17:00',
    highlightTag: '地雷警告：12/31–1/3 休城禁止入城・1/4 重開',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00' }, {
      '2026-12-29': UV('部分觀光導覽標註 12/29–30 亦休城，請核對官網'),
      '2026-12-30': UV('部分觀光導覽標註 12/29–30 亦休城，請核對官網'),
      '2026-12-31': { status: 'closed', hours: '年末休城日' },
      '2027-01-01': { status: 'closed', hours: '元旦休城日' },
      '2027-01-02': { status: 'closed', hours: '年始休城日' },
      '2027-01-03': { status: 'closed', hours: '年始休城日' },
      '2027-01-04': { status: 'open', hours: '09:00–17:00', note: '新年恢復開城' },
    }),
  },
  'oit-nakatsu-castle': {
    verificationNote: '已驗證（中津城 nakatsujyo.jp 2026–2027 官方公告）：12/31（木）通常營業 09:00–17:00；2027/01/01（金）天守閣休館（庭園配合奧平神社初詣免費開放）；1/2（土）起恢復通常開館',
    highlightTag: '1/1 天守閣休館（庭園免費開放）・1/2 恢復登城',
    schedule: mkVerified({ status: 'open', hours: '09:00–17:00', note: '最終入館 16:30' }, {
      '2027-01-01': { status: 'special', hours: '天守休館／庭園免費開', note: '天守閣不可登城・庭園免費開放初詣' },
      '2027-01-02': { status: 'open', hours: '09:00–17:00', note: '天守閣恢復開館' },
    }),
  },
  'oit-fukiji-temple': {
    verificationNote: '已驗證（豐後高田市公式資訊 city.bungotakada.oita.jp）：國寶富貴寺全年無休開放 08:30–16:30（為保護壁畫，雨天時大堂內部暫停參觀）',
    highlightTag: '全年無休 08:30–16:30（雨天大堂內部暫停參觀）',
    schedule: mkVerified({ status: 'open', hours: '08:30–16:30', note: '雨天大堂內部不開放參觀' }, {}),
  },
  'oit-yusuhara-hachimangu': {
    verificationNote: '已驗證（柞原八幡宮 oita-yusuhara.com / 大分市 city.oita.oita.jp）：境內終日開放參拜，1/1 歲旦祭與奉納神樂、1/2 奉納太鼓，1/1–1/3 寶物殿特別開放自由拜觀',
    highlightTag: '1/1–1/3 寶物殿特別自由拜觀＋奉納神樂與太鼓',
    schedule: mkVerified({ status: 'open', hours: '境內終日開放' }, {
      '2027-01-01': { status: 'special', hours: '境內終日開放', note: '歲旦祭・奉納神樂・寶物殿特別自由拜觀' },
      '2027-01-02': { status: 'special', hours: '境內終日開放', note: '奉納太鼓・寶物殿特別自由拜觀' },
      '2027-01-03': { status: 'special', hours: '境內終日開放', note: '寶物殿特別自由拜觀最終日' },
    }),
  },
}
