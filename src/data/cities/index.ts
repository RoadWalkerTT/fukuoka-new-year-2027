import { extraHolidayAdvisories } from '../holidayRefreshDec27'
import type { CityConfig, CityId, DateKey, DaySchedule, Venue } from '../../types/almanac'
import { FUKUOKA_CITY } from './fukuoka'
import { NAGOYA_CITY, OKINAWA_CITY, OSAKA_CITY, SAPPORO_CITY, TOKYO_CITY } from './majorHubs'
import {
  HIROSHIMA_CITY,
  KAGOSHIMA_CITY,
  KOMATSU_CITY,
  KUMAMOTO_CITY,
  OITA_CITY,
  SENDAI_CITY,
  TAKAMATSU_CITY,
} from './regionalHubs'

import { FUKUOKA_EXTRA_VENUES } from './extra/fukuokaExtra'
import { HIROSHIMA_EXTRA_VENUES } from './extra/hiroshimaExtra'
import { KAGOSHIMA_EXTRA_VENUES } from './extra/kagoshimaExtra'
import { KOMATSU_EXTRA_VENUES } from './extra/komatsuExtra'
import { KUMAMOTO_EXTRA_VENUES } from './extra/kumamotoExtra'
import { NAGOYA_EXTRA_VENUES } from './extra/nagoyaExtra'
import { OITA_EXTRA_VENUES } from './extra/oitaExtra'
import { OKINAWA_EXTRA_VENUES } from './extra/okinawaExtra'
import { OSAKA_EXTRA_VENUES } from './extra/osakaExtra'
import { SAPPORO_EXTRA_VENUES } from './extra/sapporoExtra'
import { SENDAI_EXTRA_VENUES } from './extra/sendaiExtra'
import { TAKAMATSU_EXTRA_VENUES } from './extra/takamatsuExtra'
import { TOKYO_EXTRA_VENUES } from './extra/tokyoExtra'
import { unverifiedSchedule, VERIFIED_2026_REGISTRY } from '../verified2026Registry'

/**
 * Strict 2026–2027 verification gate:
 * - If venue ID exists in VERIFIED_2026_REGISTRY -> apply exact 2026–2027 verified schedule & notes.
 * - Otherwise -> strip ALL unverified/past-year/weekday schedules and mark every date as "未能驗證".
 */
function enforceStrictVerification(venue: Venue): Venue {
  const verified = VERIFIED_2026_REGISTRY[venue.id]
  if (verified) {
    return {
      ...venue,
      verificationLevel: 'verified',
      verificationNote: verified.verificationNote,
      highlightTag: verified.highlightTag ?? venue.highlightTag,
      floorNotes: verified.floorNotes ?? venue.floorNotes,
      insiderTip: verified.insiderTip ?? venue.insiderTip,
      officialUrl: verified.officialUrl ?? venue.officialUrl,
      schedule: verified.schedule,
    }
  }

  return {
    ...venue,
    verificationLevel: 'unverified',
    verificationNote:
      '未能驗證：尚未查獲 2026–2027 年末年始官方或公開確認時刻，不採用往年或平日資料推估，請點選官網查證。',
    highlightTag: '2026–2027 元旦前後時刻未能驗證',
    floorNotes:
      '尚未取得本場館 2026–2027 年末年始特別營業時間或休館公告，請直接前往官方網站確認最新安排。',
    insiderTip:
      '元旦前後日本各設施常設臨時休館或縮短營業，本據點目前尚未完成 2026–2027 官方公告驗證，出發前請務必透過下方「官網」連結查核。',
    schedule: unverifiedSchedule(),
  }
}

type AuditCorrection = {
  url: string
  summary: string
  base?: DaySchedule
  dates?: Partial<Record<DateKey, DaySchedule>>
}

// Venue-level corrections backed by operator calendars, notices or access rules.
// Keep other schedule cells intact; current advisories do not predict future closures.
const AUDIT_CORRECTIONS: Record<string, AuditCorrection> = {
  'tyo-donki-shibuya': {
    url: 'https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=442',
    summary: '分店官頁通常24小時營業；未查獲本年度假日專表，不保證節日每個服務櫃檯都開。澀谷跨年倒數取消並有交通管制。',
  },
  'tyo-donki-shinjuku': {
    url: 'https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=29',
    summary: '分店官頁通常24小時營業；未查獲本年度假日專表，不保證節日每個服務櫃檯都開。',
  },
  'tyo-takeshita-street': {
    url: 'https://www.takeshita-street.com/news.html',
    summary: '商店街活動12/19–1/11；各商戶營業時間不同，沒有全街統一年末年始時刻。請核對個別店舖。',
  },
  'tyo-ameyoko': {
    url: 'https://t-navi.city.taito.lg.jp/spot/1033',
    summary: '阿美橫町沒有全街統一年末年始時刻；各店另查，Ameyoko Plaza一般10:00–20:00不代表全街。',
  },
  'tyo-akiba-radio-kaikan': {
    url: 'https://akihabara-radiokaikan.co.jp/30730/',
    summary: '會館各店時刻不同：4F AmiAmi 1/1–3 10:00–20:00，7F DOLK 12/30–1/1休、1/2 12:00–18:00；9F Card Labo 1/1 10:00–18:00。其他店及全館統一時刻未確認。',
  },
  'fuk-donki-nakasu': {
    url: 'https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=278',
    summary: '分店官方通常24小時營業；尚未查獲2026–2027特別營業公告，節日出發前核對分店。',
  },
  'fuk-donki-tenjin': {
    url: 'https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=461',
    summary: '分店官方通常24小時營業；尚未查獲2026–2027特別營業公告，節日出發前核對分店。',
  },
  'fuk-itoshima-futamigaura': {
    url: 'https://kanko-itoshima.jp/spot/sakuraihutamigaura/',
    summary: '戶外海岸無統一營業時間，餐廳及停車場另查；12/30–1/3 糸島サンセットライン及西の浦線快速全部停駛，普通班特別時刻表另查。',
  },
  'fuk-kawabata-shotengai': {
    url: 'https://hakata.or.jp/news/70761/',
    summary: '商店街協會事務所12/26–1/3休，不是各店集體休業；各店假日營業時間未確認。',
  },
  'fuk-jotenji-temple': {
    url: 'https://yokanavi.com/features/120388',
    summary: '庭園一般不向公眾開放，特殊公開活動除外；2026–2027初詣開門未確認。',
  },
  'fuk-atago-shrine': {
    url: 'https://gofukuoka.jp/zh-tw/events/detail/258e309f-4b99-401f-8a2e-a471cae0c897',
    summary: '市官方觀光確認1/1 03:00祭典；非全天開門或授與所時段證明，參拜時刻未確認。',
  },
  'fuk-miyajidake-shrine': {
    url: 'https://www.miyajidake.or.jp/news/topics/%E5%88%9D%E8%A9%A3%E4%BA%A4%E9%80%9A%E8%A6%8F%E5%88%B6%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B-2',
    summary: '交通管制已公布；參拜時間未確認。1/1–3 10:00–16:00 JR福間站↔消防會館免費送迎；1/4 08:30–19:00 西鐵1-1改道不停宮地嶽神社前，改消防會館前下車。',
  },
  'fuk-shikaumi-shrine': {
    url: 'https://www.city.fukuoka.lg.jp/kowan/kyakusen/shisei/oshirase.html',
    summary: '參拜時間尚未確認；市營渡船志賀島航路12/31–1/3特別班表，返博多末班19:50，天氣或影響航班。',
  },
  'fuk-nokonoshima-island': {
    url: 'https://www.city.fukuoka.lg.jp/kowan/kyakusen/shisei/oshirase.html',
    summary: '公園正月特殊時段尚未確認；12/7起園內烏冬店停業，部分菜式轉其他餐廳。能古島往姪浜1/1–3市營渡船特別班表：1/1–2末班20:45、1/3末班21:45；公園本身時段另查。',
  },

  "oit-amu-plaza-oita": {
    "url": "https://www.jroitacity.jp/newsevent/detail/index261208.html",
    "summary": "AMU 主館 1/1 休館；附近市場、交通設施另計。",
    "dates": {
      "2027-01-01": {
        "status": "closed",
        "hours": "元旦休館"
      }
    }
  },
  "tak-chichu-art-museum": {
    "url": "https://benesse-artsite.jp/news/20261222-3703.html",
    "summary": "1/1、1/4 休館；12/31 15:00 關（14:00 最後入館）。截至 12/23 網上新票暫停，開館日 10:00 起現場售票，額滿即止；已購票 QR 仍有效，復原後按官網預約。",
    "dates": {
      "2027-01-01": { "status": "closed", "hours": "元旦休館" }
    }
  },
  "tak-art-house-project": {
    "url": "https://benesse-artsite.jp/news/20261222-3703.html",
    "summary": "各屋 1/1、1/4 休；12/29–31、1/5 きんざ休，1/2–3 截至 12/21 公告已售罄。南寺網上新票暫停期間開館日 09:30 起於本村 Lounge & Archive 即日售票，額滿即止；其他各屋按官曆。",
    "dates": {
      "2027-01-01": { "status": "closed", "hours": "元旦各屋休館" }
    }
  },
  "tak-teshima-art-museum": {
    "url": "https://benesse-artsite.jp/news/20261222-3703.html",
    "summary": "12/29–1/1、1/5 休館；1/2–4 開館。網上新票暫停期間開館日 10:00 起現場售票，額滿即止。12/29–1/3 町營巴士終日停駛，部分單車租借休業，先確認島內交通。",
    "dates": {
      "2027-01-01": { "status": "closed", "hours": "元旦休館" }
    }
  },
  "ngo-ghibli-park": {
    "url": "https://ghibli-park.jp/calendar/",
    "summary": "官曆列 12/28–1/3 及 1/5 休園；1/4 10:00–17:00，須事前預約。",
    "dates": {
      "2027-01-05": {
        "status": "closed",
        "hours": "休園"
      }
    }
  },
  "ngo-city-art-museum": {
    "url": "https://art-museum.city.nagoya.jp/guide/calendar/",
    "summary": "官方館曆 12/29–1/2 及 1/4 休館；1/3 開館。",
    "dates": {
      "2027-01-04": {
        "status": "closed",
        "hours": "週一休館"
      }
    }
  },
  "kmj-zoo-botanical": {
    "url": "https://www.ezooko.jp/one_html3/pub/default.aspx?c_id=6",
    "summary": "1/4 按週一例休，未見特別開園公告。海獅館附近部分園路另受工程影響。",
    "dates": {
      "2027-01-04": {
        "status": "closed",
        "hours": "週一例休",
        "note": "未見當日特別開園公告"
      }
    }
  },
  "koj-city-art-museum": {
    "url": "https://www.city.kagoshima.lg.jp/artmuseum/about.html",
    "summary": "1/4 按週一例休，未見特別開館公告。",
    "dates": {
      "2027-01-04": {
        "status": "closed",
        "hours": "週一例休"
      }
    }
  },
  "koj-kirishima-open-air-museum": {
    "url": "https://open-air-museum.org/news/news-44468",
    "summary": "當期展覽官頁列週一休，1/4 未見特別開館公告。",
    "dates": {
      "2027-01-04": {
        "status": "closed",
        "hours": "週一例休"
      }
    }
  },
  "oit-myoban-yunohana": {
    "url": "https://yuno-hana.jp/top_news/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E3%81%AE%E5%96%B6%E6%A5%AD%E6%99%82%E9%96%93%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-2/",
    "summary": "12/31 露天及包場 16:00 結束，1/1 17:00 結束；1/2 起恢復通常營業。",
    "dates": {
      "2026-12-31": {
        "status": "short",
        "hours": "露天／包場 10:00–16:00",
        "note": "15:00 截止；小屋及商店 09:00–16:00"
      },
      "2027-01-01": {
        "status": "short",
        "hours": "露天／包場 10:00–17:00",
        "note": "16:00 截止；小屋及商店 10:00–17:00"
      }
    }
  },
  "kmq-korinbo-tokyu": {
    "url": "https://www.korinbo-tokyu-square.com/?cd=008715&scd=000253",
    "summary": "香林坊東急 Square 已於 2025/2/28 終止營業。此紀錄不代表後繼店家。",
    "base": {
      "status": "closed",
      "hours": "已終止營業"
    }
  },
  "kmj-aso-nakadake-crater": {
    "url": "https://aso-volcano.jp/info/index.cgi",
    "summary": "截至 12/27：中岳第一火口約 1 公里範圍管制（警戒 2 級）。並非整個阿蘇封閉；跨年出發前再查。",
    "base": {
      "status": "unverified",
      "hours": "跨年通行未確認",
      "accessWarning": "截至 2026/12/27，噴火警戒 2 級：中岳第一火口約 1 公里範圍禁止進入。只限火口周邊；跨年出發前再查。"
    }
  },
  "oit-kuju-ski-resort": {
    "url": "https://www.kujyuski.co.jp/media-contents/165",
    "summary": "12/26官方公告：12/29–31 08:30–17:30；1/1–3 08:30–20:00（夜滑），假日費率；1/4–5不在公告內。12/27道路普通輪胎不能通行，須冬胎或金屬防滑鏈（當日路況，出發前再確認）。",
    "base": { "status": "unverified", "hours": "1/4–5 未在公告內", "note": "先核對最新營業、雪道、纜車與道路。" },
    "dates": {
      "2026-12-29": { "status": "open", "hours": "08:30–17:30", "note": "假日費率；雪況另查" },
      "2026-12-30": { "status": "open", "hours": "08:30–17:30", "note": "假日費率；雪況另查" },
      "2026-12-31": { "status": "open", "hours": "08:30–17:30", "note": "假日費率；雪況另查" },
      "2027-01-01": { "status": "special", "hours": "08:30–20:00", "note": "夜滑・假日費率" },
      "2027-01-02": { "status": "special", "hours": "08:30–20:00", "note": "夜滑・假日費率" },
      "2027-01-03": { "status": "special", "hours": "08:30–20:00", "note": "夜滑・假日費率" }
    }
  },
  "oit-yabakei-aonodomon": {
    "url": "https://www.city-nakatsu.jp/doc/2026090700024",
    "summary": "中津市公告：青之洞門路段繼續禁止車輛通行；行人可通行。出發前再查。",
    "base": {
      "status": "unverified",
      "hours": "車輛禁行；行人可通行"
    }
  },
  "kmj-aeon-mall-kumamoto": {
    "url": "https://kumamoto.aeonmall.jp/",
    "summary": "營運方目前公布暫停營業（嘉島湯元水春除外），重開日待公布。跨年不應視為已確定開放。",
    "base": {
      "status": "unverified",
      "hours": "暫停營業；重開日未定"
    }
  },
  "koj-chiringashima": {
    "url": "https://www.ibusuki.or.jp/tourism/view/chiringashima/",
    "summary": "跨年不在沙洲步行渡島季節；海岸觀景不受此說法影響。",
    "base": {
      "status": "closed",
      "hours": "非沙洲步行渡島季節"
    }
  },
  "oka-sefa-utaki": {
    "url": "https://sefa.okinawa/news/topics/713/",
    "summary": "工程預定至 1/5：御門口之後禁止進入。場外可到達不等於核心拝所開放；出發前查公告。",
    "base": {
      "status": "special",
      "hours": "御門口後禁止進入",
      "accessWarning": "工程預定至 2027/1/5（含當日），御門口之後禁止進入。出發前再查有否延長。"
    }
  },
  "kumamoto-kato-shrine": {
    "url": "https://www.kato-jinja.or.jp/%e4%bb%a4%e5%92%8c9%e5%b9%b4-%e5%88%9d%e8%a9%a3%e3%81%ae%e3%81%94%e6%a1%88%e5%86%85/",
    "summary": "初詣車輛管制：12/31 21:00 至 1/3 21:00，神社至監物台樹木園、埋門下禁車。1/4 起車輛只可由京町方向進入；參拜時間另查。",
    "dates": {
      "2026-12-31": {
        "status": "unverified",
        "hours": "參拜時間待確認",
        "note": "21:00 起車輛管制"
      },
      "2027-01-01": {
        "status": "unverified",
        "hours": "參拜時間待確認",
        "note": "初詣車輛管制"
      },
      "2027-01-02": {
        "status": "unverified",
        "hours": "參拜時間待確認",
        "note": "初詣車輛管制"
      },
      "2027-01-03": {
        "status": "unverified",
        "hours": "參拜時間待確認",
        "note": "車輛管制至 21:00"
      },
      "2027-01-04": {
        "status": "unverified",
        "hours": "參拜時間待確認",
        "note": "車輛只可從京町方向進入"
      },
      "2027-01-05": {
        "status": "unverified",
        "hours": "參拜時間待確認",
        "note": "車輛只可從京町方向進入"
      }
    }
  },
  "koj-ogawa-falls": {
    "url": "https://minamiosumi-tourism.com/guide/ogawa-no-taki/",
    "summary": "町規則 08:30–17:00。1/4–5 周邊道路及步道施工，或需繞道；不等於瀑布關閉。",
    "base": {
      "status": "open",
      "hours": "08:30–17:00"
    },
    "dates": {
      "2027-01-04": {
        "status": "special",
        "hours": "08:30–17:00",
        "note": "工程期間，可能須繞道"
      },
      "2027-01-05": {
        "status": "special",
        "hours": "08:30–17:00",
        "note": "工程期間，可能須繞道"
      }
    }
  },
  "koj-fukiagehama-park": {
    "url": "https://fukiagepark.synapse.kagoshima.jp/sp/sp-content/sp-guide/riyou.html",
    "summary": "園方常規年末 12/29–31 休園；縣方旅遊案內列 1/1 起正常開放，冬季 08:30–17:00。",
    "base": {
      "status": "open",
      "hours": "08:30–17:00"
    },
    "dates": {
      "2026-12-29": {
        "status": "closed",
        "hours": "年末休園"
      },
      "2026-12-30": {
        "status": "closed",
        "hours": "年末休園"
      },
      "2026-12-31": {
        "status": "closed",
        "hours": "年末休園"
      }
    }
  },
  "koj-takachiho-farm": {
    "url": "https://www.takachiho-bokujou.co.jp/news/20261215-2/",
    "summary": "農場本年公告：12/31 14:30 結束、1/1 休業，1/2 恢復常規。",
    "base": {
      "status": "open",
      "hours": "09:00–17:00"
    },
    "dates": {
      "2026-12-31": {
        "status": "short",
        "hours": "09:00–14:30",
        "note": "餐廳 13:30 最後點餐"
      },
      "2027-01-01": {
        "status": "closed",
        "hours": "元旦休業"
      }
    }
  },
  "oit-harajiri-falls": {
    "url": "https://www.qsr.mlit.go.jp/n-michi/michi_no_eki/kobetu/harajiri/harajiri.html",
    "summary": "道之驛 12/31–1/1 休館；不是瀑布封閉。冬季主要商店 09:00–16:30。",
    "dates": {
      "2026-12-31": {
        "status": "special",
        "hours": "道之驛休館",
        "note": "不等於瀑布封閉"
      },
      "2027-01-01": {
        "status": "special",
        "hours": "道之驛休館",
        "note": "不等於瀑布封閉"
      }
    }
  },
  "kmj-izumi-shrine": {
    "url": "https://www.suizenji.or.jp/news/detail/newyear-prayer-info-2026/",
    "summary": "以下為授與所。1/1–3 祈願另為 09:00–16:00；1/4–5 不接一般祈願。",
    "dates": {
      "2026-12-31": {
        "status": "special",
        "hours": "授與所 08:30–17:00、23:00 重開"
      },
      "2027-01-01": {
        "status": "special",
        "hours": "授與所 00:00–18:00"
      },
      "2027-01-02": {
        "status": "special",
        "hours": "授與所 08:00–17:00"
      },
      "2027-01-03": {
        "status": "special",
        "hours": "授與所 08:00–17:00"
      },
      "2027-01-04": {
        "status": "open",
        "hours": "授與所 08:30–17:00",
        "note": "不接一般祈願"
      },
      "2027-01-05": {
        "status": "open",
        "hours": "授與所 08:30–17:00",
        "note": "不接一般祈願"
      }
    }
  },
  "koj-kirishima-jingu": {
    "url": "https://kirishimajingu.or.jp/uncategorized/%E4%BB%A4%E5%92%8C9%E5%B9%B4%E3%80%80%E5%88%9D%E8%A9%A3%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85/",
    "summary": "授與所 1/2–3 07:00 開始，1/4–5 至 17:30；參拜與祈願時段另計。",
    "dates": {
      "2027-01-02": {
        "status": "special",
        "hours": "授與所 07:00 起",
        "note": "結束時間請看官網"
      },
      "2027-01-03": {
        "status": "special",
        "hours": "授與所 07:00 起",
        "note": "結束時間請看官網"
      },
      "2027-01-04": {
        "status": "open",
        "hours": "授與所至 17:30"
      },
      "2027-01-05": {
        "status": "open",
        "hours": "授與所至 17:30"
      }
    }
  },
  "kmj-aso-farm-land": {
    "url": "https://asofarmland.co.jp/price",
    "summary": "年末年始部分日遊設施及大阿蘇餐廳暫停；不等於全園關閉，按各設施官網公告。",
    "base": {
      "status": "unverified",
      "hours": "各日遊設施時間不同"
    }
  },
  "kmj-bic-camera-kumamoto": {
    "url": "https://www.biccamera.co.jp/shopguide/news/newyear/2026-2027/index.html",
    "summary": "分店跨年表列除夕及元旦 19:00 關門。",
    "dates": {
      "2026-12-31": {
        "status": "short",
        "hours": "至 19:00",
        "note": "開門時間依分店公告"
      },
      "2027-01-01": {
        "status": "short",
        "hours": "至 19:00",
        "note": "開門時間依分店公告"
      }
    }
  },
  "oit-takegawara-onsen": {
    "url": "https://www.city.beppu.oita.jp/sangyou/onsen/nenmatsu.html",
    "summary": "別府市公布跨年照常。砂湯一般 21:30 截止受理，繁忙時可能提早。",
    "base": {
      "status": "open",
      "hours": "普通浴 06:30–22:30／砂湯 08:00–22:30"
    }
  },
  "oit-yukemuri-observatory": {
    "url": "https://beppu-tourism.com/spot/yukemuri-tenbodai/",
    "summary": "冬季展望台及停車場均為 08:00–21:00，不是 24 小時。",
    "base": {
      "status": "open",
      "hours": "08:00–21:00"
    }
  }
}

function applyAuditCorrection(venue: Venue): Venue {
  const correction = AUDIT_CORRECTIONS[venue.id]
  if (!correction) return venue

  const schedule = { ...venue.schedule }
  let confirmed = false
  for (const date of Object.keys(schedule) as DateKey[]) {
    const entry = correction.dates?.[date] ?? correction.base ?? schedule[date]
    schedule[date] = entry
    if (entry.status !== 'unverified') confirmed = true
  }

  return {
    ...venue,
    schedule,
    officialUrl: correction.url,
    transit: venue.id === 'kmj-aso-nakadake-crater'
      ? '火口周邊目前禁止進入；請先查看官方管制公告，不要沿火口交通路線前往管制區。'
      : venue.transit,
    verificationLevel: confirmed ? 'verified' : 'unverified',
    verificationNote: correction.summary,
    highlightTag: correction.summary,
    insiderTip: '',
    floorNotes: '',
  }
}

function buildCity(city: CityConfig, extra: Venue[]): CityConfig {
  const baseWithPop = city.venues.map((v, i) => ({
    ...v,
    popularity: v.popularity ?? Math.max(90, 99 - Math.floor(i / 3)),
  }))

  const venues = [...baseWithPop, ...extra].map(enforceStrictVerification).map(applyAuditCorrection)
  return {
    ...city,
    venues,
    transitAdvisories: [...extraHolidayAdvisories(city.id), ...city.transitAdvisories],
  }
}

export const CITIES: CityConfig[] = [
  buildCity(FUKUOKA_CITY, FUKUOKA_EXTRA_VENUES),
  buildCity(TOKYO_CITY, TOKYO_EXTRA_VENUES),
  buildCity(OSAKA_CITY, OSAKA_EXTRA_VENUES),
  buildCity(SAPPORO_CITY, SAPPORO_EXTRA_VENUES),
  buildCity(NAGOYA_CITY, NAGOYA_EXTRA_VENUES),
  buildCity(OKINAWA_CITY, OKINAWA_EXTRA_VENUES),
  buildCity(SENDAI_CITY, SENDAI_EXTRA_VENUES),
  buildCity(HIROSHIMA_CITY, HIROSHIMA_EXTRA_VENUES),
  buildCity(TAKAMATSU_CITY, TAKAMATSU_EXTRA_VENUES),
  buildCity(KOMATSU_CITY, KOMATSU_EXTRA_VENUES),
  buildCity(KUMAMOTO_CITY, KUMAMOTO_EXTRA_VENUES),
  buildCity(KAGOSHIMA_CITY, KAGOSHIMA_EXTRA_VENUES),
  buildCity(OITA_CITY, OITA_EXTRA_VENUES),
]

export const CITY_MAP: Record<CityId, CityConfig> = CITIES.reduce(
  (acc, city) => {
    acc[city.id] = city
    return acc
  },
  {} as Record<CityId, CityConfig>,
)

export const TOTAL_VENUES_COUNT = CITIES.reduce((sum, city) => sum + city.venues.length, 0)
export const TOTAL_VERIFIED_COUNT = CITIES.reduce(
  (sum, city) => sum + city.venues.filter((v) => v.verificationLevel === 'verified').length,
  0,
)
export const TOTAL_UNVERIFIED_COUNT = TOTAL_VENUES_COUNT - TOTAL_VERIFIED_COUNT
