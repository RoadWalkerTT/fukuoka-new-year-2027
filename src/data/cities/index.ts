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
  // Oita individual venue audit, 2026-12-27 JST.
    "oita-beppu-hells": {
      "url": "https://www.beppu-jigoku.com/fee/",
      "summary": "7處08–17全年無休；12/24官方旅遊亦確認12/29–1/3。共通券購入當天及翌日有效。",
      "base": {
        "hours": "08:00–17:00",
        "status": "open",
        "note": "七大地獄全年無休"
      }
    },
    "oita-wasada-parkplace": {
      "url": "https://shop.parkplace-oita.com/information/detail/550",
      "summary": "兩個不同商場；Park Place一般店10–21、12/31多數10–18，1/1多數09–21但個別差異（AEON09–21；星巴克08–22）；Wasada一般10–20，當季全館時間未確認，僅SoftBank分店12/31 10–18、1/1 10–19。不可把兩館當同一時間。",
      "base": {
        "status": "unverified",
        "hours": "Wasada 特別時段未確認"
      },
      "dates": {
        "2026-12-29": {
          "hours": "Park Place 一般店 10:00–21:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "Park Place 一般店 10:00–21:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "Park Place 多數店 10:00–18:00",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "Park Place 多數店 09:00–21:00",
          "status": "hatsuuri",
          "note": "AEON09–21；星巴克08–22；部分專門店閉。Wasada全館未確認"
        },
        "2027-01-02": {
          "hours": "Park Place 一般店 10:00–21:00",
          "status": "open"
        },
        "2027-01-03": {
          "hours": "Park Place 一般店 10:00–21:00",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "Park Place 一般店 10:00–21:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "Park Place 一般店 10:00–21:00",
          "status": "open"
        }
      }
    },
    "oita-tokiwa-opa": {
      "url": "https://www.opa-club.com/oita/news-event/contents/243602",
      "summary": "OPA 12/31 1–3F10–18／4F11–18；1/1休；1/2 1–3F10–20／4F11–20；1/3恢復一般1–3F10–20／4F11–23；Tokiwa本店1/1休經展覽公告確認，其他當季全館時段未確認。舊2601公告為2026年1月。",
      "base": {
        "status": "unverified",
        "hours": "Tokiwa本店特別時段未確認"
      },
      "dates": {
        "2026-12-29": {
          "hours": "OPA 1–3F 10:00–20:00／4F 11:00–23:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "OPA 1–3F 10:00–20:00／4F 11:00–23:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "OPA 1–3F 10:00–18:00／4F 11:00–18:00",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "OPA／Tokiwa本店休",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "OPA 1–3F 10:00–20:00／4F 11:00–20:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "OPA 1–3F 10:00–20:00／4F 11:00–23:00",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "OPA 1–3F 10:00–20:00／4F 11:00–23:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "OPA 1–3F 10:00–20:00／4F 11:00–23:00",
          "status": "open"
        }
      }
    },
    "oita-usa-jingu": {
      "url": "https://www.usajinguu.com/ja/news/7719",
      "summary": "上宮1/1 00–20，1/2–3 06–20，1/4–5 06–18；祈禱1/1 00–18，1/2–3 07:30–18，1/4–5 08–17。12/31–1/4單軌停駛，12/31–1/7單向參拜。寶物館1/1–5 10–16；跨年神樂23–翌04。",
      "dates": {
        "2026-12-29": {
          "hours": "上宮 06:00–18:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "上宮 06:00–18:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "跨年23:00神樂；23:45倒數",
          "status": "special",
          "note": "上宮參拜時段請見神社公告"
        },
        "2027-01-01": {
          "hours": "上宮 00:00–20:00",
          "status": "special",
          "note": "祈禱00–18；單軌停駛"
        },
        "2027-01-02": {
          "hours": "上宮 06:00–20:00",
          "status": "special",
          "note": "祈禱07:30–18；單軌停駛"
        },
        "2027-01-03": {
          "hours": "上宮 06:00–20:00",
          "status": "special",
          "note": "祈禱07:30–18；單軌停駛"
        },
        "2027-01-04": {
          "hours": "上宮 06:00–18:00",
          "status": "open",
          "note": "祈禱08–17；單軌停駛"
        },
        "2027-01-05": {
          "hours": "上宮 06:00–18:00",
          "status": "open",
          "note": "祈禱08–17"
        }
      }
    },
    "oit-amu-plaza-oita": {
      "url": "https://www.jroitacity.jp/newsevent/detail/?cd=000462",
      "summary": "12/31主館10–18、4F餐飲11–20；1/1主館、8F屋頂休，TOHO及部分店開；1/2初賣10時，北口廣場分三隊、4F餐飲11–22。不可在1/1行程推薦主館。",
      "base": {
        "hours": "主館 10:00–20:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "主館 10:00–18:00",
          "status": "short",
          "note": "4F餐飲11–20"
        },
        "2027-01-01": {
          "hours": "主館及8F屋頂休館",
          "status": "closed",
          "note": "TOHO及部分店營業；非所有車站商店閉"
        },
        "2027-01-02": {
          "hours": "主館 10:00–20:00",
          "status": "hatsuuri",
          "note": "10時初賣、北口廣場分隊；4F餐飲11–22"
        }
      }
    },
    "oit-bungo-ajikaido": {
      "url": "https://www.jroitacity.jp/newsevent/detail/?cd=000462",
      "summary": "豐後にわさき市場：12/31食品09:30–18、飲食11–20，いっぷく横丁11–21；1/1主區休仍有大分銘品藏08–21、部分店開；1/2食品09:30–21、飲食11–21、橫丁11–24。",
      "base": {
        "hours": "食品 09:30–21:00／餐飲 11:00–21:00",
        "status": "open",
        "note": "一般，各租戶例外"
      },
      "dates": {
        "2026-12-31": {
          "hours": "食品 09:30–18:00／餐飲 11:00–20:00",
          "status": "short",
          "note": "橫丁11–21"
        },
        "2027-01-01": {
          "hours": "市場主區休；指定商店營業",
          "status": "special",
          "note": "大分銘品藏08–21、部分麵包等另有營業"
        },
        "2027-01-02": {
          "hours": "食品 09:30–21:00／餐飲 11:00–21:00",
          "status": "hatsuuri",
          "note": "橫丁11–24"
        }
      }
    },
    "oit-centporta-chuomachi": {
      "url": "https://centporta.jp/category/news/",
      "summary": "1/2商店街與竹町合辦新春活動，竹町廣場；街道各店個別時段，不能推定元旦閉或1/2全店開。",
      "base": {
        "status": "unverified",
        "hours": "各店特別時段未確認"
      },
      "dates": {
        "2027-01-02": {
          "hours": "新春活動（各店時間不同）",
          "status": "special"
        }
      }
    },
    "oit-takemachi-arcade": {
      "url": "https://centporta.jp/category/news/",
      "summary": "1/2兩商店街新春活動、竹町廣場；燈飾17–翌00至2/14，店舖非同一營業時間。",
      "base": {
        "status": "unverified",
        "hours": "各店特別時段未確認"
      },
      "dates": {
        "2027-01-02": {
          "hours": "新春活動（各店時間不同）",
          "status": "special"
        }
      }
    },
    "oit-donki-dplaza": {
      "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=90",
      "summary": "正確分店ID90；繁中官網通常09–翌03，非逐日假期公告；出發前確認，不與中央町店混淆。",
      "base": {
        "status": "unverified",
        "hours": "通常09:00–翌03:00；假期未確認"
      }
    },
    "oit-opam-museum": {
      "url": "https://www.opam.jp/exhibitions/detail/a56e8223-b250-4c01-a096-1a25013ea3de",
      "summary": "展期11/13–1/11，通常10–19、星期五六至20，最終入場閉館前30分；1/1及2至20，其餘19。",
      "dates": {
        "2026-12-29": {
          "hours": "10:00–19:00",
          "status": "open",
          "note": "最終入場閉館前30分"
        },
        "2026-12-30": {
          "hours": "10:00–19:00",
          "status": "open",
          "note": "最終入場閉館前30分"
        },
        "2026-12-31": {
          "hours": "10:00–19:00",
          "status": "open",
          "note": "最終入場閉館前30分"
        },
        "2027-01-01": {
          "hours": "10:00–20:00",
          "status": "open",
          "note": "最終入場閉館前30分"
        },
        "2027-01-02": {
          "hours": "10:00–20:00",
          "status": "open",
          "note": "最終入場閉館前30分"
        },
        "2027-01-03": {
          "hours": "10:00–19:00",
          "status": "open",
          "note": "最終入場閉館前30分"
        },
        "2027-01-04": {
          "hours": "10:00–19:00",
          "status": "open",
          "note": "最終入場閉館前30分"
        },
        "2027-01-05": {
          "hours": "10:00–19:00",
          "status": "open",
          "note": "最終入場閉館前30分"
        }
      }
    },
    "oit-funai-castle": {
      "url": "https://www.city.oita.oita.jp/o204/bunkasports/shitebunkazai/1352943146749.html",
      "summary": "市府說城跡可隨時參觀、100名城印24小時；臨時停車場平日08–17是假期未保證；無天守可登。",
      "base": {
        "hours": "戶外城跡可隨時參觀",
        "status": "open",
        "note": "臨時停車場一般平日08–17，非假期保證；沒有天守可登"
      }
    },
    "oit-city-art-museum": {
      "url": "https://www.city.oita.oita.jp/o210/bunkasports/bunka/1299551972032.html",
      "summary": "12/21起逐步改修、12/28–1/4常規休、2027年4月再開予定；八日均不能安排美術館展覽。",
      "base": {
        "hours": "展覽休館（改修）",
        "status": "closed"
      }
    },
    "oit-umitamago": {
      "url": "https://www.umitamago.jp/",
      "summary": "年度09–17最後16:30，1/19–21維修休館不在範圍；12/24–1/11冬休活動。",
      "base": {
        "hours": "09:00–17:00",
        "status": "open",
        "note": "最後16:30"
      }
    },
    "oit-takasakiyama": {
      "url": "https://www.takasakiyama.jp/topics/detail/8d54546e-9411-446f-9e88-3b8bb2703b54",
      "summary": "年末年始照常09–17最終16:30；1/1–3 14時猴子命名權活動；猴群出現不保證。",
      "base": {
        "hours": "09:00–17:00",
        "status": "open",
        "note": "最後16:30；1/1–3 14時活動"
      }
    },
    "oit-yusuhara-hachimangu": {
      "url": "https://oita-yusuhara.com/2470/",
      "summary": "12/29–30授與08:30–16:30；12/31 08:30–16及23–翌日19；1/2–3 07–18，1/4–5 07–17:30。授與所非境內通宵。",
      "dates": {
        "2026-12-29": {
          "hours": "授與所 08:30–16:30",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "授與所 08:30–16:30",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "授與所 08:30–16:00＋23:00–翌19:00",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "授與所 00:00–19:00",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "授與所 07:00–18:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "授與所 07:00–18:00",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "授與所 07:00–17:30",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "授與所 07:00–17:30",
          "status": "special"
        }
      }
    },
    "oit-usuki-stone-buddhas": {
      "url": "https://sekibutsu.com/2026/12/20/15783/",
      "summary": "12/20本年公告年末年始照常09–17，最後入館16:30。",
      "base": {
        "hours": "09:00–17:00",
        "status": "open",
        "note": "最後16:30"
      }
    },
    "oit-usuki-nioza": {
      "url": "https://www.usuki-kanko.com/chinese_t",
      "summary": "戶外歷史街路與舊真光寺、周邊設施不同；本年市內設施有開館表，未確認舊真光寺逐日時段，不宣稱所有建物可進。",
      "base": {
        "status": "unverified",
        "hours": "特別時段未確認",
        "note": "戶外歷史街路與舊真光寺、周邊設施不同；本年市內設施有開館表，未確認舊真光寺逐日時段，不宣稱所有建物可進。"
      }
    },
    "oit-oka-castle": {
      "url": "https://taketa.guide/topics/detail/b8ae0722-ddb2-493c-a761-f01d91f7d39a/amp/",
      "summary": "12/31–1/3休城，其他日期一般09–17，最後16:30；竹田站觀光案內所12/29–1/3休。",
      "dates": {
        "2026-12-29": {
          "hours": "09:00–17:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "09:00–17:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "休城",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "休城",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "休城",
          "status": "closed"
        },
        "2027-01-03": {
          "hours": "休城",
          "status": "closed"
        },
        "2027-01-04": {
          "hours": "09:00–17:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "09:00–17:00",
          "status": "open"
        }
      }
    },
    "oit-harajiri-falls": {
      "url": "https://www.qsr.mlit.go.jp/n-michi/michi_no_eki/kobetu/harajiri/harajiri.html",
      "summary": "道之驛年度12/31–1/1休，非瀑布本身；農產直賣所各自安排，其他日期不保證時段。注意濕滑。",
      "base": {
        "status": "unverified",
        "hours": "戶外瀑布；設施時段未確認"
      },
      "dates": {
        "2026-12-31": {
          "hours": "瀑布戶外；道之驛休館",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "瀑布戶外；道之驛休館",
          "status": "special"
        }
      }
    },
    "oit-youme-town-beppu": {
      "url": "https://www.izumi.jp/opentime2026_2027",
      "summary": "12/29–30專門店10–21；12/31–1/2專門店10–20；1/3 10–21；食品12/29 09:30–21、12/30 09–21、12/31 09–20、1/1 10–20、1/2 09:30–20、1/3 09:30–21；1/4–5一般未核實特殊。",
      "base": {
        "status": "unverified",
        "hours": "1/4–5 特別時段未確認"
      },
      "dates": {
        "2026-12-29": {
          "hours": "專門店 10:00–21:00",
          "status": "open",
          "note": "食品09:30–21"
        },
        "2026-12-30": {
          "hours": "專門店 10:00–21:00",
          "status": "open",
          "note": "食品09–21"
        },
        "2026-12-31": {
          "hours": "專門店 10:00–20:00",
          "status": "short",
          "note": "食品09–20"
        },
        "2027-01-01": {
          "hours": "專門店 10:00–20:00",
          "status": "special",
          "note": "食品10–20"
        },
        "2027-01-02": {
          "hours": "專門店 10:00–20:00",
          "status": "short",
          "note": "食品09:30–20"
        },
        "2027-01-03": {
          "hours": "專門店 10:00–21:00",
          "status": "open",
          "note": "食品09:30–21"
        }
      }
    },
    "oit-tokiwa-beppu": {
      "url": "https://www.tokiwa-dept.co.jp/beppu/guide/hours",
      "summary": "當季2027全館營業表未確認；可找到的是去年公告，不承認1/1及1/2精確時段；普通營業和各租戶不同。",
      "base": {
        "status": "unverified",
        "hours": "本年假期時段未確認"
      }
    },
    "oit-beppu-station-market": {
      "url": "https://www.ekimachi1.com/beppu/",
      "summary": "B-Passage 12/30 09–20、12/31–1/1 09–18、1/2 09–20；BIS南館12/30 10–20、12/31 10–17、1/1休、1/2 10–18、1/3 10–20。FamilyMart24h、觀光案內12/31–1/2 08:45–16:45等例外。",
      "base": {
        "status": "unverified",
        "hours": "一般 B-Passage09–20／BIS10–20；特別未確認"
      },
      "dates": {
        "2026-12-30": {
          "hours": "B-Passage 09:00–20:00／BIS 10:00–20:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "B-Passage 09:00–18:00／BIS 10:00–17:00",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "B-Passage 09:00–18:00／BIS休",
          "status": "special",
          "note": "FamilyMart24h；部分BIS商店例外"
        },
        "2027-01-02": {
          "hours": "B-Passage 09:00–20:00／BIS 10:00–18:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "BIS 10:00–20:00；B-Passage一般09–20",
          "status": "open"
        }
      }
    },
    "oit-oita-fragrance-museum": {
      "url": "https://www.yunotabi.jp/news/article.php?d=23",
      "summary": "12/29–30、1/4起10–18最後17:30；12/31–1/3休。",
      "dates": {
        "2026-12-29": {
          "hours": "10:00–18:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "10:00–18:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "休館",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "休館",
          "status": "closed"
        },
        "2027-01-03": {
          "hours": "休館",
          "status": "closed"
        },
        "2027-01-04": {
          "hours": "10:00–18:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "10:00–18:00",
          "status": "open"
        }
      }
    },
    "oit-beppu-ropeway": {
      "url": "https://www.atpress.ne.jp/news/643315",
      "summary": "1/1原定清晨05時起、日出約07:17；晨間活動已過，營運者今日取消或實際運行未確認，勿前往追趕；冬季上山最後16:30，下山17:00，其他日09首班。12/31–1/3路線36別府西口08:20→08:42錯過日出，回別府尾班17:51（18:02往由布院），勿靠早班巴士。",
      "base": {
        "hours": "09:00–16:30（上山末班）",
        "status": "open",
        "note": "下山末17:00；天候可停"
      },
      "dates": {
        "2027-01-01": {
          "hours": "今日運行未確認（原一般09:00–16:30）",
          "status": "unverified",
          "note": "原日出早班已過，取消／實際運行未確認；日間及末班先查官網，首班公共巴士08:20不能趕日出"
        }
      }
    },
    "oit-beppu-tower": {
      "url": "https://www.yunotabi.jp/news/article.php?d=23",
      "summary": "年末年始09:30–21:30最後21，燈飾與展望台不同：12/26–31日落至23，1/1 00–00:30；1/1–3日落至23。",
      "base": {
        "hours": "09:30–21:30",
        "status": "open",
        "note": "最後21:00；外牆點燈不同"
      }
    },
    "oit-takegawara-onsen": {
      "url": "https://www.city.beppu.oita.jp/sangyou/onsen/nenmatsu.html",
      "summary": "12/29–1/3正常，普通浴06:30–22:30、砂湯08–22:30，最後21:30或額滿提早。砂浴不接受預約（現場）；6歲以上。",
      "base": {
        "hours": "普通浴 06:30–22:30／砂湯 08:00–22:30",
        "status": "open",
        "note": "砂湯最後21:30或額滿提前；現場，不接受預約"
      }
    },
    "oit-hyotan-onsen": {
      "url": "https://www.hyotan-onsen.com/2026/11/1206/",
      "summary": "普通浴09–翌01一般；12/26–1/4除家族浴以外暫停全部預約，不代表停業。假日時段以店方確認。",
      "dates": {
        "2026-12-29": {
          "hours": "通常09:00–翌01:00；預約受限",
          "status": "special",
          "note": "除家族浴外12/26–1/4停止預約"
        },
        "2026-12-30": {
          "hours": "通常09:00–翌01:00；預約受限",
          "status": "special",
          "note": "除家族浴外12/26–1/4停止預約"
        },
        "2026-12-31": {
          "hours": "通常09:00–翌01:00；預約受限",
          "status": "special",
          "note": "除家族浴外12/26–1/4停止預約"
        },
        "2027-01-01": {
          "hours": "通常09:00–翌01:00；預約受限",
          "status": "special",
          "note": "除家族浴外12/26–1/4停止預約"
        },
        "2027-01-02": {
          "hours": "通常09:00–翌01:00；預約受限",
          "status": "special",
          "note": "除家族浴外12/26–1/4停止預約"
        },
        "2027-01-03": {
          "hours": "通常09:00–翌01:00；預約受限",
          "status": "special",
          "note": "除家族浴外12/26–1/4停止預約"
        },
        "2027-01-04": {
          "hours": "通常09:00–翌01:00；預約受限",
          "status": "special",
          "note": "除家族浴外12/26–1/4停止預約"
        },
        "2027-01-05": {
          "status": "unverified",
          "hours": "通常09:00–翌01:00；假期未確認"
        }
      }
    },
    "oit-jigokumushi-kannawa": {
      "url": "https://www.city.beppu.oita.jp/doc/sisei/kouhou_koutyou/sihou/r08/r0812.pdf#page=16",
      "summary": "市報12月號12/26–1/3每日10–19；一般最後18，蒸氣與擁擠可提前，現場依次、不能預約；特別優先體驗方案12/26–1/3不受理，非工坊休館。",
      "base": {
        "hours": "10:00–19:00",
        "status": "open",
        "note": "最後18時，現場先到、額滿提前；特別預約方案至1/3不受理"
      }
    },
    "oit-myoban-yunohana": {
      "url": "https://yuno-hana.jp/top_news/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E3%81%AE%E5%96%B6%E6%A5%AD%E6%99%82%E9%96%93%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-2/",
      "summary": "小屋／賣店12/31 09–16、1/1 10–17、通常09–18；風呂12/31 10–16最後15、1/1 10–17最後16；1/2起露天10–20最後19、包場10–19最後18；餐廳12/30–1/3 11–15最後14，1/4起週末假日午餐，1/4–5休。",
      "base": {
        "hours": "小屋09:00–18:00／露天10:00–20:00",
        "status": "open",
        "note": "包場至19"
      },
      "dates": {
        "2026-12-31": {
          "hours": "小屋09:00–16:00／泡湯10:00–16:00",
          "status": "short",
          "note": "最後15:00；餐廳11–15"
        },
        "2027-01-01": {
          "hours": "小屋及泡湯10:00–17:00",
          "status": "special",
          "note": "泡湯最後16:00，餐廳11–15"
        },
        "2027-01-02": {
          "hours": "小屋09:00–18:00／露天10:00–20:00",
          "status": "open",
          "note": "包場至19；餐廳11–15"
        },
        "2027-01-03": {
          "hours": "小屋09:00–18:00／露天10:00–20:00",
          "status": "open",
          "note": "包場至19；餐廳11–15"
        },
        "2027-01-04": {
          "hours": "小屋09:00–18:00／露天10:00–20:00",
          "status": "open",
          "note": "包場至19；餐廳週一休"
        },
        "2027-01-05": {
          "hours": "小屋09:00–18:00／露天10:00–20:00",
          "status": "open",
          "note": "包場至19；餐廳週二休"
        }
      }
    },
    "oit-okamotoya-pudding": {
      "url": "https://jigoku-prin.com/shop/",
      "summary": "賣店普通08:30–18:30，餐最後17:30、店內至18；12/26–1/5配送/網上訂單停而非實體休。山の湯4/1起休業，別誤認泡湯。",
      "base": {
        "status": "unverified",
        "hours": "通常08:30–18:30；假期未確認",
        "note": "配送停至1/5；店內至18:00；山の湯休業"
      }
    },
    "oit-beppu-park": {
      "url": "https://www.city.beppu.oita.jp/sisetu/kouen_tyuusyajyou/03kouen_03-01beppu.html",
      "summary": "戶外公園，東面付費停車一般07–23全年無休；不等同公園大門全部時間；體育設施獨立。",
      "base": {
        "status": "unverified",
        "hours": "特別時段未確認",
        "note": "戶外公園，東面付費停車一般07–23全年無休；不等同公園大門全部時間；體育設施獨立。"
      }
    },
    "oit-shidaka-lake": {
      "url": "https://www.city.beppu.oita.jp/sisetu/sangyou_kankou/11kankou_11-01sidakako.html",
      "summary": "湖旁賣店一般08–17、日間停車場08–19；假期租船/夜間入口未驗證。12/31–1/3路線36別府13:40→湖14:08，回程11:50或17:45，下午只可17:45；鄰近Forest Adventure 12/31–1/3休，1/4 12:30開。",
      "base": {
        "status": "unverified",
        "hours": "湖畔賣店通常08–17；假期未確認",
        "note": "停車通常08–19；租船及夜間未確認"
      }
    },
    "oit-kijima-kogen": {
      "url": "https://www.yunotabi.jp/news/article.php?d=23",
      "summary": "12/29–1/3官方10–17；1/1–3活動；12/27多個機動設施因雪停，未來未保證。1/4–5以日曆為準。",
      "dates": {
        "2026-12-29": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "天氣可致設施停運"
        },
        "2026-12-30": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "天氣可致設施停運"
        },
        "2026-12-31": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "天氣可致設施停運"
        },
        "2027-01-01": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "天氣可致設施停運"
        },
        "2027-01-02": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "天氣可致設施停運"
        },
        "2027-01-03": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "天氣可致設施停運"
        },
        "2027-01-04": {
          "status": "unverified",
          "hours": "日曆確認"
        },
        "2027-01-05": {
          "status": "unverified",
          "hours": "日曆確認"
        }
      }
    },
    "oit-suginoi-tanayu": {
      "url": "https://suginoi.orixhotelsandresorts.com/contents/aquagarden/",
      "summary": "日歸棚湯09–23最終22；Aqua Garden11–22；12/28–1/3日歸特價成人3200兒童2300日圓，不能把兩設施都寫09–23。天候或設施因素可變。",
      "dates": {
        "2026-12-29": {
          "hours": "棚湯 09:00–23:00／Aqua 11:00–22:00",
          "status": "special",
          "note": "日歸特價成人3200／兒童2300日圓；棚湯最終22:00"
        },
        "2026-12-30": {
          "hours": "棚湯 09:00–23:00／Aqua 11:00–22:00",
          "status": "special",
          "note": "日歸特價成人3200／兒童2300日圓；棚湯最終22:00"
        },
        "2026-12-31": {
          "hours": "棚湯 09:00–23:00／Aqua 11:00–22:00",
          "status": "special",
          "note": "日歸特價成人3200／兒童2300日圓；棚湯最終22:00"
        },
        "2027-01-01": {
          "hours": "棚湯 09:00–23:00／Aqua 11:00–22:00",
          "status": "special",
          "note": "日歸特價成人3200／兒童2300日圓；棚湯最終22:00"
        },
        "2027-01-02": {
          "hours": "棚湯 09:00–23:00／Aqua 11:00–22:00",
          "status": "special",
          "note": "日歸特價成人3200／兒童2300日圓；棚湯最終22:00"
        },
        "2027-01-03": {
          "hours": "棚湯 09:00–23:00／Aqua 11:00–22:00",
          "status": "special",
          "note": "日歸特價成人3200／兒童2300日圓；棚湯最終22:00"
        },
        "2027-01-04": {
          "hours": "棚湯 09:00–23:00／Aqua 11:00–22:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "棚湯 09:00–23:00／Aqua 11:00–22:00",
          "status": "open"
        }
      }
    },
    "oit-yukemuri-observatory": {
      "url": "https://beppu-tourism.com/spot/yukemuri-tenbodai/",
      "summary": "普通08–21；蒸氣點燈週六日及國定假日19–21（1/1–3），不可每晚保證。陡坡、停車8位。",
      "base": {
        "hours": "08:00–21:00",
        "status": "open",
        "note": "週六日及國定假日19–21點燈"
      }
    },
    "oit-hachiman-kamado": {
      "url": "https://hachimannkamado.sub.jp/jinnjyaannai.html",
      "summary": "神社年度1/1神事，未有本年確切參拜／授與／祈禱時間；不引用舊年。",
      "base": {
        "status": "unverified",
        "hours": "特別時段未確認",
        "note": "神社年度1/1神事，未有本年確切參拜／授與／祈禱時間；不引用舊年。"
      }
    },
    "oit-hachiman-asami": {
      "url": "https://www.asami.or.jp/",
      "summary": "神社本年巫女招募但無本年確切開門／授與／祈禱時段。",
      "base": {
        "status": "unverified",
        "hours": "特別時段未確認",
        "note": "神社本年巫女招募但無本年確切開門／授與／祈禱時段。"
      }
    },
    "oit-yufuin-yunotsubo": {
      "url": "https://www.visit-oita.jp/spots/detail/4357",
      "summary": "戶外街路，店舖時段各自；1/1由布市觀光交流中心整館休、寄存與手提行李同日不能提取，12/31 09–17（Chikki至16:30）；由布院之森全車指定。",
      "base": {
        "status": "unverified",
        "hours": "戶外街道；各店時段未確認"
      },
      "dates": {
        "2026-12-31": {
          "hours": "街道各店；觀光中心09:00–17:00",
          "status": "short",
          "note": "Chikki寄存至16:30"
        },
        "2027-01-01": {
          "hours": "街道各店；觀光中心全館休",
          "status": "special",
          "note": "當日不能寄存或提取此前寄存行李"
        }
      }
    },
    "oit-kinrin-lake": {
      "url": "https://www.visit-oita.jp/spots/detail/4362",
      "summary": "改正誤連結。戶外散策路，晨霧取決天氣及溫差；咖啡店／設施另行確認；不保證日出。",
      "base": {
        "status": "unverified",
        "hours": "特別時段未確認",
        "note": "改正誤連結。戶外散策路，晨霧取決天氣及溫差；咖啡店／設施另行確認；不保證日出。"
      }
    },
    "oit-yufuin-floral-village": {
      "url": "https://floral-village.com/about",
      "summary": "普通09:30–17:30，假期逐日及付費設施未確認，別把整個村按同一營業鐘。",
      "base": {
        "status": "unverified",
        "hours": "通常09:30–17:30；假期未確認"
      }
    },
    "oit-comico-art-yufuin": {
      "url": "https://www.camy.oita.jp/information",
      "summary": "12/1公佈12/9、23休；12/14公佈1/6、20休；範圍內無例休，09:30–17最後16，預約優先，空位可即場，無停車場。",
      "base": {
        "hours": "09:30–17:00",
        "status": "open",
        "note": "最後16:00；預約優先，有空位可即場"
      }
    },
    "oit-yufuin-showakan": {
      "url": "https://showakan.jp/yufuin/",
      "summary": "現營運者普通09–17全年無休；原網址不可讀，未找到2027元旦休館公告，移除舊1/1確定閉及17:30。",
      "base": {
        "status": "unverified",
        "hours": "通常09:00–17:00；假期未確認",
        "note": "官方一般年中無休，未確認1/1特別公告"
      }
    },
    "oit-sagiridai-observatory": {
      "url": "https://www.visit-oita.jp/spots/detail/4361",
      "summary": "戶外山路展望台、駐車處無假期鐘，標高680m冬季積雪冰滑；當日道路查核。",
      "base": {
        "status": "unverified",
        "hours": "特別時段未確認",
        "note": "戶外山路展望台、駐車處無假期鐘，標高680m冬季積雪冰滑；當日道路查核。"
      }
    },
    "oit-unagihime-shrine": {
      "url": "https://yufuin.gr.jp/spot/spot-1274/",
      "summary": "本地官方觀光一般無定休，未有本年授與、參拜時段。",
      "base": {
        "status": "unverified",
        "hours": "特別時段未確認",
        "note": "本地官方觀光一般無定休，未有本年授與、參拜時段。"
      }
    },
    "oit-kokonoe-yume-bridge": {
      "url": "https://www.yumeooturihashi.com/information/",
      "summary": "冬季08:30–17最後16:30，年中無休但大雪強風等限入。1/1門票大人由500增1000、兒童200增500，舊券需補差價；天空館2號休與橋不同。 2號輕食店12/30–1/3休，1號紀念品正常。",
      "base": {
        "hours": "08:30–17:00",
        "status": "open",
        "note": "最後16:30；惡劣天氣可限入"
      },
      "dates": {
        "2026-12-29": {
          "hours": "08:30–17:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "08:30–17:00",
          "status": "open",
          "note": "天空館2號輕食休"
        },
        "2026-12-31": {
          "hours": "08:30–17:00",
          "status": "open",
          "note": "天空館2號輕食休"
        },
        "2027-01-01": {
          "hours": "08:30–17:00",
          "status": "special",
          "note": "門票新價成人1000／兒童500；天空館2號休"
        },
        "2027-01-02": {
          "hours": "08:30–17:00",
          "status": "special",
          "note": "門票新價；天空館2號休"
        },
        "2027-01-03": {
          "hours": "08:30–17:00",
          "status": "special",
          "note": "門票新價；天空館2號休"
        },
        "2027-01-04": {
          "hours": "08:30–17:00",
          "status": "open",
          "note": "新門票價"
        },
        "2027-01-05": {
          "hours": "08:30–17:00",
          "status": "open",
          "note": "新門票價"
        }
      }
    },
    "oit-kuju-ski-resort": {
      "url": "https://www.kujyuski.co.jp/media-contents/165",
      "summary": "12/29–31 08:30–17:30；1/1–3 08:30–20夜滑及假日價；1/4–5不在公告。12/27道路普通輪胎不能通行，冬胎或金屬鏈；當日再查。",
      "dates": {
        "2026-12-29": {
          "hours": "08:30–17:30",
          "status": "special",
          "note": "假日費率",
          "accessWarning": "12/27官方路況：普通胎不能到，冬胎或金屬鏈；出發當日查路況。"
        },
        "2026-12-30": {
          "hours": "08:30–17:30",
          "status": "special",
          "note": "假日費率",
          "accessWarning": "12/27官方路況：普通胎不能到，冬胎或金屬鏈；出發當日查路況。"
        },
        "2026-12-31": {
          "hours": "08:30–17:30",
          "status": "special",
          "note": "假日費率",
          "accessWarning": "12/27官方路況：普通胎不能到，冬胎或金屬鏈；出發當日查路況。"
        },
        "2027-01-01": {
          "hours": "08:30–20:00",
          "status": "special",
          "note": "夜滑及假日費率",
          "accessWarning": "12/27官方路況：普通胎不能到，冬胎或金屬鏈；出發當日查路況。"
        },
        "2027-01-02": {
          "hours": "08:30–20:00",
          "status": "special",
          "note": "夜滑及假日費率",
          "accessWarning": "12/27官方路況：普通胎不能到，冬胎或金屬鏈；出發當日查路況。"
        },
        "2027-01-03": {
          "hours": "08:30–20:00",
          "status": "special",
          "note": "夜滑及假日費率",
          "accessWarning": "12/27官方路況：普通胎不能到，冬胎或金屬鏈；出發當日查路況。"
        },
        "2027-01-04": {
          "status": "unverified",
          "hours": "1/4–5 未在公告內",
          "accessWarning": "12/27官方路況：普通胎不能到，冬胎或金屬鏈；出發當日查路況。"
        },
        "2027-01-05": {
          "status": "unverified",
          "hours": "1/4–5 未在公告內",
          "accessWarning": "12/27官方路況：普通胎不能到，冬胎或金屬鏈；出發當日查路況。"
        }
      }
    },
    "oit-kuju-flower-park": {
      "url": "https://kuju-flower-park.com/",
      "summary": "12/1–2/28冬休全八日閉；4/1正式開園。",
      "base": {
        "hours": "冬季全面休園",
        "status": "closed"
      }
    },
    "oit-african-safari": {
      "url": "https://africansafari.co.jp/news/%E3%82%B7%E3%83%AB%E3%83%90%E3%83%BC%E3%82%A6%E3%82%A3%E3%83%BC%E3%82%AF%E3%81%AE%E5%96%B6%E6%A5%AD%E6%99%82%E9%96%93%E3%81%AB%E3%81%A4%E3%81%8D%E3%81%BE%E3%81%97%E3%81%A6/",
      "summary": "入園受付12/29–31 08:50–15:30、1/1–3 08:20–15:30、1/4 08:50–15:30，閉園16；動物區受付開始25分鐘後開，Jungle Bus現場先到售完即止。12/27因雪冰休園，12/28擬正常但朝08判斷，未來不能保證。1/5一般。",
      "dates": {
        "2026-12-29": {
          "hours": "受付 08:50–15:30；閉園16:00",
          "status": "open",
          "accessWarning": "12/27因雪冰休園，未來營運需當日確認。"
        },
        "2026-12-30": {
          "hours": "受付 08:50–15:30；閉園16:00",
          "status": "open",
          "accessWarning": "12/27因雪冰休園，未來營運需當日確認。"
        },
        "2026-12-31": {
          "hours": "受付 08:50–15:30；閉園16:00",
          "status": "open",
          "accessWarning": "12/27因雪冰休園，未來營運需當日確認。"
        },
        "2027-01-01": {
          "hours": "受付 08:20–15:30；閉園16:00",
          "status": "special",
          "accessWarning": "12/27因雪冰休園，未來營運需當日確認。"
        },
        "2027-01-02": {
          "hours": "受付 08:20–15:30；閉園16:00",
          "status": "special",
          "accessWarning": "12/27因雪冰休園，未來營運需當日確認。"
        },
        "2027-01-03": {
          "hours": "受付 08:20–15:30；閉園16:00",
          "status": "special",
          "accessWarning": "12/27因雪冰休園，未來營運需當日確認。"
        },
        "2027-01-04": {
          "hours": "受付 08:50–15:30；閉園16:00",
          "status": "open",
          "accessWarning": "12/27因雪冰休園，未來營運需當日確認。"
        },
        "2027-01-05": {
          "hours": "一般受付 08:50–15:30；閉園16:00",
          "status": "open",
          "accessWarning": "12/27因雪冰休園，未來營運需當日確認。"
        }
      }
    },
    "oit-yabakei-aonodomon": {
      "url": "https://www.city-nakatsu.jp/doc/2026090700024/",
      "summary": "9月落石後車輛禁行仍維持；4月行人通行公告非9月後全面保證，當地標示、另行道路確認。耶馬溪整區與洞門不等同。",
      "base": {
        "status": "unverified",
        "hours": "車輛禁行；行人須現場確認",
        "accessWarning": "9月落石後車輛禁行；4月行人通行公告不可當作未來通行保證。"
      }
    },
    "oit-nakatsu-castle": {
      "url": "https://www.city-nakatsu.jp/doc/2013100100011/",
      "summary": "市府一般09–17全年無休，最終16:30；營運者網站未能取得當季公告，不能確認1/1天守休、庭園免費。",
      "base": {
        "status": "unverified",
        "hours": "通常09:00–17:00；假期未確認",
        "note": "最後16:30；元旦特別公告未取得"
      }
    },
    "oit-showa-no-machi": {
      "url": "https://www.city.bungotakada.oita.jp/site/showanomachi/30096.html",
      "summary": "浪漫藏12/29 10–17、12/30–31休、1/1–2 10–15（teamLab休）、1/3 09–17、1/4–5 10–17；南藏餐廳12/29–1/4休，街區展示與迷路12/29–1/3休，1/4起；個店各自。",
      "dates": {
        "2026-12-29": {
          "hours": "浪漫藏 10:00–17:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "浪漫藏休；街道各店另計",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "浪漫藏休；街道各店另計",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "浪漫藏 10:00–15:00",
          "status": "special",
          "note": "teamLab休；南藏餐廳休"
        },
        "2027-01-02": {
          "hours": "浪漫藏 10:00–15:00",
          "status": "special",
          "note": "teamLab休；南藏餐廳休"
        },
        "2027-01-03": {
          "hours": "浪漫藏 09:00–17:00",
          "status": "open",
          "note": "南藏餐廳休"
        },
        "2027-01-04": {
          "hours": "浪漫藏 10:00–17:00",
          "status": "open",
          "note": "南藏餐廳休"
        },
        "2027-01-05": {
          "hours": "浪漫藏 10:00–17:00",
          "status": "open"
        }
      }
    },
    "oit-fukiji-temple": {
      "url": "https://www.city.bungotakada.oita.jp/site/showanomachi/1251.html",
      "summary": "通常08:30–16:30，國寶大堂修復中另展示阿彌陀三尊；本年多日精確開放未確認。",
      "base": {
        "status": "unverified",
        "hours": "通常08:30–16:30；假期未確認"
      }
    },
  // Kagoshima individual venue audit, 2026-12-27 JST.
    "kagoshima-amu": {
      "url": "https://www.jrkagoshimacity.com/newsevent/detail/?cd=002442",
      "summary": "12/31 10–18、1/1主館及Premium一般休館，電影常態、Premium Starbucks08–18/KFC10–20/Subway10–19/FamilyMart常態；摩天輪休。1/2恢復普通10–20。",
      "base": {
        "hours": "10:00–20:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "主館及Premium一般休館",
          "status": "closed",
          "note": "電影、Premium Starbucks08–18/KFC10–20/Subway10–19/FamilyMart例外；摩天輪休"
        },
        "2027-01-02": {
          "hours": "10:00–20:00",
          "status": "hatsuuri"
        }
      }
    },
    "kagoshima-yamakataya": {
      "url": "https://www.yamakataya.co.jp/pages/nenmatu",
      "summary": "12/29–30至18:30，12/31至18，1/1休，1/2至18（10時初商），1/3至18:30，之後通常10–19。",
      "base": {
        "hours": "10:00–19:00",
        "status": "open"
      },
      "dates": {
        "2026-12-29": {
          "hours": "10:00–18:30",
          "status": "short"
        },
        "2026-12-30": {
          "hours": "10:00–18:30",
          "status": "short"
        },
        "2026-12-31": {
          "hours": "10:00–18:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "元旦休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "10:00–18:00",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "10:00–18:30",
          "status": "short"
        }
      }
    },
    "kagoshima-senganen": {
      "url": "https://www.senganen.jp/events/new-year-events2027/",
      "summary": "仙巖園09–17無休，1/1–3新春活動，和服入場免費、12/25–1/11高中及中小學生免費，其他體驗/餐飲另計。渡輪分開，非通宵，末班島→市23:00、市→島23:30。",
      "base": {
        "hours": "仙巖園 09:00–17:00",
        "status": "open"
      },
      "dates": {
        "2027-01-01": {
          "hours": "仙巖園 09:00–17:00",
          "status": "special",
          "note": "和服免費、新春活動；渡輪非通宵"
        },
        "2027-01-02": {
          "hours": "仙巖園 09:00–17:00",
          "status": "special",
          "note": "和服免費、新春活動；渡輪非通宵"
        },
        "2027-01-03": {
          "hours": "仙巖園 09:00–17:00",
          "status": "special",
          "note": "和服免費、新春活動；渡輪非通宵"
        }
      }
    },
    "kagoshima-terukuni": {
      "url": "https://terukunijinja.jp/news/219/",
      "summary": "12/31 23:30至1/1 03特定道路行人專用；車祓1/8起，普通祈願受付09–16:30非假期門禁，R9精確時段未確認。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      },
      "dates": {
        "2026-12-31": {
          "status": "unverified",
          "hours": "參拜時間待確認",
          "note": "23:30起行人管制"
        },
        "2027-01-01": {
          "status": "unverified",
          "hours": "參拜時間待確認",
          "note": "行人管制至03:00"
        },
        "2027-01-02": {
          "status": "unverified",
          "hours": "參拜時間待確認",
          "note": "車祓1/8起"
        },
        "2027-01-03": {
          "status": "unverified",
          "hours": "參拜時間待確認",
          "note": "車祓1/8起"
        },
        "2027-01-04": {
          "status": "unverified",
          "hours": "參拜時間待確認",
          "note": "車祓1/8起"
        },
        "2027-01-05": {
          "status": "unverified",
          "hours": "參拜時間待確認",
          "note": "車祓1/8起"
        }
      }
    },
    "koj-lika-1920": {
      "url": "https://li-ka1920.jp/info/archives/51",
      "summary": "12/31 10–18，1/1主體休（有例外），1/2 10–20；2F全面更新工程，牙醫專用入口，12/29–1/4休診；1F多間飲食除夕至22。",
      "base": {
        "status": "unverified",
        "hours": "普通營業；各店不同",
        "note": "2F更新工程"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00",
          "status": "short",
          "note": "1F餐廳個別至22:00"
        },
        "2027-01-01": {
          "hours": "元旦主體休館；個別店例外",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "10:00–20:00",
          "status": "hatsuuri"
        }
      }
    },
    "koj-chuo-meihinkan-yatai": {
      "url": "https://jrkagoshimacity.pictona.jp/scc-admin/asset/jrkagoshimacity/000002/000002/3091e464.pdf",
      "summary": "JRさつまち鹿兒島銘品藏12/29–1/1常態，1/2–3 07–20；其他土產店12/31及1/1 10–18，ぐるめ横丁多間1/1休（咖啡等例外）。與Li-Ka屋台村獨立。",
      "base": {
        "status": "unverified",
        "hours": "各店時段另查"
      },
      "dates": {
        "2026-12-31": {
          "hours": "部分土產店 10:00–18:00",
          "status": "short",
          "note": "鹿兒島銘品藏正常"
        },
        "2027-01-01": {
          "hours": "部分土產店 10:00–18:00",
          "status": "special",
          "note": "鹿兒島銘品藏正常；多間ぐるめ横丁休業"
        },
        "2027-01-02": {
          "hours": "鹿兒島銘品藏 07:00–20:00",
          "status": "special",
          "note": "其他店通常"
        },
        "2027-01-03": {
          "hours": "鹿兒島銘品藏 07:00–20:00",
          "status": "special",
          "note": "其他店通常"
        }
      }
    },
    "koj-bic-camera-chuo": {
      "url": "https://jrkagoshimacity.pictona.jp/scc-admin/asset/jrkagoshimacity/000002/000002/3091e464.pdf",
      "summary": "AMUWE JR鹿兒島中央站2F，12/31及1/1 10–19，1/2 10–20，1/3常態，非AMU主館元旦閉館。",
      "base": {
        "status": "unverified",
        "hours": "普通營業；分店時刻另查"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–19:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "10:00–19:00",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "10:00–20:00",
          "status": "hatsuuri"
        }
      }
    },
    "koj-aeon-mall-kagoshima": {
      "url": "https://kagoshimabay.aeon-kyushu.info/guide/hours",
      "summary": "現名AEON Mall KAGOSHIMA BAY；AEON直營12/31–1/1 09–21（一般09–23），1/1–3 10–18縁日；專門店整體時段未核，各店查。",
      "base": {
        "status": "unverified",
        "hours": "普通AEON直營 09:00–23:00；專門店另查"
      },
      "dates": {
        "2026-12-31": {
          "hours": "AEON直營 09:00–21:00",
          "status": "short",
          "note": "專門店時段另查"
        },
        "2027-01-01": {
          "hours": "AEON直營 09:00–21:00",
          "status": "special",
          "note": "縁日10–18；專門店另查"
        },
        "2027-01-02": {
          "hours": "縁日 10:00–18:00",
          "status": "special",
          "note": "直營通常；專門店另查"
        },
        "2027-01-03": {
          "hours": "縁日 10:00–18:00",
          "status": "special",
          "note": "直營通常；專門店另查"
        }
      }
    },
    "koj-opsia-misumi": {
      "url": "https://www.opsia.jp/142859/",
      "summary": "12/31本館20時閉，1/1 10時開（部分店例外），MaxValu 24小時。各店另表。",
      "base": {
        "status": "unverified",
        "hours": "各店時段另查"
      },
      "dates": {
        "2026-12-31": {
          "hours": "本館至20:00",
          "status": "short",
          "note": "MaxValu 24小時"
        },
        "2027-01-01": {
          "hours": "本館10:00起",
          "status": "hatsuuri",
          "note": "部分店例外；MaxValu 24小時"
        }
      }
    },
    "koj-ishin-furusato": {
      "url": "https://www.city.kagoshima.lg.jp/kanshin/shisetsu/kanko/034.html",
      "summary": "12/14市政府確認2026/11/24–2027/1/22整修休館，1/23預計重開。",
      "base": {
        "hours": "整修休館至2027/1/22",
        "status": "closed"
      }
    },
    "koj-centerrace-tenmonkan": {
      "url": "https://centerrace.com/news-event/contents/2329",
      "summary": "12/31 10–17（餐廳11–17），1/1主館休，ANNEX磯丸水產等獨立；1/2–3商店10–20餐廳11–20，1/4常態。別館及圖書館非主館時刻。",
      "base": {
        "hours": "10:00–20:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–17:00",
          "status": "short",
          "note": "餐廳11–17"
        },
        "2027-01-01": {
          "hours": "主館休館",
          "status": "closed",
          "note": "ANNEX磯丸水產常態；圖書館另查"
        },
        "2027-01-02": {
          "hours": "10:00–20:00",
          "status": "hatsuuri",
          "note": "餐廳11–20"
        },
        "2027-01-03": {
          "hours": "10:00–20:00",
          "status": "open",
          "note": "餐廳11–20"
        }
      }
    },
    "koj-maruya-gardens": {
      "url": "https://www.maruya-gardens.com/information/2026/new-year-hours-2026-2027/",
      "summary": "12/31全館10–18，1/1休，1/2 09:30–20，1/3通常，1/4起正常；餐廳特殊及兩停車場24小時。",
      "base": {
        "hours": "10:00–20:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "09:30–20:00",
          "status": "hatsuuri"
        }
      }
    },
    "koj-tenmonkan-arcade": {
      "url": "https://tenmonkan.info/post-26090/",
      "summary": "官方1/2商店街初商活動（餅撒、神輿、太鼓），非全商店一個時刻；各店營業另查。原百萬燈飾已結束。",
      "base": {
        "status": "unverified",
        "hours": "公共商店街；各店另查"
      },
      "dates": {
        "2027-01-02": {
          "hours": "各會場初商活動",
          "status": "special",
          "note": "12:00中町餅撒、14:00新春神輿；各店另查"
        }
      }
    },
    "koj-donki-tenmonkan": {
      "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=355",
      "summary": "普通09–翌04，正確分店355（舊479有誤）；假期特殊時段未確認，非24小時。",
      "base": {
        "status": "unverified",
        "hours": "普通09:00–翌04:00；假期未確認"
      }
    },
    "koj-shiroyama-observatory": {
      "url": "https://www.kagoshima-yokanavi.jp/spot/10002",
      "summary": "戶外展望台及約2公里步道，夜景不等於設施通宵營業，交通另查。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-reimeikan": {
      "url": "https://www.pref.kagoshima.jp/reimeikan/2ftemporarysuspension.html",
      "summary": "通常09–18最後17:30，12/31–1/2休、1/4週一休；常設2F 12/1–4/26停止利用，1F/3F開館日可見。",
      "base": {
        "hours": "09:00–18:00",
        "status": "open",
        "note": "常設2F停止利用；1F/3F開館日可見"
      },
      "dates": {
        "2026-12-31": {
          "hours": "年末休館",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "元旦休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "年始休館",
          "status": "closed"
        },
        "2027-01-04": {
          "hours": "週一休館日",
          "status": "closed"
        }
      }
    },
    "koj-city-art-museum": {
      "url": "https://www.city.kagoshima.lg.jp/artmuseum/",
      "summary": "12/28–1/1休，1/2–3 09:30–18最後17:30，1/4休，1/5通常。",
      "dates": {
        "2026-12-29": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "09:30–18:00",
          "status": "open"
        },
        "2027-01-03": {
          "hours": "09:30–18:00",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "週一例休",
          "status": "closed"
        },
        "2027-01-05": {
          "hours": "09:30–18:00",
          "status": "open"
        }
      }
    },
    "koj-tsurumaru-castle": {
      "url": "https://www.kagoshima-yokanavi.jp/spot/20047",
      "summary": "御樓門戶外歷史遺構，不等於黎明館開館；通常有點燈，假期特別時段未核。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-saigo-statue": {
      "url": "https://www.kagoshima-yokanavi.jp/spot/10005",
      "summary": "戶外銅像與道路對面拍照設施，舊10006不對應；無跨年封閉證據，但不能保證交通無限制。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-kurobuta-dining": {
      "url": "https://ichiniisan.jp/news/",
      "summary": "12/1餐飲集團公告各分店營業日與時間不同，12/31售完可提早收；天文館一般11–21:30（最後21），新年例外。不可保證全街營業。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-mujyaki-shirokuma": {
      "url": "https://mujyaki.co.jp/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E5%96%B6%E6%A5%AD%E6%99%82%E9%96%93%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/",
      "summary": "本店1F/2F 12/29–30 11–20、12/31及1/1休，1/2–3 11–20，1/4起11–19；AMU支店12/31 10–18、1/1休，1/2–3 10–20。無預約。",
      "dates": {
        "2026-12-29": {
          "hours": "11:00–20:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "11:00–20:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "本店休；AMU支店10:00–18:00",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "全分店休業",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "11:00–20:00",
          "status": "open"
        },
        "2027-01-03": {
          "hours": "11:00–20:00",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "11:00–19:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "11:00–19:00",
          "status": "open"
        }
      }
    },
    "koj-aquarium-ioworld": {
      "url": "https://ioworld.jp/information",
      "summary": "市12月公告12/28–1/4每日開，通常09:30–18最後17，1/5通常無休。"
    },
    "koj-waterfront-park": {
      "url": "https://mice.jnto.go.jp/organizer-support/search/venue-detail/401.html",
      "summary": "Dolphin Port已結束營業；僅水岸戶外公園可用，無跨年特別時刻，不要安排原商場。",
      "base": {
        "status": "unverified",
        "hours": "戶外公園；原Dolphin Port已結業"
      }
    },
    "koj-hirakawa-zoo": {
      "url": "https://hirakawazoo.jp/info/hours/",
      "summary": "12/29–1/1休，1/2–5 09–17最後16，部分動物更早；按園方公告。"
    },
    "koj-fish-market": {
      "url": "https://www.city.kagoshima.lg.jp/gyorui/sangyo/shijo/gyorui/calendar.html",
      "summary": "批發市場交易12/29–30開、12/31–1/4休、1/5開；市明確不對一般消費者售賣，餐廳另計。",
      "dates": {
        "2026-12-29": {
          "hours": "批發交易日；不對一般客售賣",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "批發交易日；不對一般客售賣",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "批發市場休；餐廳另查",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "批發市場休；餐廳另查",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "批發市場休；餐廳另查",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "批發市場休；餐廳另查",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "批發市場休；餐廳另查",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "批發開市；不對一般客售賣",
          "status": "special"
        }
      }
    },
    "koj-sakurajima-yunohira": {
      "url": "https://www.city.kagoshima.lg.jp/kanshin/shisetsu/kanko/010.html",
      "summary": "普通展望設施09–17年中無休；12/25 JMA警戒3級，距南岳/昭和火口約2公里警戒；跨年道路、安全、設施及接駁另查。 戶外景觀並非安全保證。",
      "base": {
        "status": "unverified",
        "hours": "普通展望設施09:00–17:00；假期未確認",
        "note": "火山警戒及道路另查"
      }
    },
    "koj-sakurajima-footbath": {
      "url": "https://www.sakurajima.gr.jp/spot/4094.html",
      "summary": "戶外公園普通自由進入；足湯09–日落，非24小時；火山天候可變。",
      "base": {
        "status": "unverified",
        "hours": "普通足湯09:00–日落；假期未確認"
      }
    },
    "koj-sakurajima-visitor-center": {
      "url": "https://visitor.sakurajima.gr.jp/",
      "summary": "中心09–17，年中無休；火山警報可影響交通，非保證開放。",
      "base": {
        "hours": "09:00–17:00",
        "status": "open",
        "note": "年中無休；警報可能影響開放"
      }
    },
    "koj-arimura-lava": {
      "url": "https://www.kagoshima-yokanavi.jp/spot/10046",
      "summary": "戶外遊步道約1公里；現況火山3級，接近火山側，不能保證出行安全，查管制及現場。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-kurokami-torii": {
      "url": "https://www.sakurajima.gr.jp/spot/4099.html",
      "summary": "戶外鳥居與本殿，無假期授與/門禁時刻，火山及道路另查。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-akamizu-scream": {
      "url": "https://www.kagoshima-kankou.com/guide/50974",
      "summary": "戶外展望廣場所見雕像，非商業設施，無逐日時間，警戒3及道路另查。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-kirishima-jingu": {
      "url": "https://kirishimajingu.or.jp/uncategorized/%E4%BB%A4%E5%92%8C9%E5%B9%B4%E3%80%80%E5%88%9D%E8%A9%A3%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85/",
      "summary": "授與1/1 00–22、1/2 07–21、1/3 07–20、1/4起08–17:30；祈願1/1 00–19、1/2 08–18:30、1/3 08–18、1/4起08–17，非參拜門禁。 禮品、祈願與境內參拜時段分開。",
      "dates": {
        "2026-12-29": {
          "status": "unverified",
          "hours": "普通授與時段；假期未確認"
        },
        "2026-12-30": {
          "status": "unverified",
          "hours": "普通授與時段；假期未確認"
        },
        "2026-12-31": {
          "status": "unverified",
          "hours": "除夕授與／參拜時間待確認"
        },
        "2027-01-01": {
          "hours": "授與所 00:00–22:00",
          "status": "special",
          "note": "祈願00–19"
        },
        "2027-01-02": {
          "hours": "授與所 07:00–21:00",
          "status": "special",
          "note": "祈願08–18:30"
        },
        "2027-01-03": {
          "hours": "授與所 07:00–20:00",
          "status": "special",
          "note": "祈願08–18"
        },
        "2027-01-04": {
          "hours": "授與所 08:00–17:30",
          "status": "open",
          "note": "祈願08–17"
        },
        "2027-01-05": {
          "hours": "授與所 08:00–17:30",
          "status": "open",
          "note": "祈願08–17"
        }
      }
    },
    "koj-kirishima-shinwa": {
      "url": "https://www.shinwanosato.jp/2026/12/post-589/",
      "summary": "全期09–17，餐廳11–15且週三定休（12/30）；限定餐單，戶外設施天候可停。",
      "base": {
        "hours": "09:00–17:00",
        "status": "open",
        "note": "餐廳11–15；天候可能停"
      },
      "dates": {
        "2026-12-30": {
          "hours": "09:00–17:00",
          "status": "special",
          "note": "餐廳週三定休"
        }
      }
    },
    "koj-kirishima-onsen-market": {
      "url": "https://www.city-kirishima.jp/kanko/kankoshisetsunenmatsunenshi.html",
      "summary": "觀光案內所12/30–1/2休，12/29開；餐廳及賣店各自營業，與市場整體開放分開。",
      "base": {
        "status": "unverified",
        "hours": "各店時段另查"
      },
      "dates": {
        "2026-12-29": {
          "hours": "觀光案內所正常；各店另查",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "觀光案內所休；餐廳賣店另查",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "觀光案內所休；餐廳賣店另查",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "觀光案內所休；餐廳賣店另查",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "觀光案內所休；餐廳賣店另查",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "觀光案內所正常；各店另查",
          "status": "special"
        }
      }
    },
    "koj-kirishima-open-air-museum": {
      "url": "https://open-air-museum.org/schedule",
      "summary": "12/28–1/2休，1/3 09–17最後16:30，1/4週一休，1/5通常；JR肥薩線局部運休查交通。",
      "dates": {
        "2026-12-29": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2027-01-03": {
          "hours": "09:00–17:00",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "週一例休",
          "status": "closed"
        },
        "2027-01-05": {
          "hours": "09:00–17:00",
          "status": "open"
        }
      }
    },
    "koj-takachiho-farm": {
      "url": "https://www.takachiho-bokujou.co.jp/news/20261215-2/",
      "summary": "12/29–30通常09–17，12/31 09–14:30（餐廳最後13:30），1/1休，1/2起通常。",
      "base": {
        "hours": "09:00–17:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "09:00–14:30",
          "status": "short",
          "note": "餐廳13:30最後點餐"
        },
        "2027-01-01": {
          "hours": "元旦休業",
          "status": "closed"
        }
      }
    },
    "koj-maruo-falls": {
      "url": "https://www.kagoshima-kankou.com/guide/10102",
      "summary": "國道223沿戶外瀑布；不是室內景點，冬季道路、霧島火山及現場安全另查。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-kagoshima-jingu": {
      "url": "https://kagoshima-jingu.jp/index.php?v=20260811",
      "summary": "官方一般參拜08:30–17、祈願09–16:30；R9特殊時段未核，2/28初午祭與本期不同。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-ibusuki-saraku": {
      "url": "https://www.ibusuki-saraku.jp/ja",
      "summary": "普通08:30–21最後受付20，平日12–13停止砂浴受付，12/29–1/3特別費率，繁忙可提前停止受付；未確認假期逐日午休例外。",
      "dates": {
        "2026-12-29": {
          "hours": "08:30–21:00",
          "status": "special",
          "note": "最後20:00；特別費率，繁忙提早停止受付；平日12–13砂浴受付暫停，假期午休另查"
        },
        "2026-12-30": {
          "hours": "08:30–21:00",
          "status": "special",
          "note": "最後20:00；特別費率，繁忙提早停止受付；平日12–13砂浴受付暫停，假期午休另查"
        },
        "2026-12-31": {
          "hours": "08:30–21:00",
          "status": "special",
          "note": "最後20:00；特別費率，繁忙提早停止受付；平日12–13砂浴受付暫停，假期午休另查"
        },
        "2027-01-01": {
          "hours": "08:30–21:00",
          "status": "special",
          "note": "最後20:00；特別費率，繁忙提早停止受付；平日12–13砂浴受付暫停，假期午休另查"
        },
        "2027-01-02": {
          "hours": "08:30–21:00",
          "status": "special",
          "note": "最後20:00；特別費率，繁忙提早停止受付；平日12–13砂浴受付暫停，假期午休另查"
        },
        "2027-01-03": {
          "hours": "08:30–21:00",
          "status": "special",
          "note": "最後20:00；特別費率，繁忙提早停止受付；平日12–13砂浴受付暫停，假期午休另查"
        },
        "2027-01-04": {
          "hours": "08:30–21:00",
          "status": "open",
          "note": "平日12–13砂浴受付暫停；最後20"
        },
        "2027-01-05": {
          "hours": "08:30–21:00",
          "status": "open",
          "note": "平日12–13砂浴受付暫停；最後20"
        }
      }
    },
    "koj-chiringashima": {
      "url": "https://www.ibusuki.or.jp/tourism/view/chiringashima/",
      "summary": "3–10月才有步行沙洲，全部8日不設步行渡島；另外島內遊步道因土崩禁止周遊未定何時修復，海岸禁游。",
      "base": {
        "status": "closed",
        "hours": "非沙洲步行渡島季節",
        "accessWarning": "目前島內因土崩禁止周遊，復原日期未定；冬季不可步行渡島，岸邊水流急。"
      }
    },
    "koj-nagasakibana-ryugu": {
      "url": "https://ibusuki.or.jp/tourism/view/ryugushrine/",
      "summary": "海岬戶外路徑，神社御朱印在Nishikiya店，店假期時段未核，別把海岬開放當神職服務。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-lake-ikeda": {
      "url": "https://www.city.ibusuki.lg.jp/kosodate/park/ibusuki/14651.html",
      "summary": "池田湖遊園地戶外自由進入，湖畔店舖、餐飲各自時間，無R9全區時刻。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-nishi-oyama": {
      "url": "https://www.kagoshima-kankou.com/guide/50904",
      "summary": "JR最南端車站通年，非所有時段有列車，周邊久太郎證書/店舖假期未核。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-tosenkyo-somen": {
      "url": "https://www.ibusuki.or.jp/eat/somen/ibusukicity/",
      "summary": "令和8年度普通11:00–15:30，最後15:00；未公布元旦提前10:00，天候及當日營業依官方SNS。",
      "base": {
        "hours": "11:00–15:30",
        "status": "open",
        "note": "最後15:00；令和8年度一般時刻，元旦提前未確認"
      }
    },
    "koj-tamatebako-onsen": {
      "url": "https://www.kagoshima-kankou.com/guide/10674",
      "summary": "通常09:30–19:30最後19:00，年末年始不休；觀光協會一般12/31至18、1/1 06:30開始，但未見當年專公告，先確認勿保證日出。",
      "base": {
        "status": "unverified",
        "hours": "普通09:30–19:30；假期未確認",
        "note": "最後19:00"
      },
      "dates": {
        "2026-12-31": {
          "status": "unverified",
          "hours": "普通年尾至18:00；本年未確認"
        },
        "2027-01-01": {
          "status": "unverified",
          "hours": "普通元旦06:30起；本年未確認"
        }
      }
    },
    "koj-chiran-samurai": {
      "url": "https://www.city.minamikyushu.lg.jp/soshikikarasagasu/shokokankoka/kankosuisan/1/293.html",
      "summary": "付費庭園一般09–17年中無休，12/28–1/20門松；不是私宅內部自由進入。"
    },
    "koj-chiran-peace-museum": {
      "url": "https://www.chiran-tokkou.jp/museum.html",
      "summary": "館方當期12月展期及年度09–17最後16:30、年中無休，博物館不等於鄰館，室內攝錄限制。"
    },
    "koj-kamafuta-shrine": {
      "url": "https://www.city.minamikyushu.lg.jp/kankosite/kankospot/2/5537.html",
      "summary": "戶外神社，R9門禁、授與未核；沿海強風及浪況留意。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "koj-fukiagehama-park": {
      "url": "https://fukiagepark.synapse.kagoshima.jp/sp/sp-content/sp-guide/riyou.html",
      "summary": "公園通常12/29–31年末休，1/1起冬季08:30–17；遊具租賃另計。"
    },
    "koj-ogawa-falls": {
      "url": "https://minamiosumi-tourism.com/guide/ogawa-no-taki/",
      "summary": "一般08:30–17；12/26–1/3工程暫停，1/4–5道路及步道或須改道，瀑布未封閉。上游施工至2028/10預計水量大，不可保證翠綠潭水；輪椅不能走遊步道。",
      "base": {
        "hours": "08:30–17:00",
        "status": "open",
        "note": "上游工程水量大至2028/10預計，不保證翠綠潭水"
      },
      "dates": {
        "2027-01-04": {
          "hours": "08:30–17:00",
          "status": "special",
          "note": "工程期間，可能須繞道"
        },
        "2027-01-05": {
          "hours": "08:30–17:00",
          "status": "special",
          "note": "工程期間，可能須繞道"
        }
      }
    },
    "koj-cape-sata": {
      "url": "https://minamiosumi-tourism.com/guide/satamisaki/",
      "summary": "普通公園08–日落、案內09–17，日落後因安全不宜入；R9初日出特別開門/接駁未見官方，常規觀光巴士已停。",
      "base": {
        "status": "unverified",
        "hours": "普通08:00–日落；元旦特別開門未確認",
        "note": "日落後勿入；觀光巴士已停"
      }
    },
    "koj-izumi-cranes": {
      "url": "https://www.izumi-navi.jp/events/post-3881/",
      "summary": "1/1確定06:30–17，其他日09–17最後16:30；按指定路線入域、環保協力費、防禽流感鞋車消毒；勿打擾鶴群。 1/1早開非每日；鹿兒島中央出發交通另查。",
      "base": {
        "hours": "09:00–17:00",
        "status": "open",
        "note": "最後16:30；指定路線及防疫消毒"
      },
      "dates": {
        "2027-01-01": {
          "hours": "06:30–17:00",
          "status": "special",
          "note": "元旦早開；按指定路線、入域及防疫消毒"
        }
      }
    },

  // Kumamoto individual venue audit, 2026-12-27 JST.
    "kumamoto-sakuramachi": {
      "url": "https://sakuramachi-kumamoto.jp/46379",
      "summary": "12/31及1/1商場10–19，B1/3F飲食11–20（最後點餐19/19:30），電影院常態；1/2起常態商場10–20，各店例外。",
      "base": {
        "hours": "商店 10:00–20:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–19:00",
          "status": "short",
          "note": "餐廳 11:00–20:00；各店例外"
        },
        "2027-01-01": {
          "hours": "10:00–19:00",
          "status": "special",
          "note": "餐廳 11:00–20:00；各店例外"
        }
      }
    },
    "kumamoto-tsuruya": {
      "url": "https://www.tsuruya-dept.co.jp/eigyou/index.html",
      "summary": "兩商場分開：鶴屋本東館12/31 10–18（B1/B2食品09:30）；1/1休、1/2初売，通常10–19。COCOSA 1–4F 12/31 11–18；1/1休；1/2 10–20；1/3起11–20；B1 12/31 10–22、1/1休、1/2起10–23。",
      "base": {
        "hours": "鶴屋 10:00–19:00／COCOSA 11:00–20:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "鶴屋 10:00–18:00／COCOSA 11:00–18:00",
          "status": "short",
          "note": "鶴屋食品 09:30 起；COCOSA B1 10:00–22:00"
        },
        "2027-01-01": {
          "hours": "兩商場元旦休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "鶴屋 10:00–19:00／COCOSA 10:00–20:00",
          "status": "hatsuuri"
        }
      }
    },
    "kumamoto-castle": {
      "url": "https://www.kumamoto-guide.mom/kumamoto-castle/news/detail/1504",
      "summary": "12/29唯一休園，12/30起通常09–17，1/1免費09開，北入南出、行幸坂僅下行；1/2雙向恢復。",
      "base": {
        "hours": "09:00–17:00",
        "status": "open"
      },
      "dates": {
        "2026-12-29": {
          "hours": "全年唯一休園日",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "09:00–17:00 免費",
          "status": "special",
          "note": "北口入、南口出；行幸坂只可下行"
        }
      }
    },
    "kumamoto-kato-shrine": {
      "url": "https://www.kato-jinja.or.jp/%E4%BB%A4%E5%92%8C9%E5%B9%B4-%E5%88%9D%E8%A9%A3%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85/",
      "summary": "12/31 21至1/3 21車輛封路；1/4起京町側入；個人祈願現場、團體預約；1/4–8個人獨立祈願櫃，精確參拜及授與時段未確認。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      },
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
          "note": "至21:00車輛管制"
        },
        "2027-01-04": {
          "status": "unverified",
          "hours": "參拜時間待確認",
          "note": "京町方向車輛入場；個人祈願另設櫃"
        },
        "2027-01-05": {
          "status": "unverified",
          "hours": "參拜時間待確認",
          "note": "京町方向車輛入場；個人祈願另設櫃"
        }
      }
    },
    "kmj-amu-plaza-kumamoto": {
      "url": "https://www.jrkumamotocity.com/newsevent/detail/?cd=000700",
      "summary": "12/31 10–18（餐廳11–19、美食區10–18），1/1主館休，1/2常態，10時只可由AMU廣場側排隊入場；電影早場例外。",
      "base": {
        "hours": "10:00–20:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00",
          "status": "short",
          "note": "餐廳 11:00–19:00"
        },
        "2027-01-01": {
          "hours": "本體全館休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "10:00–20:00",
          "status": "hatsuuri",
          "note": "10:00 只可由 AMU 廣場側入場"
        }
      }
    },
    "kmj-higo-yokamon": {
      "url": "https://www.jrkumamotocity.com/newsevent/detail/?cd=000700",
      "summary": "12/31、1/1市場09–18，12/31餐廳11–19、1/1餐廳常態，1/2起常態，與AMU主館不同。",
      "base": {
        "status": "unverified",
        "hours": "通常營業；各店另查"
      },
      "dates": {
        "2026-12-31": {
          "hours": "市場 09:00–18:00",
          "status": "short",
          "note": "餐廳11:00–19:00"
        },
        "2027-01-01": {
          "hours": "市場 09:00–18:00",
          "status": "special",
          "note": "餐廳通常營業"
        }
      }
    },
    "kmj-shimotori-arcade": {
      "url": "https://shimotoori.com/aboutus",
      "summary": "公共拱廊與175家獨立店舖分開，無全街跨年營業表。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "kmj-kamitori-arcade": {
      "url": "https://www.kamitori.com/",
      "summary": "2026/12/22公布1/2–11數碼優惠券申請，不代表全街開店；12/18營業公告指單一租戶。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "kmj-shinshigai-arcade": {
      "url": "https://kumamoto-guide.jp/spots/detail/99",
      "summary": "市觀光資料確認公共拱廊及店舖，無全街營業時刻。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "kmj-hab-kumamoto": {
      "url": "https://hab-at.parco.jp/",
      "summary": "正式商場網址，餐飲最多至23時為普通店舖宣傳；未見2026–27全館時刻，不能假定元旦休業。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "kmj-parco-block-omo5": {
      "url": "https://hoshinoresorts.com/ja/hotels/omo5kumamoto/",
      "summary": "PARCO舊址是HAB@與OMO5住宿，不是另一商場；飯店15時入住/11時退房，部分空間僅住客，商街各店另查。",
      "base": {
        "status": "unverified",
        "hours": "飯店與商場分開；住客空間勿當商場"
      }
    },
    "kmj-kumamon-square": {
      "url": "https://kumamon-land.jp/news/detail/a8a3a7d3-a7b6-4f8b-8ae6-7530ce953d37/amp",
      "summary": "12/29–30通常開，表演11:30/14；12/31–1/2休，1/3開但沒有表演，1/4–5表演11:30/14。",
      "dates": {
        "2026-12-29": {
          "hours": "10:00–19:00",
          "status": "open",
          "note": "表演11:30／14:00"
        },
        "2026-12-30": {
          "hours": "10:00–19:00",
          "status": "open",
          "note": "表演11:30／14:00"
        },
        "2026-12-31": {
          "hours": "休館",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "休館",
          "status": "closed"
        },
        "2027-01-03": {
          "hours": "10:00–19:00",
          "status": "special",
          "note": "沒有熊本熊表演"
        },
        "2027-01-04": {
          "hours": "10:00–19:00",
          "status": "open",
          "note": "表演11:30／14:00"
        },
        "2027-01-05": {
          "hours": "10:00–19:00",
          "status": "open",
          "note": "表演11:30／14:00"
        }
      }
    },
    "kmj-johsaien": {
      "url": "https://sakuranobaba-johsaien.jp/about/",
      "summary": "物產一般09–18、餐廳11–18，個別店不同；官方一般休12/30–31與往年臨時營業通知有差，未找到本年逐店表，不能保證每日開；湧湧座另列。",
      "base": {
        "status": "unverified",
        "hours": "店舖時段各異；跨年未確認",
        "note": "普通物產09–18、餐廳11–18；12/30–31有常規休業，逐店核對"
      }
    },
    "kmj-donki-shimotori": {
      "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=517",
      "summary": "普通09–翌05，非24小時；跨年特殊時段未確認。",
      "base": {
        "status": "unverified",
        "hours": "普通 09:00–翌05:00；假期未確認"
      }
    },
    "kmj-bic-camera-kumamoto": {
      "url": "https://www.jrkumamotocity.com/newsevent/detail/?cd=000700",
      "summary": "位於JR熊本白川大樓，不在AMU主體內；12/31、1/1 10–19，1/2通常，與主館元旦閉館不同。",
      "base": {
        "status": "unverified",
        "hours": "一般營業；當日詳查"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–19:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "10:00–19:00",
          "status": "short"
        }
      }
    },
    "kmj-electronics-district": {
      "url": "https://www.yamada-denki.jp/store/contents/?d=2138",
      "summary": "Yamada/Best電器、EDION地址並非熊本站共構；不要當站旁家電商區，站前Bic另列。各分店跨年時刻未確認。",
      "base": {
        "status": "unverified",
        "hours": "各分店時段不同；非熊本站共構"
      }
    },
    "kmj-tsutaya-sannenzaka": {
      "url": "https://www.carino.co.jp/shimotori/news/news_cat_2173/",
      "summary": "12/29–30 10–23，12/31 10–19，1/1全館休，1/2–3 10–21，1/4起10–23。其他租戶分開。",
      "dates": {
        "2026-12-29": {
          "hours": "10:00–23:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "10:00–23:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "10:00–19:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "元旦店休日",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "10:00–21:00",
          "status": "short"
        },
        "2027-01-03": {
          "hours": "10:00–21:00",
          "status": "short"
        },
        "2027-01-04": {
          "hours": "10:00–23:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "10:00–23:00",
          "status": "open"
        }
      }
    },
    "kmj-tsuruya-wings": {
      "url": "https://www.tsuruya-dept.co.jp/eigyou/index.html",
      "summary": "WING館與本東館12/31 10–18、1/1休、1/2初売、一般10–19，WING各店例外；New-S另館1/11最後營業。",
      "base": {
        "hours": "普通 10:00–19:00；各店例外",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00",
          "status": "short",
          "note": "各店例外"
        },
        "2027-01-01": {
          "hours": "元旦店休日",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "10:00–19:00",
          "status": "hatsuuri",
          "note": "各店例外"
        }
      }
    },
    "kmj-suizenji-jojuen": {
      "url": "https://www.suizenji.or.jp/",
      "summary": "官方網站年末公告免費12/31 23至1/4 07；常態08:30–17最後16:30，不能用通常關門時間限制初詣夜間；1/4一般入園恢復，禮品及祈願不同時刻。",
      "base": {
        "hours": "08:30–17:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "08:30–17:00／23:00起免費",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "初詣免費開園",
          "status": "special",
          "note": "官方免費至1/4 07:00；授與另計"
        },
        "2027-01-02": {
          "hours": "初詣免費開園",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "初詣免費開園",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "07:00免費期結束／通常08:30–17:00",
          "status": "special"
        }
      }
    },
    "kmj-camk-museum": {
      "url": "https://www.camk.jp/alm-event/17350/",
      "summary": "12/29–1/3休，1/4 10–20，最後19:30；1/5週二例休。",
      "dates": {
        "2026-12-29": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-03": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-04": {
          "hours": "10:00–20:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "週二休館日",
          "status": "closed"
        }
      }
    },
    "kmj-prefectural-art-museum": {
      "url": "https://www.pref.kumamoto.jp/site/museum/",
      "summary": "12/25–1/7休，全部8日閉館。",
      "base": {
        "hours": "12/25–1/7 年末年始休館",
        "status": "closed"
      }
    },
    "kmj-zoo-botanical": {
      "url": "https://www.ezooko.jp/one_html3/pub/default.aspx?c_id=6",
      "summary": "12/29第四週一補休，12/30–1/1休，1/2–3 09–17最後16:30，新春活動各日先到500組贈曆，1/4週一休，1/5正常。",
      "dates": {
        "2026-12-29": {
          "hours": "補休休園日",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "年末休園",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "年末休園",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "元旦休園",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "09:00–17:00",
          "status": "special",
          "note": "新春活動；最後16:30、部分工程"
        },
        "2027-01-03": {
          "hours": "09:00–17:00",
          "status": "special",
          "note": "新春活動；最後16:30、部分工程"
        },
        "2027-01-04": {
          "hours": "週一例休",
          "status": "closed"
        },
        "2027-01-05": {
          "hours": "09:00–17:00",
          "status": "open"
        }
      }
    },
    "kmj-wakuwakuza": {
      "url": "https://sakuranobaba-johsaien.jp/about_wakuwakuza/",
      "summary": "12/29休、12/30–31臨時開、1/1免費、1/2–4新春短劇11/13/15須入館費，館一般09–17:30最後17；1/5一般時段。",
      "dates": {
        "2026-12-29": {
          "hours": "休館",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "09:00–17:30 臨時開館",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "09:00–17:30 臨時開館",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "09:00–17:30 免費",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "09:00–17:30",
          "status": "special",
          "note": "演出 11:00／13:00／15:00，需入館費"
        },
        "2027-01-03": {
          "hours": "09:00–17:30",
          "status": "special",
          "note": "演出 11:00／13:00／15:00，需入館費"
        },
        "2027-01-04": {
          "hours": "09:00–17:30",
          "status": "special",
          "note": "演出 11:00／13:00／15:00，需入館費"
        },
        "2027-01-05": {
          "hours": "09:00–17:30",
          "status": "open"
        }
      }
    },
    "kmj-hosokawa-gyobutei": {
      "url": "https://kumamoto-icb.or.jp/kankou/spot/",
      "summary": "市觀光協會目前列休館，未宣布重開；不安排入館。",
      "base": {
        "hours": "長期休館中",
        "status": "closed"
      }
    },
    "kmj-soseki-residence": {
      "url": "https://www.city.kumamoto.jp/kiji0035897/index.html",
      "summary": "一般12/29–1/3休，1/4週一休，1/5 09:30–16:30；非日期專公告。",
      "dates": {
        "2026-12-29": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-03": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-04": {
          "hours": "週一例休",
          "status": "closed"
        },
        "2027-01-05": {
          "hours": "09:30–16:30",
          "status": "open"
        }
      }
    },
    "kmj-honmyoji-temple": {
      "url": "https://www.honmyouji.jp/topic.html",
      "summary": "舊公告2020並非R9，寺院普通參訪及石階上行，假期服務時間未確認。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "kmj-fujisaki-hachimangu": {
      "url": "https://fujisakigu.or.jp/contact/",
      "summary": "舊三日開閉門公告日期2025/12/28，不可作R9。普通祈願09–17不適用新年；1/5松囃子祭年度活動須另核。",
      "base": {
        "status": "unverified",
        "hours": "R9 初詣時段未確認",
        "note": "前一年度公告不可沿用"
      }
    },
    "kmj-kengun-shrine": {
      "url": "https://kengunjinja.jp/",
      "summary": "神社R9交管12/31中午至1/3約17時，其他道路12/31約21起，1/4–5部分07–15；旅遊公協會12/31 23→1/1 21、1/2–3 07–21，但官網授與/門禁時刻未確認。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      },
      "dates": {
        "2026-12-31": {
          "status": "unverified",
          "hours": "初詣時段未確認",
          "note": "中午起主要道路交管"
        },
        "2027-01-01": {
          "status": "unverified",
          "hours": "初詣時段未確認",
          "note": "主要道路交管"
        },
        "2027-01-02": {
          "status": "unverified",
          "hours": "初詣時段未確認",
          "note": "主要道路交管"
        },
        "2027-01-03": {
          "status": "unverified",
          "hours": "初詣時段未確認",
          "note": "主要道路約17時結束"
        },
        "2027-01-04": {
          "status": "unverified",
          "hours": "初詣時段未確認",
          "note": "部分道路07–15交管"
        },
        "2027-01-05": {
          "status": "unverified",
          "hours": "初詣時段未確認",
          "note": "部分道路07–15交管"
        }
      }
    },
    "kmj-izumi-shrine": {
      "url": "https://www.suizenji.or.jp/news/detail/newyear-prayer-info-2026/",
      "summary": "授與12/31 08:30–17及23重開、1/1 00–18、1/2–3 08–17、1/4起08:30–17；祈願12/31 09–12、1/1–3 09–16、1/4–5公司團體のみ；1/1–3車祓停、至1/11預寫御朱印。",
      "base": {
        "hours": "授與所 08:30–17:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "授與所 08:30–17:00、23:00 重開",
          "status": "special",
          "note": "祈願09–12"
        },
        "2027-01-01": {
          "hours": "授與所 00:00–18:00",
          "status": "special",
          "note": "祈願09–16；車祓停"
        },
        "2027-01-02": {
          "hours": "授與所 08:00–17:00",
          "status": "special",
          "note": "祈願09–16；車祓停"
        },
        "2027-01-03": {
          "hours": "授與所 08:00–17:00",
          "status": "special",
          "note": "祈願09–16；車祓停"
        },
        "2027-01-04": {
          "hours": "授與所 08:30–17:00",
          "status": "open",
          "note": "不接一般祈願"
        },
        "2027-01-05": {
          "hours": "授與所 08:30–17:00",
          "status": "open",
          "note": "不接一般祈願"
        }
      }
    },
    "kmj-kitaoka-shrine": {
      "url": "https://kitaoka-jinja.or.jp/guide/new-year/",
      "summary": "官方常年初詣指引12/31 23:30→1/1 23、1/2 05:30–21、1/3 06–20，未標R9，授與祈願不明；普通冬季日出至日落。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      },
      "dates": {
        "2026-12-31": {
          "status": "unverified",
          "hours": "一般初詣23:30起；本年未核"
        },
        "2027-01-01": {
          "status": "unverified",
          "hours": "一般初詣至23:00；本年未核"
        },
        "2027-01-02": {
          "status": "unverified",
          "hours": "一般05:30–21:00；本年未核"
        },
        "2027-01-03": {
          "status": "unverified",
          "hours": "一般06:00–20:00；本年未核"
        }
      }
    },
    "kmj-kumamoto-castle-inari": {
      "url": "https://kumamoto-guide.jp/spots/detail/31",
      "summary": "市觀光與神社自營平台一般元旦歲旦祭，直接k-inari站不可讀，R9門禁授與未確認。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "kmj-kumamoto-port": {
      "url": "https://www.kumamotoferry.co.jp/reservations_for-the-busy-winter-season/",
      "summary": "熊本Ferry 12/26–1/3繁忙期車輛預約限額，至少提前30分鐘到；冬季天候可延誤，港口與其他船公司另查。",
      "base": {
        "status": "unverified",
        "hours": "繁忙期預約／當日船期另查"
      }
    },
    "kmj-ramen-street": {
      "url": "https://kokutei.co.jp/blog/5879",
      "summary": "黑亭本店/下通12/31和1/1休，櫻町及光之森仍開，按商場特別時段；桂花R9未核，非整條街統一時刻。",
      "base": {
        "status": "unverified",
        "hours": "各店時段不同；需查"
      },
      "dates": {
        "2026-12-31": {
          "hours": "黑亭本店、下通店休；商場分店營業",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "黑亭本店、下通店休；商場分店營業",
          "status": "special"
        }
      }
    },
    "kmj-tasaki-market": {
      "url": "https://seika.kdaido-g.com/news/668/",
      "summary": "2027青果市場日曆1/1–4休，1/5交易；2026年12月不在該表，零售餐廳分開。",
      "base": {
        "status": "unverified",
        "hours": "批發市場；零售另查"
      },
      "dates": {
        "2027-01-01": {
          "hours": "青果批發休；餐廳另查",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "青果批發休；餐廳另查",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "青果批發休；餐廳另查",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "青果批發休；餐廳另查",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "青果批發開市；餐廳另查",
          "status": "special"
        }
      }
    },
    "kmj-aeon-mall-kumamoto": {
      "url": "https://kumamoto.aeonmall.jp/guide/hours",
      "summary": "官方仍暫停，除嘉島湯元水春溫泉；無重開日期。不要安排購物。",
      "base": {
        "status": "unverified",
        "hours": "暫停營業；溫泉除外",
        "note": "重開日未定"
      }
    },
    "kmj-youme-hikarinomori": {
      "url": "https://www.izumi.jp/opentime2026_2027",
      "summary": "專門店12/29–30 10–21、12/31 10–20、1/1 09–21、1/2–3 10–21；食品、直營、餐飲另表。",
      "base": {
        "status": "unverified",
        "hours": "1/4–5 未在假期表"
      },
      "dates": {
        "2026-12-29": {
          "hours": "專門店 10:00–21:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "專門店 10:00–21:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "專門店 10:00–20:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "專門店 09:00–21:00",
          "status": "hatsuuri"
        },
        "2027-01-02": {
          "hours": "專門店 10:00–21:00",
          "status": "open"
        },
        "2027-01-03": {
          "hours": "專門店 10:00–21:00",
          "status": "open"
        }
      }
    },
    "kmj-youme-hamasen": {
      "url": "https://www.izumi.jp/opentime2026_2027",
      "summary": "專門店12/29–30 10–21、12/31 10–20、1/1 09–20、1/2–3 10–20，食品直營餐飲另表。",
      "base": {
        "status": "unverified",
        "hours": "1/4–5 未在假期表"
      },
      "dates": {
        "2026-12-29": {
          "hours": "專門店 10:00–21:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "專門店 10:00–21:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "專門店 10:00–20:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "專門店 09:00–20:00",
          "status": "hatsuuri"
        },
        "2027-01-02": {
          "hours": "專門店 10:00–20:00",
          "status": "open"
        },
        "2027-01-03": {
          "hours": "專門店 10:00–20:00",
          "status": "open"
        }
      }
    },
    "kmj-aso-nakadake-crater": {
      "url": "https://aso-volcano.jp/info/index.cgi",
      "summary": "12/27官方現況警戒2級，中岳第一火口周圍約1公里禁止進入。不得把跨年當可進入；日後變動需查官方，草千里與山上區另判。",
      "base": {
        "status": "unverified",
        "hours": "跨年通行未確認",
        "accessWarning": "截至2026/12/27警戒2級：中岳第一火口約1公里內禁止進入，出發前查最新管制；非整個阿蘇封閉。"
      }
    },
    "kmj-kusasenrigahama": {
      "url": "https://www.aso-volcano.jp/index.html?theme=10",
      "summary": "山上廣場/草千里在目前禁區外，不等於保證通行；冬季道路/停車/天候與餐飲另外查。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "kmj-aso-volcano-museum": {
      "url": "https://asomuse.jp/guide/",
      "summary": "一般09–17最後16:30，12/30及1/1–3已公告VR活動（入館費+500）；12/31及其餘日期無專公告，不能由往年推算。",
      "base": {
        "status": "unverified",
        "hours": "普通 09:00–17:00（最後16:30）；假期未確認"
      },
      "dates": {
        "2026-12-30": {
          "hours": "09:00–17:00",
          "status": "special",
          "note": "VR活動需另付費"
        },
        "2027-01-01": {
          "hours": "09:00–17:00",
          "status": "special",
          "note": "VR活動需另付費"
        },
        "2027-01-02": {
          "hours": "09:00–17:00",
          "status": "special",
          "note": "VR活動需另付費"
        },
        "2027-01-03": {
          "hours": "09:00–17:00",
          "status": "special",
          "note": "VR活動需另付費"
        }
      }
    },
    "kmj-daikanbo": {
      "url": "https://www.city.aso.kumamoto.jp/files/uploads/2026/11/NeoAso.pdf#page=10",
      "summary": "展望地點與茶店普通08:30–17分開，假期開門未核，冬季結冰及道路變動。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "kmj-aso-shrine": {
      "url": "https://asojinja.or.jp/wp-content/uploads/2026/12/337763eddecb0157a561337da3e07225-1.pdf",
      "summary": "R9交管12/31 23至1/1 05，現況可變。普通參拜06–18、御札09–17；舊元旦20時說法應限授與且需當年佐證。門前町商店分開。",
      "base": {
        "status": "unverified",
        "hours": "普通參拜06–18／御札09–17；假期未核"
      },
      "dates": {
        "2026-12-31": {
          "status": "unverified",
          "hours": "23:00 起周邊交管"
        },
        "2027-01-01": {
          "status": "unverified",
          "hours": "交管至 05:00；授與時間待確認"
        },
        "2027-01-02": {
          "status": "unverified",
          "hours": "授與時間待確認"
        },
        "2027-01-03": {
          "status": "unverified",
          "hours": "授與時間待確認"
        }
      }
    },
    "kmj-cuddly-dominion": {
      "url": "https://www.cuddly.co.jp/schedule.html",
      "summary": "2026/10/13–2027/3/19冬季10–16:30，週三一般休但冬休例外，12/30置於冬休期間；各演出可變。"
    },
    "kmj-aso-farm-land": {
      "url": "https://asofarmland.co.jp/price",
      "summary": "12/1–3/31冬期各設施不同，元氣之森10–16最後15:30，日歸浴11–18受付；八設施暫停（大阿蘇餐廳、健康II、relax、岩草浴、酵素風呂、spa、shop、salon/發酵店）；自然健康館只週末假日12/30–1/3。",
      "base": {
        "hours": "元氣之森 10:00–16:00；各設施不同",
        "status": "special",
        "note": "部分設施暫停至3月底"
      }
    },
    "kmj-shirakawa-suigen": {
      "url": "https://www.mt-torokko.com/information/timetable/",
      "summary": "南阿蘇鐵道12/1修訂班表，冬季觀光トロッコ全運休；一般列車與水源分開，水源入場協力費100日圓，假期時段未核。",
      "base": {
        "status": "unverified",
        "hours": "冬季觀光トロッコ停駛；一般列車另查"
      }
    },
    "kmj-kamishikimi-kumanoimasu": {
      "url": "https://asotakamori-kanko.com/sightseeing/%E4%B8%8A%E8%89%B2%E8%A6%8B%E7%86%8A%E9%87%8E%E5%BA%A7%E7%A5%9E%E7%A4%BE/",
      "summary": "神社無常駐宮司；御朱印於高森車站旁觀光案內處（普通09–17、年末年始休，日期未核）；山階冬季結冰，不能保證夜間參訪。",
      "base": {
        "status": "unverified",
        "hours": "無常駐宮司；御朱印案內處年末年始休"
      }
    },
    "kmj-kurokawa-onsen": {
      "url": "https://asodc.or.jp/archives/event/minamioguni_yuakari_261219",
      "summary": "2026/12/19–2027/3/31湯あかり17:00–21:30；日歸浴各店獨立，天候可變。",
      "base": {
        "status": "special",
        "hours": "湯あかり 17:00–21:30",
        "note": "日歸浴各店另查"
      }
    },
    "kmj-nabegataki-falls": {
      "url": "https://ogunitown.info/nabegataki/",
      "summary": "一般12/28–1/3年末年始休，1/4–5預計09–17最後16:30，網上事前預約，當日有空位才可入，天候可變。",
      "dates": {
        "2026-12-29": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2027-01-03": {
          "hours": "年末年始休園",
          "status": "closed"
        },
        "2027-01-04": {
          "hours": "09:00–17:00",
          "status": "open",
          "note": "預約制；最後16:30"
        },
        "2027-01-05": {
          "hours": "09:00–17:00",
          "status": "open",
          "note": "預約制；最後16:30"
        }
      }
    },
    "kmj-kikuchi-gorge": {
      "url": "https://kikuchikeikoku.com/",
      "summary": "冬季溪谷可進但無人員、visitor center 12/1–3/31休；大雨警報可閉鎖，冬季結冰注意。",
      "base": {
        "hours": "冬季遊客中心閉館；溪谷無人值守",
        "status": "special",
        "note": "天候、路面及現場封鎖再查"
      }
    },
    "kmj-amakusa-dolphin": {
      "url": "https://www.amakusa-dolphin.jp/list00010.html",
      "summary": "市中心通常冬季4班（16時停），保育費另計；不同公司獨立、海況可停航；2026/12/26實際強風取消屬當日，假期逐日未核。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },
    "kmj-sakitsu-village": {
      "url": "https://www2.city.amakusa.kumamoto.jp/reiki/reiki_honbun/r351RG00001439.html",
      "summary": "指導中心法定12/30–1/1休；7/28地震舊臨休消息未見復開確認，先不要保證可入。教會事前預約、祭典不可入、室內禁止拍照；聚落街道獨立。",
      "base": {
        "status": "unverified",
        "hours": "教會須預約；中心現況另查"
      },
      "dates": {
        "2026-12-30": {
          "hours": "指導中心例休；教會須預約",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "指導中心例休；教會須預約",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "指導中心例休；教會須預約",
          "status": "special"
        }
      }
    },
    "kmj-aoiaso-shrine": {
      "url": "https://aoisan.jp/",
      "summary": "未核R9門禁與授與時刻。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證"
      }
    },

  // Komatsu/Kanazawa: individual facility audit 2026-12-27.
    "komatsu-kenrokuen": {
      "url": "https://shiro-niwa.pref.ishikawa.lg.jp/kanazawa-castle/_wp/wp-content/uploads/2026/12/61d9901d1a568cd83e68c15229500a75.pdf",
      "summary": "12/31–1/3免費；12/31 08:00終夜至1/1 08:00，僅園路照明、無雪吊點燈，櫻岡口及上坂口封閉。時雨亭12/29–1/3休，1/4 09:30–16:30初釜，1/5通常09–16:30。",
      "dates": {
        "2026-12-29": {
          "hours": "08:00–17:00",
          "status": "open",
          "note": "時雨亭休"
        },
        "2026-12-30": {
          "hours": "08:00–17:00",
          "status": "open",
          "note": "時雨亭休"
        },
        "2026-12-31": {
          "hours": "08:00–通宵免費開園",
          "status": "special",
          "note": "僅園路照明、無裝飾點燈；櫻岡口及上坂口封閉，時雨亭休"
        },
        "2027-01-01": {
          "hours": "00:00–17:00 免費",
          "status": "special",
          "note": "到08:00終夜開園接日間；時雨亭休"
        },
        "2027-01-02": {
          "hours": "08:00–17:00 免費",
          "status": "special",
          "note": "時雨亭休"
        },
        "2027-01-03": {
          "hours": "08:00–17:00 免費",
          "status": "special",
          "note": "時雨亭休"
        }
      }
    },
    "komatsu-forus": {
      "url": "https://www.forus.co.jp/kanazawa/news-event/contents/243431",
      "summary": "1–5F 12/31 10–18、1/1 10–19、其他日10–20；餐廳12/31 11–19，1/1 11–20；7F戲院08–23:30視電影。",
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00",
          "status": "short",
          "note": "1–5樓；6樓餐廳11–19；戲院08–23:30視電影"
        },
        "2027-01-01": {
          "hours": "10:00–19:00",
          "status": "hatsuuri",
          "note": "1–5樓；6–7樓餐廳11–20；戲院08–23:30視電影"
        }
      }
    },
    "komatsu-daiwa-hyakubangai": {
      "url": "https://www.daiwa-dp.co.jp/kohrinbo/2026/12/post-1907.php",
      "summary": "兩不同地點。大和12/31 B1 09–18、1–8F 10–17，1/1全閉，1/2–3 10–19。百番街12/31 Rinto10–18、あんと08:30–18、あんと西各店正常；1/1大部分休，Starbucks、白山そば、Soup Stock等例外，1/2起一般。",
      "dates": {
        "2026-12-29": {
          "hours": "大和10:00–19:00／百番街各店",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "大和10:00–19:00／百番街各店",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "大和B1 09:00–18:00／1–8F 10:00–17:00",
          "status": "short",
          "note": "百番街Rinto10–18、あんと08:30–18、あんと西各店"
        },
        "2027-01-01": {
          "hours": "大和休／百番街部分營業",
          "status": "special",
          "note": "Starbucks、白山そば、Soup Stock等百番街例外"
        },
        "2027-01-02": {
          "hours": "大和10:00–19:00／百番街各店",
          "status": "open"
        },
        "2027-01-03": {
          "hours": "大和10:00–19:00／百番街各店",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "大和10:00–19:00／百番街各店",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "大和10:00–19:00／百番街各店",
          "status": "open"
        }
      }
    },
    "komatsu-aeon": {
      "url": "https://shinkomatsu.aeonmall.jp/news/mallnews/a12886b8-724a-4eda-acc9-14249082132c",
      "summary": "12/31專門10–20，1/1 09–21，其他通常10–21，飲食與服務約束個別，超市另。",
      "dates": {
        "2026-12-31": {
          "hours": "10:00–20:00",
          "status": "short",
          "note": "專門店，飲食及超市另計"
        },
        "2027-01-01": {
          "hours": "09:00–21:00",
          "status": "hatsuuri",
          "note": "專門店，飲食及超市另計"
        }
      }
    },
    "komatsu-21museum": {
      "url": "https://www.kanazawa21.jp/data_list.php?d=517&g=61",
      "summary": "12/29–1/1完全休；1/2–3展區10–17（售票16:30）、交流09–18、商店10–17:30、圖書/兒童/市民畫廊等休；泳池地下需展票＋當日排隊，地上雨天關。1/4展區週一休、交流一般09–22；1/5一般展區10–18。",
      "dates": {
        "2026-12-29": {
          "hours": "完全閉館",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "完全閉館",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "完全閉館",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "完全閉館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "展區10:00–17:00",
          "status": "special",
          "note": "交流09–18，商店10–17:30；最後售票16:30；泳池地下需展票＋當日排隊，地上雨天關"
        },
        "2027-01-03": {
          "hours": "展區10:00–17:00",
          "status": "special",
          "note": "交流09–18，商店10–17:30；最後售票16:30；泳池地下需展票＋當日排隊，地上雨天關"
        },
        "2027-01-04": {
          "hours": "展區休／交流區09:00–22:00",
          "status": "special",
          "note": "週一展區休，交流區一般開放"
        },
        "2027-01-05": {
          "hours": "展區10:00–18:00",
          "status": "open"
        }
      }
    },
    "komatsu-oyama-shrine": {
      "url": "https://www.oyama-jinja.or.jp/news/",
      "summary": "拝殿1/1 00–21、1/2–3 06–21、1/4+06–20；授與1/1 00–19、1/2–6 08–18、1/7+09–17；12/20–1/15預寫御朱印，1/4–6僅團體祈禱。12/29–31特別門鐘未證。",
      "dates": {
        "2027-01-01": {
          "hours": "拝殿00:00–21:00",
          "status": "special",
          "note": "授與00–19"
        },
        "2027-01-02": {
          "hours": "拝殿06:00–21:00",
          "status": "special",
          "note": "授與08–18"
        },
        "2027-01-03": {
          "hours": "拝殿06:00–21:00",
          "status": "special",
          "note": "授與08–18"
        },
        "2027-01-04": {
          "hours": "拝殿06:00–20:00",
          "status": "special",
          "note": "授與08–18；只接受團體祈禱"
        },
        "2027-01-05": {
          "hours": "拝殿06:00–20:00",
          "status": "special",
          "note": "授與08–18；只接受團體祈禱"
        }
      }
    },
    "kmq-kanazawa-mza": {
      "url": "https://www.kmza.jp/post-19393/",
      "summary": "12/31 10–17:30，地下一般餐廳11起；1/1主館閉但1F Starbucks09–18；1/2初賣10開，B1–3 10–19:30、4–9 10–18:30、餐廳11–21。",
      "dates": {
        "2026-12-31": {
          "hours": "10:00–17:30",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "主館休／Starbucks09:00–18:00",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "B1–3F 10:00–19:30／4–9F 10:00–18:30",
          "status": "hatsuuri",
          "note": "餐廳11–21、書店10–21、Starbucks07–22"
        }
      }
    },
    "kmq-korinbo-tokyu": {
      "url": "https://www.clasoplace-korinbo.com/event/detail/261218.html",
      "summary": "舊東急2025/2/28結束，新同址CLASO PLACE香林坊已營運；12/31 10–18，1/1閉，1/2正常10–20；個別店不同。",
      "dates": {
        "2026-12-29": {
          "hours": "10:00–20:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "10:00–20:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "10:00–18:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "全館休業",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "10:00–20:00",
          "status": "open"
        },
        "2027-01-03": {
          "hours": "10:00–20:00",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "10:00–20:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "10:00–20:00",
          "status": "open"
        }
      }
    },
    "kmq-katamachi-kirara": {
      "url": "https://katamachi-kirara.com/information/",
      "summary": "官方一般元日休，其餘通常10–20，12/31特別鐘未查到；各店差異。"
    },
    "kmq-tatemachi-street": {
      "url": "https://www.tatemachi.com/",
      "summary": "獨立商店、公共街道非商場，未見2027整街鐘。"
    },
    "kmq-tsuzumimon-plaza": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/spot/detail_10050.html",
      "summary": "鼓門外部一般日落–00照明，當期特別未證；駅觀光案內12/30 08:30–20，12/31 08:30–19，1/1 09–17，1/2通常。不是站開關鐘。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "戶外廣場，鼓門一般日落–00點燈；案內所另外"
      }
    },
    "kmq-crossgate-kanazawa": {
      "url": "https://ore-sc.jp/crossgate-kanazawa/event_news/detail/nenmatsunenshi2027",
      "summary": "12/31、1/1–3逐店表；1/1 Komeda、菓ふぇMURAKAMI等閉，Starbucks、あまつぼ通常，のとめぐり11–14:30+17–21、Bistro11–17；2F通常11–23，不是全館10–20。",
      "dates": {
        "2026-12-29": {
          "hours": "1F10:00–20:00／2F11:00–23:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "1F10:00–20:00／2F11:00–23:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "各店特別時刻",
          "status": "special",
          "note": "Komeda07–17、MURAKAMI10–17；部分店休"
        },
        "2027-01-01": {
          "hours": "部分店休，個別營業",
          "status": "special",
          "note": "Komeda及MURAKAMI休，Starbucks/あまつぼ通常；のとめぐり11–14:30及17–21"
        },
        "2027-01-02": {
          "hours": "個別店營業",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "個別店營業",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "1F10:00–20:00／2F11:00–23:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "1F10:00–20:00／2F11:00–23:00",
          "status": "open"
        }
      }
    },
    "kmq-omicho-market": {
      "url": "https://ohmicho-ichiba.com/ohmicho/10892/",
      "summary": "12/31生鮮早晨起售完即閉，餐廳多只午市；いちば館B1/2F 17閉；1/1 ~20店、1/2 ~40、1/3–4 ~60，1/5生鮮初競+市場首賣11時新春餅つき，非全店09–17。",
      "dates": {
        "2026-12-29": {
          "hours": "各店通常時刻",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "各店通常時刻",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "早朝起，售罄逐店閉",
          "status": "short",
          "note": "いちば館B1/2F17閉；餐飲多午市"
        },
        "2027-01-01": {
          "hours": "約20店營業",
          "status": "special",
          "note": "主要餐廳；各店時間"
        },
        "2027-01-02": {
          "hours": "約40店營業",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "約60店營業",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "約60店營業",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "市場初賣，各店時間",
          "status": "hatsuuri",
          "note": "11:00新春餅つき"
        }
      }
    },
    "kmq-higashi-chaya": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/article/detail_486.html",
      "summary": "公共歷史街道，各店不同；志摩年中、懐華樓12/29及1/5–8休，不可整街統一。保存區禁止食べ歩き。"
    },
    "kmq-kazuemachi-chaya": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/spot/detail_52358.html",
      "summary": "公共河畔街道、獨立店，不套用東茶屋街鐘，未有統一假期時間。"
    },
    "kmq-nishi-chaya": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/everyone/spot/detail_10199.html",
      "summary": "公共街道、店家自營，西檢番一般不公開，資料館另查。"
    },
    "kmq-nagamachi-samurai": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/lsc/upfile/articleDetail/0000/1895/1895_1_file.pdf",
      "summary": "街道可看土塀こも掛け；野村家1/1–2閉，千田庭園12/31–1/5閉，前田土佐守資料館12/21–4/28施工。"
    },
    "kmq-nomura-house": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/article/detail_486.html",
      "summary": "1/1–2閉，其他08:30–16:30最後16，12/26–27前期閉。"
    },
    "kmq-kanazawa-castle": {
      "url": "https://shiro-niwa.pref.ishikawa.lg.jp/kanazawa-castle/_wp/wp-content/uploads/2026/12/61d9901d1a568cd83e68c15229500a75.pdf",
      "summary": "12/29–1/2公園08–21、12/31終夜至1/1 08後續白天；點燈日落–21非整夜，付費/室內09–16:30最後16；玉泉庵12/29–1/3閉，1/4初釜。1/3–5公園08–17。",
      "dates": {
        "2026-12-29": {
          "hours": "08:00–21:00",
          "status": "special",
          "note": "日落–21點燈，室內09–16:30，玉泉庵休"
        },
        "2026-12-30": {
          "hours": "08:00–21:00",
          "status": "special",
          "note": "日落–21點燈，室內09–16:30，玉泉庵休"
        },
        "2026-12-31": {
          "hours": "08:00–通宵開園",
          "status": "special",
          "note": "日落–21點燈，其後非通宵點燈；玉泉庵休"
        },
        "2027-01-01": {
          "hours": "00:00–21:00",
          "status": "special",
          "note": "日落–21點燈；玉泉庵休"
        },
        "2027-01-02": {
          "hours": "08:00–21:00",
          "status": "special",
          "note": "日落–21點燈；玉泉庵休"
        },
        "2027-01-03": {
          "hours": "08:00–17:00",
          "status": "open",
          "note": "玉泉庵休"
        }
      }
    },
    "kmq-myoryuji-ninja": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/lsc/upfile/articleDetail/0000/1895/1895_1_file.pdf",
      "summary": "1/1–2堂內閉，其餘09–16（時段預約），寺院參拜與導覽有別；先確認電話預約。"
    },
    "kmq-dt-suzuki-museum": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/lsc/upfile/articleDetail/0000/1895/1895_1_file.pdf",
      "summary": "12/28–1/4閉，1/5普通09:30–17。"
    },
    "kmq-ishikawa-art-museum": {
      "url": "https://www.ishibi.pref.ishikawa.jp/guide/hours/",
      "summary": "12/29–1/3展室休、1/4–5 09:30–17:30入室至17；咖啡廳12/28–1/3 10–16，商店12/28–31 10–16，1/1–3閉。"
    },
    "kmq-national-crafts-museum": {
      "url": "https://www.momat.go.jp/craft-museum/exhibitions/573",
      "summary": "12/29–1/1閉、1/2–3 09:30–17:30、1/4週一閉、1/5通常。"
    },
    "kmq-ishikawa-history-museum": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/lsc/upfile/articleDetail/0000/1895/1895_1_file.pdf",
      "summary": "12/28–1/3閉，1/4–5通常09–17。"
    },
    "kmq-ishikawa-library": {
      "url": "https://www.library.pref.ishikawa.lg.jp/category/guidance/8314.html",
      "summary": "12/21–1/25長期系統更新全館閉，八日均不可進。"
    },
    "kmq-kanazawa-bungeikan": {
      "url": "https://www.kanazawa-museum.jp/bungei/",
      "summary": "12/29–1/3閉、1/4 10–18、1/5週二閉。"
    },
    "kmq-kanazawa-noh-museum": {
      "url": "https://www.kanazawa-noh-museum.gr.jp/event/6958",
      "summary": "12/28–1/1、1/3–4閉；1/2展區免費10–17而非18，15:00御松囃子預約已滿（12/22），開演前10分鐘有餘位才現場，可能站立，不保證。1/5 10–18。",
      "dates": {
        "2026-12-29": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "展區10:00–17:00 免費",
          "status": "special",
          "note": "15:00御松囃子預約已滿；開演前10分鐘僅餘位才現場，可能站立"
        },
        "2027-01-03": {
          "hours": "年始休館",
          "status": "closed"
        },
        "2027-01-04": {
          "hours": "週一休館日",
          "status": "closed"
        },
        "2027-01-05": {
          "hours": "10:00–18:00",
          "status": "open"
        }
      }
    },
    "kmq-kenrokuen-chaya-street": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/article/detail_486.html",
      "summary": "市旅遊茶店群2026–27照常，個別店鐘未證；茶店群≠時雨亭（閉12/29–1/3）。"
    },
    "kmq-kanazawa-shrine": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/article/detail_311.html",
      "summary": "2027事件12/31 23迎火、1/1–3昆布茶/限量授與，門及授與鐘未證。"
    },
    "kmq-ishiura-shrine": {
      "url": "https://ishiura.jp/index_news.php",
      "summary": "官方舊年資訊非2027；例行祭事有記載，但當年門/授與時間未知。"
    },
    "kmq-utasu-shrine": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/spot/detail_10018.html",
      "summary": "一般參拜資料，Jan11左義長超出範圍；無當年初詣精確鐘。"
    },
    "kmq-kuboichi-otsurugigu": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/spot/detail_10095.html",
      "summary": "一般寺社與暗がり坂散策；當年門、授與未證。"
    },
    "kmq-hakuichi-higashiyama": {
      "url": "https://kanazawa.hakuichi.co.jp/shop/higashiyama.php",
      "summary": "官方一般商店09–18、咖啡09–17，官網兩處對Jan1（一個年中無休、一個元日休）矛盾；當年班未證，不承諾Jan1。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "一般商店09–18、咖啡09–17；兩官方頁元旦休/無休互異，當年未確認"
      }
    },
    "kmq-kaikaro": {
      "url": "https://www.kaikaro.jp/2791/",
      "summary": "12/29閉、12/30–1/4 10–17最後16:30；1/5–8閉（原至1/7不足一天）。",
      "dates": {
        "2026-12-29": {
          "hours": "年末休業日",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "建物最後入館16:30"
        },
        "2026-12-31": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "建物最後入館16:30"
        },
        "2027-01-01": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "建物最後入館16:30"
        },
        "2027-01-02": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "建物最後入館16:30"
        },
        "2027-01-03": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "建物最後入館16:30"
        },
        "2027-01-04": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "建物最後入館16:30"
        },
        "2027-01-05": {
          "hours": "休業至1/8",
          "status": "closed"
        }
      }
    },
    "kmq-ochaya-shima": {
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/lsc/upfile/articleDetail/0000/1895/1895_1_file.pdf",
      "summary": "全年開不等於每日同鐘：12/31 09:30–16，1/1 10–16，其他冬09:30–17。",
      "dates": {
        "2026-12-31": {
          "hours": "09:30–16:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "10:00–16:00",
          "status": "short"
        }
      }
    },
    "kmq-donki-kanazawa": {
      "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=406",
      "summary": "官方無單純金澤店；原09–翌02對應金澤森本（南森本町二11-1、森本站步行13分）非南大通，改確切分店，假期鐘未知。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "金澤森本店一般09–翌02；當年特別鐘未確認"
      }
    },
    "kmq-mega-donki-lapark": {
      "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=200",
      "summary": "西泉4-11一般08–24，未見當年新春特別時表。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "西泉Lapark一般08–24；當年特別鐘未確認"
      }
    },
    "kmq-100manvolt-kanazawa": {
      "url": "https://search.edion.com/e_store/spot/detail?code=0000020120",
      "summary": "2025品牌改EDION金澤本店，野野市市野代2-11，12/29–30 10–20，12/31 10–18，1/1閉，1/2–3 10–19，通常10–20。",
      "dates": {
        "2026-12-29": {
          "hours": "10:00–20:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "10:00–20:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "10:00–18:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "元旦休業",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "10:00–19:00",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "10:00–19:00",
          "status": "short"
        },
        "2027-01-04": {
          "hours": "10:00–20:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "10:00–20:00",
          "status": "open"
        }
      }
    },
    "kmq-kanazawa-port-terminal": {
      "url": "https://www.kanazawa-cruise.jp/news/detail.php?id=1766036498&page=1",
      "summary": "12/29–1/3閉；1/4–5 09–21，餐廳週一休，活動照明非保證。"
    },
    "kmq-yuwaku-onsen": {
      "url": "https://yuwaku.gr.jp/yu/",
      "summary": "白鷺の湯一般07–22；舊R7除夕縮時不適用；當年未證，旅館各自。"
    },
    "kmq-natadera-temple": {
      "url": "https://www.komatsuguide.jp/hatumoude2026",
      "summary": "1/1 00–17免費、祈願00–03、07–16；1/2 08:30–17免費祈禱至16；1/3+09:15–16祈禱至15，12/29–31普通。 祈禱時間並非參拜入場時段。"
    },
    "kmq-uhashi-shrine": {
      "url": "https://www.komatsuguide.jp/hatumoude2026",
      "summary": "授與所12/31 23→1/1 23；1/2–3 08–23、1/4 08:30–18、1/5 09–17；初詣祈禱宜預約；不是神社門鐘。",
      "dates": {
        "2026-12-31": {
          "hours": "授與23:00起",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "授與00:00–23:00",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "授與08:00–23:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "授與08:00–23:00",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "授與08:30–18:00",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "授與09:00–17:00",
          "status": "special"
        }
      }
    },
    "kmq-ataka-sumiyoshi": {
      "url": "https://www.komatsuguide.jp/hatumoude2026",
      "summary": "參拜1/1 00–24、1/2–3 07:30–18、1/4+08:30–17；祈願普通08:30–17，具體假期窗口未獨立證。",
      "dates": {
        "2027-01-01": {
          "hours": "參拜00:00–24:00",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "參拜07:30–18:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "參拜07:30–18:00",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "參拜08:30–17:00",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "參拜08:30–17:00",
          "status": "special"
        }
      }
    },
    "kmq-aviation-plaza": {
      "url": "https://komatsu-ccf.com/culture/aviation_plaza/news/detail/?d=S0ksSczLtzUyNjYBAA--",
      "summary": "12/29–1/3休、1/4 09重開至17，1/5同；原鏈到機場航班錯，修正。"
    },
    "kmq-science-hills-komatsu": {
      "url": "https://science-hills-komatsu.jp/wp/44472/",
      "summary": "12/26最新：12/28–1/4全休，1/5 10重開至17、付費最後16:30。",
      "dates": {
        "2026-12-29": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-03": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-04": {
          "hours": "年末年始休館",
          "status": "closed"
        },
        "2027-01-05": {
          "hours": "10:00–17:00",
          "status": "open",
          "note": "付費最後16:30"
        }
      }
    },
    "kmq-awazu-onsen": {
      "url": "https://www.komatsuguide.jp/spot/detail_158.html",
      "summary": "粟津總湯一般08–22末21:30、週二定休；12/29及1/5是否例外未證，旅館獨立。"
    },
    "kmq-yamashiro-kosoyu": {
      "url": "https://yamashiro-spa.or.jp/wp-content/uploads/2026/12/%E5%96%B6%E6%A5%AD%E7%8A%B6%E6%B3%81-%E4%B8%80%E8%A6%A7.pdf",
      "summary": "12/26–1/4當年表古總湯07–21照常；1/5一般冬07–21。無洗頭設備，與不同總湯分開。"
    },
    "kmq-yamanaka-kakusenkei": {
      "url": "https://www.hot-ishikawa.jp/blog/detail_353.html",
      "summary": "溪谷戶外步道天候冰雪影響；川床2026/11/30季末，12/1–3/31冬閉，非整溪谷關閉。溫泉菊之湯另計。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "戶外溪谷依當日安全；川床冬閉12/1–3/31"
      }
    },
    "kmq-katayamazu-soyu": {
      "url": "https://www.city.kaga.ishikawa.jp/material/files/group/14/20261208.pdf",
      "summary": "加賀市當年表年末年始照常，1F06–22，2F咖啡另，奇數日潟女森男，偶數日相反。"
    },
    "kmq-yunokuni-no-mori": {
      "url": "https://yunokuninomori.jp/2026/11/25/%E3%80%90%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E5%96%B6%E6%A5%AD%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B%E3%80%91%E3%82%86%E3%81%AE%E3%81%8F%E3%81%AB%E3%81%AE%E6%A3%AE/",
      "summary": "12/25–1/6 09–16:30，最末入村16，工藝體驗通常15截止部分15:30；個別館/體驗停，1/4音樂盒館閉，吹玻璃停止。"
    },
    "kmq-shirayama-hime": {
      "url": "https://www.shirayama.or.jp/newyear/",
      "summary": "授與12/29–30 09–16、12/31 09–14:30，元旦～2日00–22（合併表述，勿推定門），1/3 07–18，1/4–5 07:30–17；祈禱12/31 09–14、23開始收新年，1/1 00–19、1/2–3 07–17:30、1/4–5 09–16:30，車祈禱1/7起，12/31 21→1/1 19及1/2–3 09–17交通規制。",
      "dates": {
        "2026-12-29": {
          "hours": "授與09:00–16:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "授與09:00–16:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "授與09:00–14:30",
          "status": "short",
          "note": "日間祈禱09–14、新年祈禱23:00起受付"
        },
        "2027-01-01": {
          "hours": "授與00:00起（元旦～2日）",
          "status": "special",
          "note": "祈禱00–19；授與至1/2 22:00按官表合併標示，非拝殿時刻"
        },
        "2027-01-02": {
          "hours": "授與至22:00（元旦～2日）",
          "status": "special",
          "note": "祈禱07–17:30；非拝殿開放鐘"
        },
        "2027-01-03": {
          "hours": "授與07:00–18:00",
          "status": "special",
          "note": "祈禱07–17:30"
        },
        "2027-01-04": {
          "hours": "授與07:30–17:00",
          "status": "special",
          "note": "祈禱09–16:30"
        },
        "2027-01-05": {
          "hours": "授與07:30–17:00",
          "status": "special",
          "note": "祈禱09–16:30"
        }
      }
    },
    "kmq-chirihama-driveway": {
      "url": "https://www.pref.ishikawa.lg.jp/nakanotopublic/chirihama/driveway_info.html",
      "summary": "海濱行車受當日風浪/潮位規制；官方不預測未來可通。不獨立證實12/27現時狀態（頁面不可取），所有八日需即日查、禁入便改行普通道路。",
      "base": {
        "status": "unverified",
        "hours": "通行狀況即日確認",
        "note": "海況/潮位可引致全/部分封路；遵從縣公布，不進封閉路段"
      }
    },

  // Takamatsu: individual venue and transport audit, 2026-12-27.
    "takamatsu-ritsurin": {
      "url": "https://www.pref.kagawa.lg.jp/ritsurin/oshougatsuyotei.html",
      "summary": "12–1月07–17全年無休；1/1免費；1/2 09:30甘酒先着100，1/3 11/14演奏；園內茶屋另計。",
      "dates": {
        "2027-01-01": {
          "hours": "07:00–17:00 免費",
          "status": "special",
          "note": "元旦免入園費"
        }
      }
    },
    "takamatsu-mitsukoshi": {
      "url": "https://www.mitsukoshi.mistore.jp/takamatsu.html",
      "summary": "12/31 B1–1F及別館/壹番街10–18；本館2–7F新館2–5F10–17。1/1休，1/2重開；10–18已見直接租戶，勿稱全館。通常10–19部分例外。",
      "dates": {
        "2026-12-31": {
          "hours": "10:00–17:00／18:00",
          "status": "short",
          "note": "樓層各異"
        },
        "2027-01-01": {
          "hours": "全館休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "1/2 初売り，樓層各異",
          "status": "hatsuuri",
          "note": "部分店10–18；未見統一閉店公告"
        }
      }
    },
    "takamatsu-youmetown": {
      "url": "https://www.izumi.jp/opentime2026_2027",
      "summary": "12/29–30 專門10–21、直營/食品09:30–21:30；12/31 專門10–20、食品09:30–20；1/1 專門09:30–21、1/2–3 10–21，食品09:30–21；餐廳11點起。1/4–5按一般資訊另核。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "1/4–5假期專頁未列；普通專門店10–21"
      },
      "dates": {
        "2026-12-29": {
          "hours": "專門店10:00–21:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "專門店10:00–21:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "專門店10:00–20:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "專門店09:30–21:00",
          "status": "hatsuuri"
        },
        "2027-01-02": {
          "hours": "專門店10:00–21:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "專門店10:00–21:00",
          "status": "special"
        }
      }
    },
    "takamatsu-kotohiragu": {
      "url": "https://www.konpira.or.jp/articles_2026/20261206_HNY/article.html",
      "summary": "大門12/31 06至1/3 20連續；御本宮御扉12/31 07至1/1 19、1/2–3 06–18、1/4–5 07–17；授與12/31 08:30起連續，祈禱09起，1/4 07、1/5 08開始；奧社道12/31 09至1/1 19:30；1/2–3 09–17:30，1/4–5 09–16:30。12/30–1/17車禁入；1/1–3神椿停車場關。",
      "dates": {
        "2026-12-29": {
          "status": "unverified",
          "hours": "未能驗證",
          "note": "一般時刻另確認"
        },
        "2026-12-30": {
          "status": "unverified",
          "hours": "未能驗證",
          "note": "12/30起一般車禁入；門時刻另確認"
        },
        "2026-12-31": {
          "hours": "本宮07:00起，跨年連續",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "本宮00:00–19:00",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "本宮06:00–18:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "本宮06:00–18:00",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "本宮07:00–17:00",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "本宮07:00–17:00",
          "status": "special"
        }
      }
    },
    "tak-marugamemachi-green": {
      "url": "https://mgreen.jp/event/9456",
      "summary": "12/31物販11–18飲食11–20；1/1休；1/2物販10–20飲食11–22；1/3通常物販11–20飲食11–22，個別例外。",
      "dates": {
        "2026-12-29": {
          "hours": "物販11:00–20:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "物販11:00–20:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "物販11:00–18:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "全館休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "物販10:00–20:00",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "物販11:00–20:00",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "物販11:00–20:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "物販11:00–20:00",
          "status": "open"
        }
      }
    },
    "tak-marugamemachi-arcade": {
      "url": "https://www.kame3.jp/",
      "summary": "獨立商店，Schule963 1/2 11首賣，10發整理券，不是街區統一。"
    },
    "tak-kawaramachi-flag": {
      "url": "https://www.k-flag.jp/news/11427.html",
      "summary": "12/31 18閉、1/1休、1/2–3 19閉；各店時段異，普通1–5F10–20。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "一般1–5樓10–20，個別店不同"
      },
      "dates": {
        "2026-12-31": {
          "hours": "18:00閉店",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "元旦休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "19:00閉店",
          "status": "short"
        },
        "2027-01-03": {
          "hours": "19:00閉店",
          "status": "short"
        }
      }
    },
    "tak-takamatsu-orne": {
      "url": "https://takamatsu-orne.jp/event/detail/360?hold_calendar=26-12-31~&publish_begin=26-12-21&publish_end=27-01-03",
      "summary": "12/31北館18閉（Ace One等例外）；1/1北館閉，1F Harenohiya08–20、觀光案內09–20，南館部分營業（Kiosk06:30–22:30、Lotteria07–21:15、便當07:20–20）；1/2起通常，勿稱全館休。",
      "dates": {
        "2026-12-29": {
          "hours": "通常營業，各店異",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "通常營業，各店異",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "北館18:00閉（例外）",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "北館休／南館部分營業",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "通常營業，各店異",
          "status": "open"
        },
        "2027-01-03": {
          "hours": "通常營業，各店異",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "通常營業，各店異",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "通常營業，各店異",
          "status": "open"
        }
      }
    },
    "tak-symbol-tower": {
      "url": "https://www.symboltower.com/event/entry-3893.html",
      "summary": "1/2–3 11–15 New Year Party；普通展望10–20天候依附，商場10–22商店各異，未確認全期特別鐘；4–5F施工注意。"
    },
    "tak-kitahama-alley": {
      "url": "https://www.kitahama-alley.com/post/2026-%E5%8C%97%E6%B5%9Calley%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E5%90%84%E5%BA%97%E8%88%97%E3%81%AE%E5%96%B6%E6%A5%AD%E6%97%A5%E6%99%82%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B",
      "summary": "umie 12/30–1/2休、blue stories 12/29–1/2休、Rag/depot/Hazuki 12/31–1/2休、Aura/i am cafe 12/28–1/3休；1/1 element休，公園24h另計。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "各店2026–27公告不同；公園24小時，非商店"
      }
    },
    "tak-hyogomachi": {
      "url": "https://www.hyougomachi.com/about/about.html",
      "summary": "獨立商戶，無統一假期鐘。"
    },
    "tak-minamishinmachi": {
      "url": "https://www.ms-machi.com/info.php",
      "summary": "資料舊期活動，無2027整街開關時間。"
    },
    "tak-kataharamachi": {
      "url": "https://www.kataharamachi.com/",
      "summary": "西部商店街各店獨立，無統一鐘。"
    },
    "tak-tamachi": {
      "url": "https://machi.takexp.com/tamachi/",
      "summary": "商戶名錄，無整街日曆。"
    },
    "tak-lion-dori": {
      "url": "https://www.lion-douri-shoutengai.com/concept/",
      "summary": "食肆各異，無整街2027鐘。"
    },
    "tak-donki-takamatsu": {
      "url": "https://www.donki-global.com/zhtw/store/shop_list.php?pid=41",
      "summary": "PAW高松店（上天神町536）通常09:00–翌03:00，年末年始特殊時段未確認；丸龜町與屋島分店不可混淆。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "PAW高松店通常09–翌03；假期特殊鐘未確認"
      }
    },
    "tak-aeon-takamatsu": {
      "url": "https://www.aeon.jp/sc/takamatsu/event/detail/26to27eigyojikan-info.html/link_file2/af439f23-a8e1-4503-8f2c-c815324515ae.pdf",
      "summary": "12/31專門10–20，直營1F07–22、2–3F09–21；1/1專門09–21、直營1F08–22、2–3F08–21；服務/飲食例外，1/1高松站07:20加巴士。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "日期特殊鐘未確認；店舖各異"
      },
      "dates": {
        "2026-12-31": {
          "hours": "專門店10:00–20:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "專門店09:00–21:00",
          "status": "hatsuuri"
        }
      }
    },
    "tak-aeon-ayagawa": {
      "url": "https://www.aeon.jp/sc/ayagawa/event/26to27eigyojikan-info.html",
      "summary": "官方1/1初賣，專門店時間個別異；1/2通常10–21、1/1星巴克09–22，假期專頁全文暫不可取；勿以高松店時間替代。",
      "dates": {
        "2027-01-01": {
          "status": "unverified",
          "hours": "未能驗證",
          "note": "元旦初賣，個別店不同；Starbucks 09–22"
        },
        "2027-01-02": {
          "hours": "專門店通常10:00–21:00",
          "status": "open"
        },
        "2027-01-03": {
          "hours": "專門店通常10:00–21:00",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "專門店通常10:00–21:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "專門店通常10:00–21:00",
          "status": "open"
        }
      }
    },
    "tak-ks-denki": {
      "url": "https://www.ksdenki.co.jp/store/detail/?code=3097&prefectureCode=37",
      "summary": "一般10–20，公司年內營業、新年初賣1/2一般例外，無本店假期確認。"
    },
    "tak-tamamo-park": {
      "url": "https://www.city.takamatsu.kagawa.jp/kurashi/kurashi/shisetsu/park/tamamo/tamamo_kaihou.html",
      "summary": "12/29–31休，1/1–3 07–17免費，部分樓內公開；1/4–5普通。"
    },
    "tak-art-museum": {
      "url": "https://www.city.takamatsu.kagawa.jp/museum/takamatsu/info/gaiyou.html",
      "summary": "年度規則12/29–1/3休、星期一1/4休，1/5普通09:30–17最後30分鐘。"
    },
    "tak-kagawa-museum": {
      "url": "https://www.pref.kagawa.lg.jp/documents/65143/20261211_sengo.pdf",
      "summary": "本年度展覽休12/21–31、1/1，1/2–5含週一開09–17最後16:30。"
    },
    "tak-yashimaji": {
      "url": "https://www.yashima-navi.jp/jp/yashimaru/",
      "summary": "屋島寺、山上戶外、交流中心各自；通常交流中心09–17週二休，金土祝前21，2027特別時刻未證；1/1早班兩對，12/31–1/2無夜班。"
    },
    "tak-shikokumura": {
      "url": "https://www.shikokumura.or.jp/news/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E3%81%AE%E5%96%B6%E6%A5%AD%E3%81%A8%E9%A7%90%E8%BB%8A%E5%A0%B4%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85/",
      "summary": "12/23–1/4連續09:30–17，入村16:30，1/5休。12/25–1/7高松站直達接駁每天但以假期巴士公告為準。"
    },
    "tak-new-yashima-aquarium": {
      "url": "https://r.goope.jp/new-yashima-aq/",
      "summary": "改建全期休館，預定2027春重開，勿當已開。"
    },
    "tak-busshozan-onsen": {
      "url": "https://busshozan.com/",
      "summary": "直接2026–27圖表12/29、1/5休；12/30–31、1/4 11起，1/1–3 09起；網站一般至24，最後23。",
      "dates": {
        "2026-12-29": {
          "hours": "週二休",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "11:00–24:00",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "11:00–24:00",
          "status": "open"
        },
        "2027-01-01": {
          "hours": "09:00–24:00",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "09:00–24:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "09:00–24:00",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "11:00–24:00",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "週二休",
          "status": "closed"
        }
      }
    },
    "tak-iwaseo-hachimangu": {
      "url": "https://iwaseo.com/new_year2027.php",
      "summary": "12/31 23:30招待至派完；1/1授與00–19、1/2–3 08–18、1/4+08–17；祈禱08:30–16末受付15:45，1/4–6團體已滿建議避開。12/31–1/3原停車場停用、免費新春接駁。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "參拜開門鐘未確認；授與與祈禱另計"
      },
      "dates": {
        "2026-12-31": {
          "hours": "23:30招待（派完即止）",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "授與00:00–19:00",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "授與08:00–18:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "授與08:00–18:00",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "授與08:00–17:00",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "授與08:00–17:00",
          "status": "special"
        }
      }
    },
    "tak-tamura-shrine": {
      "url": "https://tamurajinja.com/pray/",
      "summary": "原有精確1/1及1/2–5鐘未見當年直告，降為未驗；普通祈禱09–17祭事例外，12/23–2/3印章紙本。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "一般祈禱09–17，祭事例外；本年度特殊門/授與未確認"
      }
    },
    "tak-konzoji": {
      "url": "https://www.kagawa-konzouji.or.jp/gyoji/shushoe.html",
      "summary": "一般年度12/31約23:50法會1/1–3修正會，不是2027確切門/授與鐘。"
    },
    "tak-zentsuji": {
      "url": "https://zentsuji.com/news/%E5%88%9D%E8%A9%A3%E4%BA%A4%E9%80%9A%E8%A6%8F%E5%88%B6%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B-2/",
      "summary": "當年交通規制及臨時泊車公布，非整寺開門時鐘；1/1修正會，殿/寶物館另核。"
    },
    "tak-marugame-castle": {
      "url": "https://www.city.marugame.lg.jp/site/castle/7454.html",
      "summary": "一般天守09–16:30最後16，舊2026元旦活動非2027；不保證日出時開天守。"
    },
    "tak-chichibugahama": {
      "url": "https://www.mitoyo-kanko.com/chichibugahama/",
      "summary": "戶外海岸潮/風影響；1/1–5低潮窗依日期，倒影不保證，勿涉水。社區巴士12/30–1/3停駛；琴平夕陽接駁12/7–2/28全停。",
      "dates": {
        "2026-12-29": {
          "hours": "戶外海岸，早段低潮窗",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "戶外海岸，社區巴士停",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "戶外海岸，社區巴士停",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "低潮窗09:00–14:30",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "低潮窗10:30–15:30",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "低潮窗12:00–17:00",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "低潮窗13:00–17:15",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "低潮窗14:00–17:15",
          "status": "special"
        }
      }
    },
    "tak-takaya-shrine": {
      "url": "https://kanonji-kanko.jp/news/%E3%80%902026-12-26%EF%BD%9E2027-1-3%E3%80%91%E9%AB%98%E5%B1%8B%E7%A5%9E%E7%A4%BE%E3%82%B7%E3%83%A3%E3%83%88%E3%83%AB%E3%83%90%E3%82%B9%E3%81%AE%E9%81%8B%E8%A1%8C%E3%83%BB%E3%83%81%E3%82%B1%E3%83%83/",
      "summary": "12/26–1/3 09–17:30車限接駁，其他車09前下山；12/29–1/3有明運動場09起當日先着現金往返¥2000/1000。1/4–5另查一般規制。",
      "dates": {
        "2026-12-29": {
          "hours": "09:00–17:30 僅接駁車",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "09:00–17:30 僅接駁車",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "09:00–17:30 僅接駁車",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "09:00–17:30 僅接駁車",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "09:00–17:30 僅接駁車",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "09:00–17:30 僅接駁車",
          "status": "special"
        },
        "2027-01-04": {
          "status": "unverified",
          "hours": "未能驗證",
          "note": "一般交通規制另核"
        },
        "2027-01-05": {
          "status": "unverified",
          "hours": "未能驗證",
          "note": "一般交通規制另核"
        }
      }
    },
    "tak-zenigata-sunae": {
      "url": "https://kanonji-kanko.jp/news/%E3%80%90%E9%81%93%E3%81%AE%E9%A7%85%E3%81%93%E3%81%A8%E3%81%B2%E3%81%8D%E3%80%91%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E5%96%B6%E6%A5%AD%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-3/",
      "summary": "公園24h；12/28–1/3綠燈17–翌06；普通日落–22；夜路暗，會館/店另。",
      "dates": {
        "2026-12-29": {
          "hours": "公園24小時／點燈17–翌06",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "公園24小時／點燈17–翌06",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "公園24小時／點燈17–翌06",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "公園24小時／點燈17–翌06",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "公園24小時／點燈17–翌06",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "公園24小時／點燈17–翌06",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "公園24小時",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "公園24小時",
          "status": "open"
        }
      }
    },
    "tak-seto-ohashi-park": {
      "url": "https://www.setoohhashi.com/news/entry-581.html",
      "summary": "戶外公園全期開；紀念館12/28–1/1休，1/2–3 09–17，1/4普通週一休，1/5 09–17；停車場另。",
      "dates": {
        "2026-12-29": {
          "hours": "公園開／紀念館休",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "公園開／紀念館休",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "公園開／紀念館休",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "公園開／紀念館休",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "紀念館09:00–17:00",
          "status": "open"
        },
        "2027-01-03": {
          "hours": "紀念館09:00–17:00",
          "status": "open"
        },
        "2027-01-04": {
          "hours": "公園開／紀念館週一休",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "紀念館09:00–17:00",
          "status": "open"
        }
      }
    },
    "tak-shikoku-aquarium": {
      "url": "https://shikoku-aquarium.jp/schedule/",
      "summary": "全年09–18最後17:30，唯一公布2月保養；12/18–1/24生肖特展。"
    },
    "tak-utazu-rinkai-park": {
      "url": "https://www.town.utazu.lg.jp/page/1173.html",
      "summary": "12/7更正海ホタルCafe預定2027春開，不可推薦已營業；公園戶外與會館年末休不同，地區精確休館日未得。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "戶外公園／會館分開；Cafe預定2027春開"
      }
    },
    "tak-kanamaruza": {
      "url": "https://www.town.kotohira.kagawa.jp/soshiki/27/1270.html",
      "summary": "一般金丸座09–17最後16:30年中無休，3/23–4/28公演閉；溫泉各旅館，無2027日期特別。"
    },
    "tak-manno-park": {
      "url": "https://sanukimannopark.jp/event/winter-fantasy2026",
      "summary": "12/29–1/1休、1/2–3 09:30–21、1/4 14–21、1/5休；16:30後僅燈區/車場；接駁1/2–3，不是1/4。"
    },
    "tak-yadon-park": {
      "url": "https://www.town.ayagawa.lg.jp/docs/2023032300021/",
      "summary": "市町普通開07–20，沒有另發2027日曆。"
    },
    "tak-chichu-art-museum": {
      "url": "https://benesse-artsite.jp/news/20261222-3703.html",
      "summary": "12/29–30 10–17、12/31 10–15最後14、1/1及1/4閉，1/2–3/1/5通常。12/21庫存非實時；新票當日、已購QR有效。 開館日10:00起現場售票，已購QR有效。"
    },
    "tak-benesse-house": {
      "url": "https://benesse-artsite.jp/art/benessehouse-museum.html",
      "summary": "一般美術館08–21最後20年中無休，非所有Benesse館/餐廳；當年獨立精確特別日沒找到。"
    },
    "tak-naoshima-pumpkins": {
      "url": "https://benesse-artsite.jp/",
      "summary": "紅黃戶外作品不同位置，天候/維護/海浪影響，無共同開放鐘。"
    },
    "tak-art-house-project": {
      "url": "https://benesse-artsite.jp/news/nenmatsunenshi_2026_27.pdf",
      "summary": "12/29–31南寺開，1/1/4閉；きんざ12/29–1/1維修，1/2–3截至12/21已售罄，庫存可變，勿用大部分屋開放代表全部。1/5部分一般開，きんざ勿依賴。南寺新票暫停網售，開館日09:30起本村 Lounge & Archive 即日購票；已購QR有效，額滿即止；個別館及開館日依官曆再核。",
      "dates": {
        "2026-12-29": {
          "hours": "南寺開／きんざ休",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "南寺開／きんざ休",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "南寺開／きんざ休",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "元旦各屋休館",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "南寺開／きんざ售罄（12/21）",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "南寺開／きんざ售罄（12/21）",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "週一休館",
          "status": "closed"
        },
        "2027-01-05": {
          "hours": "部分館一般10:00–16:30",
          "status": "open"
        }
      }
    },
    "tak-teshima-art-museum": {
      "url": "https://benesse-artsite.jp/news/20261222-3703.html",
      "summary": "12/29–1/1休，1/2–4 10–16（普通冬季），1/5休；1/2票緊截至12/21，巴士12/29–1/3停。 開館日10:00起現場售票；已購QR有效，額滿即止。"
    },
    "tak-angel-road": {
      "url": "https://www.shikokuferry.com/angel",
      "summary": "露出預測依每日潮表，潮位與天候可使沙路不出現。勿涉水，避免入私人島地；案內/商店另有休業。",
      "dates": {
        "2026-12-29": {
          "hours": "05:47–11:47／19:04–翌01:04",
          "status": "special",
          "note": "預測露出時段；受潮位風浪影響，非安全通行保證"
        },
        "2026-12-30": {
          "hours": "06:41–12:41／19:57–翌01:57",
          "status": "special",
          "note": "預測露出時段；受潮位風浪影響，非安全通行保證"
        },
        "2026-12-31": {
          "hours": "07:40–13:40／20:51–翌02:51",
          "status": "special",
          "note": "預測露出時段；受潮位風浪影響，非安全通行保證"
        },
        "2027-01-01": {
          "hours": "08:56–14:56",
          "status": "special",
          "note": "預測露出時段；受潮位風浪影響，非安全通行保證"
        },
        "2027-01-02": {
          "hours": "00:00–03:47／10:28–16:28",
          "status": "special",
          "note": "預測露出時段；受潮位風浪影響，非安全通行保證"
        },
        "2027-01-03": {
          "hours": "00:00–04:44／12:00–18:00",
          "status": "special",
          "note": "預測露出時段；受潮位風浪影響，非安全通行保證"
        },
        "2027-01-04": {
          "hours": "00:00–05:37／13:05–19:05",
          "status": "special",
          "note": "預測露出時段；受潮位風浪影響，非安全通行保證"
        },
        "2027-01-05": {
          "hours": "00:23–06:23／13:51–19:51",
          "status": "special",
          "note": "預測露出時段；受潮位風浪影響，非安全通行保證"
        }
      }
    },
    "tak-kankakei-ropeway": {
      "url": "https://www.kankakei.co.jp/ropeway/",
      "summary": "年末年始確認開, 冬08:30–16:30始發08:36，末班不可往返，天氣停運。"
    },
    "tak-olive-park": {
      "url": "https://www.olive-pk.jp/",
      "summary": "年末年始照常，普通08:30–17；建物/餐飲獨立，非Olive Navi。"
    },
    "tak-24-eyes-movie-studio": {
      "url": "https://shodoshima.or.jp/new-year-holiday-hours-2026-2027/",
      "summary": "電影村09–17正常年末年始，但Olive Beach到電影村的船12/1–3/12冬停；陸路替代。",
      "base": {
        "hours": "09:00–17:00",
        "status": "open",
        "note": "電影村渡船冬停，走陸路"
      }
    },
    "tak-ogijima-megijima": {
      "url": "https://www.onigasima.jp/tour",
      "summary": "洞窟普通08:35–16:55末16:40全年無休，與戶外兩島不同；通常渡輪時刻，未查到新年特殊，先查回程/天候。"
    },
    "tak-sanuki-udon-zone": {
      "url": "https://www.my-kagawa.jp/news/2461",
      "summary": "官方逐店當年表12/29–31、1/1–4，非所有店；たも屋本店12/29–31 08–15、松下製麵12/29 07–15、12/30–31休，售罄早收；1/5各店。",
      "base": {
        "status": "unverified",
        "hours": "未能驗證",
        "note": "各店公告，無統一開放時間"
      }
    },
    "tak-ikkaku-takamatsu": {
      "url": "https://ikkaku.co.jp/timetable.pdf",
      "summary": "鍛冶屋町高松店12/29 17–23、12/30 11–23、12/31休、1/1–4 11–23、1/5休；綠日不接受訂位，末點30分鐘前。",
      "dates": {
        "2026-12-29": {
          "hours": "17:00–23:00",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "11:00–23:00",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "大晦日休業",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "11:00–23:00",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "11:00–23:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "11:00–23:00",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "11:00–23:00",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "休業",
          "status": "closed"
        }
      }
    },

  // Hiroshima: individual operator and government checks 2026-12-27.
    "hiroshima-fukuya": {
      "url": "https://www.fukuya-dept.co.jp/honten/information/",
      "summary": "兩館官方年度表：八丁堀12/29–30 10:30–19:30，站前10–20；除夕均10–18；1/1均休，1/2八丁堀仍休、站前10–19；1/3八丁堀09:30–19:30、站前10–20。",
      "base": {
        "hours": "八丁堀10:30–19:30／站前10:00–20:00",
        "note": "",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "兩館10:00–18:00",
          "note": "",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "兩館休館",
          "note": "",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "八丁堀休館／站前10:00–19:00",
          "note": "1/2八丁堀本店仍休，不能去本店初賣",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "八丁堀09:30–19:30／站前10:00–20:00",
          "note": "",
          "status": "hatsuuri"
        }
      }
    },
    "hiroshima-mitsukoshi-sogo": {
      "url": "https://www.mitsukoshi.mistore.jp/hiroshima/news_list/news_detail072111.html",
      "summary": "官方兩店時段：三越除夕09:30–18、1/2 09–18；SOGO除夕10–18（B1/B2食品09–18）、1/2 09–19、1/3 10–19；元旦均休。",
      "base": {
        "hours": "三越10:30–19:30／SOGO10:00–19:30",
        "note": "SOGO B2/B1/1F至20，餐廳另",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "三越09:30–18:00／SOGO10:00–18:00",
          "note": "SOGO食品09–18，餐廳11起",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "兩館休館",
          "note": "",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "三越09:00–18:00／SOGO09:00–19:00",
          "note": "",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "三越10:30–19:30／SOGO10:00–19:00",
          "note": "",
          "status": "special"
        }
      }
    },
    "hiroshima-the-outlets": {
      "url": "https://www.the-outlets-hiroshima.com/news/detail/12400?t=info",
      "summary": "兩商場不同位置，不可共用時刻。12/26 Outlet公告除夕10–18，1/1–3 09–20；AEON府中除夕10–20，1/1 09–21、1/2恢復10–21。Outlet餐飲1/1–3 10–21。",
      "base": {
        "hours": "Outlet10:00–20:00／AEON府中10:00–21:00",
        "note": "",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "Outlet10:00–18:00／AEON府中10:00–20:00",
          "note": "Outlet food court10–18、餐廳11–18；府中另表",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "Outlet09:00–20:00／AEON府中09:00–21:00",
          "note": "Outlet餐飲10–21；府中AEON直營08–23",
          "status": "hatsuuri"
        },
        "2027-01-02": {
          "hours": "Outlet09:00–20:00／AEON府中10:00–21:00",
          "note": "",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "Outlet09:00–20:00／AEON府中10:00–21:00",
          "note": "",
          "status": "special"
        }
      }
    },
    "hiroshima-peace-museum": {
      "url": "https://www.city.hiroshima.lg.jp/faq/atomicbomb-peace/1001613/1002380.html",
      "summary": "市政府：12/30–31年末休館；冬季07:30–18:00末17:30，07:30–08:30及16:30–17:30常設展入場需網上預約。1/1開，室外公園另。",
      "base": {
        "hours": "07:30–18:00",
        "note": "末17:30；07:30–08:30／16:30–17:30需網上預約",
        "status": "open"
      },
      "dates": {
        "2026-12-30": {
          "hours": "年末休館",
          "note": "",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "年末休館",
          "note": "",
          "status": "closed"
        }
      }
    },
    "hiroshima-miyajima": {
      "url": "https://www.itsukushimajinja.jp/en/admission.html",
      "summary": "12月冬季06:30–17（12/29、30也至17）；1/1 00–18:30、1/2–3 06:30–18:30、1/4+06:30–17:30。鎮火祭18:00另行，不等同夜間神社開門。潮汐是廣島港預測，低於100cm/高於250cm才可能有相應景象，以現場安全為準。",
      "dates": {
        "2026-12-29": {
          "hours": "06:30–17:00",
          "note": "廣島港預測低潮07:10 28cm、高13:39 327cm；實際水位另確認",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "06:30–17:00",
          "note": "廣島港預測低潮07:56 65cm、高14:22 307cm；實際水位另確認",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "06:30–17:00",
          "note": "廣島港預測低潮08:45 105cm、高15:05 287cm；鎮火祭另18:00",
          "status": "open"
        },
        "2027-01-01": {
          "hours": "00:00–18:30",
          "note": "廣島港預測日間低潮09:51 140cm、高16:01 267cm；日間不可保證步近鳥居",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "06:30–18:30",
          "note": "低潮11:20 163cm、高17:05 254cm，非保證步近",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "06:30–18:30",
          "note": "低潮12:49 164cm、高06:59 269cm，非保證步近",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "06:30–17:30",
          "note": "低潮13:54 155cm、高07:57 287cm，非保證步近",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "06:30–17:30",
          "note": "低潮14:41 142cm、高08:43 304cm，非保證步近",
          "status": "open"
        }
      }
    },
    "hij-ekie": {
      "url": "https://www.minamoa-ekie.jp/event/?id=43332",
      "summary": "官網2026–27海報：食堂、伴手禮、食品區、Pokemon分區；1/1食品區KITCHEN及Pokemon休，但餐廳與伴手禮開，不能與minamoa同一休館。",
      "base": {
        "hours": "伴手禮08:00–21:00／餐飲11:00–22:30",
        "note": "1F餐飲一般至22，1F KITCHEN10–21",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "伴手禮08:00–20:00／餐飲11:00–20:00",
          "note": "KITCHEN10–20，Pokemon10–19；味彩通08–20",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "伴手禮09:00–21:00／餐飲11:00–20:00",
          "note": "KITCHEN及Pokemon休；味彩通08–20",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "伴手禮08:00–21:00／餐飲11:00–22:30",
          "note": "KITCHEN10–21、Pokemon10–20；餐飲部分10:30開",
          "status": "special"
        }
      }
    },
    "hij-minamoa": {
      "url": "https://www.minamoa-ekie.jp/event/?id=43332",
      "summary": "官方海報1/1、1/2 B1/2F東北/3–6F休，1F與7F電影院開（店別例外）；2F西1/2開；1/3恢復通常。",
      "base": {
        "hours": "主要專櫃10:00–20:00",
        "note": "6F餐飲11–22；1F/2F西等別",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "多數專櫃10:00–19:00",
          "note": "1F／2F西10–20，6F餐廳11–20，7F電影正常",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "B1/2F/3–6F多數休",
          "note": "1F和7F電影正常；2F北西Starbucks另",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "B1/2F東北/3–6F休",
          "note": "1F、2F西及7F電影正常，個別店休",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "主要專櫃10:00–20:00",
          "note": "",
          "status": "hatsuuri"
        }
      }
    },
    "hij-parco": {
      "url": "https://hiroshima.parco.jp/info",
      "summary": "官網通用館別營運，2026–27年度公告社交平台未能獨立讀取，不把舊時刻作為已核實；1/1勿依賴。",
      "base": {
        "hours": "未能驗證",
        "note": "通常10:00–20:30；2027年度特別時段未確認",
        "status": "unverified"
      },
      "dates": {
        "2027-01-01": {
          "hours": "未能驗證",
          "note": "勿依賴元旦開館，請核對官方社交公告",
          "status": "unverified"
        }
      }
    },
    "hij-hondori": {
      "url": "https://dive-hiroshima.com/explore/3502/",
      "summary": "官方觀光約200店的商業街，店別日期決定；無全街新年門時。",
      "base": {
        "hours": "未能驗證",
        "note": "商戶個別營業事先查",
        "status": "unverified"
      }
    },
    "hij-shareo": {
      "url": "https://www.shareo.net/news?b_id=330&detail=1&r_id=334",
      "summary": "12/24年度海報：12/31 10–17、1/1全館休、1/2及1/3 10–20，1/4正常；個別食肆例外。",
      "base": {
        "hours": "10:00–20:00",
        "note": "部分店異",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–17:00",
          "note": "",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "全館休館",
          "note": "",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "10:00–20:00",
          "note": "",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "10:00–20:00",
          "note": "",
          "status": "open"
        }
      }
    },
    "hij-orizuru-tower": {
      "url": "https://www.orizurutower.jp/events/2402/",
      "summary": "12/31一般展望台10–18，跨年另票20–翌01（末23:45），折紙投放至18；1/1–3一般10–18末17:30。",
      "base": {
        "hours": "10:00–18:00",
        "note": "展望台末17:30",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00／20:00–翌01:00",
          "note": "跨年活動須另票；末23:45，折紙投放18止",
          "status": "special"
        }
      }
    },
    "hij-aqua-center": {
      "url": "https://www.aqa-hc.com/topics/page.php?id=2455",
      "summary": "官方R9表：除夕物販10–18餐10:30–18，元旦休，1/2–3物販10–19餐10:30–19；1/2 1F兩化妝品店09–19。正常4–6F10–19:30，1F至20，7F至22。",
      "base": {
        "hours": "4–6F10:00–19:30",
        "note": "1F10–20、7F10:30–22",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00",
          "note": "餐飲10:30–18",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "全館休館",
          "note": "",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "10:00–19:00",
          "note": "1F兩指定化妝品09–19，餐飲10:30–19",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "10:00–19:00",
          "note": "餐飲10:30–19",
          "status": "short"
        }
      }
    },
    "hij-bic-camera": {
      "url": "https://www.biccamera.co.jp/shopguide/news/newyear/2026-2027/index.html",
      "summary": "年度全國門店表：廣島站前店除夕及元旦10–19，其他10–20。",
      "base": {
        "hours": "10:00–20:00",
        "note": "",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–19:00",
          "note": "",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "10:00–19:00",
          "note": "",
          "status": "short"
        }
      }
    },
    "hij-edion-honten": {
      "url": "https://search.edion.com/e_store/spot/detail?code=0000000101",
      "summary": "官方搜尋索引廣島本店12/31 10–18、1/2 10–20；其餘普通10–20，元旦精確時段未核實。",
      "base": {
        "hours": "未能驗證",
        "note": "普通10–20，節日特別待核實",
        "status": "unverified"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00",
          "note": "",
          "status": "short"
        },
        "2027-01-02": {
          "hours": "10:00–20:00",
          "note": "",
          "status": "special"
        }
      }
    },
    "hij-donki-hatchobori": {
      "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=301",
      "summary": "正確八丁堀店301，一般10–翌05；八丁堀西店718 09–23:45是不同分店，年度特殊未核實。",
      "base": {
        "hours": "未能驗證",
        "note": "一般10:00–翌05:00，非24h；年末特別時段未核實",
        "status": "unverified"
      }
    },
    "hij-okonomimura": {
      "url": "https://www.okonomimura.jp/",
      "summary": "場內每間店獨立排期。桃太郎12/30提早、12/31休，不能當作全棟時刻。",
      "base": {
        "hours": "未能驗證",
        "note": "各家店年末年始個別開休",
        "status": "unverified"
      }
    },
    "hij-ekie-okonomiyaki": {
      "url": "https://www.minamoa-ekie.jp/event/?id=43332",
      "summary": "ekie 1F/2F餐飲區官方海報除夕/元旦11–20、1/2 11–22:30（部分10:30開）；各廣島燒店另確認，非整館一致。",
      "base": {
        "hours": "餐飲區11:00–22:30",
        "note": "1F一般22，2F22:30，個別店異",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "餐飲區11:00–20:00",
          "note": "個別店另查",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "餐飲區11:00–20:00",
          "note": "個別店另查",
          "status": "short"
        },
        "2027-01-02": {
          "hours": "餐飲區11:00–22:30",
          "note": "部分10:30開，個別店另查",
          "status": "special"
        }
      }
    },
    "hij-hiroshima-castle": {
      "url": "https://hiroshimacastle.jp/news/news-3288/",
      "summary": "12/24城方：天守2026/3/22閉城；二之丸12/29–31休、1/1正常；12/31–1/3光雕及天守／表御門一般燈均熄，1/4恢復。三之丸商業設施另表。",
      "dates": {
        "2026-12-29": {
          "hours": "二之丸休／17:30–21:00 光雕",
          "note": "天守不開",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "二之丸休／17:30–21:00 光雕",
          "note": "天守不開",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "二之丸休館（光雕休催）",
          "note": "天守及表御門平常亮燈也熄",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "二之丸 09:00–16:30（免費）",
          "note": "光雕及普通亮燈皆停",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "二之丸 09:00–16:30（免費）",
          "note": "光雕及普通亮燈皆停",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "二之丸 09:00–16:30（免費）",
          "note": "光雕及普通亮燈皆停",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "二之丸09:00–16:30／17:30–21:00光雕",
          "note": "",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "二之丸09:00–16:30／17:30–21:00光雕",
          "note": "",
          "status": "special"
        }
      }
    },
    "hij-shukkeien": {
      "url": "https://shukkeien.jp/wp-content/uploads/2026/12/kawaraban2701s.pdf",
      "summary": "R9一月園方簡報：12/29–31休，1/1起正常冬季09–17末16:30；不等同縣立美術館。",
      "base": {
        "hours": "09:00–17:00",
        "note": "末入16:30",
        "status": "open"
      },
      "dates": {
        "2026-12-29": {
          "hours": "年末休園",
          "note": "",
          "status": "closed"
        },
        "2026-12-30": {
          "hours": "年末休園",
          "note": "",
          "status": "closed"
        },
        "2026-12-31": {
          "hours": "年末休園",
          "note": "",
          "status": "closed"
        }
      }
    },
    "hij-atomic-dome-park": {
      "url": "https://www.city.hiroshima.lg.jp/faq/community/1001651/1028195/1002556.html",
      "summary": "廣島市公式：戶外平和公園24小時自由出入，原爆圓頂外部觀看，室內資料館開放另表；請尊重紀念場所。",
      "base": {
        "hours": "戶外公園24小時",
        "note": "圓頂只外觀，資料館12/30–31休",
        "status": "open"
      }
    },
    "hij-hiroshima-art-museum": {
      "url": "https://www.hiroshima-museum.jp/guide/index.html",
      "summary": "營運者特別展12/29–1/2休，1/3–5 09–17末16:30（特展期間週一也開）。"
    },
    "hij-prefectural-art-museum": {
      "url": "https://www.hpam.jp/museum/exhibitions/fukutomi",
      "summary": "當期福富太郎特別展明列12/25–1/1休，其餘09–17末16:30，1/4週一按特展日期而非平常休館。",
      "dates": {
        "2027-01-04": {
          "hours": "09:00–17:00",
          "note": "特別展期間，末16:30",
          "status": "open"
        }
      }
    },
    "hij-moca-hiroshima": {
      "url": "https://www.hiroshima-moca.jp/topics/18318",
      "summary": "年度館方12/27–1/1閉，1/2、1/3、1/5 10–17末16:30，1/4週一閉。"
    },
    "hij-mazda-museum": {
      "url": "https://www.mazda.com/ja/experience/museum/",
      "summary": "官方12/26–1/5上午休，1/5下午才恢復，完全預約制，不收現場訪客。",
      "dates": {
        "2027-01-05": {
          "hours": "下午場起恢復開館",
          "note": "完全預約制，未保證剩餘名額",
          "status": "special"
        }
      }
    },
    "hij-asa-zoo": {
      "url": "https://www.city.hiroshima.lg.jp/faq/fukushi/1001579/1028093/1002200.html",
      "summary": "市政府年度規則12/29–1/1休，1/2起09–16:30末16；動物展示依身體與天氣變動。"
    },
    "hij-aeon-gion": {
      "url": "https://hiroshimagion.aeonmall.jp/news/mallnews/d72e31a8-7c08-469d-a734-cad69aa2cb92",
      "summary": "營運者年度12/31 10–20、元旦09–21、1/2+正常10–21；餐廳11–20/21/22分別，食品直營另表。",
      "base": {
        "hours": "10:00–21:00",
        "note": "餐廳11–22",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–20:00",
          "note": "餐廳11–20、食品07–22",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "09:00–21:00",
          "note": "餐廳11–21、食品08–22",
          "status": "hatsuuri"
        }
      }
    },
    "hij-lect": {
      "url": "https://lect.izumi.jp/service/index.html",
      "summary": "官方12/31–1/3專門店10–20、食閣10–20、餐廳11–21、超市09–21；蔦屋/Starbucks 12/31 08–21、1/1–3 10–21；1/4常規。",
      "base": {
        "hours": "10:00–21:00",
        "note": "餐區11–21",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–20:00",
          "note": "餐廳11–21、食品09–21；T-SITE逐店另表",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "10:00–20:00",
          "note": "餐廳11–21、食品09–21；T-SITE逐店另表",
          "status": "short"
        },
        "2027-01-02": {
          "hours": "10:00–20:00",
          "note": "餐廳11–21、食品09–21；T-SITE逐店另表",
          "status": "short"
        },
        "2027-01-03": {
          "hours": "10:00–20:00",
          "note": "餐廳11–21、食品09–21；T-SITE逐店另表",
          "status": "short"
        }
      }
    },
    "hij-toshogu": {
      "url": "https://www.hiroshima-toshogu.or.jp/gokigan/hatsumode.html",
      "summary": "R9授與1/1 00–02／07–19、1/2–3 09–18、1/4 09–17、1/5 09–16；1/4–5祈禱受理12–13:30及13:30–14:50。不是神社門時；1/1–3停車場不可用。",
      "dates": {
        "2027-01-04": {
          "hours": "授與所09:00–17:00",
          "note": "祈禱受理12–13:30／13:30–14:50",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "授與所09:00–16:00",
          "note": "祈禱受理12–13:30／13:30–14:50",
          "status": "open"
        }
      }
    },
    "hij-gokoku-shrine": {
      "url": "https://www.h-gokoku.or.jp/info/2026/12/3288/",
      "summary": "R9公告參拜/授與1/1 00–23、1/2–3 08–22、1/4–7 08–18；祈禱1/1 00–18、1/2–7 08–18。境內無車場，臨時停車另。"
    },
    "hij-hijiyama-park": {
      "url": "https://www.city.hiroshima.lg.jp/minamiku/shoukai/1027623/1007379.html",
      "summary": "市政府比治山Skywalk 11–1月一般08:30–18、年中無休；戶外公園、美術館及移動步道為不同設施。",
      "base": {
        "hours": "未能驗證",
        "note": "比治山Skywalk一般08:30–18:00，戶外公園另；年度異常未核實",
        "status": "unverified"
      }
    },
    "hij-nigitsu-shrine": {
      "url": "https://www.nigitsu.jp/",
      "summary": "12/23官方授與09–17，元旦從00:00起；初詣祈禱至1/5免預約、1/6起預約，書置御朱印。門時不同。",
      "base": {
        "hours": "授與所09:00–17:00",
        "note": "神社門及其他服務另查",
        "status": "open"
      },
      "dates": {
        "2027-01-01": {
          "hours": "授與所00:00起",
          "note": "閉所依一般公告17:00；神社門時未另證",
          "status": "special"
        }
      }
    },
    "hij-miyajima-senjokaku": {
      "url": "https://www.miyajima.or.jp/sightseeing/ss_goju.html",
      "summary": "千疊閣一般08:30–16:30；五重塔修繕至2026/12暫不能欣賞，1月重開未核實、內部不能參觀，不應合併營業鐘點。",
      "base": {
        "hours": "千疊閣08:30–16:30",
        "note": "一般；五重塔外觀施工，1月實際重開未知",
        "status": "open"
      }
    },
    "hij-miyajima-omotesando": {
      "url": "https://www.miyajima.or.jp/sightseeing/ss_street.html",
      "summary": "宮島觀光協會：店舖各自營業，無整條商店街年度時刻。",
      "base": {
        "hours": "未能驗證",
        "note": "店別年末詳情各自查",
        "status": "unverified"
      }
    },
    "hij-miyajima-ropeway": {
      "url": "https://miyajima-ropeway.info/",
      "summary": "2027縣觀光案內列1/1 05:00開始，但營運者未獨立刊新年早班；通常上行09–16、下行09:20–16:30，現行無指定預約日期，臨時變動另查。1/18–3/1全線檢修（不在此次日期）。",
      "base": {
        "hours": "未能驗證",
        "note": "一般上行09:00–16:00／下行09:20–16:30；年度特殊未核實",
        "status": "unverified"
      },
      "dates": {
        "2027-01-01": {
          "hours": "05:00 初日出運行（觀光公告）",
          "note": "營運方未獨立發布早班，需查天氣與實際運行；非保證",
          "status": "special"
        }
      }
    },
    "hij-miyajima-aquarium": {
      "url": "https://miyajima-aqua.jp/info/oshirase/81219331.html",
      "summary": "市與館方明示2026/12/1–2027/3/31長期設備修繕休館；所有8日不可安排。"
    },
    "hij-daishoin": {
      "url": "https://daisho-in.com/schedule_2701.html",
      "summary": "大聖院1月曆1/1初祈禱祭，無特殊門時；一般08–17、每月1日通常05:30–17（島觀光表）、朱印至16。新年精確門時未確認。",
      "base": {
        "hours": "未能驗證",
        "note": "一般08:00–17:00（每月1日05:30–17、非年度保證）",
        "status": "unverified"
      },
      "dates": {
        "2027-01-01": {
          "hours": "初祈禱祭（時段待確認）",
          "note": "每月1日普通05:30–17，年度開門未獨立核實",
          "status": "special"
        }
      }
    },
    "hij-momijidani-park": {
      "url": "https://www.miyajima.or.jp/sightseeing/ss_momiji.html",
      "summary": "觀光協會戶外山谷公園，紅葉季11月而非正月；冬季路面、天候、纜車另查。",
      "base": {
        "hours": "未能驗證",
        "note": "戶外山谷步道，無具體年度開閉鐘點",
        "status": "unverified"
      }
    },
    "hij-etto-miyajimaguchi": {
      "url": "https://etto-hiroden.com/",
      "summary": "營運者首頁公告年末年始無休；商業施設1F一般10–18、2F11–19，個別店及年度時間未獨立確認；旅客航廈/渡輪各自。",
      "base": {
        "hours": "未能驗證",
        "note": "一般1F10–18／2F11–19；營運方稱年末無休，各店時段待查",
        "status": "unverified"
      }
    },
    "hij-yamato-museum": {
      "url": "https://yamato-museum.com/info/2026%E5%B9%B4-2027%E5%B9%B4%E3%80%80%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E9%96%8B%E9%A4%A8%E3%82%AB%E3%83%AC%E3%83%B3%E3%83%80%E3%83%BC/",
      "summary": "年度公告12/29–1/4無休09–18末17:30，1/5週二閉；主館與12/20已結束的衛星館不同。",
      "dates": {
        "2027-01-05": {
          "hours": "週二休館日",
          "note": "",
          "status": "closed"
        }
      }
    },
    "hij-iron-whale": {
      "url": "https://www.jmsdf-kure-museum.go.jp/guide/",
      "summary": "年度規則12/29–1/3閉、1/4 10–18末17:30、1/5週二閉；與大和博物館不同。"
    },
    "hij-senkoji-ropeway": {
      "url": "https://mt-senkoji-rw.jp/schedule/gt-schedule/",
      "summary": "2027元旦06:30早班，日出通常07:10天候待查，山頂展望台電梯08:30前停止。纜車與寺院各自時刻。",
      "dates": {
        "2027-01-01": {
          "hours": "06:30–17:15",
          "note": "山頂展望台電梯08:30前停用；初日出看天氣",
          "status": "special"
        }
      }
    },
    "hij-onomichi-hondori": {
      "url": "https://onomichi-hondoori.jp/faq/",
      "summary": "商店街官方店舖無統一休業，1/2–3絵のまち市集11–17惡劣天氣中止；11–20車輛管制（尾道通り除外）。",
      "base": {
        "hours": "未能驗證",
        "note": "商戶個別營業時段",
        "status": "unverified"
      },
      "dates": {
        "2027-01-02": {
          "hours": "市集11:00–17:00",
          "note": "絵のまち市集，天候待查，個別店異",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "市集11:00–17:00",
          "note": "絵のまち市集，天候待查，個別店異",
          "status": "special"
        }
      }
    },
    "hij-neko-no-hosomichi": {
      "url": "https://ihatov.in/cattrail/",
      "summary": "官方貓之細道路徑為陡坡及石階，店舖/美術館不同；2024年度舊公告不作2027去處時段保證。",
      "base": {
        "hours": "未能驗證",
        "note": "戶外小路及個別店，不同開放規則",
        "status": "unverified"
      }
    },
    "hij-onomichi-u2": {
      "url": "https://onomichi-u2.com/",
      "summary": "營運者11/27公告2026–27 12/30–1/3年度特別晚餐需預約；其他店鋪/酒店時段不同，未確認全館年度時間。",
      "base": {
        "hours": "未能驗證",
        "note": "各店/旅館個別營業；12/30–1/3特別晚餐按預約",
        "status": "unverified"
      }
    },
    "hij-kousanji": {
      "url": "https://www.kousanji.or.jp/info.html",
      "summary": "營運者一般全年09–17末16:30，未有另外年末公告；出發前留意臨時變更。",
      "base": {
        "hours": "09:00–17:00",
        "note": "普通全年開館，末16:30；年度臨時另查",
        "status": "open"
      }
    },
    "hij-okunoshima": {
      "url": "https://www.qkamura.or.jp/ohkuno/access/",
      "summary": "休暇村12/30–1/2假日班、1/3週日；載車船回忠海16:06，休暇村旅客船回忠海19:15，盛港16:39。毒氣資料館12/29–1/3閉；1/4起09–16末15:40。",
      "base": {
        "hours": "未能驗證",
        "note": "戶外島嶼需依船班；資料館另",
        "status": "unverified"
      },
      "dates": {
        "2026-12-29": {
          "hours": "船班另查（忠海旅客船末19:15）",
          "note": "毒氣資料館休；載車船16:06、盛港16:39；12/30–1/2假日表",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "船班另查（忠海旅客船末19:15）",
          "note": "毒氣資料館休；載車船16:06、盛港16:39；12/30–1/2假日表",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "船班另查（忠海旅客船末19:15）",
          "note": "毒氣資料館休；載車船16:06、盛港16:39；12/30–1/2假日表",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "船班另查（忠海旅客船末19:15）",
          "note": "毒氣資料館休；載車船16:06、盛港16:39；12/30–1/2假日表",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "船班另查（忠海旅客船末19:15）",
          "note": "毒氣資料館休；載車船16:06、盛港16:39；12/30–1/2假日表",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "船班另查（忠海旅客船末19:15）",
          "note": "毒氣資料館休；載車船16:06、盛港16:39；12/30–1/2假日表",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "船班另查（忠海旅客船末19:15）",
          "note": "毒氣資料館09–16末15:40；載車船16:06、盛港16:39",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "船班另查（忠海旅客船末19:15）",
          "note": "毒氣資料館09–16末15:40；載車船16:06、盛港16:39",
          "status": "special"
        }
      }
    },
    "hij-kintaikyo": {
      "url": "https://kintaikyo.iwakuni-city.net/summary.html",
      "summary": "岩國市通常24h有料通行（22:00熄燈，夜間投費箱），風雨升水可封，2026/9/1新橋費。",
      "base": {
        "hours": "24小時有料通行",
        "note": "22:00熄燈；雨雪濕滑、惡劣天氣可能關閉",
        "status": "open"
      }
    },
    "hij-iwakuni-castle": {
      "url": "https://kankou.iwakuni-city.net/ropeway.html",
      "summary": "纜車12/31 09–14、元旦06:30–17，天守1/1 06:45–16:45末16:30；紅葉谷公園至岩國城登山道因2026/6/25山泥傾瀉仍封閉，必須改乘纜車。",
      "base": {
        "hours": "纜車09:00–17:00",
        "note": "登山道封閉；天守另時段",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "纜車09:00–14:00",
          "note": "元旦準備；登山道封閉",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "纜車06:30–17:00",
          "note": "天守06:45–16:45末16:30；登山道封閉",
          "status": "special"
        }
      }
    },
    "hij-tomonoura": {
      "url": "https://tomo-rekimin.org/site/%EF%BC%91%EF%BC%92%E6%9C%88%E3%81%AE%E4%BC%91%E9%A4%A8%E6%97%A5%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/",
      "summary": "鞆之浦歷史民俗資料館12/29–1/3年末閉，1/4週一休、1/5–8空調工程閉；全部8日期不去資料館。戶外港町、其他商戶分開。",
      "base": {
        "hours": "未能驗證",
        "note": "戶外港町可看；歷史民俗資料館全8日休館",
        "status": "unverified"
      }
    },
    "hij-fukuyama-castle": {
      "url": "https://fukuyamajo.jp/event/4356/",
      "summary": "福山城博物館特別展2026/11/27–2027/1/24：12/29–31閉，1/1–3 09–17末16:30，1/4週一休、1/5正常。"
    },
    "hij-mononoke-museum": {
      "url": "https://miyoshi-mononoke.jp/?p=5759",
      "summary": "12/6年度公告12/26–1/1閉；1/2 09:30–17末16:30及店舖先開，HANAUTA餐區1/3預定恢復。",
      "dates": {
        "2027-01-02": {
          "hours": "09:30–17:00",
          "note": "館及商店開，HANAUTA餐區1/3預定開；末16:30",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "09:30–17:00",
          "note": "末16:30，餐區預定恢復",
          "status": "open"
        }
      }
    },
    "hij-sera-kogen": {
      "url": "https://sera.ne.jp/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E4%BC%91%E6%A5%AD%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/",
      "summary": "12/8世羅高原營運者所有2026花田活動已結束，下一季3月下旬；本旅程8日不安排花田或燭光夜。其他世羅區商戶另。",
      "base": {
        "hours": "花田冬季休業",
        "note": "2026活動結束；下一季2027/3月下旬",
        "status": "closed"
      }
    },

  // Sendai: individual operator and government checks 2026-12-27.
    "sendai-mitsukoshi": {
      "url": "https://www.mitsukoshi.mistore.jp/sendai/news_list/news_detail05.html",
      "summary": "12/1公告除夕B1食品09–18、1F以上10–16；平日B1食品及1F至19:30，書店與餐廳另查。",
      "base": {
        "hours": "10:00–19:00",
        "note": "2F+；B1食品及1F 10:00–19:30",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–16:00",
          "note": "1F+；B1食品09:00–18:00",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "全館休館",
          "note": "",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "08:00–18:00",
          "note": "餐飲另表",
          "status": "hatsuuri"
        }
      }
    },
    "sendai-fujisaki": {
      "url": "https://www.sendaicci.or.jp/sendaihatsuuri/store.html",
      "summary": "商工會議所1/2 09–18、1/3 10–18；12/31不同櫃位09–17或10–16，全館公告未能獨立讀取，勿概括。",
      "base": {
        "hours": "10:00–19:00",
        "note": "平常；週五六一般至19:30，個別櫃位異",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "未能驗證",
          "note": "12/31櫃位09–17或10–16，不能代表全館",
          "status": "unverified"
        },
        "2027-01-01": {
          "hours": "年頭休業",
          "note": "店舖資料與官方初売り1/2一致；個別館別另查",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "09:00–18:00",
          "note": "",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "10:00–18:00",
          "note": "",
          "status": "short"
        }
      }
    },
    "sendai-spal-parco": {
      "url": "https://www.s-pal.jp/sendai/service/?doing_wp_cron=1735110467.7767429351806640625000",
      "summary": "S-PAL營運表與仙台PARCO商工會議所表分開。S-PAL 1/2至20:00（商工會議所另列20:30，依營運者），PARCO至19。1/3 S-PAL至19、PARCO至20。",
      "base": {
        "hours": "S-PAL各館／PARCO分開",
        "note": "一般及各店時間異；請查兩官網",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "S-PAL10:00–18:00",
          "note": "PARCO年度除夕時刻未獨立證實；S-PAL餐廳11–18",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "S-PAL原則休館",
          "note": "少數站內店例外，PARCO當日勿依賴",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "S-PAL08:00–20:00／PARCO08:00–19:00",
          "note": "以營運者S-PAL20:00為準，商會列20:30有衝突；PARCO餐廳10:30–21:00",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "S-PAL10:00–19:00／PARCO10:00–20:00",
          "note": "S-PAL餐廳11–21，PARCO11–23",
          "status": "short"
        }
      }
    },
    "sendai-osaki-hachimangu": {
      "url": "https://www.oosaki-hachiman.or.jp/pdf/hatsumode_r9.pdf",
      "summary": "R9官方圖表授與所與祈禱分开：12/31授與全天、祈禱09–16；1/1授與00–18，祈禱00–02／07–18；1/2–6授與08–18、祈禱08–17。門時未單獨確認、境內單向。",
      "base": {
        "hours": "未能驗證",
        "note": "一般參拜/授與時間未核實",
        "status": "unverified"
      },
      "dates": {
        "2026-12-31": {
          "hours": "授與所全天",
          "note": "祈禱09:00–16:00",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "授與所00:00–18:00",
          "note": "祈禱00:00–02:00／07:00–18:00；非全天門時",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "授與所08:00–18:00",
          "note": "祈禱08:00–17:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "授與所08:00–18:00",
          "note": "祈禱08:00–17:00",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "授與所08:00–18:00",
          "note": "祈禱08:00–17:00",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "授與所08:00–18:00",
          "note": "祈禱08:00–17:00",
          "status": "special"
        }
      }
    },
    "sendai-matsushima": {
      "url": "https://www.matsushima.or.jp/blog/news/1433/",
      "summary": "瑞巖寺一般冬季08:30–15:30末15:00，除夕夜間及元旦特別門時未獨立確認。普通遊覽船09–15每小時，16時冬季停；元旦06:20初日出船預約額滿，05:30限量當日票，始發JR抵05:58，天候可能取消。",
      "base": {
        "hours": "未能驗證",
        "note": "瑞巖寺冬季08:30–15:30末15、普通遊覽船09–15逐小時，特殊門時未核實",
        "status": "unverified"
      },
      "dates": {
        "2027-01-01": {
          "hours": "初日出船06:20（未保證有票）",
          "note": "05:30限量當日票，預約額滿；瑞巖寺一般08:30–15:30，夜間未核實",
          "status": "special"
        }
      }
    },
    "sdj-parco-2": {
      "url": "https://www.sendaicci.or.jp/sendaihatsuuri/store.html",
      "summary": "仙台商工會議所年度初売り：1/2 08–19、1/3 10–20；餐廳10:30–21、11–23；其餘年度特殊日期未獨立確認。",
      "base": {
        "hours": "未能驗證",
        "note": "一般館別10–20；年度特殊時刻未核實",
        "status": "unverified"
      },
      "dates": {
        "2027-01-01": {
          "hours": "未能驗證",
          "note": "勿依賴元旦開館",
          "status": "unverified"
        },
        "2027-01-02": {
          "hours": "08:00–19:00",
          "note": "餐廳10:30–21:00",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "10:00–20:00",
          "note": "餐廳11:00–23:00",
          "status": "open"
        }
      }
    },
    "sdj-yodobashi": {
      "url": "https://www.yodobashi.com/ec/support/news/2612040033654/index.html",
      "summary": "12/17官方多媒體仙台：12/31、1/1 09:30–19:30；1/2–3 06–22；1/4正常。零售店而非全棟餐飲，網購取貨另制。",
      "base": {
        "hours": "09:30–22:00",
        "note": "",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "09:30–19:30",
          "note": "",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "09:30–19:30",
          "note": "",
          "status": "short"
        },
        "2027-01-02": {
          "hours": "06:00–22:00",
          "note": "",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "06:00–22:00",
          "note": "",
          "status": "hatsuuri"
        }
      }
    },
    "sdj-ebeans": {
      "url": "https://www.sendaicci.or.jp/sendaihatsuuri/store.html",
      "summary": "12/18初売り公告及商工會議所：1/2 08–19，1/3 10–19；通常10–20，除夕/元旦全館時間未核實。",
      "base": {
        "hours": "未能驗證",
        "note": "一般10:00–20:00，年末年始精確時間未確認",
        "status": "unverified"
      },
      "dates": {
        "2027-01-02": {
          "hours": "08:00–19:00",
          "note": "",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "10:00–19:00",
          "note": "",
          "status": "short"
        }
      }
    },
    "sdj-aer": {
      "url": "https://www.sendai-aer.com/about",
      "summary": "AER觀景台平常10–20、每年1/1閉；商業區初売り1/2 09:00開，結束未核實，不能等同觀景台。",
      "base": {
        "hours": "未能驗證",
        "note": "31F觀景台一般10:00–20:00，商場日期另查",
        "status": "unverified"
      },
      "dates": {
        "2027-01-01": {
          "hours": "觀景台休館",
          "note": "商業區元旦勿依賴",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "商業初売り09:00開",
          "note": "閉店待確認；31F觀景台通常10–20",
          "status": "special"
        }
      }
    },
    "sdj-loft": {
      "url": "https://www.loft.co.jp/shop_list/detail.php?shop_id=285%3Cbr+%2F%3E",
      "summary": "仙台Loft年度公告12/31 10–18、1/1休、1/2 09–19、1/3 10–19、1/4通常；免稅及租戶不同。",
      "base": {
        "hours": "10:00–20:00",
        "note": "",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00",
          "note": "",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "休業",
          "note": "",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "09:00–19:00",
          "note": "",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "10:00–19:00",
          "note": "",
          "status": "short"
        }
      }
    },
    "sdj-bivi": {
      "url": "https://www.e-bivi.com/sendai/shop/pdfimage.jsp?id=719",
      "summary": "營運方逐店年末年始表：餐館各時段不同；珈琲館、丸龜、半田屋元旦休；Kura Sushi 1/1 11–22。不是全棟同一時刻。",
      "base": {
        "hours": "未能驗證",
        "note": "營運時間按逐店年度表",
        "status": "unverified"
      },
      "dates": {
        "2027-01-01": {
          "hours": "各店分別營業／休業",
          "note": "Kura Sushi 11–22（入店末21:30），多間其他食肆休",
          "status": "special"
        }
      }
    },
    "sdj-gyutan-dori": {
      "url": "https://www.livit.jregroup.ne.jp/detail/435",
      "summary": "JR LiViT商店表一般各店約10–22:30；善治郎12/29–1/3停午餐優惠菜單，不代表停止全天供餐；個別店年末時刻按官網。",
      "base": {
        "hours": "未能驗證",
        "note": "各店一般10–22:30有差，年末特別時刻須逐店確認",
        "status": "unverified"
      }
    },
    "sdj-sushi-dori": {
      "url": "https://www.livit.jregroup.ne.jp/detail/436",
      "summary": "JR LiViT各店表，通常約10–22:30（店別異）；全街年末時刻未公布。",
      "base": {
        "hours": "未能驗證",
        "note": "JR各店表逐間查，勿假設全部元旦開",
        "status": "unverified"
      }
    },
    "sdj-hapi-nakakecho": {
      "url": "https://www.sendaicci.or.jp/sendaihatsuuri/shop/nakakecho.html",
      "summary": "商工會議所2027初売り各店表：1/2書道10:30–11，街道無共同門時。",
      "base": {
        "hours": "未能驗證",
        "note": "各店分開查",
        "status": "unverified"
      },
      "dates": {
        "2027-01-02": {
          "hours": "初売り（各店時間異）",
          "note": "1/2書道10:30–11",
          "status": "special"
        }
      }
    },
    "sdj-clis-road": {
      "url": "https://www.sendaicci.or.jp/sendaihatsuuri/shop/clisroad.html",
      "summary": "商工會議所2027初売り各店表：1/2初売り各店開門不一，街道無共同門時。",
      "base": {
        "hours": "未能驗證",
        "note": "各店分開查",
        "status": "unverified"
      },
      "dates": {
        "2027-01-02": {
          "hours": "初売り（各店時間異）",
          "note": "1/2初売り各店開門不一",
          "status": "special"
        }
      }
    },
    "sdj-marble-road": {
      "url": "https://www.sendaicci.or.jp/sendaihatsuuri/shop/ohmachi.html",
      "summary": "商工會議所2027初売り各店表：1/2活動11起送完止，街道無共同門時。",
      "base": {
        "hours": "未能驗證",
        "note": "各店分開查",
        "status": "unverified"
      },
      "dates": {
        "2027-01-02": {
          "hours": "初売り（各店時間異）",
          "note": "1/2活動11起送完止",
          "status": "special"
        }
      }
    },
    "sdj-ichibancho-4": {
      "url": "https://www.sendaicci.or.jp/sendaihatsuuri/shop/yonchome.html",
      "summary": "商工會議所2027初売り各店表：1/2活動10起送完止，街道無共同門時。",
      "base": {
        "hours": "未能驗證",
        "note": "各店分開查",
        "status": "unverified"
      },
      "dates": {
        "2027-01-02": {
          "hours": "初売り（各店時間異）",
          "note": "1/2活動10起送完止",
          "status": "special"
        }
      }
    },
    "sdj-jozenji-dori": {
      "url": "https://sendaihikape.jp/overview/",
      "summary": "SENDAI光之盛典官方2026活動12/4–27，旅行期間12/29–1/5已結束；一般公共道路仍可散步。",
      "base": {
        "hours": "公共街道",
        "note": "2026光之盛典12/27已結束，並非燈飾期間",
        "status": "open"
      }
    },
    "sdj-donki-west": {
      "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=503",
      "summary": "核實正確官方分店ID503，一般08:00–翌03:00，非24h；特別年度時刻未核實。",
      "base": {
        "hours": "未能驗證",
        "note": "官網通常08:00–翌03:00，年度時段未核實",
        "status": "unverified"
      }
    },
    "sdj-bunka-yokocho": {
      "url": "https://www.sentabi.jp/spots/233?lang=zh-tw",
      "summary": "觀光官方描述為餐飲與店鋪聚集區，各商戶自行安排年末時刻。",
      "base": {
        "hours": "未能驗證",
        "note": "各店分別安排，街區沒有共同開/關時間",
        "status": "unverified"
      }
    },
    "sdj-iroha-yokocho": {
      "url": "https://www.sentabi.jp/spots/232?lang=zh-tw",
      "summary": "觀光官方描述為餐飲與店鋪聚集區，各商戶自行安排年末時刻。",
      "base": {
        "hours": "未能驗證",
        "note": "各店分別安排，街區沒有共同開/關時間",
        "status": "unverified"
      }
    },
    "sdj-kokubuncho": {
      "url": "https://tw.visitmiyagi.com/feature/yokocho-culture/",
      "summary": "觀光官方描述為餐飲與店鋪聚集區，各商戶自行安排年末時刻。",
      "base": {
        "hours": "未能驗證",
        "note": "各店分別安排，街區沒有共同開/關時間",
        "status": "unverified"
      }
    },
    "sdj-zuihoden": {
      "url": "https://www.zuihoden.com/info/",
      "summary": "12/24仙台市旅遊表確認1/1瑞鳳殿區免費08:30–16:20末16，感仙殿、善應殿、資料館及店舖閉。12/31全館閉。",
      "base": {
        "hours": "09:00–16:20",
        "note": "末16:00",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "全館休館",
          "note": "",
          "status": "closed"
        },
        "2027-01-01": {
          "hours": "08:30–16:20",
          "note": "只瑞鳳殿區免費；感仙殿、善應殿、資料館、店舖閉；末16:00",
          "status": "special"
        }
      }
    },
    "sdj-aoba-castle": {
      "url": "https://honmarukaikan.com/?viewmode=pc",
      "summary": "R9本丸會館：室外城跡與室內分開；1/1資料館閉、VR 1/1–8停；1/1店08–18，餐廳06:30–18但餐食10始，跨年23:30–翌02。1/2–3資料館09–18末17:40；Loople改道。",
      "base": {
        "hours": "資料展示館09:00–16:00",
        "note": "末15:40，室外城跡另；餐飲店分開",
        "status": "open"
      },
      "dates": {
        "2026-12-31": {
          "hours": "資料展示館09:00–16:00",
          "note": "餐區另加23:30–翌02:00（LO01:30）；停車場23時起至翌18，滿位不得排隊",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "資料展示館休／店08:00–18:00",
          "note": "餐區06:30–18:00，餐食10始；VR停，Loople不停仙台城跡",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "資料展示館09:00–18:00",
          "note": "末17:40、店09–18、餐食10起；VR停，Loople改道",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "資料展示館09:00–18:00",
          "note": "末17:40、店09–18、餐食10起；VR停，Loople改道",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "資料展示館09:00–16:00",
          "note": "末15:40；VR停",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "資料展示館09:00–16:00",
          "note": "末15:40；VR停",
          "status": "open"
        }
      }
    },
    "sdj-city-museum": {
      "url": "https://www.city.sendai.jp/museum/tenji/josetsuten/josetsuten.html",
      "summary": "市立博物館年度冬展12/28–1/4休，1/5正常09–16:45末入16:15。",
      "dates": {
        "2027-01-05": {
          "hours": "09:00–16:45",
          "note": "末16:15",
          "status": "open"
        }
      }
    },
    "sdj-miyagi-art": {
      "url": "https://www.pref.miyagi.jp/site/mmoa/information-information-01.html",
      "summary": "縣立美術館2026年度12/26–1/6維護及年末休館；全部8日不開。"
    },
    "sdj-mediatheque": {
      "url": "https://www.smt.jp/info/access/index.html",
      "summary": "館舍12/29–1/3休；1/4恢復09–22，但市民圖書館和AV區到1/4仍閉；1/5圖書館平日09:30–20。",
      "base": {
        "hours": "館舍休館",
        "note": "",
        "status": "closed"
      },
      "dates": {
        "2027-01-04": {
          "hours": "館舍09:00–22:00",
          "note": "圖書館及映像音響區仍休",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "館舍09:00–22:00",
          "note": "圖書館09:30–20:00",
          "status": "open"
        }
      }
    },
    "sdj-uminomori-aquarium": {
      "url": "https://www.uminomori.jp/umino/",
      "summary": "營運方12/21確認年末年始無休10–17，末16:30；1/1–11新春表演，1/1–3 12:00海獅揮毫，動物狀況可能變更。",
      "base": {
        "hours": "10:00–17:00",
        "note": "最終入館16:30；表演按實況",
        "status": "open"
      }
    },
    "sdj-mitsui-outlet-port": {
      "url": "https://mitsui-shopping-park.com/mop/sendai/information/",
      "summary": "當年度店/餐區時間分開，12/31店10–18餐10:30–18；1/1休；1/2店08–20餐09–20；1/3店09–20餐10–20；P2/P3施工關閉。",
      "dates": {
        "2026-12-31": {
          "hours": "10:00–18:00",
          "note": "餐區10:30–18:00",
          "status": "short"
        },
        "2027-01-02": {
          "hours": "08:00–20:00",
          "note": "餐區09:00–20:00末19:30",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "09:00–20:00",
          "note": "餐區10:00–20:00末19:30",
          "status": "special"
        }
      }
    },
    "sdj-izumi-premium-outlets": {
      "url": "https://mes.premiumoutlets.co.jp/pdf/673/20261218.pdf",
      "summary": "12/18營運者公告：12/30、31縮時；1/1閉、1/2–3初売り、1/4 10–20、1/5起平日10–19。",
      "base": {
        "hours": "10:00–20:00",
        "note": "",
        "status": "open"
      },
      "dates": {
        "2026-12-30": {
          "hours": "10:00–19:00",
          "note": "",
          "status": "short"
        },
        "2026-12-31": {
          "hours": "10:00–18:00",
          "note": "",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "全館休館",
          "note": "",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "09:00–20:00",
          "note": "",
          "status": "hatsuuri"
        },
        "2027-01-03": {
          "hours": "10:00–20:00",
          "note": "",
          "status": "hatsuuri"
        },
        "2027-01-05": {
          "hours": "10:00–19:00",
          "note": "",
          "status": "short"
        }
      }
    },
    "sdj-aeon-shinrifu": {
      "url": "https://shinrifu.aeonmall.jp/news/mallnews/03606650-c1a6-48f8-9c4b-f3f5c3a97cb0",
      "summary": "北/南館專門店與food court 12/31 10–19、1/1 08–21、1/2–3 09–21、1/4正常；元旦餐廳10起，VS PARK活動09起。",
      "dates": {
        "2026-12-31": {
          "hours": "10:00–19:00",
          "note": "餐廳11–19；大型超市及直營另表",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "08:00–21:00",
          "note": "餐廳10–21；VS PARK活動09起",
          "status": "hatsuuri"
        },
        "2027-01-02": {
          "hours": "09:00–21:00",
          "note": "餐廳10–21",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "09:00–21:00",
          "note": "餐廳10–21",
          "status": "special"
        }
      }
    },
    "sdj-aeon-natori": {
      "url": "https://natori.aeonmall.jp/news/mallnews/53deb1d8-20ab-403a-9c3b-375aa0e19df6",
      "summary": "當年度專門店12/31 10–19、1/1 08–21、1/2通常；餐廳11/09開，元旦直營07–21。",
      "dates": {
        "2026-12-31": {
          "hours": "10:00–19:00",
          "note": "餐廳11–19",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "08:00–21:00",
          "note": "餐廳09–21，直營07–21",
          "status": "hatsuuri"
        }
      }
    },
    "sdj-yagiyama-zoo": {
      "url": "https://www.city.sendai.jp/zoo/event/syougatsukaien.html",
      "summary": "2027正月臨時開園1/2–3 10–16末15，1/4休，1/5普通09–16末15。",
      "dates": {
        "2027-01-02": {
          "hours": "10:00–16:00",
          "note": "末15:00",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "10:00–16:00",
          "note": "末15:00",
          "status": "special"
        },
        "2027-01-05": {
          "hours": "09:00–16:00",
          "note": "末15:00",
          "status": "open"
        }
      }
    },
    "sdj-toshogu": {
      "url": "https://s-toshogu.jp/hatsumoude_info/",
      "summary": "12/10官方授與時段；1/4–5祈禱08–16:30只接受預約企業團體（非個人）；12/25–1/15書置御朱印。",
      "dates": {
        "2027-01-04": {
          "hours": "授與所 08:30–17:30",
          "note": "08–16:30僅預約企業團體祈禱",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "授與所 08:30–17:30",
          "note": "08–16:30僅預約企業團體祈禱",
          "status": "open"
        }
      }
    },
    "sdj-gokoku-shrine": {
      "url": "https://gokokujinja.org/2026/12/12/%E4%BB%A4%E5%92%8C%EF%BC%99%E5%B9%B4%E5%88%9D%E8%A9%A3%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/",
      "summary": "12/12 R9公告授與12/31 09–16、1/1 00–18、1/2–3 08–18、1/4+09–16:30；與祈禱分開，神社門時未單獨確認。",
      "base": {
        "hours": "未能驗證",
        "note": "神社及授與時刻未獨立確認",
        "status": "unverified"
      },
      "dates": {
        "2026-12-31": {
          "hours": "授與所09:00–16:00",
          "note": "",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "授與所00:00–18:00",
          "note": "祈禱00–08、09:30–17",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "授與所08:00–18:00",
          "note": "祈禱08–17",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "授與所08:00–18:00",
          "note": "祈禱08–09、09:30–17",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "授與所09:00–16:30",
          "note": "祈禱09–16",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "授與所09:00–16:30",
          "note": "祈禱09–16",
          "status": "open"
        }
      }
    },
    "sdj-atago-shrine": {
      "url": "https://atago.org/oharai_shinnen_kojin.html",
      "summary": "官方新年個人祈禱1/1 00祭、01起約30分鐘一次，末時未核實；1/2–4 07–17；1/5–14 08–17。1/1–3神社停車場閉，臨時車場另表。",
      "base": {
        "hours": "未能驗證",
        "note": "神社門與授與年末時間未確認",
        "status": "unverified"
      },
      "dates": {
        "2027-01-01": {
          "hours": "祈禱00:00起（末待確認）",
          "note": "非神社門時，第二次01:00，約30分鐘一次；停車場閉",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "祈禱07:00–17:00",
          "note": "停車場閉",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "祈禱07:00–17:00",
          "note": "停車場閉",
          "status": "special"
        },
        "2027-01-04": {
          "hours": "祈禱07:00–17:00",
          "note": "",
          "status": "open"
        },
        "2027-01-05": {
          "hours": "祈禱08:00–17:00",
          "note": "",
          "status": "open"
        }
      }
    },
    "sdj-takekoma-shrine": {
      "url": "https://takekomajinja.jp/shinnenkitou.html",
      "summary": "官方新年個人祈禱分時段，1/1 00至17:30、1/2–3小時08–17、1/4–5 08:30至16，不等同門時/授與。"
    },
    "sdj-shiogama-shrine": {
      "url": "https://shiogamajinja.jp/access/",
      "summary": "官網一般1–2月門05–17，新年特別門時未核實；1/3 09:00祭儀暫停祈禱至09:30後準備好。道路12/31 23–1/1 17、1/2–3 09–17部分管制。",
      "base": {
        "hours": "未能驗證",
        "note": "新年門及授與時間未核實；一般一月05–17",
        "status": "unverified"
      },
      "dates": {
        "2027-01-03": {
          "hours": "09:00 暫停祈禱",
          "note": "09:30後準備妥才恢復，非門時",
          "status": "special"
        }
      }
    },
    "sdj-shiogama-market": {
      "url": "https://www.nakaoroshi.or.jp/archives/5868",
      "summary": "12/24市觀光年度表12/20–30 03–15、12/31至14、1/1–4休，個別店閉時不同。1/5初賣；普通週二03–13。市場公告內舊年份不作單獨時證。",
      "base": {
        "hours": "未能驗證",
        "note": "市場年度開閉以市觀光表為準",
        "status": "unverified"
      },
      "dates": {
        "2026-12-29": {
          "hours": "03:00–15:00",
          "note": "12/28後海鮮丼刺身選擇可能減少",
          "status": "open"
        },
        "2026-12-30": {
          "hours": "03:00–15:00",
          "note": "週三特別開市",
          "status": "open"
        },
        "2026-12-31": {
          "hours": "至14:00",
          "note": "開市時刻未另證",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "市場休市",
          "note": "",
          "status": "closed"
        },
        "2027-01-02": {
          "hours": "市場休市",
          "note": "",
          "status": "closed"
        },
        "2027-01-03": {
          "hours": "市場休市",
          "note": "",
          "status": "closed"
        },
        "2027-01-04": {
          "hours": "市場休市",
          "note": "",
          "status": "closed"
        },
        "2027-01-05": {
          "hours": "初賣（一般03:00–13:00）",
          "note": "精確年度時間另查",
          "status": "special"
        }
      }
    },
    "sdj-godaido": {
      "url": "https://www.matsushima-kanko.com/miru/detail.php?id=141",
      "summary": "松島觀光官方五大堂海上步橋有空隙，輪椅不能通行；露天而非全年固定鐘點。",
      "base": {
        "hours": "未能驗證",
        "note": "通常日間參拜，年度時刻未核實；橋不適合輪椅",
        "status": "unverified"
      }
    },
    "sdj-entsuin": {
      "url": "https://www.entuuin.or.jp/",
      "summary": "寺院官網普通12–3月09:00–15:30，年度特別開門未確認。",
      "base": {
        "hours": "未能驗證",
        "note": "一般冬季09:00–15:30，年度特殊時間未確認",
        "status": "unverified"
      }
    },
    "sdj-fukuurabashi": {
      "url": "https://www.town.miyagi-matsushima.lg.jp/page/1578.html",
      "summary": "松島町官方福浦橋通常11–3月08:30–16:30，節日特別時段未確認；島內步道另。",
      "base": {
        "hours": "未能驗證",
        "note": "橋通常08:30–16:30，年度特殊時間未確認",
        "status": "unverified"
      }
    },
    "sdj-matsushima-fish-market": {
      "url": "https://www.sakana-ichiba.co.jp/opening-hours-2026nenmatsu-nenshi/",
      "summary": "12/14官方逐日表：12/29–30 08–16末點15；12/31–1/3 08–15末點14，烤蠔13:30；1/4恢復09–16。",
      "base": {
        "hours": "09:00–16:00",
        "note": "餐點末15",
        "status": "open"
      },
      "dates": {
        "2026-12-29": {
          "hours": "08:00–16:00",
          "note": "餐點末15",
          "status": "special"
        },
        "2026-12-30": {
          "hours": "08:00–16:00",
          "note": "餐點末15",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "08:00–15:00",
          "note": "餐點末14；烤蠔末13:30",
          "status": "short"
        },
        "2027-01-01": {
          "hours": "08:00–15:00",
          "note": "餐點末14；烤蠔末13:30",
          "status": "short"
        },
        "2027-01-02": {
          "hours": "08:00–15:00",
          "note": "餐點末14；烤蠔末13:30",
          "status": "short"
        },
        "2027-01-03": {
          "hours": "08:00–15:00",
          "note": "餐點末14；烤蠔末13:30",
          "status": "short"
        }
      }
    },
    "sdj-akiu-otaki": {
      "url": "https://www.city.sendai.jp/contentsoushutsu/akiuotakibus_r8.html",
      "summary": "城市官網戶外瀑布，林道二口從12/1全線冬季閉鎖，非大瀑布本身關閉；天然山道積雪、急階梯，勿承諾可達谷底。",
      "base": {
        "hours": "未能驗證",
        "note": "冬季結冰需確認道路，觀景台與谷底不同",
        "status": "unverified"
      }
    },
    "sdj-rairaikyo": {
      "url": "https://www.miyagi-kankou.or.jp/theme/detail.php?id=10757",
      "summary": "觀光官方戶外650m步道，冬季滑，里中心12/31–1/3 09–17不等同山谷；無年度路面開放保證。",
      "base": {
        "hours": "未能驗證",
        "note": "峽谷路面與安全狀態未驗證",
        "status": "unverified"
      }
    },
    "sdj-akiu-onsen": {
      "url": "https://akiusato.jp/tabi/higaeri.pdf",
      "summary": "11/1秋保里中心日歸表普通07:30–20，較舊組合FAQ08–21有衝突；年末年始精確時段未確認。",
      "base": {
        "hours": "未能驗證",
        "note": "新列表普通07:30–20:00（舊FAQ08–21），節日需確認",
        "status": "unverified"
      }
    },
    "sdj-sakunami-onsen": {
      "url": "https://lasanta.info/",
      "summary": "作並旅館日歸溫泉各自不同；拉サンタ觀光中心12/29–1/3休，1/4常規09–16，1/5週二常規休；冬季足湯不開。",
      "base": {
        "hours": "未能驗證",
        "note": "旅館節日接待未核實；觀光中心另查",
        "status": "unverified"
      },
      "dates": {
        "2026-12-29": {
          "hours": "未能驗證",
          "note": "拉サンタ休，旅館另查",
          "status": "unverified"
        },
        "2026-12-30": {
          "hours": "未能驗證",
          "note": "拉サンタ休，旅館另查",
          "status": "unverified"
        },
        "2026-12-31": {
          "hours": "未能驗證",
          "note": "拉サンタ休，旅館另查",
          "status": "unverified"
        },
        "2027-01-01": {
          "hours": "未能驗證",
          "note": "拉サンタ休，旅館另查",
          "status": "unverified"
        },
        "2027-01-02": {
          "hours": "未能驗證",
          "note": "拉サンタ休，旅館另查",
          "status": "unverified"
        },
        "2027-01-03": {
          "hours": "未能驗證",
          "note": "拉サンタ休，旅館另查",
          "status": "unverified"
        },
        "2027-01-04": {
          "hours": "未能驗證",
          "note": "拉サンタ一般09–16，旅館另查",
          "status": "unverified"
        },
        "2027-01-05": {
          "hours": "未能驗證",
          "note": "拉サンタ週二一般休，旅館另查",
          "status": "unverified"
        }
      }
    },
    "sdj-zao-fox-village": {
      "url": "https://zao-fox-village.com/descriptions/calendar",
      "summary": "官方冬季09–16末入15:30、團體末15:00；12/30週三特別開。天氣/動物等可能臨時變動。",
      "base": {
        "hours": "09:00–16:00",
        "note": "最終入場15:30（團體15:00）",
        "status": "open"
      },
      "dates": {
        "2026-12-30": {
          "hours": "09:00–16:00",
          "note": "12/30週三特別開；末15:30",
          "status": "special"
        }
      }
    },
    "sdj-zao-ropeway": {
      "url": "https://zaoropeway.co.jp/winter/info_detail.php?q=11628",
      "summary": "一般日間山麓08:30–17、上行末16。12/30–1/3燈光17–21為預定，12/24營運原公告未能讀取，兩個最新報導稱雪上車取消至1/3；請出發前直接核對。氣象與雪況不保證。",
      "base": {
        "hours": "08:30–17:00",
        "note": "通常山頂08:45–16:45，上行末16；氣象待查",
        "status": "open"
      },
      "dates": {
        "2026-12-30": {
          "hours": "08:30–17:00／17:00–21:00 預定點燈",
          "note": "上行末19:45、下行末20:30；最新報導雪上車取消至1/3，未能直接核實原公告；查即時運行",
          "status": "special"
        },
        "2026-12-31": {
          "hours": "08:30–17:00／17:00–21:00 預定點燈",
          "note": "上行末19:45、下行末20:30；最新報導雪上車取消至1/3，未能直接核實原公告；查即時運行",
          "status": "special"
        },
        "2027-01-01": {
          "hours": "08:30–17:00／17:00–21:00 預定點燈",
          "note": "上行末19:45、下行末20:30；最新報導雪上車取消至1/3，未能直接核實原公告；查即時運行",
          "status": "special"
        },
        "2027-01-02": {
          "hours": "08:30–17:00／17:00–21:00 預定點燈",
          "note": "上行末19:45、下行末20:30；最新報導雪上車取消至1/3，未能直接核實原公告；查即時運行",
          "status": "special"
        },
        "2027-01-03": {
          "hours": "08:30–17:00／17:00–21:00 預定點燈",
          "note": "上行末19:45、下行末20:30；最新報導雪上車取消至1/3，未能直接核實原公告；查即時運行",
          "status": "special"
        }
      }
    },
    "sdj-ginzan-onsen": {
      "url": "https://www.ginzanonsen.jp/blog/archives/524",
      "summary": "12/19–3/7私家車日歸旅客大正浪漫館轉乘；前日17:00前預約，當日僅剩餘名額。去程末18:00，回程末19:30，預約回程優先約90分鐘後；住宿客依旅館安排。",
      "base": {
        "hours": "日歸接駁09:00–19:30",
        "note": "去程末18:00／回程末19:30；前日17:00預約，現場僅剩餘名額",
        "status": "special"
      }
    },
    "sdj-yamadera": {
      "url": "https://rissyakuji.jp/",
      "summary": "立石寺及區域觀光一般冬期08:30–16，天候可提早關閉；2027跨年敲鐘與夜間參拜未有已核實年度公告。",
      "base": {
        "hours": "未能驗證",
        "note": "一般冬季08:30–16:00，天候可能早閉；年度夜間時刻未確認",
        "status": "unverified"
      }
    },
    "sdj-asaichi": {
      "url": "https://www.sendaiasaichi.pro/information/view/150",
      "summary": "當年度商店街公告1/1–4休市，部分店例外；12/29–31開，12/31各店收攤時間不同，1/5復市。"
    },

  // Okinawa: individual operator checks 2026-12-27.

  "okinawa-aeon-rycom": {
    "url": "https://okinawarycom.aeonmall.jp/news/mallnews/8e2deb14-a605-4586-aaa7-b785289f3466",
    "summary": "12/31專門店及food court10–21、1/1 09–22；餐廳12/31 11–22、1/1 10–23；直營食品通常08–23，樓層與專櫃另表。",
    "dates": {
      "2026-12-31": {
        "hours": "10:00–21:00",
        "note": "專門店及food court；餐廳11–22，食品08–23、部分樓層另查",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "09:00–22:00",
        "note": "專門店及food court；餐廳10–23，食品08–23、部分樓層另查",
        "status": "special"
      }
    }
  },
  "okinawa-parco-city": {
    "url": "https://www.parcocity.jp/event/detail/index_cd-001505.html",
    "summary": "12/26年度公告12/31通常開至21、1/1 09–21、其餘通常10–22。個別餐廳、服務店異。"
  },
  "okinawa-ryubo": {
    "url": "https://ryubo.jp/ryubo-newyears-sale2027/",
    "summary": "官方元旦初商1/2正門09:30；百貨一般B1–2F 10–20:30、3–8F10–20，不應一概20。二手店方頁12/31 19、1/1休、1/2 19:30閉，直接頁暫未獨立證實後兩閉店時刻，保留來源 caveat。",
    "dates": {
      "2026-12-29": {
        "hours": "10:00–20:00或20:30",
        "note": "B1–2F至20:30、3–8F至20",
        "status": "open"
      },
      "2026-12-30": {
        "hours": "10:00–20:00或20:30",
        "note": "B1–2F至20:30、3–8F至20",
        "status": "open"
      },
      "2026-12-31": {
        "hours": "未能驗證",
        "note": "店方資料平台列全館至19:00，直接年度閉店時刻未獨立確認",
        "status": "unverified"
      },
      "2027-01-01": {
        "hours": "未能驗證",
        "note": "店方資料平台列元旦休，官方初商1/2；勿依賴元旦開館",
        "status": "unverified"
      },
      "2027-01-02": {
        "hours": "09:30正門開（閉店待確認）",
        "note": "店方資料平台列19:30閉，出發前核對",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "10:00–20:00或20:30",
        "note": "B1–2F至20:30、3–8F至20",
        "status": "open"
      },
      "2027-01-04": {
        "hours": "10:00–20:00或20:30",
        "note": "B1–2F至20:30、3–8F至20",
        "status": "open"
      },
      "2027-01-05": {
        "hours": "10:00–20:00或20:30",
        "note": "B1–2F至20:30、3–8F至20",
        "status": "open"
      }
    }
  },
  "okinawa-churaumi": {
    "url": "https://churaumi.okinawa/area/surrounding-area/okityan-theater/",
    "summary": "公園年度表水族館08:30–18:30末17:30，12/30部分開園不影響本館；1/4–9沖醬劇場海豚表演因修繕停，非本館關閉。",
    "dates": {
      "2026-12-30": {
        "hours": "08:30–18:30",
        "note": "本館末17:30；海洋博部分開園，熱帶夢想中心休",
        "status": "open"
      },
      "2027-01-04": {
        "hours": "08:30–18:30",
        "note": "海豚劇場1/4–9維護停演，本館開",
        "status": "special"
      },
      "2027-01-05": {
        "hours": "08:30–18:30",
        "note": "海豚劇場維護停演，本館開",
        "status": "special"
      }
    }
  },
  "okinawa-shurijo": {
    "url": "https://oki-park.jp/shurijo/info/15/",
    "summary": "冬季付費區08:30–18末17:30、免費城郭08–18:30；正殿內預約指定入場（非付費區全須預約）。1/1–2朝拝10，1/3國王王妃出御10/11/12。",
    "base": {
      "hours": "付費08:30–18:00／免費08:00–18:30",
      "note": "末入17:30；正殿內部須指定時段預約，付費園區毋須預約",
      "status": "open"
    },
    "dates": {
      "2027-01-01": {
        "hours": "付費08:30–18:00／免費08:00–18:30",
        "note": "末入17:30；朝拝10:00，正殿內部須指定時段預約",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "付費08:30–18:00／免費08:00–18:30",
        "note": "末入17:30；朝拝10:00，正殿內部須指定時段預約",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "付費08:30–18:00／免費08:00–18:30",
        "note": "末入17:30；王與妃出御10:00／11:00／12:00，正殿內部須指定時段預約",
        "status": "special"
      }
    }
  },
  "okinawa-naminoue": {
    "url": "https://www.naminouegu.jp/index.html",
    "summary": "2027官方授與所1/1 00–05、07–22；1/2–3 07–22、1/4+09–17。祈禱1/1 00–04、07:30–17；1/2 07–13、15–17；1/3 07–09、10:30–17；1/4停止，1/5起10–16（祭典婚禮例外）；不是神社門時。12/31未另證。",
    "base": {
      "hours": "未能驗證",
      "note": "當年門時與12/31授與所未確認，不套去年",
      "status": "unverified"
    },
    "dates": {
      "2027-01-01": {
        "hours": "授與所00:00–05:00／07:00–22:00",
        "note": "祈禱00–04、07:30–17；門時未確認",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "授與所07:00–22:00",
        "note": "祈禱07–13、15–17；14獅舞",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "授與所07:00–22:00",
        "note": "祈禱07–09、10:30–17；10祭典",
        "status": "special"
      },
      "2027-01-04": {
        "hours": "授與所09:00–17:00",
        "note": "1/4不受祈禱，非閉門",
        "status": "special"
      },
      "2027-01-05": {
        "hours": "授與所09:00–17:00",
        "note": "祈禱10–16，祭典婚禮例外",
        "status": "special"
      }
    }
  },
  "oka-kokusai-dori": {
    "url": "https://naha-kokusaidori.okinawa/transit/%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%83%83%E3%83%88%E3%83%9E%E3%82%A4%E3%83%AB%EF%BC%88%E6%AD%A9%E8%A1%8C%E8%80%85%E5%A4%A9%E5%9B%BD%EF%BC%89%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B-%E5%AE%9F",
    "summary": "商店街最新日文官方HTML確認1/3步行者天國取消；每週日僅10號巴士進國際通，其他全日改道，不代表商店營業時刻。",
    "base": {
      "hours": "未能驗證",
      "note": "商店街各店不同，無統一營業時刻",
      "status": "unverified"
    },
    "dates": {
      "2027-01-03": {
        "hours": "未能驗證",
        "note": "1/3步行者天國取消，週日僅10號巴士通行，其他繞道；各店營業另查",
        "status": "unverified"
      }
    }
  },
  "oka-makishi-market": {
    "url": "https://www.city.naha.okinawa.jp/business/sangyou/1003586/1003595/1003597.html",
    "summary": "那霸市11/4及市場官網一般08–22、個別店異，正月1/1–3休；一樓食材代烹末點19:45（部分商品）。"
  },
  "oka-yatai-mura": {
    "url": "https://kokusaidoori-yataimura.okinawa/",
    "summary": "營運方各店自行時刻，找到2025–26而非2026–27公告，不套去年12/31及元旦時段。",
    "base": {
      "hours": "未能驗證",
      "note": "年度2027未公告，各店營業獨立，不預測12/31或1/1",
      "status": "unverified"
    }
  },
  "oka-donki-kokusai": {
    "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=323",
    "summary": "正確國際大道店編號323，舊313為愛媛。直營官網通常09–翌05（非商店街舊24h），2027各日未確認。",
    "base": {
      "hours": "未能驗證",
      "note": "正確國際通店通常09:00–翌05:00，非24h；年度特殊時間未確認",
      "status": "unverified"
    }
  },
  "oka-t-galleria-dfs": {
    "url": "https://www.dfs.com/jp/okinawa",
    "summary": "DFS正式公告Avolta買收後原DFS網站2026/10/31終止，實體沖繩那霸及機場店仍營業；原09–20/10–20概覽不是新營運方年度時段；出發前確認，退稅購物限制按現行店方。",
    "base": {
      "hours": "未能驗證",
      "note": "實體由Avolta營運，原DFS網站10/31終止，年末年始精確時段未確認",
      "status": "unverified"
    }
  },
  "oka-sana-main-place": {
    "url": "https://blog-nahamainplace.san-a.co.jp/shoplist/index_category-service.html",
    "summary": "店方舊年度公告無法獨立重開，公開業主地圖貼文12/31、1/1全店22閉（PARCO除外）；KALDI租戶12/30 10–22。以通常09–22、食品館通常至23、年底閉店22未獨立查到新官網，保留未確認。",
    "base": {
      "hours": "未能驗證",
      "note": "通常物販09:00–22:00、食品館通常至23:00，本年各日特殊時段未確認",
      "status": "unverified"
    },
    "dates": {
      "2026-12-31": {
        "hours": "未能驗證",
        "note": "公開貼文稱San-A 22時閉，未獨立取得本年官方館表；通常09–22，食品至23",
        "status": "unverified"
      },
      "2027-01-01": {
        "hours": "未能驗證",
        "note": "公開貼文稱San-A 22時閉，未獨立取得本年官方館表；各店另查",
        "status": "unverified"
      }
    }
  },
  "oka-aeon-naha": {
    "url": "https://aeon-ryukyu.jp/store/aeon/naha/",
    "summary": "AEON琉球12/25正式新春公告1/1直營08開，專門店、food court09開（個別異）；那霸店直營通常09–22，1/1直營08–22按官告及一般閉店、個別樓層確認。",
    "base": {
      "hours": "未能驗證",
      "note": "直營通常09:00–22:00；年度特別營業未確認",
      "status": "unverified"
    },
    "dates": {
      "2027-01-01": {
        "hours": "直營08:00開／專門店09:00開",
        "note": "直營通常至22:00，年度專門店各自閉店時間未核實",
        "status": "special"
      }
    }
  },
  "oka-tsuboya-yachimun": {
    "url": "https://www.city.naha.okinawa.jp/shisetsu/bunka/1004864/1004867.html",
    "summary": "壺屋燒物博物館改修2026/9/1–2027/3/31閉。育陶園所有店及道場1/1–2閉、1/3通常（nan*ne 1/3換休）；街道及其餘店不同。",
    "base": {
      "hours": "未能驗證",
      "note": "博物館2026/9/1–2027/3/31閉；陶器街與各店不同",
      "status": "unverified"
    },
    "dates": {
      "2027-01-01": {
        "hours": "未能驗證",
        "note": "壺屋博物館閉至2027/3/31；育陶園全部店及道場休，其餘街店另查",
        "status": "unverified"
      },
      "2027-01-02": {
        "hours": "未能驗證",
        "note": "壺屋博物館閉至2027/3/31；育陶園全部店及道場休，其餘街店另查",
        "status": "unverified"
      },
      "2027-01-03": {
        "hours": "未能驗證",
        "note": "育陶園1/3起通常（nan*ne換休）；博物館閉至3/31",
        "status": "unverified"
      }
    }
  },
  "oka-prefectural-museum": {
    "url": "https://okimu.jp/topics/1798070534/",
    "summary": "12/24官方12/28–1/4連休，1/5 09–18末17:30；週五六20閉。"
  },
  "oka-shikinaen": {
    "url": "https://www.city.naha.okinawa.jp/kurasitetuduki/sankaku-kyoudou/1002706/1002707.html",
    "summary": "市現行規則只有週三休，冬季09–17:30末17；原12/29–1/3全休無直接年度證據，不當確定。12/30按週三例休，其他假日精確時段未確認。",
    "base": {
      "hours": "未能驗證",
      "note": "市現行一般冬季09:00–17:30末17:00；未找到12/29–1/3全休年度證據，須行前確認",
      "status": "unverified"
    },
    "dates": {
      "2026-12-30": {
        "hours": "週三例休",
        "note": "週三例休；年度臨時例外未見",
        "status": "closed"
      }
    }
  },
  "oka-fukushuen": {
    "url": "https://www.fksn-okinawa.jp/news/1693/",
    "summary": "福州園年度公告12/30休、其他年末年始照常；日09–18、夜18–21分票，KUNINDA Terrace服務不同。",
    "base": {
      "hours": "日09:00–18:00／夜18:00–21:00",
      "note": "日、夜分票；年度公告12/30休之外照常",
      "status": "open"
    },
    "dates": {
      "2026-12-30": {
        "hours": "休園",
        "note": "福州園與KUNINDA Terrace年度公告休",
        "status": "closed"
      }
    }
  },
  "oka-onoyama-okinogu": {
    "url": "https://www.ounoyama.jp/each-facility-guidance/budokan/arena/",
    "summary": "奧武山戶外公園與體育館獨立，部分館12/28–1/4休；沖宮今年門時/授與所未證，官方1/4企業團體09/10/11/12祈禱不等於開門。",
    "base": {
      "hours": "未能驗證",
      "note": "公園、體育館與沖宮不同；年度神社門時未確認",
      "status": "unverified"
    },
    "dates": {
      "2027-01-04": {
        "hours": "未能驗證",
        "note": "沖宮1/4企業／團體祈禱09／10／11／12；門時未確認；體育設施部分休",
        "status": "unverified"
      }
    }
  },
  "oka-gokoku-shrine": {
    "url": "https://okinawa-gokoku.jp/information/977/",
    "summary": "12/20神社2027直接公告授與12/31 09至翌02、1/1–3 06–24、1/4 07–20、1/5 08:30–19；祈禱12/31 09:30–16、1/1–3 08–20、1/4 07–19、1/5 08:30–18企業團體限定；無24h門時獨立證據。",
    "base": {
      "hours": "未能驗證",
      "note": "年度門時、當日授與所未確認",
      "status": "unverified"
    },
    "dates": {
      "2026-12-31": {
        "hours": "授與所09:00–翌02:00",
        "note": "祈禱09:30–16:00，門時未確認",
        "status": "special"
      },
      "2027-01-01": {
        "hours": "授與所06:00–24:00",
        "note": "前夜延續至02:00；祈禱08–20",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "授與所06:00–24:00",
        "note": "祈禱08–20",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "授與所06:00–24:00",
        "note": "祈禱08–20",
        "status": "special"
      },
      "2027-01-04": {
        "hours": "授與所07:00–20:00",
        "note": "祈禱07–19",
        "status": "special"
      },
      "2027-01-05": {
        "hours": "授與所08:30–19:00",
        "note": "祈禱08:30–18僅企業團體",
        "status": "special"
      }
    }
  },
  "oka-asato-hachimangu": {
    "url": "https://asatohachimangu.net/",
    "summary": "安里八幡宮官方一般授與10–15，例年Jan1–3至約19，2027開門及臨時日程未直接核實。",
    "base": {
      "hours": "未能驗證",
      "note": "一般授與10–15；例年1/1–3約至19，本年特殊時段未獨立確認",
      "status": "unverified"
    }
  },
  "oka-sueyoshigu": {
    "url": "https://www.jinjacho.naminouegu.jp/sueyoshi.html",
    "summary": "末吉宮舊R6公告不得套用；市末吉公園全年開不等於神社社務所，石梯、小徑天氣注意。",
    "base": {
      "hours": "未能驗證",
      "note": "公園開放不等於神社授與所；舊公告不能套用",
      "status": "unverified"
    }
  },
  "oka-umikaji-terrace": {
    "url": "https://www.umikajiterrace.com/accessguide/",
    "summary": "Umikaji Terrace一般10–21（物販及店個別，飲食11–21），年末未有統一特別確切表；12/26活動因雨風取消只屬當日。機場接駁週末及假日。",
    "base": {
      "hours": "未能驗證",
      "note": "通常物販10–21、飲食11–21，年度各店精確未確認；機場接駁假日時刻另查",
      "status": "unverified"
    }
  },
  "oka-ashibinaa-outlet": {
    "url": "https://www.ashibinaa.com/news_detail.html?code=2079",
    "summary": "官方一般10–20，年度元旦1/1–3初賣抽選會10–18（活動時間非全館），12/31 19閉僅二手消息，店方特殊時段未獨立證。",
    "base": {
      "hours": "未能驗證",
      "note": "商場通常10–20；12/31 19閉二手消息未直接證，餐飲個別",
      "status": "unverified"
    },
    "dates": {
      "2027-01-01": {
        "hours": "初賣活動10:00–18:00（店時另查）",
        "note": "官方初賣活動10:00–18:00；全館一般10–20，當年全館閉店未獨立確認",
        "status": "unverified"
      },
      "2027-01-02": {
        "hours": "初賣活動10:00–18:00（店時另查）",
        "note": "官方初賣活動10:00–18:00，店時另查",
        "status": "unverified"
      },
      "2027-01-03": {
        "hours": "初賣活動10:00–18:00（店時另查）",
        "note": "官方初賣活動10:00–18:00，店時另查",
        "status": "unverified"
      }
    }
  },
  "oka-iias-toyosaki": {
    "url": "https://toyosaki.iias.jp/information/detail/134",
    "summary": "12/10海報視覺核對12/31 10–19；1/1起通常10–21。AEON Style09–22兩日，水族館09–19末18；Little Universe 12/31 11–18末17，1/1起10–19末18。",
    "base": {
      "hours": "10:00–21:00",
      "note": "AEON Style09–22，DMM09–19，其他店分開",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "10:00–19:00",
        "note": "AEON Style09–22，DMM09–19末18，Little Universe11–18末17",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "10:00–21:00",
        "note": "AEON Style09–22，DMM09–19末18，Little Universe10–19末18",
        "status": "open"
      }
    }
  },
  "oka-dmm-kariyushi": {
    "url": "https://kariyushi-aquarium.com/opening-hours/?date=2027-01",
    "summary": "DMM雙月官方日曆全部8日通常09–19末18，票價Peak；非商場時刻。",
    "base": {
      "hours": "09:00–19:00",
      "note": "末入18:00；年度兩月日曆普通營業，票價Peak",
      "status": "open"
    }
  },
  "oka-itoman-fish-market": {
    "url": "https://www.itoman-okinawa.jp/facility01-detail.php?cms_item_group_id=26945",
    "summary": "糸滿市與縣觀光普通時段不同，市平日09–18，縣10–19；各店異且部分週一休，本年尚未獨立確認，不同JA農產市場。",
    "base": {
      "hours": "未能驗證",
      "note": "市觀光平日09–18、縣觀光一般10–19；各店不同，年度未確認",
      "status": "unverified"
    }
  },
  "oka-okinawa-world": {
    "url": "https://www.gyokusendo.co.jp/okinawaworld/fee/",
    "summary": "官方一般09–17:30末16；元旦1/1–3新春遊樂活動，玉泉洞及各表演另查。"
  },
  "oka-chinen-cape": {
    "url": "https://www.japan47go.travel/ja/detail/ee0f0647-b0de-4082-89b5-020e473e7f5a",
    "summary": "日本觀光振興協會12/8初日出更新，戶外岬公園非限時展館；元旦人潮、停車與交通未有精確年度時段。",
    "base": {
      "hours": "未能驗證",
      "note": "戶外公園初日出觀景，元旦人潮；停車及交通年度精確未確認",
      "status": "unverified"
    }
  },
  "oka-mibaru-beach": {
    "url": "https://www.mibarubeach.com/glass-boat/",
    "summary": "新原玻璃船營運方一般09–17，潮汐、風浪會停航，日別潮表不等於實際出航；沙灘及船、停車不同，未有本年假日營業表。",
    "base": {
      "hours": "未能驗證",
      "note": "玻璃船營運方通常09–17，按潮汐與海況出航；年末特別時刻未確認",
      "status": "unverified"
    }
  },
  "oka-oujima-tempura": {
    "url": "https://www.okinawastory.jp/gourmet/600010214",
    "summary": "奧武島中本鮮魚一般10–18:30、除夕慣例17閉但2026除夕週四原定休，不能保證；てるちゃん冬至17、週一休，各店不同。",
    "base": {
      "hours": "未能驗證",
      "note": "中本鮮魚一般10–18:30、除夕慣例17收但2026逢週四定休；各店另查",
      "status": "unverified"
    }
  },
  "oka-american-village": {
    "url": "https://www.okinawa-americanvillage.com/",
    "summary": "美國村店各自開閉，Starbucks指定12/31及1/1 08:30–22。北谷Hilton官方12/31及1/1特別煙火（非午夜保證），天氣取消；1/2週六例行另查。",
    "base": {
      "hours": "未能驗證",
      "note": "美國村戶外街區、各店個別營業；年度全區未確認",
      "status": "unverified"
    },
    "dates": {
      "2026-12-31": {
        "hours": "未能驗證",
        "note": "Starbucks指定08:30–22；北谷晚間煙火另查，非午夜倒數",
        "status": "unverified"
      },
      "2027-01-01": {
        "hours": "未能驗證",
        "note": "Starbucks指定08:30–22；北谷晚間煙火另查，非午夜倒數",
        "status": "unverified"
      }
    }
  },
  "oka-depot-island": {
    "url": "https://www.depot-island.co.jp/faq/",
    "summary": "Depot各店獨立；一般FAQ餐飲約至23、物販約至21；管理方不安排午夜倒數煙火（一般FAQ）；個別年度關門未驗證，不當全區營業。",
    "base": {
      "hours": "未能驗證",
      "note": "物販約至21、餐飲約至23；個別店時間不同；一般FAQ無午夜倒數煙火",
      "status": "unverified"
    }
  },
  "oka-sunset-beach": {
    "url": "https://chatantourism.com/spot/sunset-beach",
    "summary": "北谷觀光官方本年游泳期4/10–11/30結束，12/29–1/5不在游泳季；可岸上觀景，非水上安全保證。",
    "base": {
      "hours": "岸上觀景／非游泳季",
      "note": "2026游泳季11/30結束；不承諾游泳、海況安全",
      "status": "special"
    }
  },
  "oka-minatogawa-stateside": {
    "url": "https://www.okinawastory.jp/spot/600010476",
    "summary": "縣觀光2026/9/1更新港川商店各自詢問，居民住宅區，無統一年度時間。",
    "base": {
      "hours": "未能驗證",
      "note": "居民住宅區各店營業不同，年度未確認",
      "status": "unverified"
    }
  },
  "oka-cape-zanpa": {
    "url": "https://www.tokokai.org/tourlight/tourlight14/",
    "summary": "燈光會3/1起冬季09:30–12、13–16:30；末入各段前20分鐘；12/24公告電話線故障，未找到年度特別營業，勿保證爬塔；岬步道非塔。",
    "base": {
      "hours": "未能驗證",
      "note": "爬塔冬季一般09:30–12:00／13:00–16:30（各段末入前20分鐘），本年特別未確認；岬步道獨立",
      "status": "unverified"
    }
  },
  "oka-zakimi-castle": {
    "url": "https://www.vill.yomitan.okinawa.jp/kanko_bunka_sports/kanko_joho/3678.html",
    "summary": "讀谷村博物館固定年末12/28–1/4休；城跡戶外無同樣閉館規則，舊年度公告不能套今年停車場；1/5館09–18末17:30。",
    "base": {
      "hours": "城跡戶外／博物館休",
      "note": "博物館固定12/28–1/4休；戶外城跡獨立，停車另查，非全區休閉",
      "status": "special"
    },
    "dates": {
      "2027-01-05": {
        "hours": "城跡戶外／館一般09:00–18:00",
        "note": "城跡戶外與博物館不同；館通常09–18末17:30",
        "status": "unverified"
      }
    }
  },
  "oka-yachimun-no-sato": {
    "url": "https://www.yomitan-kankou.jp/tourist/watch/1611319504/",
    "summary": "觀光協會19間獨立工房，無統一時刻；北窯共同賣店一般09:30–17:30、中休13–14；本年另查。",
    "base": {
      "hours": "未能驗證",
      "note": "19間工房獨立；北窯共同店通常09:30–17:30、中休13–14，本年未驗證",
      "status": "unverified"
    }
  },
  "oka-murasaki-mura": {
    "url": "https://murasakimura.com/?p=11947",
    "summary": "2026/12/1–2027/3/31琉球燈籠17:30–22末21:30；是夜場，不等於日間體驗時段。"
  },
  "oka-cape-maeda": {
    "url": "https://maedamisaki.jp/archives/1272",
    "summary": "真榮田岬官方12/11年度公告有圖片但無法直接讀取（舊路徑年份不能推斷）；一般停車07–17:30，海況旗與即時公告決定可否下水；陸上觀景與青洞不同。",
    "base": {
      "hours": "未能驗證",
      "note": "停車一般07–17:30，冬季海況旗及官方即時公告決定可否入水；年度海報未能讀取",
      "status": "unverified"
    }
  },
  "oka-manzamo": {
    "url": "https://www.manzamo.jp/about.php",
    "summary": "萬座毛11–2月訪客中心08–19，海岸步道只到日落，非19時可入；1/6始北部道路工程不在旅行期。",
    "base": {
      "hours": "訪客中心08:00–19:00",
      "note": "海岸步道僅至日落，不可按19:00遊步道",
      "status": "open"
    }
  },
  "oka-ryukyu-mura": {
    "url": "https://www.ryukyumura.co.jp/information/",
    "summary": "琉球村官方一般09:30–17、通常末16；年末官網明言可能變更，未查本年特別時段。",
    "base": {
      "hours": "未能驗證",
      "note": "通常09:30–17:00、末受付16:00；官網年末可能改時段，未證實今年逐日",
      "status": "unverified"
    }
  },
  "oka-southeast-botanical": {
    "url": "https://www.southeast-botanical.jp/christmas_newyear/",
    "summary": "特別夜12/19–1/3僅1DAY，09:30–22末21:30，1/4–5一般燈飾17–22、可夜票16:30入。官告煙火只12/24–27，旅行期不作煙火承諾。"
  },
  "oka-futenmagu": {
    "url": "https://futenmagu.or.jp/wp-content/uploads/2026/12/page001-1.jpg",
    "summary": "12/14普天間宮R9海報授與12/31 23至1/1 22、1/2–3 07–22、1/4+09–17:30；祈禱09–16:30，1/4–5企業團體限定；洞穴1/1–11閉、1/12預定重開。非神社門時。",
    "base": {
      "hours": "未能驗證",
      "note": "年度門時未確認；一般授與09–17:30",
      "status": "unverified"
    },
    "dates": {
      "2026-12-31": {
        "hours": "授與所23:00起至翌22:00",
        "note": "神社門時未確認",
        "status": "special"
      },
      "2027-01-01": {
        "hours": "授與所00:00–22:00",
        "note": "祈禱09–16:30；洞穴休1/1–11",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "授與所07:00–22:00",
        "note": "祈禱09–16:30；洞穴休",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "授與所07:00–22:00",
        "note": "祈禱09–16:30；洞穴休",
        "status": "special"
      },
      "2027-01-04": {
        "hours": "授與所09:00–17:30",
        "note": "祈禱09–16:30，僅企業／團體；洞穴休",
        "status": "special"
      },
      "2027-01-05": {
        "hours": "授與所09:00–17:30",
        "note": "祈禱09–16:30，僅企業／團體；洞穴休",
        "status": "special"
      }
    }
  },
  "oka-awase-payao": {
    "url": "https://www.payao-okinawa.com/entry.php?eid=371738",
    "summary": "12/4營運方公告公開CMS內容核對12/31前通常10:30–17:30，1/1–3休，1/4起通常。",
    "base": {
      "hours": "10:30–17:30",
      "note": "冬季通常，12/31前及1/4起普通營業",
      "status": "open"
    },
    "dates": {
      "2027-01-01": {
        "hours": "休業",
        "note": "年末年始官方12/4公告",
        "status": "closed"
      },
      "2027-01-02": {
        "hours": "休業",
        "note": "年末年始官方12/4公告",
        "status": "closed"
      },
      "2027-01-03": {
        "hours": "休業",
        "note": "年末年始官方12/4公告",
        "status": "closed"
      }
    }
  },
  "oka-nago-pineapple": {
    "url": "https://www.nagopine.com/access",
    "summary": "營運方全年10–18末17:30；餐廳11–17，Ananas12–16，天候例外。"
  },
  "oka-orion-happy-park": {
    "url": "https://www.orionbeer.co.jp/happypark/tour.html",
    "summary": "舊12/28–1/4全休來自非官方彙整；官方明確週一及年末年始指定休，縣觀光一般12/31–1/3休（且日月），1/4週一休；12/29–30及1/5本年場次未直接確認，不能保證1/5重開。",
    "dates": {
      "2026-12-29": {
        "hours": "未能驗證",
        "note": "官方只列年末年始指定休，12/29未直接查證",
        "status": "unverified"
      },
      "2026-12-30": {
        "hours": "未能驗證",
        "note": "官方只列年末年始指定休，12/30未直接查證",
        "status": "unverified"
      },
      "2026-12-31": {
        "hours": "休館",
        "note": "縣觀光一般年末休；年度特殊休業日另查",
        "status": "closed"
      },
      "2027-01-01": {
        "hours": "休館",
        "note": "縣觀光一般正月休；年度特殊休業日另查",
        "status": "closed"
      },
      "2027-01-02": {
        "hours": "休館",
        "note": "縣觀光一般正月休；年度特殊休業日另查",
        "status": "closed"
      },
      "2027-01-03": {
        "hours": "休館",
        "note": "縣觀光一般正月及週日休；年度特殊休業日另查",
        "status": "closed"
      },
      "2027-01-04": {
        "hours": "休館",
        "note": "官網週一休，含餐廳及店",
        "status": "closed"
      },
      "2027-01-05": {
        "hours": "未能驗證",
        "note": "通常09:30–17，見學須預約，年度重開未確認",
        "status": "unverified"
      }
    }
  },
  "oka-kouri-ocean-tower": {
    "url": "https://www.kouri-oceantower.com/facility.html",
    "summary": "營運方10–18末17:30且全年無休；8/31地方協會概覽10–17，直接官網優先，天氣調整；大橋不等於塔。"
  },
  "oka-heart-rock": {
    "url": "https://www.nakijinson.jp/spot.php?ct=&id=13",
    "summary": "今歸仁觀光協會戶外心形岩全年無休，但停車、商家、海況獨立，無本年詳細公告。",
    "base": {
      "hours": "未能驗證",
      "note": "天然戶外海岸一般無休，私營停車／店及海況另查",
      "status": "unverified"
    }
  },
  "oka-bise-fukugi": {
    "url": "https://www.motobu-ka.com/tourist_info/tourist_info-post-687/",
    "summary": "本部町觀光協會備瀨居民聚落步道、看景及遊覽車不同；無統一年末店舖時間，尊重住宅。",
    "base": {
      "hours": "未能驗證",
      "note": "居民聚落步道，無統一商戶及遊覽車時段，尊重住家",
      "status": "unverified"
    }
  },
  "oka-tropical-dream": {
    "url": "https://oki-park.jp/kaiyohaku/info/31",
    "summary": "海洋博公園年度實際月曆12/30部分開園，熱帶夢想中心休，其他旅行日期08:30–17:30末17；水族館同行不同。"
  },
  "oka-nakijin-castle": {
    "url": "https://www.nakijinjoseki-osi.jp/information.php",
    "summary": "今歸仁官方城跡全年08–18末17:30；歷史文化中心12/29–1/3及1/4星期一休，1/5 09–17末16:30。施工部分停車/餐飲另查。",
    "base": {
      "hours": "城跡08:00–18:00／文化中心休",
      "note": "城末17:30，文化中心12/29–1/3及1/4週一休",
      "status": "special"
    },
    "dates": {
      "2027-01-05": {
        "hours": "城跡08:00–18:00／文化中心09:00–17:00",
        "note": "城末17:30，館末16:30",
        "status": "open"
      }
    }
  }
,

  // Nagoya, Aichi, Mie and Gifu: individual operator checks 2026-12-27.

  "nagoya-jr-takashimaya": {
    "url": "https://www.towers.jp/news/253",
    "summary": "高島屋12/31 10–18、食品09:30–18，1/1–2休、1/3 09:30–20；塔樓餐廳與其他店獨立。"
  },
  "nagoya-parco": {
    "url": "https://nagoya.parco.jp/event/detail/?id=39652",
    "summary": "官方場內活動12/31、1/1休、1/2 09–20；12/30一般10–20，個別例外；未獨立取得全館年度表；南館閉館2/28非旅行期。",
    "dates": {
      "2026-12-30": {
        "hours": "未能驗證",
        "note": "通常10–20，本日全館特殊時刻未獨立確認",
        "status": "unverified"
      }
    }
  },
  "nagoya-nagashima-outlet": {
    "url": "https://mitsui-shopping-park.com/mop/nagashima/information/",
    "summary": "官方物販12/31 10–17，1/1 09–20，1/2–3 09–21；美食街10:30–17、10–20及10–21，個別餐廳另查。"
  },
  "nagoya-nabana": {
    "url": "https://www.nagashima-onsen.co.jp/nabana/fee/calendar/index.html?ym=202701",
    "summary": "官方兩月份日曆12/29–1/4每日10–22，1/5 10–21，末入均提前30分；1/6–7休。",
    "base": {
      "hours": "10:00–22:00",
      "note": "末入21:30；各餐廳末點另查",
      "status": "open"
    },
    "dates": {
      "2027-01-05": {
        "hours": "10:00–21:00",
        "note": "末入20:30；1/6–7休村",
        "status": "short"
      }
    }
  },
  "nagoya-castle": {
    "url": "https://www.nagoyajo.city.nagoya.jp/topics/2026/10/20261021_4939.html",
    "summary": "官方12/29–1/1休，1/2起09–16:30（17閉門），本丸御殿等最後16:00入。原未明確末入，補上。",
    "dates": {
      "2027-01-02": {
        "hours": "09:00–16:30",
        "note": "本丸御殿等建物末入16:00、閉門17:00",
        "status": "open"
      },
      "2027-01-03": {
        "hours": "09:00–16:30",
        "note": "本丸御殿等建物末入16:00、閉門17:00",
        "status": "open"
      },
      "2027-01-04": {
        "hours": "09:00–16:30",
        "note": "本丸御殿等建物末入16:00、閉門17:00",
        "status": "open"
      },
      "2027-01-05": {
        "hours": "09:00–16:30",
        "note": "本丸御殿等建物末入16:00、閉門17:00",
        "status": "open"
      }
    }
  },
  "nagoya-atsuta": {
    "url": "https://www.atsutajingu.or.jp/jingu/visit/amulet.php",
    "summary": "境內通常終日可參拜，授與所平常約07–日落、12/31–1/5夜間也授與（非證明通宵不間斷）；祈禱通常08:30–16；1/1–3市巴士改道，1/4–5仍交通限制。",
    "base": {
      "hours": "境內終日",
      "note": "授與所通常約07:00–日落；12/31–1/5夜間也授與，不保證持續24h，祈禱另查",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "境內終日",
        "note": "大祓；授與所夜間提供，並非證明持續24h",
        "status": "special"
      },
      "2027-01-01": {
        "hours": "境內終日",
        "note": "歲旦祭；授與所夜間提供，祈禱獨立",
        "status": "special"
      },
      "2027-01-05": {
        "hours": "境內終日",
        "note": "初えびす；交通管制，授與所另查",
        "status": "special"
      }
    }
  },
  "ngo-matsuzakaya": {
    "url": "https://www.matsuzakaya.co.jp/nagoya/hours.html",
    "summary": "官方12/31至18，1/1–2休、1/3 09:30開；一般1–3F等至20、4F以上等至19，餐廳分別；不將整館閉店視為20。",
    "base": {
      "hours": "10:00–19:00或20:00",
      "note": "4F以上多至19:00，餐廳另表",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "10:00–18:00",
        "note": "",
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
        "hours": "09:30開店／各樓至19:00或20:00",
        "note": "餐廳另表",
        "status": "special"
      }
    }
  },
  "ngo-mitsukoshi-sakae": {
    "url": "https://www.mitsukoshi.mistore.jp/nagoya/news_list/news_detail089.html",
    "summary": "12/31 B1 09–18、其他10–18；1/1休，1/2全館09–19；通常B2–3F及9F免稅至20、4–9F物販至19、9F餐廳至21（舊20錯）。",
    "base": {
      "hours": "10:00–19:00或20:00",
      "note": "B2–3F及9F免稅至20、4F以上物販至19、9F餐廳至21",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "10:00–18:00",
        "note": "B1食品09:00–18:00",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "休館",
        "note": "",
        "status": "closed"
      },
      "2027-01-02": {
        "hours": "09:00–19:00",
        "note": "各餐飲另表",
        "status": "special"
      }
    }
  },
  "ngo-lachic": {
    "url": "https://www.lachic.jp/nagoya/news_list/news026.html",
    "summary": "12/31全館11–18，1/1休，1/2物販09–19餐廳11–20；1/3物販10–21（舊11開），餐廳11–22。",
    "dates": {
      "2026-12-31": {
        "hours": "11:00–18:00",
        "note": "",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "休館",
        "note": "",
        "status": "closed"
      },
      "2027-01-02": {
        "hours": "09:00–19:00",
        "note": "7–8F餐廳11:00–20:00",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "10:00–21:00",
        "note": "7–8F餐廳11–22",
        "status": "special"
      }
    }
  },
  "ngo-chunichi-building": {
    "url": "https://chunichi-building.jp/event-news/p6678/",
    "summary": "12/25公告12/31商店10–18、餐廳11–18，1/1商業全休，1/2通常；飯店獨立；物產中心假日時間未再確認，不延伸12/29–1/3到1/4–5。",
    "dates": {
      "2026-12-31": {
        "hours": "商店10:00–18:00／餐廳11:00–18:00",
        "note": "",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "休館",
        "note": "商業區休，飯店餐廳另查",
        "status": "closed"
      },
      "2027-01-02": {
        "hours": "10:00–20:00",
        "note": "餐廳11–23",
        "status": "open"
      },
      "2027-01-04": {
        "hours": "10:00–20:00",
        "note": "餐廳11–23；物產中心另查",
        "status": "open"
      },
      "2027-01-05": {
        "hours": "10:00–20:00",
        "note": "餐廳11–23；物產中心另查",
        "status": "open"
      }
    }
  },
  "ngo-oasis-21": {
    "url": "https://www.sakaepark.co.jp/news/5975-2/",
    "summary": "2026/12/16官方12/31店至18，1/1全店休，1/2通常；水之宇宙船施工期屋頂封閉，公園及燈飾不等於店。",
    "base": {
      "hours": "屋頂封閉／各店一般營業",
      "note": "水之宇宙船2026/11/04–2027/04/30封閉，地面及店舖另計",
      "status": "special"
    },
    "dates": {
      "2026-12-31": {
        "hours": "屋頂封閉／店舖至18:00",
        "note": "水之宇宙船封閉但點燈另計",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "屋頂封閉／全店休業",
        "note": "戶外公園及點燈不等於店",
        "status": "special"
      }
    }
  },
  "ngo-mirai-tower": {
    "url": "https://www.nagoya-tv-tower.co.jp/news/202611011053/",
    "summary": "展望台無休分日10–16、夜17–21；週六及祝前夜延長21:40，依官網（12/31祝前夜）。元旦06–08專票，末入07:30，售至12/29 18:00或售罄；1/4起塔身工程不等於閉館。",
    "dates": {
      "2026-12-31": {
        "hours": "10:00–16:00／17:00–21:40",
        "note": "祝前夜、末入21:20；清場16–17",
        "status": "special"
      },
      "2027-01-01": {
        "hours": "10:00–16:00／17:00–21:00",
        "note": "06–08初日出僅專票，末07:30；售至12/29 18:00或售罄",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "10:00–16:00／17:00–21:40",
        "note": "週六夜末21:20",
        "status": "special"
      }
    }
  },
  "ngo-hisaya-odori": {
    "url": "https://rhp.nagoya/",
    "summary": "公園戶外與商業租戶不同；當年全館年度表未獨立取得，去年休館公告不可套用；當年Snow Peak租戶日期需各店確認。",
    "base": {
      "hours": "未能驗證",
      "note": "公園戶外與租戶不同，本年全街時刻未確認",
      "status": "unverified"
    }
  },
  "ngo-sunshine-sakae": {
    "url": "https://www.sunshine-sakae.jp/img02/newyear2027.jpg",
    "summary": "官方2027圖片已視覺核對：Sky-Boat全期通常12–22（末21:45）、麥當勞及Daikoku普通；Sakae Yodobashi 12/31 09:30–20、1/1–2 09:30–21、1/3通常；其他租戶另表。",
    "base": {
      "hours": "摩天輪12:00–22:00",
      "note": "末搭21:45；商場各租戶不同",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "摩天輪12:00–22:00／Yodobashi09:30–20:00",
        "note": "末搭21:45；麥當勞、Daikoku普通營業",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "摩天輪12:00–22:00／Yodobashi09:30–21:00",
        "note": "榮店，非名鐵名古屋店",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "摩天輪12:00–22:00／Yodobashi09:30–21:00",
        "note": "榮店，非名鐵名古屋店",
        "status": "special"
      }
    }
  },
  "ngo-donki-sakae": {
    "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=348",
    "summary": "市官方確認榮本店ID348（舊349錯），一般24h，沒有當年各日獨立公告，改未確認。",
    "base": {
      "hours": "未能驗證",
      "note": "通常24小時，本年各日特別公告未確認",
      "status": "unverified"
    }
  },
  "ngo-meitetsu-dept": {
    "url": "https://mds.e-meitetsu.com/event/eigyousyuryogonoosihrase.html",
    "summary": "名鐵百貨官方2026/2/28永久結束實體店，線上事業不等同店；新Yodobashi為獨立店。"
  },
  "ngo-midland-square": {
    "url": "https://www.midland-square.com/sky-promenade/",
    "summary": "12/31展望台11–18末17:30；元旦05:30–08:30開扉05末08，需預購（售至12/31 17:30），不售當日票；1/2展望台通常，商場/影城分開。",
    "dates": {
      "2027-01-01": {
        "hours": "05:30–08:30（僅預購初日出）",
        "note": "開扉05:00、末入08:00；不售當日票，日間休，影城另表",
        "status": "special"
      }
    }
  },
  "ngo-jr-gate-tower": {
    "url": "https://www.jr-tgm.com/informations/detail/706",
    "summary": "Gate Tower Mall普通10–20（舊21），12/31至18，1/1–2休，1/3 09:30–20；同樓Bic Jan1–2 10–19、1/3 09:30–21，塔樓餐廳另表；1/3入口2F正門。",
    "base": {
      "hours": "10:00–20:00",
      "note": "Mall專櫃，其他樓層另查",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "10:00–18:00",
        "note": "Bic同樓10–18，另有個別早開",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "休館",
        "note": "Mall休；同樓Bic 10:00–19:00、塔樓餐飲個別開",
        "status": "closed"
      },
      "2027-01-02": {
        "hours": "休館",
        "note": "Mall休；同樓Bic 10:00–19:00、塔樓餐飲個別開",
        "status": "closed"
      },
      "2027-01-03": {
        "hours": "09:30–20:00",
        "note": "2F正門入場；Bic、書店等至21:00",
        "status": "special"
      }
    }
  },
  "ngo-esca": {
    "url": "https://www.esca-sc.com/news/1333/",
    "summary": "ESCA 1/1全館休，停車場06–24，12/31及1/2各店異；保留。"
  },
  "ngo-bic-camera": {
    "url": "https://www.biccamera.co.jp/shopguide/news/newyear/2026-2027/",
    "summary": "名古屋站西店Dec31及Jan1 10–19，Jan2–3 10–21，通常10–21；Gate Tower店不同。",
    "dates": {
      "2026-12-31": {
        "hours": "10:00–19:00",
        "note": "西店縮時，Gate Tower同樓Bic不同",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "10:00–19:00",
        "note": "",
        "status": "short"
      }
    }
  },
  "ngo-yodobashi": {
    "url": "https://www.yodobashi.com/ec/support/news/2612040033654/index.html",
    "summary": "更名名鐵名古屋店，官方12/31 09:30–20，1/1 08–21，1/2–3 09:30–21，1/4正常09:30–22；24h自取獨立。榮另有Sunshine店。",
    "base": {
      "hours": "09:30–22:00",
      "note": "名鐵名古屋店，舊松坂屋店已閉；24h訂單自取另計",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "09:30–20:00",
        "note": "",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "08:00–21:00",
        "note": "名鐵名古屋店，榮Sunshine店另表",
        "status": "special"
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
  "ngo-ekimen-dori": {
    "url": "https://www.nsk-eki.com/nagoya/pdf/holiday-hours-2026-2027.pdf",
    "summary": "JR站商業營運方12/11 PDF：驛麵通一般10:30–22 L.O.21:30；12/31、1/1 10:30–20；12/30及1/2–3通常；其他站內餐飲另表。",
    "base": {
      "hours": "10:30–22:00",
      "note": "末點21:30；適用驛麵通，其他站內餐廳另查",
      "status": "open"
    },
    "dates": {
      "2026-12-31": {
        "hours": "10:30–20:00",
        "note": "",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "10:30–20:00",
        "note": "",
        "status": "short"
      }
    }
  },
  "ngo-osu-shopping": {
    "url": "https://osu.nagoya/zh_TW/faq.php",
    "summary": "商店街協會FAQ無統一休業日，各店獨立；未找到今年統一公告。",
    "base": {
      "hours": "未能驗證",
      "note": "商店街無統一時間，各店不同",
      "status": "unverified"
    }
  },
  "ngo-osu-kannon": {
    "url": "https://www.osu-kannon.jp/gyouji/2027shinnen.html",
    "summary": "官方2027初詣1/1 00起至1/3，不證明連續通宵或各日關門；1/1–3祈禱10至17每小時；1/4–18 09、11、13、15四場；1/1–4紙本御朱印、仁王門排隊；鐘券12/18開始。",
    "dates": {
      "2026-12-31": {
        "hours": "未能驗證",
        "note": "除夜鐘門票12/18起發售；精確閉門／夜間開放未確認",
        "status": "unverified"
      },
      "2027-01-01": {
        "hours": "00:00起初詣（閉門未確認）",
        "note": "祈禱10–17每小時；仁王門排隊，紙本御朱印",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "初詣（開閉門未確認）",
        "note": "祈禱10–17每小時；仁王門排隊，紙本御朱印",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "初詣（開閉門未確認）",
        "note": "祈禱10–17每小時；仁王門排隊，紙本御朱印",
        "status": "special"
      },
      "2027-01-04": {
        "hours": "未能驗證",
        "note": "祈禱09／11／13／15，紙本御朱印；門時未確認",
        "status": "unverified"
      },
      "2027-01-05": {
        "hours": "未能驗證",
        "note": "祈禱09／11／13／15；門時未確認",
        "status": "unverified"
      }
    }
  },
  "ngo-yanagibashi-market": {
    "url": "https://marunaka-center.co.jp/schedule/",
    "summary": "名古屋Marunaka官方HTML/CSS 12/29–31開市、1/1、2、4紅色休市；1/3格黑但週日未另標休，不能獨立保證；1/5黑開市。常規04–10左右／年末近中午，各店不同，市場非福岡同名柳橋。",
    "dates": {
      "2026-12-29": {
        "hours": "市場開市／一般04:00–10:00左右",
        "note": "年末或至中午；各店不同",
        "status": "open"
      },
      "2026-12-30": {
        "hours": "市場開市／一般04:00–10:00左右",
        "note": "年末或至中午；各店不同",
        "status": "open"
      },
      "2026-12-31": {
        "hours": "市場開市／一般04:00–10:00左右",
        "note": "年末或至中午；各店不同",
        "status": "open"
      },
      "2027-01-01": {
        "hours": "市場休市",
        "note": "Marunaka年度日曆紅字休市",
        "status": "closed"
      },
      "2027-01-02": {
        "hours": "市場休市",
        "note": "Marunaka年度日曆紅字休市",
        "status": "closed"
      },
      "2027-01-03": {
        "hours": "未能驗證",
        "note": "週日但表格黑字，是否全部開市不確定，勿依賴",
        "status": "unverified"
      },
      "2027-01-04": {
        "hours": "市場休市",
        "note": "Marunaka年度日曆紅字休市",
        "status": "closed"
      },
      "2027-01-05": {
        "hours": "市場開市／一般04:00–10:00左右",
        "note": "各店不同",
        "status": "open"
      }
    }
  },
  "ngo-asunal-kanayama": {
    "url": "https://www.nagoya-info.jp/spot/detail/25",
    "summary": "市觀光一般1/1休，商場2027 1/2 11–18購物券活動；Aloha Table自稱無休，元旦不是所有租戶關閉；Sushiro Jan1休，個別餐廳另查。",
    "dates": {
      "2026-12-31": {
        "hours": "未能驗證",
        "note": "個別餐廳特別時間，未確認全館時刻",
        "status": "unverified"
      },
      "2027-01-01": {
        "hours": "商場休館",
        "note": "商場一般休，Aloha Table個別店官網稱無休，Sushiro休",
        "status": "closed"
      },
      "2027-01-02": {
        "hours": "1/2營業／各店另查",
        "note": "購物券活動11–18",
        "status": "special"
      }
    }
  },
  "ngo-noritake-aeon": {
    "url": "https://nagoya-noritake-garden.aeonmall.jp/event/4998dfef-355f-41a1-96aa-ca99893405e6",
    "summary": "則武12/26–1/3博物館休、1/4週一定休，1/5 10–17重開；商店12/31 10–16、1/1–2休、1/3 10–18，咖啡1/3開，1/4定休。AEON 12/31物販10–20、餐11–20、超市08–20:30；1/1物販09–21、餐11–22、超市09–22。",
    "dates": {
      "2026-12-29": {
        "hours": "AEON10:00–21:00",
        "note": "則武博物館及餐廳休，商店10–18、咖啡休",
        "status": "special"
      },
      "2026-12-30": {
        "hours": "AEON10:00–21:00",
        "note": "則武博物館及餐廳休，商店10–18、咖啡休",
        "status": "special"
      },
      "2026-12-31": {
        "hours": "AEON10:00–20:00",
        "note": "超市08–20:30、餐廳11–20；則武商店10–16、博物館休",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "AEON09:00–21:00",
        "note": "餐廳11–22、超市09–22；則武館、店、咖啡休",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "AEON10:00–21:00",
        "note": "餐廳11–22、超市08–22；則武設施休",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "AEON10:00–21:00",
        "note": "則武商店10–18、咖啡11–17；博物館休",
        "status": "special"
      },
      "2027-01-04": {
        "hours": "AEON10:00–21:00",
        "note": "則武館、店、餐廳週一休，戶外獨立",
        "status": "special"
      },
      "2027-01-05": {
        "hours": "AEON10:00–21:00",
        "note": "則武博物館10–17重開、商店10–18，餐廳另查",
        "status": "open"
      }
    }
  },
  "ngo-toyota-commemorative": {
    "url": "https://www.tcmit.org/visit/calendar/",
    "summary": "官方HTML開館表12/26–1/4閉（closed class），1/5正常開（09:30–17，末16:30）；預約體驗不等於本館休。",
    "dates": {
      "2027-01-05": {
        "hours": "09:30–17:00",
        "note": "官網本館開館日曆，末入16:30；特別體驗預約另查",
        "status": "open"
      }
    }
  },
  "ngo-scmaglev-park": {
    "url": "https://museum.jr-central.co.jp/facilities/",
    "summary": "官方年度PDF已視覺核對12/28–1/1及1/5休、1/2–4開10–17:30（末17:00）。"
  },
  "ngo-port-aquarium": {
    "url": "https://nagoyaaqua.jp/faq/",
    "summary": "官方FAQ冬季09:30–17末入16，年末年始無休。"
  },
  "ngo-legoland": {
    "url": "https://www.legoland.jp/operation/info/opening-hours/operation-hours-legoland-japan/",
    "summary": "官方公開日曆JSON確認12/29–31 09:30–18、1/1–3 10–18、1/4–5 10–17；12/31 17:40倒數觀覽區須按票種預約；不是午夜倒數。",
    "dates": {
      "2026-12-29": {
        "hours": "09:30–18:00",
        "note": "",
        "status": "open"
      },
      "2026-12-30": {
        "hours": "09:30–18:00",
        "note": "",
        "status": "open"
      },
      "2026-12-31": {
        "hours": "09:30–18:00",
        "note": "17:40兒童倒數，觀覽區一般遊客當日12:00預約；秀預計18:10終，依當日公告",
        "status": "special"
      },
      "2027-01-01": {
        "hours": "10:00–18:00",
        "note": "新春活動",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "10:00–18:00",
        "note": "新春活動",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "10:00–18:00",
        "note": "新春活動",
        "status": "special"
      },
      "2027-01-04": {
        "hours": "10:00–17:00",
        "note": "",
        "status": "open"
      },
      "2027-01-05": {
        "hours": "10:00–17:00",
        "note": "",
        "status": "open"
      }
    }
  },
  "ngo-makers-pier": {
    "url": "https://www.makerspier.com/mp2_0/2026winter/",
    "summary": "官方12/29–30兩日特別活動10–17末受付16:30，店鋪無統一全場時刻；其餘單獨查。",
    "dates": {
      "2026-12-29": {
        "hours": "未能驗證",
        "note": "體驗活動10:00–17:00末受付16:30；其他店未確認",
        "status": "unverified"
      },
      "2026-12-30": {
        "hours": "未能驗證",
        "note": "體驗活動10:00–17:00末受付16:30；其他店未確認",
        "status": "unverified"
      }
    }
  },
  "ngo-tokugawa-en": {
    "url": "https://www.tokugawaen.aichi.jp/guide/index.html",
    "summary": "徳川園12/29–1/1閉，1/2–3冬牡丹09:30–17:30末17、1/4週一閉；徳川美術館12/14–1/4休，1/5 10起。"
  },
  "ngo-science-museum": {
    "url": "https://www.ncsm.city.nagoya.jp/visit/visitors_guide/information/2026/post_438.html",
    "summary": "12/25新公告12/28–1/4休，1/5開；官網12/29 10至1/4 10停，線上售票12/27 18至1/4 08停（預定可延）。",
    "dates": {
      "2027-01-05": {
        "hours": "09:30–17:00",
        "note": "末入16:30；售票官網維護預定1/4 08解除",
        "status": "open"
      }
    }
  },
  "ngo-city-art-museum": {
    "url": "https://art-museum.city.nagoya.jp/information/20261224/",
    "summary": "12/24新公告12/28–1/2休、1/3及1/4特別開館，1/5休；1/3–4導覽講座休。",
    "dates": {
      "2027-01-03": {
        "hours": "09:30–17:00",
        "note": "特別開館；末16:30，導覽講座休",
        "status": "special"
      },
      "2027-01-04": {
        "hours": "09:30–17:00",
        "note": "1/4週一特別開館，導覽講座休",
        "status": "special"
      },
      "2027-01-05": {
        "hours": "休館",
        "note": "1/5休館",
        "status": "closed"
      }
    }
  },
  "ngo-higashiyama-zoo": {
    "url": "https://www.higashiyama.city.nagoya.jp/news/2026/12/post-1595.html",
    "summary": "12/28–1/1閉，1/2–3開，1/4週一閉，1/5通常09–16:50末16:30。"
  },
  "ngo-ghibli-park": {
    "url": "https://ghibli-park.jp/info/info20261224.html",
    "summary": "12/24官方12/28–1/3閉，1/4 10–17、1/5週二休；需事前按票區預約。",
    "dates": {"2027-01-05":{"status":"closed","hours":"休園","note":"週二休園"}}
  },
  "ngo-aichi-art-museum": {
    "url": "https://apmoa.museum/exhibition/calendar",
    "summary": "10F企劃展整理至1/28，下一展1/29；1/5 8F畫廊10–18（個別團體展示另查），不能當全館休。",
    "base": {
      "hours": "美術館休",
      "note": "年末年始／10F展示整理期間，下檔1/29；8F畫廊另表",
      "status": "closed"
    },
    "dates": {
      "2027-01-05": {
        "hours": "10F美術館休／8F畫廊10:00–18:00",
        "note": "場內各展示團體另查",
        "status": "special"
      }
    }
  },
  "ngo-kinshachi-yokocho": {
    "url": "https://kinshachi-yokocho.com/news-topics/opening-hours-for-the-new-year-holidays-2026/?lang=ja",
    "summary": "營運方12/29–1/1主體休；12/31全店休公告與較早鳥開本店公告12/31 10:30–17衝突，出發前確認，不依賴除夕。12/29–30那古野茶屋10:30–17:30；1/1矢場とん、鳥開10:30–17:30（營運方），1/2重開個別例外。",
    "dates": {
      "2026-12-29": {
        "hours": "少數店特別開",
        "note": "那古野茶屋10:30–17:30；各店另表",
        "status": "special"
      },
      "2026-12-30": {
        "hours": "少數店特別開",
        "note": "那古野茶屋10:30–17:30；各店另表",
        "status": "special"
      },
      "2026-12-31": {
        "hours": "年度表列全店休（個別店有衝突）",
        "note": "營運方較新年度表列全店休；鳥開本店較早稱10:30–17:00，來源衝突勿依賴",
        "status": "unverified"
      },
      "2027-01-01": {
        "hours": "少數店特別開",
        "note": "營運方矢場とん、鳥開10:30–17:30；各店另表",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "1/2重開",
        "note": "創作串揚げつだ1/2–3休",
        "status": "open"
      },
      "2027-01-03": {
        "hours": "一般各店",
        "note": "創作串揚げつだ1/2–3休",
        "status": "open"
      },
      "2027-01-04": {
        "hours": "一般各店",
        "note": "KINSHACHIYAKI、和風千層麵Y休，鳥開本店1/4休",
        "status": "open"
      }
    }
  },
  "ngo-kakuozan-nittaiji": {
    "url": "https://www.nittaiji.or.jp/13haika/",
    "summary": "日泰寺官方一般門05–16:30、受付09–14，未確認今年初詣特殊時段。",
    "base": {
      "hours": "未能驗證",
      "note": "一般門05:00–16:30、受付09–14；本年初詣未確認",
      "status": "unverified"
    }
  },
  "ngo-toyokuni-shrine": {
    "url": "https://www.aichinow.pref.aichi.jp/spots/detail/1952/",
    "summary": "愛知官方一般09:30–16:30，例年1/1–3延長但2027精確門及授與所不明。",
    "base": {
      "hours": "未能驗證",
      "note": "一般09:30–16:30，例年1/1–3延，精確本年未確認",
      "status": "unverified"
    }
  },
  "ngo-miwa-shrine": {
    "url": "https://miwajinnjya.com/%E3%82%88%E3%81%8F%E3%81%82%E3%82%8B%E8%B3%AA%E5%95%8F/",
    "summary": "三輪神社官方一般社務所09–17，年度未確認。",
    "base": {
      "hours": "未能驗證",
      "note": "一般社務所09–17，本年未確認",
      "status": "unverified"
    }
  },
  "ngo-susaki-shrine": {
    "url": "https://www.nagoya-info.jp/spot/detail/94/",
    "summary": "市觀光官方一般介紹，未取得2027特殊時刻。",
    "base": {
      "hours": "未能驗證",
      "note": "今年特別開閉門未確認",
      "status": "unverified"
    }
  },
  "ngo-yamada-tenmangu": {
    "url": "https://tenman.jp/festivals/",
    "summary": "山田天滿宮官方祭典 Jan1歲旦祭、Jan3與8初金祭，Jan9–11合格祈願祭（範圍外）；通常社務所09–17，年特殊門時間不明。",
    "base": {
      "hours": "未能驗證",
      "note": "一般社務所09–17，年度祭典不等於開閉門",
      "status": "unverified"
    }
  },
  "ngo-inuyama-castle": {
    "url": "https://inuyama-castle.jp/news/detail/256",
    "summary": "犬山城12/29–31休、1/1起09–17末16:30；1/4至2/28天守4F部分施工、單向參觀；城下町獨立。"
  },
  "ngo-meiji-mura": {
    "url": "https://www.meijimura.com/guide/open/",
    "summary": "明治村官方冬季10–16；12/31、1/1休，其餘開。"
  },
  "ngo-sanko-inari": {
    "url": "https://inuyama.gr.jp/experience/detail/15/",
    "summary": "犬山觀光官方三光稻荷一般資訊，年度特別時刻無證據。",
    "base": {
      "hours": "未能驗證",
      "note": "本年初詣及授與所時段未確認",
      "status": "unverified"
    }
  },
  "ngo-nagashima-spaland": {
    "url": "https://www.nagashima-onsen.co.jp/spaland/fee/index.html?ym=202701",
    "summary": "兩月官方日曆12/29–1/5遊園09:30–17（末入16），湯あみ09:30–23（入浴10、受付22）；不將浴場時計作遊樂園。",
    "base": {
      "hours": "遊園09:30–17:00／湯あみ09:30–23:00",
      "note": "遊園末入16:00；湯あみ入浴10:00、受付22:00；天氣另查",
      "status": "open"
    }
  },
  "ngo-ise-jingu": {
    "url": "https://www.isejingu.or.jp/topics/wvljw9wc.html",
    "summary": "直官12/11：12/31 05–通宵、1/1–3終日，1/4 00–20（非24h）、1/5 05–20，12/29–30一般05–17；祈禱別表，1/4約09–15安檢。",
    "dates": {
      "2026-12-29": {
        "hours": "05:00–17:00",
        "note": "冬季一般",
        "status": "open"
      },
      "2026-12-30": {
        "hours": "05:00–17:00",
        "note": "冬季一般",
        "status": "open"
      },
      "2026-12-31": {
        "hours": "05:00–通宵",
        "note": "祈禱受付08:00起至深夜",
        "status": "special"
      },
      "2027-01-01": {
        "hours": "24 小時開放",
        "note": "祈禱受付00–17",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "24 小時開放",
        "note": "祈禱受付07–17",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "24 小時開放",
        "note": "祈禱受付07–16:30",
        "status": "special"
      },
      "2027-01-04": {
        "hours": "00:00–20:00",
        "note": "祈禱受付07:30–16:30，約09–15安檢",
        "status": "short"
      },
      "2027-01-05": {
        "hours": "05:00–20:00",
        "note": "祈禱受付07:30–16:30",
        "status": "special"
      }
    }
  },
  "ngo-okage-yokocho": {
    "url": "https://okageyokocho.com/works/2026to2027/",
    "summary": "12/25官方精確表12/29–30店09–17:30、攤10–17；12/31店09:30連至1/1 05，餐17閉21重開至07，攤21至04；1/1店08–19:30、攤08–19；1/2–3店07:30–18:30、攤07:30–18；1/4店08:30–18:30、攤08:30–18；1/5店08:30–17:30、攤09–17。",
    "dates": {
      "2026-12-29": {
        "hours": "店09:00–17:30",
        "note": "攤10:00–17:00",
        "status": "open"
      },
      "2026-12-30": {
        "hours": "店09:00–17:30",
        "note": "攤10:00–17:00",
        "status": "open"
      },
      "2026-12-31": {
        "hours": "店09:30–翌05:00",
        "note": "餐廳17:00閉、21:00–翌07:00；攤10–17、21–翌04",
        "status": "special"
      },
      "2027-01-01": {
        "hours": "店08:00–19:30",
        "note": "攤08–19；前夜店至05、餐至07、攤至04",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "店07:30–18:30",
        "note": "攤07:30–18",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "店07:30–18:30",
        "note": "攤07:30–18",
        "status": "special"
      },
      "2027-01-04": {
        "hours": "店08:30–18:30",
        "note": "攤08:30–18",
        "status": "special"
      },
      "2027-01-05": {
        "hours": "店08:30–17:30",
        "note": "攤09–17",
        "status": "special"
      }
    }
  },
  "ngo-toki-outlet": {
    "url": "https://mes.premiumoutlets.co.jp/pdf/673/20261218.pdf",
    "summary": "12/18官方PDF土岐12/29 10–20、12/30 10–19、12/31 10–18，Jan1 09–20，Jan2–3 09:30–20，Jan4–5 10–20；各餐飲另查。",
    "base": {
      "hours": "10:00–20:00",
      "note": "各餐飲另查",
      "status": "open"
    },
    "dates": {
      "2026-12-30": {
        "hours": "10:00–19:00",
        "note": "",
        "status": "short"
      },
      "2026-12-31": {
        "hours": "10:00–18:00",
        "note": "",
        "status": "short"
      },
      "2027-01-01": {
        "hours": "09:00–20:00",
        "note": "",
        "status": "special"
      },
      "2027-01-02": {
        "hours": "09:30–20:00",
        "note": "",
        "status": "special"
      },
      "2027-01-03": {
        "hours": "09:30–20:00",
        "note": "",
        "status": "special"
      }
    }
  },
  "ngo-tokoname-aeon": {
    "url": "https://tokoname.aeonmall.jp/event/0528b781-50cd-4c1e-bd14-58eba9278d31",
    "summary": "12/24官網12/31 10–20餐11–21超市09–21；1/1 09–21餐10–22超市08–21；12/30與1/2–3通常，招財貓戶外區獨立。"
  }
,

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
    "url": "https://sapporo-teine.com/snow/news/33015",
    "summary": "手稻普通Highland09–16、Olympia夜滑至20；12/31 Olympia至18，1/1原Summit Express06:30初日出・初滑活動確定取消，一般纜車原定09:00，08:00豚汁免費先到200份視天候，非全雪場停駛；各滑道另查。",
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
        "hours": "初日出・初滑取消／一般09:00原定",
        "note": "初日出・初滑活動已取消；一般纜車視天候，禁止步行或登山",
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
    "summary": "近鐵本店食品12/29 09:30–20、12/30 09:15–20、12/31 09:15–19、1–11F 10–18；1/1百貨休、1/2 09:30–19。展望台一般09–22、1/1一般08:30–22:00（末入21:30）；初日出06:00–08:30為另售專票，12/31 18:00 JST預售截止或先售罄，餘票未確認。",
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
        "hours": "百貨休／展望台一般08:30–22:00",
        "status": "special",
        "note": "06:00–08:30早朝專票；12/31 18:00 JST截止或先售罄，餘票未確認；一般08:30開"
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
    "summary": "商店街各店獨立營業；沒有全街統一2026–27時刻。南行至道頓堀固力果原第六代跑跑人招牌11/30結束展出，現為SATO藝術工事幕及白色剪影，第七代預計2027年春亮相。"
  },
  "osa-dotonbori-donki": {
    "url": "https://www.donki-global.com/zhtw/store/shop_detail.php?shop_id=110",
    "summary": "道頓堀店官方一般24小時；未確認假期特別時刻。摩天輪及街區不同，請查看當日運行。固力果原第六代招牌11/30結束展出，現為SATO藝術工事幕及白色剪影，第七代預計2027年春亮相。"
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

  "oka-sefa-utaki": {
    "url": "https://sefa.okinawa/news/topics/713/",
    "summary": "工程預定至 1/5：御門口之後禁止進入。場外可到達不等於核心拝所開放；出發前查公告。",
    "base": {
      "status": "special",
      "hours": "御門口後禁止進入",
      "accessWarning": "工程預定至 2027/1/5（含當日），御門口之後禁止進入。出發前再查有否延長。"
    }
  },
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
