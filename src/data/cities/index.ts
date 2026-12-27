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
  // Sapporo and Hokkaido: individual operator checks 2026-12-27.

  "sapporo-mitsukoshi": {
    "url": "https://www.mitsukoshi.mistore.jp/sapporo/news/news_detail0411.html",
    "summary": "三越12/31本館10–17、丸井今井大通館10:30–17；兩家B1/B2 09–18、12/30 10–19:30，1/1休、1/2 10–18，餐廳另表。",
    "dates": {
      "2026-12-30": {
        "hours": "本館10:00–19:00",
        "note": "兩館B1/B2 10:00–19:30",
        "status": "open"
      },
      "2026-12-31": {
        "hours": "三越10:00–17:00／丸井今井10:30–17:00",
        "note": "兩館B1/B2 09:00–18:00",
        "status": "short"
      },
      "2027-01-02": {
        "hours": "10:00–18:00",
        "note": "丸井今井餐廳11:00–18:00",
        "status": "short"
      }
    }
  },
  "sapporo-shiroi-koibito": {
    "url": "https://www.shiroikoibitopark.jp/information/uploads/a24bc4a731fc1cdad93b7b2df0570023.pdf",
    "summary": "白戀官網普通10–19、有料末入16:30；12/31及1/3 10–17有料末入15:30、再入16；1/1–2閉。各工房/咖啡早收。",
    "base": {
      "hours": "10:00–19:00",
      "note": "付費區末入16:30；工房餐飲個別時間",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "10:00–17:00",
        "note": "付費區末入15:30、再入至16:00，部分展區16:30閉",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "休館",
        "note": "",
        "status": "closed"
      },
      "2027-01-02": {
        "hours": "休館",
        "note": "",
        "status": "closed"
      },
      "2027-01-03": {
        "hours": "10:00–17:00",
        "note": "付費區末入15:30、再入16:00",
        "status": "short"
      }
    }
  },
  "sapporo-hokkaido-jingu": {
    "url": "https://www.sapporo.travel/spot/facility/hokkaido_shrine/",
    "summary": "市觀光年度時段與一般時間；原公告暫未能直接讀取。1/4–5開門06／07時資料不一致，建議07:00後，16:00閉；授與所1/2–3 06:30、1/4–7 07:00起。",
    "dates": {
      "2026-12-29": {
        "hours": "07:00–16:00",
        "note": "市觀光一般時間",
        "status": "open"
      },
      "2026-12-30": {
        "hours": "07:00–16:00",
        "note": "市觀光一般時間",
        "status": "open"
      },
      "2026-12-31": {
        "hours": "07:00–17:00",
        "note": "市觀光年度時段；原公告暫未能直接讀取",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "00:00–18:00",
        "note": "市觀光年度時段；授與所00:00起",
        "status": "open"
      },
      "2027-01-02": {
        "hours": "06:00–18:00",
        "note": "授與所06:30起",
        "status": "open"
      },
      "2027-01-03": {
        "hours": "06:00–18:00",
        "note": "授與所06:30起",
        "status": "open"
      },
      "2027-01-04": {
        "hours": "開門未確認／16:00閉",
        "note": "06／07時來源不一致，建議07:00後到，16:00閉；授與所07:00起",
        "status": "unverified"
      },
      "2027-01-05": {
        "hours": "開門未確認／16:00閉",
        "note": "06／07時來源不一致，建議07:00後到，16:00閉；授與所07:00起",
        "status": "unverified"
      }
    }
  },
  "spk-cocono-susukino": {
    "url": "https://cocono-susukino.jp/information/detail/87",
    "summary": "COCONO官方圖片12/31 B2–2F 10–17、3–4F 11–17（多餐廳14或15收）；1/1主體休但Lawson、TOHO影院、飯店通常；1/2通常。",
    "dates": {
      "2026-12-31": {
        "hours": "B2–2F 10:00–17:00／3–4F 11:00–17:00",
        "note": "多間餐廳14–16時提早關門",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "主體休館",
        "note": "主體休；Lawson、TOHO影院、Sapporo Stream Hotel一般營業",
        "status": "closed"
      }
    }
  },
  "spk-moyuk-aoao": {
    "url": "https://aoao-sapporo.blue/",
    "summary": "AOAO水族館12/31 10–16末入14:30、1/1閉、1/2通常10–22末21；商場各租戶分開，不可將水族館時刻當全商場。",
    "base": {
      "hours": "水族館10:00–22:00",
      "note": "末入21:00；商場各租戶另查",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "水族館10:00–16:00",
        "note": "末入14:30；商場分店另查",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "水族館休館",
        "note": "僅水族館閉，商場各店另查",
        "status": "closed"
      }
    }
  },
  "spk-mega-donki-tanukikoji": {
    "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=555",
    "summary": "MEGA狸小路本店正確官方店號555，通常24小時；沒有獨立今年日期公告，別館非24h。",
    "base": {
      "hours": "未能驗證",
      "note": "通常24小時，2026–27各日特別營業未確認；別館不同",
      "status": "unverified"
    }
  },
  "spk-yodobashi": {
    "url": "https://www.yodobashi.com/ec/support/news/2612040033654/index.html",
    "summary": "Yodobashi札幌官方12/31 09:30–20、1/1 08–20、1/2–3 09:30–21、通常09:30–22；24h自提非店內開放。",
    "base": {
      "hours": "09:30–22:00",
      "note": "24小時自提不等於實體店",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "09:30–20:00",
        "note": "",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "08:00–20:00",
        "note": "",
        "status": "short"
      },
      "2027-01-02": {
        "hours": "09:30–21:00",
        "note": "",
        "status": "short"
      },
      "2027-01-03": {
        "hours": "09:30–21:00",
        "note": "",
        "status": "short"
      }
    }
  },
  "spk-hitsujigaoka": {
    "url": "https://www.hitsujigaoka.jp/business_information/?lang=zh_TW",
    "summary": "羊之丘一般09–17末入16:45；官方12/30–1/1餐廳Rest House休，めえCafé09–16、軟雪糕09–16:45，展望台仍通常。",
    "dates": {
      "2026-12-30": {
        "hours": "09:00–17:00",
        "note": "末入16:45；Rest House餐廳休，めえCafé09–16、軟雪糕09–16:45",
        "status": "open"
      },
      "2026-12-31": {
        "hours": "09:00–17:00",
        "note": "末入16:45；Rest House餐廳休，めえCafé09–16、軟雪糕09–16:45",
        "status": "open"
      },
      "2027-01-01": {
        "hours": "09:00–17:00",
        "note": "末入16:45；Rest House餐廳休，めえCafé09–16、軟雪糕09–16:45",
        "status": "open"
      }
    }
  },
  "spk-beer-museum": {
    "url": "https://www.sapporo.travel/spot/facility/sapporo_beer_garden/",
    "summary": "博物館12/31及1/1休（市觀光官網，營運方主頁維護重導）；啤酒園一般11:30–21僅12/31休，Poplar 1/1新開，兩者不能合為11–18。",
    "dates": {
      "2026-12-31": {
        "hours": "休館",
        "note": "博物館及啤酒園休",
        "status": "closed"
      },
      "2027-01-01": {
        "hours": "博物館休／啤酒園11:30–21:00",
        "note": "Poplar館元旦重開；詳細餐廳另查",
        "status": "open"
      },
      "2027-01-04": {
        "hours": "未能驗證",
        "note": "博物館本日未獨立確認；啤酒園一般11:30–21:00",
        "status": "unverified"
      }
    }
  },
  "spk-moerenuma-park": {
    "url": "https://moerenumapark.jp/20261225-2/",
    "summary": "12/25新公告玻璃金字塔12/28–1/4休（原1/4開錯），1/1起僅餐廳側洗手間09–17；南門12/29–1/3閉、東門07–22（末入21）；越野滑雪與雪鞋租借1/5起、天氣許可。",
    "dates": {
      "2026-12-29": {
        "hours": "東門07:00–22:00",
        "note": "末入21:00；南門及玻璃金字塔休",
        "status": "open"
      },
      "2026-12-30": {
        "hours": "東門07:00–22:00",
        "note": "末入21:00；南門及玻璃金字塔休",
        "status": "open"
      },
      "2026-12-31": {
        "hours": "東門07:00–22:00",
        "note": "末入21:00；南門及玻璃金字塔休",
        "status": "open"
      },
      "2027-01-01": {
        "hours": "東門07:00–22:00",
        "note": "末入21:00；南門及玻璃金字塔休，餐廳側洗手間09–17",
        "status": "open"
      },
      "2027-01-02": {
        "hours": "東門07:00–22:00",
        "note": "末入21:00；南門及玻璃金字塔休",
        "status": "open"
      },
      "2027-01-03": {
        "hours": "東門07:00–22:00",
        "note": "末入21:00；南門及玻璃金字塔休",
        "status": "open"
      },
      "2027-01-04": {
        "hours": "東門07:00–22:00",
        "note": "玻璃金字塔休至1/4",
        "status": "open"
      },
      "2027-01-05": {
        "hours": "東門07:00–22:00",
        "note": "雪鞋／越野滑雪租借1/5起，須視天氣",
        "status": "open"
      }
    }
  },
  "spk-jozankei-onsen": {
    "url": "https://hoheikyo.co.jp/",
    "summary": "豐平峽官方全年無休通常10–22:30末入21:45，不是整個定山溪溫泉區；各旅館日歸及足湯不一。新雪燈路1/20才開始；巴士縮時。",
    "base": {
      "hours": "未能驗證",
      "note": "溫泉區無統一時段；豐平峽溫泉一般10:00–22:30（末入21:45），各旅館另查",
      "status": "unverified"
    }
  },
  "spk-teine-ski": {
    "url": "https://sapporo-teine.com/snow/news/32734",
    "summary": "手稻普通Highland09–16、Olympia夜滑至20；12/31 Olympia至18，1/1 Summit Express06:30初日出專票（須著滑雪板/單板，非步行），12/27已開但天氣令個別滑道變。",
    "base": {
      "hours": "Highland 09:00–16:00／Olympia夜滑至20:00",
      "note": "各纜車、滑道及天氣另查",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "Highland 09:00–16:00／Olympia夜滑至18:00",
        "note": "12/31縮時",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "初日出06:30專票／一般09:00起",
        "note": "Summit Express須著滑雪板或單板，禁止步行或登山；當日營運視天氣",
        "status": "open"
      }
    }
  },
  "spk-sakaimachi-st": {
    "url": "https://otaru-sakaimachi.com/new-year-hours-2026-2027/",
    "summary": "堺町協會12/27更新Excel核對66家之營業列表，12/26–1/5各店不同，各日精確來源可下載，不填全街統一時間。",
    "base": {
      "hours": "未能驗證",
      "note": "堺町協會12/27更新66家店逐日Excel；全街無統一時段，點官網下載",
      "status": "unverified"
    }
  },
  "spk-letao-main": {
    "url": "https://otaru-sakaimachi.com/new-year-hours-2026-2027/",
    "summary": "堺町協會12/27 Excel本店12/29 09–18、12/30–31 09–17、1/1 10–17、1/2–3 09–17，1/4–5欄空，不確認（店方一般09–18）；本店和其他LeTAO分館不同。",
    "dates": {
      "2026-12-29": {
        "hours": "09:00–18:00",
        "note": "",
        "status": "open"
      },
      "2026-12-30": {
        "hours": "09:00–17:00",
        "note": "",
        "status": "short"
      },
      "2026-12-31": {
        "hours": "09:00–17:00",
        "note": "",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "10:00–17:00",
        "note": "",
        "status": "short"
      },
      "2027-01-02": {
        "hours": "09:00–17:00",
        "note": "咖啡末點16:30",
        "status": "short"
      },
      "2027-01-03": {
        "hours": "09:00–17:00",
        "note": "咖啡末點16:30",
        "status": "short"
      },
      "2027-01-04": {
        "hours": "未能驗證",
        "note": "年度表空白，通常09:00–18:00",
        "status": "unverified"
      },
      "2027-01-05": {
        "hours": "未能驗證",
        "note": "年度表空白，通常09:00–18:00",
        "status": "unverified"
      }
    }
  },
  "spk-sankaku-market": {
    "url": "https://otaru.gr.jp/wp-content/uploads/2026/12/e4be018eb5ba2e501d0bddbf60c6dffa-1.pdf",
    "summary": "最新小樽旅遊協會12/25公告、PDF視覺表12/20：12/29–30 06–17、12/31 07–16、1/1休、1/2 08–16、1/3–5 06–17；小樽市12/10寫全年無休06–17餐飲07，本年特別資料互相有差異，不保證元旦開；店舖另查。",
    "dates": {
      "2026-12-29": {
        "hours": "06:00–17:00",
        "note": "",
        "status": "open"
      },
      "2026-12-30": {
        "hours": "06:00–17:00",
        "note": "",
        "status": "open"
      },
      "2026-12-31": {
        "hours": "07:00–16:00",
        "note": "",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "年度表列休市",
        "note": "較新觀光協會年度表列休；市政府概覽全年無休，勿依賴元旦市場，個別店另查",
        "status": "closed"
      },
      "2027-01-02": {
        "hours": "08:00–16:00",
        "note": "",
        "status": "short"
      },
      "2027-01-03": {
        "hours": "06:00–17:00",
        "note": "",
        "status": "open"
      },
      "2027-01-04": {
        "hours": "06:00–17:00",
        "note": "",
        "status": "open"
      },
      "2027-01-05": {
        "hours": "06:00–17:00",
        "note": "",
        "status": "open"
      }
    }
  },
  "spk-cts-terminal": {
    "url": "https://www.hokkaido-airports.com/en/new-chitose/info/20261109-7624.html",
    "summary": "機場航廈普通05–23:30非商舖；哆啦A夢樂園2025/7/14結束（原營運公告不再可達、同期報導與目前清單佐證）。3F連接通道2026/9/2至2027/6末預定不可跨國內國際；ROYCE店08–19、工房08:30–17:30一般，假日及天氣另查。",
    "base": {
      "hours": "未能驗證",
      "note": "航廈一般05:00–23:30非商舖時段；ROYCE一般店08–19、工房08:30–17:30，節日／天氣另查；3F不能跨航廈，改其他樓層",
      "status": "unverified"
    }
  },
  "spk-cts-onsen": {
    "url": "https://www.new-chitose-airport-onsen.com/",
    "summary": "機場溫泉普通10–翌09（末入07:30，非24h），12/27公告雪害人手不足開門未定，非12/29–1/5已確定停業；出發前核對，不保證全天。",
    "base": {
      "hours": "未能驗證",
      "note": "一般10:00–翌日09:00，末入07:30；12/27公告雪害人手不足開門未定，旅行日須重新查當日營運",
      "status": "unverified"
    }
  },
  "spk-tanukikoji": {
    "url": "https://tanukikoji.or.jp/event-calendar/",
    "summary": "商店街一般1/2初狸祭，店舖時間無統一年度表。",
    "base": {
      "hours": "未能驗證",
      "note": "通常1/2初狸祭；無統一商店時段",
      "status": "unverified"
    }
  },
  "spk-ramen-yokocho": {
    "url": "https://www.ganso-yokocho.com/official_info/",
    "summary": "拉麵橫丁官網公告年末年始各店自報，不能一概營業；商店名單有各自休業、售完即止。",
    "base": {
      "hours": "未能驗證",
      "note": "各店自報，無統一時間",
      "status": "unverified"
    }
  },
  "spk-nijo-market": {
    "url": "https://nijomarket.mom/about",
    "summary": "二條市場一般07–17各店不同；大磯官方12/30–1/2只有本店開，元旦照常，非全市場。",
    "base": {
      "hours": "未能驗證",
      "note": "市場通常07–17各店不同；大磯本店元旦仍開，勿當全市場",
      "status": "unverified"
    }
  },
  "spk-jogai-market": {
    "url": "https://www.jyogaishijyo.com/%E3%82%88%E3%81%8F%E3%81%82%E3%82%8B%E8%B3%AA%E5%95%8F",
    "summary": "場外市場一般06–17，15後逐店閉，全年無休原則並不是2027每店公告；批發市場本體不同。",
    "base": {
      "hours": "未能驗證",
      "note": "市場通常06–17，15後各店收；批發本體不同",
      "status": "unverified"
    }
  },
  "spk-suwa-shrine": {
    "url": "https://www.sapporo-suwajinja.com/",
    "summary": "諏訪神社官方沒有當年特別時刻；縣觀光一般社務所09–17、12月當年採訪媒體授與時間12/31 09–18、1/1 00–21、2日08–20、3日08–19、4–5 09–18（非直接確認，不能當門時間）。",
    "base": {
      "hours": "未能驗證",
      "note": "社務所一般09–17，本年直接公告待確認",
      "status": "unverified"
    }
  },
  "spk-gokoku-shrine": {
    "url": "https://sapporo-gokoku.jp/",
    "summary": "護國神社新官網通常開門07–16、參拜受付至15:45；本年特別開閉門未直接確認；年始特別朱印另查。",
    "base": {
      "hours": "未能驗證",
      "note": "通常07–16，參拜受付至15:45，年度特別時間未確認",
      "status": "unverified"
    }
  },
  "spk-iyahiko-shrine": {
    "url": "https://www.iyahiko.or.jp/question.html",
    "summary": "彌彥神社官方FAQ例年元旦00–02:30及08–20，1/2 08–19，1/3 08–18，1/4+09–17；本年未核對是否例外，不標明確年度驗證。",
    "base": {
      "hours": "未能驗證",
      "note": "官網例年元旦00–02:30及08–20，1/2 08–19，1/3 08–18，1/4後09–17；本年未獨立確認",
      "status": "unverified"
    }
  },
  "spk-fushimi-inari": {
    "url": "https://fushimiinari.or.jp/",
    "summary": "伏見稻荷直接官網未見2027特別表；近期採訪媒體12/31 08–24，1/1 00–19，2–3 08–19，4–6 08–17，祈禱09–16另計；非直接確認。",
    "base": {
      "hours": "未能驗證",
      "note": "本年官網特別開閉門未確認；媒體採訪僅供參考",
      "status": "unverified"
    }
  },
  "spk-shikotsu-onsen": {
    "url": "https://www.mizunouta.com/daytrip/",
    "summary": "支笏湖溫泉區各酒店不同；水之謌日歸2026/4–2027/3只週末節日（需確認假日），休暇村一般火水休，沒有統一年末年始精確公告；1/1回程空4最後15:45，17:45元旦取消。",
    "base": {
      "hours": "未能驗證",
      "note": "各酒店及日歸浴場另查，1/1最後回程巴士15:45",
      "status": "unverified"
    }
  },
  "spk-parco": {
    "url": "https://sapporo.parco.jp/info/",
    "summary": "PARCO官網通常10–20，年末年始另計；最新租戶Global Style 12/31至17，1/1休、1/2營業；官方館級最新表未獨立讀到，不把租戶等同全館。",
    "dates": {
      "2026-12-31": {
        "hours": "未能驗證",
        "note": "Global Style租戶至17:00，非整館時刻",
        "status": "unverified"
      }
    }
  },
  "spk-ramen-republic": {
    "url": "https://www.jrhokkaido.co.jp/construction/pdf/information20230315.pdf",
    "summary": "JR北海道及札幌站開發2023公告ESTA 8/31全館閉，10F拉麵共和國永久停；不是JR Tower或拉麵橫丁。"
  },
  "spk-otaru-canal": {
    "url": "https://otaru.cc/news/34949/",
    "summary": "官告12/31–1/1停船、1/2售票09:30始發10起；運河步道仍可到，出航依天氣，勿混港口其他航線。"
  },
  "spk-odori-park": {
    "url": "https://www.city.sapporo.jp/s394/240429.html",
    "summary": "大通戶外開放；本年大通3–5丁目燈12/25結束，駅前通、南一條、赤磚及其他場地另有日期；中島公園1/9–28不在旅行範圍。"
  },
  "spk-nakajima-park": {
    "url": "https://www.s-hoheikan.jp/information/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E3%81%AE%E4%BC%91%E9%A4%A8%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/",
    "summary": "豐平館12/29–1/3閉、1/4重開普通09–17末16:30；中島公園戶外獨立，新燈飾1/9起。"
  }
,

  // Osaka, Kyoto, Nara and Kobe: 2026-12-27 individual operator checks.

  "osaka-takashimaya": {
    "url": "https://www.takashimaya.co.jp/osaka/info/10_1_20251211130624/",
    "summary": "大阪高島屋及餐飲樓1/1–2休館；1/3官方09:30開店、閉店時刻未獨立確認。12/31全館時刻未確認（個別店縮時）。不要套用京都店或日本橋店。",
    "dates": {
      "2027-01-03": {
        "hours": "09:30開店（閉店未確認）",
        "status": "special",
        "note": "1/3初売り，6個入口限制；依官網"
      }
    }
  },
  "osaka-namba-parks": {
    "url": "https://nambaparks.com/new/493",
    "summary": "難波 Parks 12/31–1/1休館（影城及少數店例外）；阿倍野 Q’s Mall 12/31 縮時至20:00、1/1休；1/2兩館重開。Parks通常物販11–21、1/2 10–21，餐飲11–22；Q’s Mall通常物販10–21。",
    "base": {
      "hours": "Parks 11:00–21:00／Q’s Mall 10:00–21:00",
      "status": "open",
      "note": "餐飲各店另計"
    },
    "dates": {
      "2026-12-31": {
        "hours": "Parks休／Q’s Mall 10:00–20:00",
        "status": "special",
        "note": "Parks影城例外；Q’s Mall餐飲各店另計"
      },
      "2027-01-01": {
        "hours": "兩館商場休館",
        "status": "closed",
        "note": "Parks影城依場次；Q’s Mall停車及個別設施例外"
      },
      "2027-01-02": {
        "hours": "Parks／Q’s Mall 10:00–21:00",
        "status": "special",
        "note": "Parks餐飲11:00–22:00；Q’s Mall可能提前開"
      }
    }
  },
  "osaka-rinku-outlets": {
    "url": "https://www.premiumoutlets.co.jp/rinku/information/info216.html",
    "summary": "12/30 10:00–19:00、12/31 10:00–18:00、1/1–3 09:00–20:00、1/4通常10:00–20:00，個別餐飲另計。元旦08:00進場不等同店舖開門。",
    "dates": {
      "2026-12-30": {
        "hours": "10:00–19:00",
        "status": "short",
        "note": "12/30縮時；泉佐野市官方觀光公告"
      }
    }
  },
  "osaka-kaiyukan": {
    "url": "https://www.kaiyukan.com/info/hours/",
    "summary": "官方日曆及12/23公告：12/29–31 08:30–20:30；1/1、4–5 09:00–20:00；1/2–3 08:30–20:00。最終入館早1小時；指定時段票，不可再入館，大件行李限制。",
    "dates": {
      "2026-12-29": {
        "hours": "08:30–20:30",
        "status": "special",
        "note": "最終19:30；指定時段票"
      },
      "2026-12-30": {
        "hours": "08:30–20:30",
        "status": "special",
        "note": "最終19:30；指定時段票"
      },
      "2026-12-31": {
        "hours": "08:30–20:30",
        "status": "special",
        "note": "最終19:30；指定時段票"
      },
      "2027-01-01": {
        "hours": "09:00–20:00",
        "status": "special",
        "note": "最終19:00；指定時段票"
      },
      "2027-01-02": {
        "hours": "08:30–20:00",
        "status": "special",
        "note": "最終19:00；指定時段票"
      },
      "2027-01-03": {
        "hours": "08:30–20:00",
        "status": "special",
        "note": "最終19:00；指定時段票"
      },
      "2027-01-04": {
        "hours": "09:00–20:00",
        "status": "special",
        "note": "最終19:00；指定時段票"
      },
      "2027-01-05": {
        "hours": "09:00–20:00",
        "status": "special",
        "note": "最終19:00；指定時段票"
      }
    }
  },
  "osa-daimaru-umeda": {
    "url": "https://www.daimaru.co.jp/umedamise/news/15499.html",
    "summary": "官方圖：12/31 1–3F、6–8F 10:00–18:00、B1 09:30–18:00、B2 Yamada 09:00–20:00。1/1–2全館休；1/3 B1–3F、6–8F 09:30–19:00、B2 10:00–19:00。1/4正常；其他樓層及 LUCUA South 另查。",
    "dates": {
      "2026-12-31": {
        "hours": "10:00–18:00",
        "status": "short",
        "note": "B1 09:30–18:00、B2 Yamada 09:00–20:00；1–3F及6–8F"
      },
      "2027-01-03": {
        "hours": "09:30–19:00",
        "status": "special",
        "note": "B1–3F、6–8F；B2 Yamada 10:00–19:00"
      }
    }
  },
  "osa-lucua-osaka": {
    "url": "https://www.lucua.jp/topics/topic_15.html",
    "summary": "12/31主館至18:00，1/1主館及South休，LUCUA 1100 1F FamilyMart 24小時例外；1/2 LUCUA及1100普通營業（South休）、開店入口限5F/B1；1/3全館正常。",
    "dates": {
      "2027-01-01": {
        "hours": "主館及South休館",
        "status": "closed",
        "note": "LUCUA 1100 1F FamilyMart 24小時例外"
      },
      "2027-01-02": {
        "hours": "10:30–20:30",
        "status": "special",
        "note": "LUCUA及1100重開；South休館；開店入口限5F/B1"
      }
    }
  },
  "osa-hep-five": {
    "url": "https://www.hepfive.jp/access",
    "summary": "全館及摩天輪2026–27專表未能獨立確認；不要沿用2025表。通常物販11:00–21:00、摩天輪末搭22:45。Disney Store官方12/31及1/1休、1/2 10:00–20:00；只代表該店，其他各店／摩天輪另查。",
    "base": {
      "hours": "未能驗證",
      "status": "unverified",
      "note": "特別時刻未確認；請核對官方公告"
    }
  },
  "osa-yodobashi-umeda": {
    "url": "https://www.yodobashi.com/ec/support/news/2612040033654/index.html",
    "summary": "Yodobashi相機：12/31 09:30–21:00、1/1 08:00–21:00、1/2–3 09:30–21:00、1/4正常09:30–22:00；LINKS UMEDA各店時段另查，相機時刻不等同整個商場。",
    "base": {
      "hours": "相機 09:30–22:00",
      "status": "open",
      "note": "LINKS各店未確認（通常日）"
    },
    "dates": {
      "2026-12-31": {
        "hours": "相機 09:30–21:00",
        "status": "short",
        "note": "LINKS各店另查"
      },
      "2027-01-01": {
        "hours": "相機 08:00–21:00",
        "status": "special",
        "note": "LINKS各店另查"
      },
      "2027-01-02": {
        "hours": "相機 09:30–21:00",
        "status": "short",
        "note": "LINKS各店另查"
      },
      "2027-01-03": {
        "hours": "相機 09:30–21:00",
        "status": "short",
        "note": "LINKS各店另查"
      }
    }
  },
  "osa-namba-walk": {
    "url": "https://walk.osaka-chikagai.jp/index.php/important",
    "summary": "12/30通常、12/31 10:00–17:00、1/1休、1/2 11:00–20:00、1/3通常；各商店及餐廳例外。",
    "base": {
      "hours": "通常（各店時刻另查）",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "10:00–17:00",
        "status": "short",
        "note": "個別店例外"
      },
      "2027-01-01": {
        "hours": "休館",
        "status": "closed",
        "note": "個別設施例外"
      },
      "2027-01-02": {
        "hours": "11:00–20:00",
        "status": "special",
        "note": "個別店例外"
      }
    }
  },
  "osa-bic-camera-namba": {
    "url": "https://www.biccamera.co.jp/shopguide/news/newyear/2026-2027/",
    "summary": "難波 Bic 12/29–30 10:00–22:00、12/31及1/1 10:00–19:00、1/2–3 10:00–21:00；1/4起通常。",
    "base": {
      "hours": "10:00–22:00",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "10:00–19:00",
        "status": "short",
        "note": "除夕縮時"
      },
      "2027-01-01": {
        "hours": "10:00–19:00",
        "status": "short",
        "note": "元旦有營業"
      },
      "2027-01-02": {
        "hours": "10:00–21:00",
        "status": "short",
        "note": "新年縮時"
      },
      "2027-01-03": {
        "hours": "10:00–21:00",
        "status": "short",
        "note": "新年縮時"
      }
    }
  },
  "osa-kizu-market": {
    "url": "https://kizu-ichiba.com/calendar/",
    "summary": "木津卸賣市場年度日曆：12/29–31營業、1/1–4休、1/5新年首市。批發市場各攤一般朝早6–11，12/28–30活動09–12；餐廳、超市、溫泉各自另查。",
    "base": {
      "hours": "市場營業（各攤時刻另查）",
      "status": "open",
      "note": "一般早上6–11；非全區餐飲時間"
    },
    "dates": {
      "2027-01-01": {
        "hours": "市場休市",
        "status": "closed",
        "note": "餐廳、超市、溫泉另查"
      },
      "2027-01-02": {
        "hours": "市場休市",
        "status": "closed",
        "note": "餐廳、超市、溫泉另查"
      },
      "2027-01-03": {
        "hours": "市場休市",
        "status": "closed",
        "note": "餐廳、超市、溫泉另查"
      },
      "2027-01-04": {
        "hours": "市場休市",
        "status": "closed",
        "note": "餐廳、超市、溫泉另查"
      },
      "2027-01-05": {
        "hours": "市場首市（各攤時刻另查）",
        "status": "special",
        "note": "早上前往；餐廳及其他設施另查"
      }
    }
  },
  "osa-abeno-harukas": {
    "url": "https://abenoharukas.d-kintetsu.co.jp/business-hours/",
    "summary": "近鐵本店食品12/29 09:30–20、12/30 09:15–20、12/31 09:15–19、1–11F 10–18；1/1百貨休、1/2 09:30–19。展望台一般09–22、元旦另售初日出專票，元旦一般入場特殊時間本次未確認，勿預設08:30。",
    "base": {
      "hours": "百貨10:00–20:00／展望台通常09:00–22:00",
      "status": "open",
      "note": "餐廳獨立"
    },
    "dates": {
      "2026-12-29": {
        "hours": "百貨10:00–20:00",
        "status": "open",
        "note": "地階09:30–20:00、展望台通常09–22"
      },
      "2026-12-30": {
        "hours": "百貨10:00–20:00",
        "status": "open",
        "note": "地階09:15–20:00、展望台通常09–22"
      },
      "2026-12-31": {
        "hours": "百貨10:00–18:00",
        "status": "short",
        "note": "地階09:15–19:00；展望台通常09–22"
      },
      "2027-01-01": {
        "hours": "百貨休／展望台初日出專票",
        "status": "special",
        "note": "一般展望台開門特別時刻未確認，按票面；一般時刻09–22"
      },
      "2027-01-02": {
        "hours": "百貨09:30–19:00",
        "status": "special",
        "note": "餐廳11–21；展望台通常09–22"
      }
    }
  },
  "osa-tsutenkaku-shinsekai": {
    "url": "https://www.tsutenkaku.co.jp/annai/",
    "summary": "通天閣一般及特別露台09:00–21:45、一般末入21:15（露台21:35）；12/31 09:00–19:00（一般末入18:30），1/1 10:00–20:00（一般末入19:30）。新世界街區、店舖獨立。",
    "base": {
      "hours": "09:00–21:45",
      "status": "open",
      "note": "一般末入21:15、露台21:35；街區各店另查"
    },
    "dates": {
      "2026-12-31": {
        "hours": "09:00–19:00",
        "status": "short",
        "note": "一般末入18:30、露台18:50"
      },
      "2027-01-01": {
        "hours": "10:00–20:00",
        "status": "short",
        "note": "一般末入19:30、露台19:50"
      }
    }
  },
  "osa-nakanoshima-museum": {
    "url": "https://nakka-art.jp/news/2026-2027/",
    "summary": "12/31–1/1休館；主要展覽及博物館商店1/2正常，HAY OSAKA 1/2仍休、1/3恢復；檔案資訊室12/22–1/16休室，非展覽閉館。1/4通常週一休館；各展覽詳情另查。",
    "dates": {
      "2027-01-02": {
        "hours": "10:00–17:00",
        "status": "open",
        "note": "主要展覽重開；HAY OSAKA仍休"
      }
    }
  },
  "osa-tempozan-wheel": {
    "url": "https://www.kaiyukan.com/thv/marketplace/info.html",
    "summary": "天保山 Marketplace 12/29–31及1/2–3 09:30–22:00、1/1 10:00–22:00，店舖各異；摩天輪一般平日10–21、週末節日10–22（最終早15分鐘），未確認本年特殊延長，勿將商場時段當成輪營運。",
    "base": {
      "hours": "商場詳官網／摩天輪未能驗證",
      "status": "special",
      "note": "一般平日10–21；週末節日至22"
    },
    "dates": {
      "2026-12-29": {
        "hours": "商場09:30–22:00／輪未確認",
        "status": "special",
        "note": "摩天輪特殊日程未確認"
      },
      "2026-12-30": {
        "hours": "商場09:30–22:00／輪未確認",
        "status": "special",
        "note": "摩天輪特殊日程未確認"
      },
      "2026-12-31": {
        "hours": "商場09:30–22:00／輪未確認",
        "status": "special",
        "note": "摩天輪特殊日程未確認"
      },
      "2027-01-01": {
        "hours": "商場10:00–22:00／輪未確認",
        "status": "special",
        "note": "摩天輪特殊日程未確認"
      },
      "2027-01-02": {
        "hours": "商場09:30–22:00／輪未確認",
        "status": "special",
        "note": "摩天輪特殊日程未確認"
      },
      "2027-01-03": {
        "hours": "商場09:30–22:00／輪未確認",
        "status": "special",
        "note": "摩天輪特殊日程未確認"
      }
    }
  },
  "osa-expocity-nifrel": {
    "url": "https://mitsui-shopping-park.com/lalaport/expocity/info/3690880.html",
    "summary": "EXPOCITY商店12/29–30及1/2–3 10–21，12/31 10–18、1/1 10–19、1/4–5 10–20；NIFREL官方日曆12/31及1/1 10–18，其餘09:30–19，末入早1小時。餐廳另表。",
    "dates": {
      "2026-12-29": {
        "hours": "商場 10:00–21:00／NIFREL 09:30–19:00",
        "status": "open",
        "note": "NIFREL末入早1小時；餐廳另計"
      },
      "2026-12-30": {
        "hours": "商場 10:00–21:00／NIFREL 09:30–19:00",
        "status": "open",
        "note": "NIFREL末入早1小時；餐廳另計"
      },
      "2026-12-31": {
        "hours": "商場 10:00–18:00／NIFREL 10:00–18:00",
        "status": "short",
        "note": "NIFREL末入早1小時；餐廳另計"
      },
      "2027-01-01": {
        "hours": "商場 10:00–19:00／NIFREL 10:00–18:00",
        "status": "short",
        "note": "NIFREL末入早1小時；餐廳另計"
      },
      "2027-01-02": {
        "hours": "商場 10:00–21:00／NIFREL 09:30–19:00",
        "status": "open",
        "note": "NIFREL末入早1小時；餐廳另計"
      },
      "2027-01-03": {
        "hours": "商場 10:00–21:00／NIFREL 09:30–19:00",
        "status": "open",
        "note": "NIFREL末入早1小時；餐廳另計"
      },
      "2027-01-04": {
        "hours": "商場 10:00–20:00／NIFREL 09:30–19:00",
        "status": "open",
        "note": "NIFREL末入早1小時；餐廳另計"
      },
      "2027-01-05": {
        "hours": "商場 10:00–20:00／NIFREL 09:30–19:00",
        "status": "open",
        "note": "NIFREL末入早1小時；餐廳另計"
      }
    }
  },
  "osa-kyoto-fushimi-inari": {
    "url": "https://inari.jp/",
    "summary": "境內24小時，停車場12/30–1/6閉。12/31–1/1 02:00無攤，之後至1/5；御朱印紙本。授與所：12/31 08起至1/1 21，1/2–3 06:30–21、1/4–5 07:30–19:30；御朱印12/31 08–16:30，1/1 07–18、1/2–3 08–17:30、1/4–5 08:30–17。祈禱及祭典中止另表，勿當參拜門時間。",
    "base": {
      "hours": "24 小時開放",
      "status": "open",
      "note": "境內，授與所另查"
    },
    "dates": {
      "2026-12-30": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "停車場12/30–1/6封閉"
      },
      "2026-12-31": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所08起；御朱印08–16:30；至1/1 02無攤"
      },
      "2027-01-01": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所至21；御朱印07–18；02後攤販"
      },
      "2027-01-02": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所06:30–21；御朱印08–17:30"
      },
      "2027-01-03": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所06:30–21；御朱印08–17:30"
      },
      "2027-01-04": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所07:30–19:30；御朱印08:30–17"
      },
      "2027-01-05": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所07:30–19:30；御朱印08:30–17"
      }
    }
  },
  "osa-kyoto-yasaka": {
    "url": "https://www.yasaka-jinja.or.jp/news/%E3%80%90%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E3%80%91%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85/",
    "summary": "境內24小時；授與所12/29–30 約09–17、12/31 09–22:30後閉、1/1 00–19:30、1/2–3 08–18:30、1/4–5 09–17:30。1/1–15紙本御朱印，12/27–1/15只收現金；祈禱時段獨立。",
    "dates": {
      "2026-12-29": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所 約09:00–17:00；只收現金；御朱印另表"
      },
      "2026-12-30": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所 約09:00–17:00；只收現金；御朱印另表"
      },
      "2026-12-31": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所 09:00–22:30後閉；只收現金；御朱印另表"
      },
      "2027-01-01": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所 00:00–19:30；只收現金；御朱印另表"
      },
      "2027-01-02": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所 08:00–18:30；只收現金；御朱印另表"
      },
      "2027-01-03": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所 08:00–18:30；只收現金；御朱印另表"
      },
      "2027-01-04": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所 09:00–17:30；只收現金；御朱印另表"
      },
      "2027-01-05": {
        "hours": "24 小時開放",
        "status": "special",
        "note": "授與所 09:00–17:30；只收現金；御朱印另表"
      }
    }
  },
  "osa-kyoto-arashiyama": {
    "url": "https://www.tenryuji.com/info/2026/12/2026.html",
    "summary": "渡月橋及竹林戶外景區一般24小時，天龍寺庭園通常08:30–17:00末受理16:50。12/31除夜鐘23:30發券，約23:45開始，先到108組；夜間停車不開。",
    "dates": {
      "2026-12-31": {
        "hours": "景區24小時／23:30 天龍寺除夜鐘發券",
        "status": "special",
        "note": "先到108組，約23:45敲鐘，夜間停車不開"
      }
    }
  },
  "osa-nara-kasuga": {
    "url": "https://www.kasugataisha.or.jp/news/2026/17110/",
    "summary": "奈良縣官網2027/1/1 00:00初詣開始；一般冬季07–17，本年度其他特別開閉門時刻未獨立確認。12/20–1/7回廊特別參拜停；1/1–11僅紙本御朱印、五大龍神及水谷九社巡遊受付停；12/31 22–1/1 17及1/2–3 09–17道路管制。",
    "base": {
      "hours": "未能驗證",
      "status": "unverified",
      "note": "一般冬季07–17，年末年始開閉門未獨立確認；回廊特別參拜暫停"
    },
    "dates": {
      "2027-01-01": {
        "hours": "00:00初詣開始（閉門未確認）",
        "status": "special",
        "note": "縣官方觀光；紙本御朱印及巡遊受付停"
      }
    }
  },
  "osa-kobe-ikuta": {
    "url": "https://ikutajinja.or.jp/newyear",
    "summary": "1/1 00–21末入20:20，1/2 07–20末入19:20，1/3 07–19末入18:20；神社停車12/30–1/5關閉；露店僅街上12/31 23–1/1 19、1/2–3 10–19。其餘開閉門未核實。",
    "base": {
      "hours": "未能驗證",
      "status": "unverified",
      "note": "特別時刻未確認；請核對官方公告"
    },
    "dates": {
      "2027-01-01": {
        "hours": "00:00–21:00",
        "status": "special",
        "note": "最後20:20"
      },
      "2027-01-02": {
        "hours": "07:00–20:00",
        "status": "special",
        "note": "最後19:20"
      },
      "2027-01-03": {
        "hours": "07:00–19:00",
        "status": "special",
        "note": "最後18:20"
      }
    }
  },
  "osa-shinsaibashi-suji": {
    "url": "https://www.shinsaibashi.or.jp/",
    "summary": "商店街各店獨立營業；沒有全街統一2026–27時刻。"
  },
  "osa-dotonbori-donki": {
    "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=110",
    "summary": "道頓堀店官方一般24小時；未確認假期特別時刻。摩天輪及街區不同，請查看當日運行。"
  },
  "osa-kuromon-market": {
    "url": "https://kuromon.com/zh/mitoya/",
    "summary": "各店獨立；官方店舖例子三都屋1/1–4休、石丸12/30–1/4休，非全市場。全街假日時刻未確認。"
  },
  "osa-nipponbashi-denden": {
    "url": "https://www.the-kansai-guide.com/ja/directory/item/11961/",
    "summary": "電器街及オタロード各店不同；綜合案內所通常11–19，年末年始休；非全街時刻。"
  },
  "osa-tenjinbashisuji": {
    "url": "https://www.keihan.co.jp/hatsumoude/spot/osakatenmangu.html",
    "summary": "附近初詣屋台不等於全商店街營業，各店時間未確認。"
  },
  "osa-osaka-tenmangu": {
    "url": "https://www.keihan.co.jp/hatsumoude/spot/osakatenmangu.html",
    "summary": "2027京阪官方初詣資訊：1/1 00開門，初神樂受付1/1–3 00–03及09–18，不代表閉門時刻；其他時段未確認。",
    "dates": {
      "2027-01-01": {
        "hours": "00:00開門（閉門未確認）",
        "status": "special",
        "note": "初神樂受付00–03及09–18；非閉門時間"
      }
    }
  },
  "osa-ikukunitama": {
    "url": "https://www.japan47go.travel/ja/detail/b9e6a43f-f5f2-4f4f-97ac-8413ae003e56",
    "summary": "官方觀光確認12/31–1/3初詣祭典；當年度開閉門時刻未能驗證。"
  },
  "osa-kyoto-nishiki": {
    "url": "https://www.kyoto-nishiki.or.jp/contact/",
    "summary": "商店街協會辦公室12/30–1/4休，不等於整條商店街關閉；各店另查。"
  },
  "osa-arima-kinnoyu": {
    "url": "https://www.arimaspa-kingin.jp/261206.pdf",
    "summary": "12/28–31開館、1/1閉館、1/2約11時開館（入初式後）、1/3恢復普通08–22；最終21:30。1/5第1週二金湯通常開、銀湯休。",
    "dates": {
      "2027-01-02": {
        "hours": "約11:00–22:00",
        "status": "special",
        "note": "入初式後，開門時刻可能前後；末入21:30"
      }
    }
  }
,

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
