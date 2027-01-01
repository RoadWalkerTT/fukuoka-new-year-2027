import type { CityId, DateKey, TransitAdvisory } from '../types/almanac'

type Note = { text: string; sources: { label: string; url: string }[] }
type Rule = { city: CityId; id: string; operator: string; route: string; from: DateKey; to: DateKey; ids?: string[]; note: Note }
const source = (label: string, url: string) => ({ label, url })
export const fukuokaDec29Rules: Rule[] = [
  { city: 'fukuoka', id: 'fuk-dec29-snow', operator: '福岡管區氣象台', route: '1/1–3 降雪預報', from: '2027-01-01', to: '2027-01-03', note: {
    text: '12/28 16:05（JST）福岡管區氣象台發布：1/1–3頃福岡縣可能間歇下雪，平地亦可能積雪及路面結冰。這是預報，不是停駛或取消公告；出發當日查核各交通營運商、留足時間。',
    sources: [source('氣象台雪況解說（轉載）', 'https://www.imoc.co.jp/SmartPhone/a/fkjh.php?Area=c_hokuriku&Area2=7&Lang=Eng&Name=&No=1'), source('氣象廳福岡最新預報', 'https://www.data.jma.go.jp/multi/yoho/yoho_detail.html?code=400010&lang=jp'), source('JR九州運行資訊', 'https://www.jrkyushu.co.jp/top_info/area1.html'), source('福岡市地下鐵運行資訊', 'https://subway.city.fukuoka.lg.jp/status/'), source('西鐵運行／班表', 'https://jik.nishitetsu.jp/')],
  }},
  { city: 'fukuoka', id: 'fuk-dec29-jr-out', operator: 'JR九州', route: '年末出發混雜預報', from: '2026-12-29', to: '2026-12-30', note: {
    text: 'JR九州預計12/29–30日間往熊本、佐賀、大分方向列車非常擠迫；宜提早預訂指定席或避開尖峰，並查核當日運行狀況。',
    sources: [source('JR九州混雜預報日曆', 'https://www.jrkyushu.co.jp/common/inc/news/newtopics/__icsFiles/afieldfile/2026/12/04/20261127_1204_Crowd_Forecast_Calendar.pdf'), source('JR九州運行資訊', 'https://www.jrkyushu.co.jp/top_info/area1.html')],
  }},
  { city: 'fukuoka', id: 'fuk-dec29-jr-return', operator: 'JR九州', route: '年始回程混雜預報', from: '2027-01-02', to: '2027-01-03', note: {
    text: 'JR九州預計1/2–3日間往博多、小倉方向回程列車非常擠迫，宜提早預訂指定席或避開尖峰；此為預測，非取消列車公告。',
    sources: [source('JR九州混雜預報日曆', 'https://www.jrkyushu.co.jp/common/inc/news/newtopics/__icsFiles/afieldfile/2026/12/04/20261127_1204_Crowd_Forecast_Calendar.pdf'), source('JR九州運行資訊', 'https://www.jrkyushu.co.jp/top_info/area1.html')],
  }},
  { city: 'fukuoka', id: 'fuk-dec29-airport', operator: '福岡機場', route: '年末年始機場人潮', from: '2026-12-29', to: '2027-01-05', note: {
    text: '福岡機場12/17公告：年末年始預計停車場、辦理登機和安檢處擠迫；盡量乘公共交通、提早出門，公共交通亦可能延誤。',
    sources: [source('福岡機場繁忙期公告', 'https://www.fukuoka-airport.jp/information/winterairportuse2026.html'), source('福岡機場當日航班', 'https://www.fukuoka-airport.jp/flight/')],
  }},
  { city: 'fukuoka', id: 'fuk-dec29-battery', operator: '福岡機場', route: '部分航空公司充電寶規則', from: '2027-01-01', to: '2027-01-05', note: {
    text: '1/1起部分航空公司僅允許額定容量100Wh或以下的流動電源隨身登機；不是所有航空公司統一的新規定，請核對所乘航空公司的限制。',
    sources: [source('福岡機場繁忙期公告及電池規則', 'https://www.fukuoka-airport.jp/information/winterairportuse2026.html')],
  }},
  { city: 'fukuoka', id: 'fuk-dec29-castle-evening', operator: '舞鶴公園', route: '福岡城天守台展望台', from: '2026-12-29', to: '2027-01-05', ids: ['fuk-maizuru-castle'], note: {
    text: '福岡城天守台展望台12/29重開，但至1/11因teamLab付費夜展約17:00–23:00限制天守台入場；不是全公園全天封閉。',
    sources: [source('舞鶴公園展望台重開公告', 'https://www.midorimachi.jp/maiduru/news/detail/1106')],
  }},
  { city: 'fukuoka', id: 'fuk-dec29-maizuru-facilities', operator: '舞鶴公園', route: '年末年始場地及設施', from: '2026-12-29', to: '2027-01-03', ids: ['fuk-maizuru-castle'], note: {
    text: '舞鶴公園12/29–1/3戶外園區可進入，體育等各項設施不開放；天守台再另按夜展限制。',
    sources: [source('舞鶴公園假期公告', 'https://www.midorimachi.jp/maiduru/news/detail/1108')],
  }},
  { city: 'fukuoka', id: 'fuk-dec29-ferry', operator: '福岡市營渡船', route: '志賀島、能古島等運航資訊', from: '2026-12-29', to: '2027-01-05', ids: ['fuk-shikaumi-shrine','fuk-nokonoshima-island'], note: {
    text: '福岡市12/16公告：通常的「九州のりものinfo」運航資訊網站因安全問題暫停服務；恢復前按市政府公告使用官方Instagram或旅客候船所查詢。資訊網站停用不等於渡船停航，原年末年始班表仍需按當日實況核對。',
    sources: [source('福岡市營渡船公告及替代查詢方式', 'https://www.city.fukuoka.lg.jp/kowan/kyakusen/shisei/oshirase.html')],
  }},
]

export const fukuokaDec30Rules: Rule[] = [
  { city: 'fukuoka', id: 'fuk-dec30-dazaifu-shuttle', operator: '太宰府市', route: '竈門神社免費接駁及道路管制', from: '2026-12-31', to: '2027-01-03', ids: ['fuk-kamado-shrine','dazaifu-tenmangu'], note: {
    text: '12/31晚至1/3預定免費接駁：天開稻荷下停車場（天開稲荷下駐車場）↔竈門神社停車場，非太宰府站上車。首末班及班距未確認，視天候及當日狀況；1/1–3社區巴士まほろば號仍停駛。12/31車站附近部分路段22:00起受管制，主要管制23:00至1/1 18:00，1/2–3每日09:00–18:00；不是全市封路。',
    sources: [source('太宰府市官方交通公告', 'https://www.city.dazaifu.lg.jp/soshiki/20/45170.html'), source('2027初詣交通圖', 'https://www.city.dazaifu.lg.jp/uploaded/attachment/31272.pdf')],
  }},
  { city: 'fukuoka', id: 'fuk-dec30-mojiko-countdown', operator: '門司港舊主辦單位', route: '門司港懷舊區倒數活動已停辦', from: '2026-12-31', to: '2027-01-01', ids: ['mojiko-retro','fuk-mojiko-kaikyo-plaza'], note: {
    text: '原主辦單位2026/11/25公告：門司港Retro倒數活動已結束，2026→2027不舉行。勿混淆築上町海岸煙火或北九州メッセ演唱會。',
    sources: [source('原主辦單位停辦公告', 'https://moji-retro.net/21c/news/%E3%82%AB%E3%82%A6%E3%83%B3%E3%83%88%E3%83%80%E3%82%A6%E3%83%B3%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6/')],
  }},
  { city: 'fukuoka', id: 'fuk-dec30-jr-revised', operator: 'JR九州', route: '九州新幹線熊本至鹿兒島中央', from: '2026-12-30', to: '2027-01-05', note: {
    text: '12/30核對：地震後熊本至鹿兒島中央仍按變更班表運行。這不是福岡全線停駛；跨區旅客應按JR九州最新公告查列車及終點。',
    sources: [source('JR九州運行公告', 'https://www.jrkyushu.co.jp/top_info/area1.html')],
  }},
]

const rules: Rule[] = [
  { city: 'oita', id: 'oit-jan1-ferry-cancel', operator: '宇和島運輸・Orange Ferry・國道九四渡輪', route: '1/1四國往別府／臼杵／佐賀關確認停航及預定復航', from: '2027-01-01', to: '2027-01-01', note: {
    text: '1/1 10:30 JST宇和島運輸：八幡浜→別府06:20、10:15取消，預定13:00復航；別府→八幡浜06:25、09:45取消，預定14:00復航。八幡浜→臼杵05:50、09:40、11:45、15:35取消，預定17:40復航；臼杵→八幡浜02:40、08:50、12:40、14:40、18:30取消，預定20:40復航。1/1 12:00 JST Orange Ferry八幡浜→臼杵101–105（至14:30）取消，106班18:45預定復航；臼杵→八幡浜201–205（至17:35）取消，206班22:20預定復航。國道九四渡輪10:00 JST公告目前欠航，佐賀關16:00、三崎16:30預定復航；較早航班取消。各為不同營運者及港口，非大阪–別府或神戶–大分Sunflower航線。全部復航是預定，仍視海況，勿推斷1/2運行。',
    sources: [source('宇和島運輸今日運航', 'https://www.uwajimaunyu.co.jp/sp/timetable/timetable.html'), source('Orange Ferry今日運航', 'https://www.orange-ferry.co.jp/'), source('國道九四渡輪今日運航', 'https://www.koku94.jp/')],
  }},
  { city: 'sapporo', id: 'spk-jan1-bus-road', operator: '北海道中央巴士・北都交通', route: '1/1高速封路機場及小樽巴士停駛', from: '2027-01-01', to: '2027-01-01', note: {
    text: '1/1 11:35 JST中央巴士表：因高速封路，札幌站前／薄野標準機場線去程11:10、回程11:05起停駛；大谷地雙向11:10；京王廣場酒店去11:30、回12:30；北24條／麻生去10:15、回10:48；環狀通東去10:49、回11:53起停駛。薄野直達另列一欄狀態及文字矛盾（列停駛但文字稱08:00恢復），須查實況，不代表所有機場巴士全停。高速小樽號札幌10:55、小樽11:40起停駛，CTS往小樽13:38取消。北都交通都心、大谷地、圓山、真駒內復航未定，桑園及定山溪全停，丘珠部分停駛。JR減班及尾班新安排仍適用，不能保證巴士替代。',
    sources: [source('中央巴士即時運行', 'https://www.chuo-bus.co.jp/support/stop/?ope=list'), source('北都交通即時運行', 'https://www.hokto.co.jp/')],
  }},
  { city: 'sapporo', id: 'spk-jan1-flight-disruption', operator: 'ANA・JAL', route: '1/1部分ANA國內航班取消及JAL票務安排', from: '2027-01-01', to: '2027-01-01', note: {
    text: 'ANA官方國內線公告確認1/1部分新千歲機場國內航班已取消，個別航班未核實，不能推斷香港航班取消。JAL合資格新千歲國內票免費改期一次或退款安排延至1/1（12/31及1/1），不等於JAL個別航班取消、不涵蓋未列的1/2或香港國際航班，其他渠道購票請向原售票方查。交通風險仍高，須查航班及聯外交通。',
    sources: [source('ANA國內線運航資訊', 'https://www.ana.co.jp/fs/dom/jp/?msockid=02c0089e62a8606026b21e536368610d'), source('JAL適用航班及機票安排', 'https://www.jal.co.jp/cms/other/ja/info.html')],
  }},
  { city: 'sapporo', id: 'spk-jan1-tenguyama', operator: '小樽天狗山・中央巴士', route: '1/1天狗山纜車及接駁暫停', from: '2027-01-01', to: '2027-01-01', ids: ['spk-tenguyama-ropeway'], note: {
    text: '1/1午間天狗山官網：纜車及雙人吊椅因強風暫停，雪公園、咖啡店及商店因天候休業；中央巴士9號因道路情況去程10:40、回程10:37起停駛，直行9號亦因纜車停駛而取消。並非已確認全日停駛；今日本身不宜前往，1/2以後另查。',
    sources: [source('天狗山當日營業', 'https://tenguyama.ckk.chuo-bus.co.jp/'), source('中央巴士即時運行', 'https://www.chuo-bus.co.jp/support/stop/?ope=list')],
  }},
  { city: 'osaka', id: 'osa-jan1-rail-wind', operator: 'JR西日本・南海電鐵・關空巴士', route: '1/1關西機場鐵路風險及北部實際延誤', from: '2027-01-01', to: '2027-01-01', note: {
    text: '1/1 11:32 JST JR西日本先前提示日根野–關西機場早上至午後較早時段可能因強風延誤或停駛（包括Haruka）；12:07看板未再顯示該項，不等於確認封閉或保證正常。南海11:58 JST仍提示同時段南海本線及機場線可能延誤或停駛，無替代巴士；尚非確定關空鐵路停駛。JR 12:05確認湖西線京都–近江鹽津及北陸線近江鹽津–敦賀已有延誤及部分停駛。大雪調整：敦賀12:20起新快速改往近江今津後轉車；近江鹽津12:06起新快速改往米原後轉車，後續列車原定按通常時刻但可延誤。北部長濱–敦賀、米原–長濱另有雪況風險。關空利木津巴士須查各路線及座位（部分原已休駛），不可保證為替代交通。沒有確認香港航班取消；出發前查各營運者。',
    sources: [source('JR西日本關西即時運行', 'https://dsosc.jriss.jp/signage/traffic.php?area=kinki&lang=ja'), source('南海繁中運行資訊', 'https://www.traffic.nankai.co.jp/railinfo/04.html'), source('南海日文運行資訊', 'https://www.traffic.nankai.co.jp/railinfo/01.html'), source('關空利木津巴士', 'https://www.kate.co.jp/')],
  }},
  { city: 'takamatsu', id: 'tak-jan1-ikeda-cancel', operator: '國際兩備渡輪・四國渡輪', route: '1/1小豆島普通渡輪新增停航及預定復航', from: '2027-01-01', to: '2027-01-01', note: {
    text: '1/1國際兩備渡輪高松–池田首五班雙向已取消：高松06:50、08:32、09:30、11:10、12:10；池田05:30、07:10、08:10、09:50、11:00。11:50 JST再公告第6、7班亦取消：高松14:10、14:48；池田13:00、13:40。雙向首七班確認取消，後續是否復航未確認；新岡山–土庄另為首四班取消。四國渡輪官網1/1仍標高松–土庄、姬路–福田及岡山–土庄普通船欠航中，但已公告高松15:10、土庄15:45，姬路15:10、福田15:30預定復航（二輪車不可登船）；不是已實際復航。岡山–土庄仍標欠航中，四國渡輪1/1午間更新預定新岡山14:00、土庄14:00復航，並非已復航、未承諾全日停駛；國際兩備渡輪須另查，不等於相同公告；高松–土庄高速艇全日欠航。不要依賴當日跳島；所有時間JST。',
    sources: [source('國際兩備高松–池田原停航公告', 'https://ryobi-shodoshima.jp/news/news_5320/'), source('國際兩備雙航線公告', 'https://ryobi-shodoshima.jp/news/news_5322/'), source('國際兩備11:50追加欠航', 'https://ryobi-shodoshima.jp/news/news_5324/'), source('四國渡輪今日船況', 'https://www.shikokuferry.com/')],
  }},
  { city: 'hiroshima', id: 'hij-jan1-ferry-revised', operator: 'JR西日本宮島渡輪', route: '元旦增班取消及日間改訂班表', from: '2027-01-01', to: '2027-01-01', note: {
    text: '1/1 JR宮島渡輪確認原定增班取消，非全日停航。官方改訂班表：06:00–17:59雙向約15分鐘一班，每小時10、25、40、55分；黃底班次至18:10僅暫停車輛航送，不代表旅客船班取消。原定末班宮島→宮島口22:14、宮島口→宮島22:42，實際運航及回程容量仍視海況，勿依賴尾班。宮島口10:00增班取消，紀念品改由09:55船開始發給先到1500名旅客（非保證）。JR船與松大汽船分開，其他營運方另查。1/2–3首班混雜提醒仍保留。',
    sources: [source('JR宮島渡輪最新公告', 'https://jr-miyajimaferry.co.jp/'), source('1/1改訂班表PDF', 'https://jr-miyajimaferry.co.jp/wp-content/uploads/2026/12/7b4aa84eb13e1a146b813b43f75afe5a.pdf')],
  }},
  { city: 'okinawa', id: 'oka-jan1-ferry-live', operator: '座間味村・渡嘉敷渡輪・伊江村', route: '1/1離島高速及普通船確認欠航', from: '2027-01-01', to: '2027-01-01', note: {
    text: '1/1 11:58 JST座間味村更新：Ferry Zamami 3普通船及Queen Zamami高速船全班欠航。渡嘉敷營運者當日表：Marine Liner Tokashiki高速船泊港09:00、16:00及渡嘉敷10:00、17:00均欠航；普通Ferry Tokashiki泊港10:00及渡嘉敷15:30亦欠航，六個航次均取消。伊江村當日表僅首班伊江港08:00、本部港09:00未標欠航；其後第2–8班雙向均標欠航（包括下午全部），已無同日返程可依賴。僅1/1當日公告，勿推斷1/2日後班次；1/1–3みつしま跨島航線預排停航另列。',
    sources: [source('座間味村今日運航', 'https://www.vill.zamami.okinawa.jp/'), source('渡嘉敷營運者今日航班', 'https://tokashiki-ferry.jp/Senpaku/portal'), source('伊江村今日船況', 'https://www.iejima.org/')],
  }},
  { city: 'takamatsu', id: 'tak-dec31-tonosho-cancel', operator: '四國渡輪・國際兩備渡輪', route: '元旦小豆島高速艇及普通渡輪確認欠航', from: '2027-01-01', to: '2027-01-01', note: {
    text: '12/31四國渡輪新公告：1/1高松–土庄高速艇全日欠航；高松–土庄及姬路–福田普通渡輪上午欠航（後發公告取代先前普通船正常安排），12/31公告當時下午何時復航未公布；1/1更新見今日船況（高松15:10、土庄15:45預定復航），仍不保證。若恢復運航，高松–土庄普通船原班表土庄19:30→20:30為倒數第二班，末班20:10→21:10 JST；宜確認船況及容量並提早回程，勿依賴尾班。國際兩備渡輪新岡山–土庄雙向首四班至11:40出發均取消，並非高松–池田航線；1/1池田另有首七班雙向欠航新公告。Jumbo坂手22:40至翌日00:05的安排不變且非即日回程。',
    sources: [source('四國渡輪高速艇欠航', 'https://www.shikokuferry.com/19165'), source('四國渡輪普通船上午欠航（新）', 'https://www.shikokuferry.com/19171'), source('高松–土庄普通船班表', 'https://www.shikokuferry.com/route2'), source('四國渡輪今日船況', 'https://www.shikokuferry.com/'), source('國際兩備新岡山–土庄公告', 'https://ryobi-shodoshima.jp/news/news_5319/')],
  }},
  { city: 'takamatsu', id: 'tak-dec31-naoshima-cancel', operator: '四國汽船', route: '元旦直島高速船全日及普通渡輪上午確認停駛', from: '2027-01-01', to: '2027-01-01', note: {
    text: '12/31四國汽船公告：1/1高松–宮浦高速旅客船全日停駛（19:45亦取消）。13:00較新公告普通渡輪亦取消高松發08:12、10:14、12:40，預定15:35→16:25抵宮浦；宮浦發07:00、09:07、11:30取消，預定14:20起運航；普通船原定末班宮浦17:00→高松18:00，復航仍視海況。元旦不宜安排直島美術館即日遊。宇野–宮浦普通渡輪宇野06:10–12:15發停駛，預定14:25起；宮浦06:00–12:45發停駛，預定14:55起。另宇野–本村旅客船宇野07:25–11:55取消，預定16:50起；本村06:45–13:00取消，預定17:20起。宇野–宮浦旅客船宇野13:30及宮浦13:55取消，預定分別22:30、21:15起。1/1 12:02 JST官網仍標上述普通船部分停駛、往高松高速船全停；宮浦–家浦–犬島高速船因豐島美術館、犬島精鍊所美術館休館而停駛，非天候全線停航。以上不是豐島船班全線取消，也非各船已恢復運航的證明，請核對當日公告。',
    sources: [source('四國汽船當日船況', 'https://shikokukisen.com/'), source('四國汽船高速船全日停駛', 'https://shikokukisen.com/information/important/post-4658/'), source('四國汽船普通船較新停駛公告', 'https://shikokukisen.com/information/important/post-4661/'), source('宇野–本村旅客船', 'https://shikokukisen.com/information/important/post-4663/'), source('宇野–宮浦旅客船', 'https://shikokukisen.com/information/important/post-4665/')],
  }},
  { city: 'takamatsu', id: 'tak-dec31-seto-bridge', operator: 'JR四國', route: '元旦瀨戶大橋強風可能影響列車', from: '2027-01-01', to: '2027-01-01', note: {
    text: 'JR四國1/1早上至午後較早時段可能因強風延誤、停駛或更改目的地，尤其07:00–09:00兒島–宇多津／坂出區間，無替代運輸。1/1官網仍稱瀨戶大橋線列車目前正常，早上至午後較早時段此為可能影響，尚非確認停駛；勿假定可經岡山或高松準時轉乘。',
    sources: [source('JR四國官方運行資訊', 'https://www.jr-shikoku.co.jp/info/')],
  }},
  { city: 'sendai', id: 'sdj-dec31-hitachi-cancel', operator: 'JR東日本', route: '1/1特急Hitachi 13及22部分確定停駛', from: '2027-01-01', to: '2027-01-01', note: {
    text: '12/31 09:02 JST官方確認：1/1常磐線特急Hitachi（ひたち）13、22號磐城（いわき）–仙台區間停駛，無替代運輸。其他區間的強風警告仍是可能停駛，非已全面取消。13號原定15:13抵磐城，但假期普通巴士磐城往仙台末班12:55、16:20班停駛，勿依賴抵站再轉此巴士；反向22號原定磐城16:18出發，返程巴士到磐城最早18:51，亦無有效轉乘。僅往返東京與仙台者可查東北新幹線即時運行及餘位，不等於沿海各站替代路線；不要混同仙石線仙台–松島海岸。',
    sources: [source('JR東日本特急運行資訊', 'https://traininfo.jreast.co.jp/train_info/chyokyori.aspx'), source('13號原班表', 'https://timetables.jreast.co.jp/2701/train/060/064131.html'), source('22號原班表', 'https://timetables.jreast.co.jp/2701/train/095/098431.html'), source('磐城往仙台假期巴士', 'https://www.joko.co.jp/timetable-sendai_k/'), source('仙台往磐城假期巴士', 'https://www.joko.co.jp/timetable-sendai_n/')],
  }},
  { city: 'sapporo', id: 'spk-dec31-flight-disruption', operator: 'ANA・JAL・新千歲機場', route: '12/31部分ANA國內航班取消及JAL彈性安排', from: '2026-12-31', to: '2026-12-31', note: {
    text: 'ANA 12/30 20:30 JST國內線展望確認12/31部分新千歲機場國內航班已取消，個別航班編號未獨立核實；不能推斷香港航班取消。JAL 12/31 08:00國內線展望有天候風險；符合條件之當日新千歲國內線首班至末班機票可免費改期一次或退款，其他渠道購票請向原售票方辦理，國際票價行程另按條款。這不代表JAL個別航班已取消。新千歲機場提醒12/31–1/2須同時查航班、鐵路、巴士及道路狀況。原JR札幌圈減班及尾班新安排仍適用。',
    sources: [source('ANA國內航班運行展望', 'https://www.ana.co.jp/fs/dom/en/?CONNECTION_KIND=JPN&LANG=en&rand=20240909230101'), source('JAL國內線天候展望', 'https://www.jal.co.jp/jp/ja/other/weather_info_dom/'), source('JAL適用航班及機票安排', 'https://www.jal.co.jp/cms/other/ja/info.html'), source('新千歲機場交通及航班', 'https://www.hokkaido-airports.com/zh-CHT/new-chitose/airport/time/')],
  }},
  { city: 'okinawa', id: 'oka-dec31-ferry-live', operator: '座間味村・渡嘉敷渡輪', route: '12/31高速船全班確認欠航', from: '2026-12-31', to: '2026-12-31', note: {
    text: '12/31 08:53 JST座間味村公告Queen Zamami高速船全班因海況欠航，Ferry Zamami 3預定正常。渡嘉敷營運者當日表Marine Liner Tokashiki高速船四班均欠航：泊港09:00、16:00；渡嘉敷10:00、17:00。一般Ferry Tokashiki預定正常：泊港10:00、渡嘉敷15:30。僅12/31當日公告，普通船仍可能隨海況變更，並非1/1日後班次保證；1/1–3みつしま另為預排停航。',
    sources: [source('座間味村今日運航', 'https://www.vill.zamami.okinawa.jp/'), source('渡嘉敷船況營運方', 'https://tokashiki-ferry.jp/Senpaku/portal')],
  }},
  { city: 'fukuoka', id: 'fuk-dec30-city-ferry', operator: '福岡市營渡船', route: '志賀島／能古島／玄界島／小呂島年末年始班表', from: '2026-12-31', to: '2027-01-03', note: {
    text: '官方假日班表：志賀島12/31–1/3特別班表；能古島1/1–3島發05:00、06:00與姪浜發05:15、06:15停駛。玄界島1/1–2島發09:00、15:45，博多發09:45、16:30。小呂島1/1按班表全日停航，1/2島發09:00、姪浜發15:00。均為JST及預排假日班表，非天氣取消公告；市營即時網站暫停，另查官方Instagram或旅客候船所，勿依賴舊時刻。',
    sources: [source('福岡市2026–27官方渡船班表', 'https://www.city.fukuoka.lg.jp/kowan/kyakusen/shisei/documents/r8nenmatunensidaiya.pdf'), source('福岡市營渡船公告', 'https://www.city.fukuoka.lg.jp/kowan/kyakusen/shisei/oshirase.html')],
  }},
  { city: 'tokyo', id: 'tyo-dec30-gundam-statue', operator: 'GUNDAM 官方・東京灣活動方', route: '台場完整獨角獸鋼彈已退役', from: '2026-12-29', to: '2027-01-05', ids: ['tyo-divercity-tokyo'], note: {
    text: '獨角獸鋼彈全身立像已2026/8/31結束展出；暫時僅頭部展示至2027/1/4，位置按最新官方地圖為Symbol Promenade Park Center Promenade。原定12/18–31 17:00–22:00夜間點燈，不含1/1，12/31仍須核對天氣及最新公告。室外展覽不是被取消的台場倒數替代，也不保證可安全前往。',
    sources: [source('全身立像退役', 'https://www.unicorn-gundam-statue.jp/1095/'), source('頭部臨時展官方公告', 'https://gundam-official.com/news/ekq3guugmtlj4yylmk83jbn4'), source('活動官方地圖', 'https://tokyobay-light-wish.metro.tokyo.lg.jp/event-tour/')],
  }},
  { city: 'tokyo', id: 'tyo-dec30-gundam-base', operator: 'THE GUNDAM BASE TOKYO', route: '模型店年末時段及元旦入場限制', from: '2026-12-31', to: '2027-01-02', ids: ['tyo-divercity-tokyo'], note: {
    text: 'Gundam Base東京店12/31 10:00–19:00、1/1 12:00–19:00；1/1–2主店預先抽選已於12/27截止。官方系統僅在有空枠時才可能於開店前2小時發放未滿／退回整理券；部分普通入場區仍視人流，商品庫存及空枠均未確認。商場營業不代表必可入此店。',
    sources: [source('Gundam Base營業及入場公告', 'https://www.gundam-base.net/tokyo/55669.html')],
  }},
  { city: 'osaka', id: 'osa-dec30-glico', operator: '江崎固力果', route: '道頓堀招牌更新工程', from: '2026-12-29', to: '2027-01-05', ids: ['osa-shinsaibashi-suji','osa-dotonbori-donki'], note: {
    text: '第六代固力果跑跑人招牌11/30結束展出，12月起更換工程；現場為SATO藝術工事幕及白色剪影，並非原本跑跑人亮燈，第七代預計2027年春亮相。',
    sources: [source('固力果招牌更新公告', 'https://www.glico.com/jp/newscenter/pressrelease/47938/'), source('藝術工事幕官方說明', 'https://www.glico.com/jp/company/corporatebranding/heralbony/')],
  }},
  { city: 'osaka', id: 'osa-dec30-sunrise', operator: '梅田藍天大廈・HARUKAS 300', route: '元旦日出專票與一般營業區分', from: '2026-12-30', to: '2027-01-01', ids: ['osa-umeda-sky','osa-abeno-harukas'], note: {
    text: '梅田06:00–08:00限250人專票已售罄，一般入場09:30不變；HARUKAS 300另有06:00–08:30專票，預售至12/31 18:00 JST或先售罄，餘位未確認；一般08:30不變。',
    sources: [source('梅田日出專票售罄', 'https://www.skybldg.co.jp/new/2494.html'), source('HARUKAS 300日出活動公告', 'https://files.microcms-assets.io/assets/b5bb8ced8fa1487390ad071605410061/09bcb00d70cd498e88607f1aaaa71212/20261127re.pdf#page=2')],
  }},
  { city: 'osaka', id: 'osa-dec30-jr-west-wind', operator: 'JR西日本', route: '關西北部大雪可能延誤或停駛', from: '2027-01-01', to: '2027-01-01', note: {
    text: '12/30 16:40 JST JR西日本公告：1/1關西北部、北陸方向部分路線及特急有大雪造成延誤或停駛風險，下一次公告預計12/31 16:30 JST。未宣布大阪環狀線或夢咲線跨年加班取消，仍須查實際運行，勿把區域風險當成全關西停駛。',
    sources: [source('JR西日本關西運行資訊', 'https://global.trafficinfo.westjr.co.jp/en/kansai/')],
  }},
  { city: 'kagoshima', id: 'koj-dec30-marix', operator: 'Marix Line・鹿兒島市櫻島渡輪', route: '12/30鹿兒島新港至那霸改道（與櫻島渡輪無關）', from: '2026-12-30', to: '2026-12-31', note: {
    text: '12/30 18:00鹿兒島新港出發的Marix Line船班因風浪改道鹿兒島→名瀨（條件式靠港）→那霸，預計12/31 15:00抵那霸；不停徳之島、沖永良部島、與論島、本部港。僅此船班公告，非其他日期或航線全線取消。鹿兒島市櫻島渡輪為另一營運者及航線，原年末年始班表不變、非通宵；實際班次與海況仍須另查。',
    sources: [source('Marix Line 12/30改道公告', 'https://marixline.com/service/downstream20261230/'), source('櫻島渡輪官方假日班表', 'https://www.city.kagoshima.lg.jp/sakurajima-ferry/unko_jokyo/2025nenmatunenshidaiya.html')],
  }},
  { city: 'okinawa', id: 'oka-dec30-mitsushima', operator: '座間味村 みつしま', route: '座間味・阿嘉–阿波連航線元旦停航', from: '2027-01-01', to: '2027-01-03', note: {
    text: '1/1–3 みつしま（Mitsushima）座間味・阿嘉往返渡嘉敷島阿波連港航線確定按公告停航；並非座間味–阿嘉村內航線或那霸往返離島所有渡輪停航。其他航線仍須逐日查核海況及營運；阿波連港與渡嘉敷港不同。',
    sources: [source('座間味村村內航線官方公告', 'https://www.vill.zamami.okinawa.jp/sempaku/mitsushima/')],
  }},
  { city: 'okinawa', id: 'oka-dec30-marix', operator: 'Marix Line', route: '鹿兒島12/30 18:00出發往那霸船改道', from: '2026-12-30', to: '2026-12-31', note: {
    text: '僅12/30 18:00鹿兒島出發的Marix Line船班：改為鹿兒島→名瀨（條件式靠港）→那霸，預計12/31 15:00抵那霸；不停徳之島、沖永良部島、與論島、本部港。非所有航班取消或其他日期的停航公告，實際抵達仍視海況。',
    sources: [source('Marix Line 12/30改道公告', 'https://marixline.com/service/downstream20261230/')],
  }},
  { city: 'komatsu', id: 'kmq-dec30-hokuriku-wind', operator: 'JR西日本', route: '北陸新幹線及北陸地區強風／降雪風險', from: '2027-01-01', to: '2027-01-02', note: {
    text: '12/30 17:16 JST北陸新幹線公告：1/1日間至1/2強風可能引起延誤或停駛，並非確定取消。1/1七尾線津幡–七尾、小濱線敦賀–東舞鶴由首班至傍晚有強風風險，北陸地區亦有大雪風險。未確認香港–小松航班取消；1/1星期五不設常規直航屬班表而非天氣取消。出發前查實際列車、航班及道路資訊，不保證轉乘。',
    sources: [source('北陸新幹線即時資訊', 'https://global.trafficinfo.westjr.co.jp/en/h_shinkansen/'), source('北陸地區運行資訊', 'https://global.trafficinfo.westjr.co.jp/en/hokuriku/')],
  }},
  { city: 'sendai', id: 'sdj-dec30-jr-wind', operator: 'JR東日本', route: '元旦強風可能延誤或停駛', from: '2027-01-01', to: '2027-01-01', note: {
    text: '12/30 19:04 JST官方預告：1/1常磐線磐城（いわき）–仙台09:00–21:00、仙石東北線仙台–石卷12:00–18:00、仙石線高城町–石卷12:00–18:00、東北本線白石–一關12:00–18:00可能延誤或停駛，無替代運輸；仙台–利府預定正常。仙石線受警示區間並非仙台–松島海岸，勿混同仙石東北線；仍應查實際營運。松島初日出船尚未確認取消，當日票及出航均不保證。',
    sources: [source('JR東日本東北運行資訊', 'https://traininfo.jreast.co.jp/train_info/tohoku.aspx')],
  }},
  { city: 'hiroshima', id: 'hij-dec30-ferry-risk', operator: 'JR西日本宮島渡輪', route: '元旦可能減班／停航（並非已確定）', from: '2027-01-01', to: '2027-01-01', note: {
    text: '12/30 17:46 JST早前官方警告（1/1已確認增班取消，見新公告）：1/1預計天氣惡劣，可能停航或減班；尚未宣布全線取消。即使去程成功，返程亦可能未能按原定時間登船。出發前、抵島後均核對即時狀況，勿依賴尾班；其他船公司另查。宮島纜車12/30 12:02正常行駛，但免費接駁巴士因道路擠迫當日暫停，不代表1/1確定停駛。',
    sources: [source('JR宮島渡輪12/30公告', 'https://jr-miyajimaferry.co.jp/'), source('宮島纜車即時公告', 'https://miyajima-ropeway.info/operation/260512/')],
  }},
  { city: 'hiroshima', id: 'hij-dec30-ferry-first', operator: 'JR西日本宮島渡輪', route: '1/2–3宮島口首班混雜', from: '2027-01-02', to: '2027-01-03', note: {
    text: '12/28官方提示：1/2、1/3宮島口06:25首班預計擠迫，先到先上、滿員可在出航前停止登船。請提早到並查最新運行；並非停航公告。',
    sources: [source('JR宮島渡輪公告', 'https://jr-miyajimaferry.co.jp/')],
  }},
  { city: 'takamatsu', id: 'tak-dec30-jumbo-cancel', operator: 'ジャンボフェリー Jumbo Ferry', route: '元旦高松・小豆島・神戶航線部分確認停航', from: '2027-01-01', to: '2027-01-01', note: {
    text: '12/30官方公告：1/1因低壓取消高松→神戶06:00、14:00，神戶→高松08:15、11:20；神戶→小豆島01:00、08:15、11:20，小豆島→神戶07:15、15:15；高松→小豆島06:00、14:00，小豆島→高松11:35、14:40。預定復航：高松16:30往神戶／小豆島、神戶19:20往高松／小豆島、小豆島17:45往神戶及22:40往高松。以上為JST、僅Jumbo Ferry航線；非高松港全線停航，亦不等於直島、豐島或其他船公司停航。須另核對各船商；復航仍視海況，不保證。依1/1假日班表，高松東港16:30→坂手17:45抵達；17:45坂手出發往神戶，不是返回高松。唯一預定Jumbo回高松為坂手22:40→翌日1/2 00:05抵高松，並非即日來回，不宜依賴此船安排當日跳島。高松港往土庄／池田由其他船商營運，另查實際運航，並非保證正常。12/31更新：土庄高速艇1/1全日取消，普通渡輪上午亦取消；不要把它當成已確認替代交通。',
    sources: [source('Jumbo Ferry 12/30欠航公告', 'https://ferry.co.jp/news/news-76214/'), source('Jumbo Ferry高松–小豆島班表', new URL('takamatsu-shodoshima/', 'https://ferry.co.jp/home/').href), source('四國渡輪（高松–土庄）', 'https://www.shikokuferry.com/'), source('國際兩備渡輪（高松–池田）', 'https://ryobi-shodoshima.jp/')],
  }},
  { city: 'sapporo', id: 'spk-dec30-jr-blizzard', operator: 'JR北海道・JAL', route: '已公布暴風雪減班及尾班提早', from: '2026-12-31', to: '2027-01-02', note: {
    text: '12/30 17:00 JST JR公告：12/31–1/2札幌圈快速Airport及普通列車（含小樽）減至平常約六成，多班往旭川、帶廣、釧路、函館等特急取消。1/1尾班札幌→新千歲21:49、札幌→小樽23:30、小樽→札幌22:31；新千歲→札幌快速Airport193號原22:53改按原末班時間23:21發車。1/3亦有個別特急取消。無替代運輸，可能追加停駛；JAL提示12/31機場聯外交通減班，並非確認香港航班取消。務必提前查當日JR及航班，勿依平日班次。',
    sources: [source('JR北海道12/30 17:00公告', 'https://www.jrhokkaido.co.jp/CM/Info/press/pdf/20261230_KO_snow.pdf'), source('JR即時運行', 'https://www3.jrhokkaido.co.jp/webunkou/area_spo_tc.html'), source('JAL機場交通提醒', 'https://www.jal.co.jp/jp/ja/other/weather_info_dom/')],
  }},
  ...fukuokaDec29Rules,
  ...fukuokaDec30Rules,
  // Oita individual holiday scopes
    {
      "city": "oita",
      "id": "oit-flight",
      "operator": "大分機場",
      "route": "香港航線",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "note": {
        "text": "香港↔大分冬季無定期直航；可改福岡入境，再轉JR或高速巴士。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://oita-airport.jp/news/detail/787"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-airliner",
      "operator": "大分交通",
      "route": "機場巴士",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "note": {
        "text": "機場巴士12/24–1/4與1/5起兩套班表；由布院路線不保證銜接每班航機，請查指定日班次。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.oitakotsu.co.jp/sp/airliner/period.php"
          },
          {
            "label": "官方公告",
            "url": "https://www.oita-airport.jp/access/bus.html"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-localbus",
      "operator": "大分交通・大分巴士",
      "route": "年末年始",
      "from": "2026-12-31",
      "to": "2027-01-03",
      "note": {
        "text": "大分交通與大分巴士部分路線改特別／休日班表減班；臼津交通1/1全線停運，不能將一般巴士時刻當假期。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://wp.oitakotsu.co.jp/info/14056/"
          },
          {
            "label": "官方公告",
            "url": "https://www.oitabus.co.jp/bus/route_nenmatsunenshi.html"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-usa-shuttle",
      "operator": "大分交通",
      "route": "宇佐初詣接駁",
      "from": "2027-01-01",
      "to": "2027-01-03",
      "ids": [
        "oita-usa-jingu"
      ],
      "note": {
        "text": "1/1–3宇佐站前↔宇佐八幡接駁08:10–17:30（每小時1–2班）；神社內單軌12/31–1/4停駛、12/31–1/7單向參拜。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://wp.oitakotsu.co.jp/info/14076/"
          },
          {
            "label": "官方公告",
            "url": "https://www.usajinguu.com/ja/news/7719"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-usa-monorail",
      "operator": "宇佐神宮",
      "route": "單軌及參拜",
      "from": "2026-12-31",
      "to": "2027-01-04",
      "ids": [
        "oita-usa-jingu"
      ],
      "note": {
        "text": "12/31–1/4單軌停駛；12/31–1/7境內單向參拜。上宮、祈禱、寶物館各自時段。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.usajinguu.com/ja/news/7719"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-parkplace",
      "operator": "Park Place 大分",
      "route": "元旦購物",
      "from": "2027-01-01",
      "to": "2027-01-03",
      "ids": [
        "oita-wasada-parkplace"
      ],
      "note": {
        "text": "Park Place免費接駁1/1–3大分站首09:00、Park Place末22:00，租戶營業不一；Wasada全館假期時段尚未確認。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://shop.parkplace-oita.com/event/detail/3306"
          },
          {
            "label": "官方公告",
            "url": "https://shop.parkplace-oita.com/information/detail/550"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-amu-holiday",
      "operator": "JR大分站",
      "route": "AMU與站內市場",
      "from": "2027-01-01",
      "to": "2027-01-01",
      "ids": [
        "oit-amu-plaza-oita",
        "oit-bungo-ajikaido"
      ],
      "note": {
        "text": "1/1 AMU主館及8F屋頂休館；TOHO與大分銘品藏08–21及部分站內店營業。不能把站內餐飲視為全閉或全開。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.jroitacity.jp/newsevent/detail/?cd=000462"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-amu-queue",
      "operator": "AMU PLAZA 大分",
      "route": "初賣排隊",
      "from": "2027-01-02",
      "to": "2027-01-02",
      "ids": [
        "oit-amu-plaza-oita",
        "oit-bungo-ajikaido"
      ],
      "note": {
        "text": "1/2 10:00初賣按東／中央／西入口在北口府內中央廣場分隊；Cinema獨立入口不能穿越至其他店。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://jroitacity.pictona.jp/scc-admin/asset/jroitacity/000002/000002/d4267614.pdf"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-ropeway-sunrise",
      "operator": "別府纜車・龜之井巴士",
      "route": "元旦日出",
      "from": "2027-01-01",
      "to": "2027-01-01",
      "ids": [
        "oit-beppu-ropeway"
      ],
      "note": {
        "text": "元旦原定纜車05:00首班、日出約07:17；現時晨間活動已過，營運者官網暫未能核實今日是否取消（未確認），勿當成仍可參加；路線36別府站西口08:20→纜車08:42不能趕日出。日間纜車亦應先確認運行。",
        "sources": [
          {
            "label": "原元旦活動公告",
            "url": "https://www.visit-oita.jp/news/detail/1183"
          },
          {
            "label": "官方公告",
            "url": "https://kamenoibus.com/archive/3300.html"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-ropeway-return",
      "operator": "龜之井巴士",
      "route": "纜車與志高湖",
      "from": "2026-12-31",
      "to": "2027-01-03",
      "ids": [
        "oit-beppu-ropeway",
        "oit-shidaka-lake"
      ],
      "note": {
        "text": "纜車返別府尾班17:51（18:02往由布院，不是別府方向）；志高湖13:40→14:08，湖畔返別府11:50或17:45，下午只能17:45；ゆふりん停駛。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://kamenoibus.com/archive/3300.html"
          },
          {
            "label": "官方公告",
            "url": "https://kamenoibus.com/archive/uploads/2025/12/9b5b4e076b3e5bf4f01bf27a12924c2b.pdf"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-yufuin-luggage",
      "operator": "由布市觀光交流中心",
      "route": "行李服務",
      "from": "2027-01-01",
      "to": "2027-01-01",
      "ids": [
        "oit-yufuin-yunotsubo",
        "oit-kinrin-lake",
        "oit-comico-art-yufuin"
      ],
      "note": {
        "text": "1/1觀光交流中心整館休館，含Chikki及儲物櫃，之前寄存行李當日也不能提取；勿將行李留待元旦。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://yufuin.gr.jp/news/news-7248/"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-yufuin-train",
      "operator": "JR九州",
      "route": "由布院之森",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "oit-yufuin-yunotsubo",
        "oit-kinrin-lake"
      ],
      "note": {
        "text": "由布院之森全車指定席，搭車前確定座位與運行日期，不能把列車視為自由席。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.jrkyushu.co.jp/trains/yufuinnomori/"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-safari-weather",
      "operator": "African Safari",
      "route": "冬季道路與營運",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "oit-african-safari"
      ],
      "note": {
        "text": "12/27因積雪結冰臨時休園；12/28預定開園但當日上午08時才判斷，並非未來休園公告。出發當日查道路及營運；Jungle Bus當日票先到售完即止。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://africansafari.co.jp/"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-bridge-fee",
      "operator": "九重夢吊橋",
      "route": "新門票",
      "from": "2027-01-01",
      "to": "2027-01-05",
      "ids": [
        "oit-kokonoe-yume-bridge"
      ],
      "note": {
        "text": "1/1起成人1000／小學生500日圓，舊券可能需補差價；大雪強風等可限入。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.yumeooturihashi.com/post-724/"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-bridge-shop",
      "operator": "天空館",
      "route": "輕食",
      "from": "2026-12-30",
      "to": "2027-01-03",
      "ids": [
        "oit-kokonoe-yume-bridge"
      ],
      "note": {
        "text": "天空館2號輕食店12/30–1/3休；1號紀念品正常，橋本體並非休。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.yumeooturihashi.com/post-927/"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-shidaka-forest",
      "operator": "志高湖",
      "route": "湖畔與Forest Adventure",
      "from": "2026-12-31",
      "to": "2027-01-03",
      "ids": [
        "oit-shidaka-lake"
      ],
      "note": {
        "text": "鄰近Forest Adventure 12/31–1/3休、1/4 12:30開；湖畔與賣店不同，租船假期時段未確認。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://foret-aventure.jp/news/34324/"
          },
          {
            "label": "官方公告",
            "url": "https://www.city.beppu.oita.jp/sisetu/sangyou_kankou/11kankou_11-01sidakako.html"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-beppu-market",
      "operator": "別府站",
      "route": "B-Passage及BIS南館",
      "from": "2026-12-31",
      "to": "2027-01-02",
      "ids": [
        "oit-beppu-station-market"
      ],
      "note": {
        "text": "B-Passage 12/31–1/1 09–18；BIS南館12/31 10–17、1/1休、1/2 10–18；FamilyMart24h例外，Wander Compass12/31–1/2 08:45–16:45。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.ekimachi1.com/beppu/"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-myoban-rest",
      "operator": "明礬湯之里",
      "route": "餐廳",
      "from": "2027-01-04",
      "to": "2027-01-05",
      "ids": [
        "oit-myoban-yunohana"
      ],
      "note": {
        "text": "1/4起餐廳只週末及國定假日午餐，1/4–5週一二不營業；浴場與小屋正常。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://yuno-hana.jp/top_news/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E3%81%AE%E5%96%B6%E6%A5%AD%E6%99%82%E9%96%93%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-2/"
          }
        ]
      }
    },
    {
      "city": "oita",
      "id": "oit-yabakei-road",
      "operator": "中津市",
      "route": "青之洞門",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "oit-yabakei-aonodomon"
      ],
      "note": {
        "text": "9月落石後洞門車輛禁行；4月行人通行公告不保證現在全部安全可通，按照當日標示、勿越封鎖。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.city-nakatsu.jp/doc/2026090700024/"
          },
          {
            "label": "官方公告",
            "url": "https://www.city-nakatsu.jp/doc/2026032700013/"
          }
        ]
      }
    },
  // Kagoshima individual holiday scopes
    {
      "city": "kagoshima",
      "id": "koj-flight",
      "operator": "鹿兒島空港",
      "route": "香港直航",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "note": {
        "text": "香港↔鹿兒島冬季無定期直航；可改福岡入境乘新幹線或轉機。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.koj-ab.co.jp/ap-information/2026/10/post-329.html"
          }
        ]
      }
    },
    {
      "city": "kagoshima",
      "id": "koj-ferry-special",
      "operator": "櫻島渡輪",
      "route": "年末年始班表",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "kagoshima-senganen",
        "koj-sakurajima-yunohira",
        "koj-sakurajima-footbath",
        "koj-sakurajima-visitor-center",
        "koj-arimura-lava",
        "koj-kurokami-torii",
        "koj-akamizu-scream"
      ],
      "note": {
        "text": "12/29平日、12/30–1/1特別、1/2繁忙、1/3假日班表。尾班櫻島→市23:00、市→島23:30；首班島04:00、市04:30，非通宵。海況另查。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.city.kagoshima.lg.jp/sakurajima-ferry/unko_jokyo/2025nenmatunenshidaiya.html"
          }
        ]
      }
    },
    {
      "city": "kagoshima",
      "id": "koj-volcano-alert",
      "operator": "氣象廳",
      "route": "櫻島火山警戒",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "kagoshima-senganen",
        "koj-sakurajima-yunohira",
        "koj-sakurajima-footbath",
        "koj-sakurajima-visitor-center",
        "koj-arimura-lava",
        "koj-kurokami-torii",
        "koj-akamizu-scream"
      ],
      "note": {
        "text": "12/25櫻島噴火警戒3級；南岳與昭和火口約2公里範圍警戒，火山灰/風向/道路可變，禁止進入管制區。出發當日查官方。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.data.jma.go.jp/vois/data/report/activity_info/506.html"
          }
        ]
      }
    },
    {
      "city": "kagoshima",
      "id": "koj-kirishima-alert",
      "operator": "氣象廳",
      "route": "霧島新燃岳火山警戒",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "koj-kirishima-jingu",
        "koj-kirishima-shinwa",
        "koj-kirishima-onsen-market",
        "koj-maruo-falls",
        "koj-takachiho-farm"
      ],
      "note": {
        "text": "12/25新燃岳警戒2級；火口約2公里噴石、1公里火碎流警戒及風下火山灰。不要進入管制區。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.data.jma.go.jp/vois/data/report/activity_info/551.html"
          }
        ]
      }
    },
    {
      "city": "kagoshima",
      "id": "koj-shrine-traffic",
      "operator": "照國神社",
      "route": "初詣行人管制",
      "from": "2026-12-31",
      "to": "2027-01-01",
      "ids": [
        "kagoshima-terukuni"
      ],
      "note": {
        "text": "12/31 23:30至1/1 03:00部分道路行人專用。參拜/授與時段未確認；車祓1/8起。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://terukunijinja.jp/news/219/"
          }
        ]
      }
    },
    {
      "city": "kagoshima",
      "id": "koj-station-jan1",
      "operator": "JR鹿兒島中央站",
      "route": "站內營業區",
      "from": "2027-01-01",
      "to": "2027-01-01",
      "ids": [
        "kagoshima-amu",
        "koj-chuo-meihinkan-yatai",
        "koj-bic-camera-chuo"
      ],
      "note": {
        "text": "AMU主館休但Premium個別餐飲/電影例外；Bic10–19，部分土產店10–18，鹿兒島銘品藏正常，ぐるめ横丁多間餐廳休。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://jrkagoshimacity.pictona.jp/scc-admin/asset/jrkagoshimacity/000002/000002/3091e464.pdf"
          }
        ]
      }
    },
    {
      "city": "kagoshima",
      "id": "koj-lika-work",
      "operator": "Li-Ka",
      "route": "2F改裝",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "koj-lika-1920"
      ],
      "note": {
        "text": "2F全面更新工程，現場按入口指示，1/2–3活動不等於食品層重開。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://li-ka1920.jp/info/archives/49"
          }
        ]
      }
    },
    {
      "city": "kagoshima",
      "id": "koj-waterfall-work",
      "operator": "南大隅町",
      "route": "雄川瀑布工程",
      "from": "2027-01-04",
      "to": "2027-01-05",
      "ids": [
        "koj-ogawa-falls"
      ],
      "note": {
        "text": "1/4–5電力地下化工程道路或須繞道；不是瀑布全部關閉。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://minamiosumi-tourism.com/2026/11/30/%E3%80%90%E9%9B%84%E5%B7%9D%E3%81%AE%E6%BB%9D%E3%80%91%E9%9B%BB%E5%8A%9B%E5%9C%B0%E4%B8%AD%E5%8C%96%E5%B7%A5%E4%BA%8B%E3%81%AB%E4%BC%B4%E3%81%86%E4%BA%A4%E9%80%9A%E8%A6%8F%E5%88%B6%E3%81%AE%E3%81%8A/"
          }
        ]
      }
    },
    {
      "city": "kagoshima",
      "id": "koj-crane-zone",
      "operator": "出水市",
      "route": "鶴越冬地保護",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "koj-izumi-cranes"
      ],
      "note": {
        "text": "指定路線入域、環境保全協力費、車輛及鞋底消毒；勿干擾鶴群。1/1特別06:30開。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.izumi-navi.jp/news/post-4378/"
          }
        ]
      }
    },
    {
      "city": "kagoshima",
      "id": "koj-train-res",
      "operator": "JR九州",
      "route": "指宿玉手箱",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "koj-ibusuki-saraku",
        "koj-tamatebako-onsen",
        "koj-nishi-oyama",
        "koj-tosenkyo-somen"
      ],
      "note": {
        "text": "特急指宿玉手箱全車指定席；年末便當暫停販售，先核對車次及座位。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.jrkyushu.co.jp/trains/ibusukinotamatebako/"
          }
        ]
      }
    },

  // Kumamoto individual holiday scopes
    {
      "city": "kumamoto",
      "id": "kmj-castle-access",
      "operator": "熊本城",
      "route": "1/1 北入南出",
      "from": "2027-01-01",
      "to": "2027-01-01",
      "ids": [
        "kumamoto-castle",
        "kumamoto-kato-shrine",
        "kmj-johsaien"
      ],
      "note": {
        "text": "1/1 09:00免費開園；北口入、南口出、行幸坂只可下行；往二之丸須走城彩苑側。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.kumamoto-guide.mom/kumamoto-castle/news/detail/1504"
          }
        ]
      }
    },
    {
      "city": "kumamoto",
      "id": "kmj-kato-traffic",
      "operator": "加藤神社",
      "route": "初詣交通",
      "from": "2026-12-31",
      "to": "2027-01-03",
      "ids": [
        "kumamoto-kato-shrine"
      ],
      "note": {
        "text": "12/31 21:00至1/3 21:00車輛管制，參拜與授與時段待確認。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.kato-jinja.or.jp/%E4%BB%A4%E5%92%8C9%E5%B9%B4-%E5%88%9D%E8%A9%A3%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85/"
          }
        ]
      }
    },
    {
      "city": "kumamoto",
      "id": "kmj-amu-entry",
      "operator": "JR熊本站",
      "route": "新春入場",
      "from": "2027-01-02",
      "to": "2027-01-02",
      "ids": [
        "kmj-amu-plaza-kumamoto"
      ],
      "note": {
        "text": "AMU 1/2 10:00開門時只可從AMU廣場（白川口）排隊進入，直至隊列疏散。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.jrkumamotocity.com/newsevent/detail/?cd=000700"
          }
        ]
      }
    },
    {
      "city": "kumamoto",
      "id": "kmj-izumi-prayer",
      "operator": "出水神社",
      "route": "團體祈願",
      "from": "2027-01-04",
      "to": "2027-01-05",
      "ids": [
        "kmj-izumi-shrine",
        "kmj-suizenji-jojuen"
      ],
      "note": {
        "text": "1/4–5只接公司團體祈願，不接個人祈願；授與所通常08:30–17:00。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.suizenji.or.jp/news/detail/newyear-prayer-info-2026/"
          }
        ]
      }
    },
    {
      "city": "kumamoto",
      "id": "kmj-aso-alert",
      "operator": "阿蘇火山防災",
      "route": "火口管制",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "kmj-aso-nakadake-crater",
        "kmj-kusasenrigahama",
        "kmj-aso-volcano-museum"
      ],
      "note": {
        "text": "截至12/27噴火警戒2級，中岳第一火口約1公里禁止進入。草千里和山上廣場不等於火口開放；出發當日查火山與道路。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://aso-volcano.jp/info/index.cgi"
          }
        ]
      }
    },
    {
      "city": "kumamoto",
      "id": "kmj-torokko",
      "operator": "南阿蘇鐵道",
      "route": "冬季觀光列車",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "kmj-shirakawa-suigen"
      ],
      "note": {
        "text": "冬季觀光トロッコ列車全便停駛；一般列車按12/1修訂時刻，白川水源另查。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.mt-torokko.com/information/timetable/"
          }
        ]
      }
    },
    {
      "city": "kumamoto",
      "id": "kmj-ferry-winter",
      "operator": "熊本Ferry",
      "route": "冬季繁忙期",
      "from": "2026-12-29",
      "to": "2027-01-03",
      "ids": [
        "kmj-kumamoto-port"
      ],
      "note": {
        "text": "12/26–1/3車輛預約限額，至少提前30分鐘到；班次與天候需即日查。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.kumamotoferry.co.jp/reservations_for-the-busy-winter-season/"
          }
        ]
      }
    },
    {
      "city": "kumamoto",
      "id": "kmj-aso-traffic",
      "operator": "阿蘇神社",
      "route": "初詣交管",
      "from": "2026-12-31",
      "to": "2027-01-01",
      "ids": [
        "kmj-aso-shrine"
      ],
      "note": {
        "text": "阿蘇神社12/31 23:00至1/1 05:00道路管制，現場情況可改。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://asojinja.or.jp/wp-content/uploads/2026/12/337763eddecb0157a561337da3e07225-1.pdf"
          }
        ]
      }
    },
    {
      "city": "kumamoto",
      "id": "kmj-bus-window",
      "operator": "產交巴士",
      "route": "巴士及售票窗口",
      "from": "2026-12-29",
      "to": "2027-01-03",
      "note": {
        "text": "12/29–1/3巴士班表按路線改變；1/1櫻町巴士案內/小荷物窗口休息，不等於巴士停駛。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.sankobus.jp/busportal/wp-content/uploads/2026-2027-shogatsu.pdf#page=1"
          }
        ]
      }
    },

  // Komatsu individual holiday scopes
    {
      "city": "komatsu",
      "id": "kmq-kenrokuen-room",
      "operator": "石川縣",
      "route": "兼六園／金澤城",
      "from": "2026-12-29",
      "to": "2027-01-03",
      "ids": [
        "komatsu-kenrokuen",
        "kmq-kanazawa-castle"
      ],
      "note": {
        "text": "時雨亭及玉泉庵12/29–1/3休亭；城內付費建築09–16:30，與戶外開園不同。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://shiro-niwa.pref.ishikawa.lg.jp/kanazawa-castle/_wp/wp-content/uploads/2026/12/61d9901d1a568cd83e68c15229500a75.pdf"
          }
        ]
      }
    },
    {
      "city": "komatsu",
      "id": "kmq-kenrokuen-night-audit",
      "operator": "石川縣",
      "route": "兼六園除夕",
      "from": "2026-12-31",
      "to": "2027-01-01",
      "ids": [
        "komatsu-kenrokuen",
        "kmq-kanazawa-castle"
      ],
      "note": {
        "text": "兼六園12/31終夜至1/1 08:00只園路照明、無雪吊點燈；櫻岡口及上坂口封閉；城公園跨年亦終夜但點燈僅日落–21:00。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://shiro-niwa.pref.ishikawa.lg.jp/kanazawa-castle/_wp/wp-content/uploads/2026/12/61d9901d1a568cd83e68c15229500a75.pdf"
          }
        ]
      }
    },
    {
      "city": "komatsu",
      "id": "kmq-museum-pool",
      "operator": "21世紀美術館",
      "route": "新春臨時開館",
      "from": "2027-01-02",
      "to": "2027-01-03",
      "ids": [
        "komatsu-21museum"
      ],
      "note": {
        "text": "展區10:00–17:00售票至16:30；交流09:00–18:00；泳池地下必須指定展票加當日排隊，不是單靠網票；地上雨天關。圖書、兒童、市民畫廊、茶室等閉。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.kanazawa21.jp/data_list.php?d=517&g=61"
          }
        ]
      }
    },
    {
      "city": "komatsu",
      "id": "kmq-daiwa-bangai",
      "operator": "香林坊大和／百番街",
      "route": "不同購物地點",
      "from": "2026-12-31",
      "to": "2027-01-01",
      "ids": [
        "komatsu-daiwa-hyakubangai"
      ],
      "note": {
        "text": "12/31大和地下09–18、1–8F10–17；百番街Rinto10–18、あんと08:30–18；1/1大和全閉、百番街部分店例外含白山そば、Starbucks。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.100bangai.co.jp/event/detail.php?id=39217"
          }
        ]
      }
    },
    {
      "city": "komatsu",
      "id": "kmq-noh-booking",
      "operator": "能樂美術館",
      "route": "御松囃子",
      "from": "2027-01-02",
      "to": "2027-01-02",
      "ids": [
        "kmq-kanazawa-noh-museum"
      ],
      "note": {
        "text": "1/2免費展區10–17；15:00御松囃子預約已滿（12/22），開演前10分鐘只可等餘位，可能站立，並非保證入場。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.kanazawa-noh-museum.gr.jp/event/6958"
          }
        ]
      }
    },
    {
      "city": "komatsu",
      "id": "kmq-oyama-prayer",
      "operator": "尾山神社",
      "route": "個人祈禱",
      "from": "2027-01-04",
      "to": "2027-01-05",
      "ids": [
        "komatsu-oyama-shrine"
      ],
      "note": {
        "text": "1/4–6只接受團體祈禱，個人可另安排普通參拜；御朱印12/20–1/15預寫。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.oyama-jinja.or.jp/news/"
          }
        ]
      }
    },
    {
      "city": "komatsu",
      "id": "kmq-hakusan-road",
      "operator": "白山比咩神社",
      "route": "初詣交通",
      "from": "2026-12-31",
      "to": "2027-01-03",
      "ids": [
        "kmq-shirayama-hime"
      ],
      "note": {
        "text": "12/31 21:00→1/1 19:00、1/2–3 09:00–17:00交通規制；鶴來接駁及南部車庫收費接駁，車輛祈禱1/7始。勿假定全線通宵。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.shirayama.or.jp/newyear/"
          }
        ]
      }
    },
    {
      "city": "komatsu",
      "id": "kmq-omicho-partial",
      "operator": "近江町市場",
      "route": "市場新年",
      "from": "2027-01-01",
      "to": "2027-01-04",
      "ids": [
        "kmq-omicho-market"
      ],
      "note": {
        "text": "1/1約20、1/2約40、1/3–4約60店預計開，以餐廳為主；各店售罄會早收，生鮮初賣1/5。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://ohmicho-ichiba.com/ohmicho/10892/"
          }
        ]
      }
    },
    {
      "city": "komatsu",
      "id": "kmq-chirihama-live",
      "operator": "石川縣",
      "route": "千里濱道路",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "kmq-chirihama-driveway"
      ],
      "note": {
        "text": "道路隨風浪潮位管制，全期需當日查看，沒有未來開通保證；不得駛入封閉路段，改普通道路。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.pref.ishikawa.lg.jp/nakanotopublic/chirihama/driveway_info.html"
          }
        ]
      }
    },
    {
      "city": "komatsu",
      "id": "kmq-yamanaka-winter",
      "operator": "石川縣觀光",
      "route": "鶴仙溪",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "kmq-yamanaka-kakusenkei"
      ],
      "note": {
        "text": "川床12/1–3/31冬季休，不等於溪谷全部關；戶外步道冰雪濕滑，按當日通行安全/規制。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.tabimati.net/recommend/detail_13.html"
          }
        ]
      }
    },
    {
      "city": "komatsu",
      "id": "kmq-airport-hk",
      "operator": "小松機場",
      "route": "香港航班",
      "from": "2027-01-01",
      "to": "2027-01-01",
      "note": {
        "text": "1/1星期五不在香港直航常規週二、四、六班表，下一常規1/2；航空公司實際班次優先，巴士另核。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.komatsuairport.jp/flight/202701_tw.html"
          }
        ]
      }
    },

  // Takamatsu: 2026–27 individual operator notices
    {
      "city": "takamatsu",
      "id": "tak-city-bus",
      "operator": "琴電巴士",
      "route": "市區及屋島",
      "from": "2026-12-29",
      "to": "2027-01-03",
      "note": {
        "text": "12/29–1/3休日班表（部分路線有例外）；1/1市中心直行及Loop停駛，1/1屋島額外兩對（JR屋島05:43/08:17出發，山上回07:42/08:54），12/31–1/2沒有夜間車。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.kotoden.co.jp/publichtm/bus/new/2026/nenmatsunenshi2026/index.html"
          }
        ]
      }
    },
    {
      "city": "takamatsu",
      "id": "tak-kotohira-shrine",
      "operator": "金刀比羅宮",
      "route": "參拜及交通",
      "from": "2026-12-31",
      "to": "2027-01-05",
      "ids": [
        "takamatsu-kotohiragu"
      ],
      "note": {
        "text": "大門12/31 06:00→1/3 20:00連續；本宮御扉12/31 07:00→1/1 19:00，1/2–3 06:00–18:00，1/4–5 07:00–17:00。授與／祈禱另計。12/30–1/17一般車禁止進境內，1/1–3神椿車場不可用。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.konpira.or.jp/articles_2026/20261206_HNY/article.html"
          }
        ]
      }
    },
    {
      "city": "takamatsu",
      "id": "tak-takaya-access",
      "operator": "觀音寺市觀光協會",
      "route": "高屋神社",
      "from": "2026-12-29",
      "to": "2027-01-03",
      "ids": [
        "tak-takaya-shrine"
      ],
      "note": {
        "text": "09:00–17:30僅接駁巴士，其他車須09:00前下山；有明運動場09:00起現場先到先得，現金往返成人¥2000，不可預約。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://kanonji-kanko.jp/news/%E3%80%902026-12-26%EF%BD%9E2027-1-3%E3%80%91%E9%AB%98%E5%B1%8B%E7%A5%9E%E7%A4%BE%E3%82%B7%E3%83%A3%E3%83%88%E3%83%AB%E3%83%90%E3%82%B9%E3%81%AE%E9%81%8B%E8%A1%8C%E3%83%BB%E3%83%81%E3%82%B1%E3%83%83/"
          }
        ]
      }
    },
    {
      "city": "takamatsu",
      "id": "tak-chichibu-bus",
      "operator": "三豐市／琴平夕陽接駁",
      "route": "父母之濱",
      "from": "2026-12-30",
      "to": "2027-01-03",
      "ids": [
        "tak-chichibugahama"
      ],
      "note": {
        "text": "社區巴士12/30–1/3停駛，琴平夕陽車12/7–2/28全停。回程先確認其他交通，日落不代表低潮。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.mitoyo-kanko.com/chichibugahama/"
          }
        ]
      }
    },
    {
      "city": "takamatsu",
      "id": "tak-chichibu-winter",
      "operator": "琴平夕陽接駁",
      "route": "父母之濱",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "tak-chichibugahama"
      ],
      "note": {
        "text": "琴平夕陽接駁冬季全線停駛（12/7–2/28）。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://kotobus-express.jp/timetable/chichibugahama/"
          }
        ]
      }
    },
    {
      "city": "takamatsu",
      "id": "tak-art-sea",
      "operator": "四國汽船／豐島渡輪",
      "route": "瀨戶內高速船",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "tak-chichu-art-museum",
        "tak-art-house-project",
        "tak-teshima-art-museum",
        "tak-benesse-house",
        "tak-naoshima-pumpkins"
      ],
      "note": {
        "text": "12/27已發生強風高速船取消（非本期停航預測），先查當日及返程。高松–宮浦普通渡輪及高松–家浦直航與高速船不同；先到先得。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://shikokukisen.com/"
          }
        ]
      }
    },
    {
      "city": "takamatsu",
      "id": "tak-shodo-bus",
      "operator": "小豆島觀光協會",
      "route": "小豆島路線巴士",
      "from": "2026-12-29",
      "to": "2027-01-03",
      "ids": [
        "tak-angel-road",
        "tak-kankakei-ropeway",
        "tak-olive-park",
        "tak-24-eyes-movie-studio"
      ],
      "note": {
        "text": "12/29–1/3 Olive Bus休日班；土庄案內12/31–1/3休、池田12/29–1/3休。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://shodoshima.or.jp/new-year-holiday-hours-2026-2027/"
          }
        ]
      }
    },
    {
      "city": "takamatsu",
      "id": "tak-movie-boat",
      "operator": "電影村渡船",
      "route": "小豆島橄欖海灘–電影村",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "tak-24-eyes-movie-studio"
      ],
      "note": {
        "text": "渡船12/1–3/12冬停，電影村仍開，請走陸路。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.24hitomi.or.jp/tw/access/"
          }
        ]
      }
    },
    {
      "city": "takamatsu",
      "id": "tak-manno-shuttle",
      "operator": "滿濃公園",
      "route": "琴平往返燈會",
      "from": "2027-01-02",
      "to": "2027-01-03",
      "ids": [
        "tak-manno-park"
      ],
      "note": {
        "text": "1/2–3指定日收費接駁，1/4平日沒有活動接駁，先查返程。16:30後只有點燈區及停車場。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://sanukimannopark.jp/archives/39376"
          }
        ]
      }
    },
    {
      "city": "takamatsu",
      "id": "tak-udon-list",
      "operator": "香川縣觀光協會",
      "route": "年末年始烏龍麵",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "tak-sanuki-udon-zone"
      ],
      "note": {
        "text": "官方逐店假期表，1/5另查，售罄會提早休；不應假設店舖或整個區都開。",
        "sources": [
          {
            "label": "官方公告",
            "url": "https://www.my-kagawa.jp/news/2461"
          }
        ]
      }
    },

    {
      "city": "hiroshima",
      "id": "hij-holiday-tram",
      "operator": "廣島電鐵",
      "route": "年末年始路面電車・巴士",
      "from": "2026-12-29",
      "to": "2027-01-03",
      "note": {
        "text": "12/29–30土休日、12/31年末特別、1/1–3年始特別；3號線僅早班，7號線部分折返，宮島線1/1–3日間約5分鐘；1/1唯一臨時早班商工中心入口05:34→廣電宮島口06:01。巴士依線別，查官方。",
        "sources": [
          {
            "label": "廣電年末年始",
            "url": "https://www.hiroden.co.jp/topics/2026/1211-endandnew.html"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-tide-low-dec",
      "operator": "宮島觀光協會",
      "route": "大鳥居潮汐12月",
      "from": "2026-12-29",
      "to": "2026-12-31",
      "ids": [
        "hiroshima-miyajima"
      ],
      "note": {
        "text": "廣島港預測12/29低07:10 28cm、12/30 07:56 65cm、12/31 08:45 105cm；低於100cm才可能步近，高於250cm才像浮在海上。嚴島實際潮況可能稍早，勿在水位上升或天黑時冒險。",
        "sources": [
          {
            "label": "12月潮汐",
            "url": "https://www.miyajima.or.jp/sio/sio12.php"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-tide-jan",
      "operator": "宮島觀光協會",
      "route": "大鳥居潮汐1月",
      "from": "2027-01-01",
      "to": "2027-01-05",
      "ids": [
        "hiroshima-miyajima"
      ],
      "note": {
        "text": "1/1日間低09:51 140cm，高潮16:01 267cm；1/2低11:20 163cm、1/3低12:49 164cm、1/4低13:54 155cm、1/5低14:41 142cm。日間低潮都不低過100cm，不保證步近鳥居；切勿依賴夜間潮位。",
        "sources": [
          {
            "label": "1月潮汐",
            "url": "https://miyajima.or.jp/sio/2027/sio01.php"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-fukuya-shops",
      "operator": "福屋・三越・SOGO",
      "route": "初売り分店時刻",
      "from": "2027-01-02",
      "to": "2027-01-02",
      "ids": [
        "hiroshima-fukuya",
        "hiroshima-mitsukoshi-sogo"
      ],
      "note": {
        "text": "1/2福屋八丁堀本店仍休館，站前店10–19；三越09–18，SOGO09–19。八丁堀店1/3 09:30才初賣。",
        "sources": [
          {
            "label": "福屋八丁堀",
            "url": "https://www.fukuya-dept.co.jp/honten/information/"
          },
          {
            "label": "福屋站前",
            "url": "https://www.fukuya-dept.co.jp/ekimae"
          },
          {
            "label": "SOGO",
            "url": "https://www.sogo-seibu.jp/hiroshima/topics/nenmatsunenshi-2026-2027"
          },
          {
            "label": "三越",
            "url": "https://www.mitsukoshi.mistore.jp/hiroshima/news_list/news_detail072111.html"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-outlet-shuttle",
      "operator": "廣電・THE OUTLETS・AEON府中",
      "route": "元旦購物巴士",
      "from": "2027-01-01",
      "to": "2027-01-01",
      "ids": [
        "hiroshima-the-outlets"
      ],
      "note": {
        "text": "元旦廣島站新幹線口08:10赴Outlet、08:30 AEON府中臨時班；兩處不是同一商場，Outlet09–20、AEON府中09–21，勿混淆末班。",
        "sources": [
          {
            "label": "廣電特別班",
            "url": "https://www.hiroden.co.jp/topics/2026/1211-endandnew.html"
          },
          {
            "label": "Outlet",
            "url": "https://www.the-outlets-hiroshima.com/news/detail/12400?t=info"
          },
          {
            "label": "AEON府中",
            "url": "https://hiroshimafuchu.aeonmall.jp/event/cfb2a901-a137-4a75-9b10-6b21ba4eb523"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-ekie-minamoa",
      "operator": "廣島站商場",
      "route": "館別假期",
      "from": "2027-01-01",
      "to": "2027-01-02",
      "ids": [
        "hij-ekie",
        "hij-ekie-okonomiyaki",
        "hij-minamoa"
      ],
      "note": {
        "text": "1/1 ekie餐飲區11–20、伴手禮09–21；KITCHEN及Pokemon休。minamoa 1F/7F電影院1/1開，2F西1/2開，主區1/3開。兩館分開。",
        "sources": [
          {
            "label": "商場官方年度圖表",
            "url": "https://www.minamoa-ekie.jp/event/?id=43332"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-castle-lights",
      "operator": "廣島城",
      "route": "光雕及常規亮燈",
      "from": "2026-12-31",
      "to": "2027-01-03",
      "ids": [
        "hij-hiroshima-castle"
      ],
      "note": {
        "text": "12/31–1/3光雕休催，天守與表御門常規燈亦熄；二之丸1/1正常重開，天守持續閉城。",
        "sources": [
          {
            "label": "城方熄燈公告",
            "url": "https://hiroshimacastle.jp/news/news-3241/"
          },
          {
            "label": "年末年始",
            "url": "https://hiroshimacastle.jp/news/news-3288/"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-peace-museum-booking",
      "operator": "廣島市",
      "route": "和平資料館預約",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "hiroshima-peace-museum"
      ],
      "note": {
        "text": "12/30–31館休；其餘冬季07:30–18、末17:30。07:30–08:30和16:30–17:30常設展示室需網上預約，不等同戶外公園。",
        "sources": [
          {
            "label": "市政府官方",
            "url": "https://www.city.hiroshima.lg.jp/faq/atomicbomb-peace/1001613/1002380.html"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-toshogu-prayer",
      "operator": "廣島東照宮",
      "route": "1/4及1/5特殊祈禱",
      "from": "2027-01-04",
      "to": "2027-01-05",
      "ids": [
        "hij-toshogu"
      ],
      "note": {
        "text": "1/4授與所09–17、1/5 09–16。祈禱受理12–13:30（13:50）或13:30–14:50（15:15），不等於全天神社開門。",
        "sources": [
          {
            "label": "東照宮",
            "url": "https://www.hiroshima-toshogu.or.jp/gokigan/hatsumode.html"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-ropeway-january",
      "operator": "宮島纜車",
      "route": "元旦早班",
      "from": "2027-01-01",
      "to": "2027-01-01",
      "ids": [
        "hij-miyajima-ropeway"
      ],
      "note": {
        "text": "縣觀光2027案內早班05:00，但營運者未獨立公布特別早班；出發前查即時風浪及實際運行。一般上行09–16、下行09:20–16:30，不可保證日出。",
        "sources": [
          {
            "label": "觀光2027指南",
            "url": "https://dive-hiroshima.com/feature/feature-55456/"
          },
          {
            "label": "纜車營運者",
            "url": "https://miyajima-ropeway.info/"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-okunoshima-ferry",
      "operator": "休暇村大久野島",
      "route": "不同營運者回程末班",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "hij-okunoshima"
      ],
      "note": {
        "text": "12/30–1/2假日船表；回忠海載車船末16:06、休暇村旅客船末19:15（19:30到忠海），往盛港載車船末16:39。船班天候變更，勿把載車船16:06當成全部船末班；毒氣資料館12/29–1/3休。",
        "sources": [
          {
            "label": "休暇村交通",
            "url": "https://www.qkamura.or.jp/ohkuno/access/"
          },
          {
            "label": "假日船表",
            "url": "https://qkamura.or.jp/ohkuno/access/images/tem_time.pdf"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-iwakuni-safety",
      "operator": "岩國市",
      "route": "岩國城登山道及纜車",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "hij-iwakuni-castle"
      ],
      "note": {
        "text": "岩國紅葉谷至山頂的登山道自2026/6/25山泥傾瀉後仍封閉；勿徒步登山，使用纜車。12/31至14，1/1 06:30–17；天守1/1 06:45–16:45末16:30。",
        "sources": [
          {
            "label": "岩國市年度公告",
            "url": "https://kankou.iwakuni-city.net/events/2027%E5%B2%A9%E5%9B%BD%E5%9F%8E%E3%83%AD%E3%83%BC%E3%83%97%E3%82%A6%E3%82%A8%E3%83%BC%E3%83%BB%E5%88%9D%E6%97%A5%E3%81%AE%E5%87%BA%E9%81%8B%E8%BB%A2"
          },
          {
            "label": "纜車普通表",
            "url": "https://kankou.iwakuni-city.net/ropeway.html"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-onomichi-holiday",
      "operator": "おのみちバス",
      "route": "年末年始改班",
      "from": "2027-01-01",
      "to": "2027-01-03",
      "ids": [
        "hij-senkoji-ropeway",
        "hij-onomichi-hondori",
        "hij-neko-no-hosomichi",
        "hij-onomichi-u2",
        "hij-kousanji"
      ],
      "note": {
        "text": "尾道巴士1/1–3正月特別班，千光寺公園線等停駛；元旦纜車06:30開始但山頂展望台電梯08:30前停用，日出看天氣。",
        "sources": [
          {
            "label": "尾道巴士",
            "url": "https://onomichibus.jp/info/30573/"
          },
          {
            "label": "千光寺纜車",
            "url": "https://mt-senkoji-rw.jp/schedule/gt-schedule/"
          }
        ]
      }
    },
    {
      "city": "hiroshima",
      "id": "hij-airport-times",
      "operator": "廣島空港",
      "route": "機場利木津巴士",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "note": {
        "text": "廣島空港站前及巴士中心2026/12/23–2027/1/31新時刻已發布，往廣島站約50–55分鐘，公路擁擠、延誤或滿座時需預留後備班。",
        "sources": [
          {
            "label": "廣島駅新幹線口",
            "url": "https://www.hij.airport.jp/access/timetable/2.html"
          },
          {
            "label": "廣島巴士中心",
            "url": "https://www.hij.airport.jp/access/timetable/1.html"
          }
        ]
      }
    },

    {
      "city": "sendai",
      "id": "sdj-subway-holiday",
      "operator": "仙台市交通局",
      "route": "地鐵假日特別班表",
      "from": "2026-12-31",
      "to": "2027-01-01",
      "note": {
        "text": "12/31及1/1地下鐵日間15–21分鐘一班，南北線端站末23:43／23:47、東西線23:47／23:45，不設通宵；各站末班不同。市巴士除夕起點20:30末，元旦約08–19:30，不可混用。",
        "sources": [
          {
            "label": "地下鐵公告",
            "url": "https://www.kotsu.city.sendai.jp/news/toukiyusou_01/"
          },
          {
            "label": "市巴士公告",
            "url": "https://www.kotsu.city.sendai.jp/nenmatsu-nenshi-daiya/"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-matsushima-newyear",
      "operator": "松島島巡り觀光船／JR／瑞巖寺",
      "route": "元旦初日の出",
      "from": "2027-01-01",
      "to": "2027-01-01",
      "ids": [
        "sendai-matsushima"
      ],
      "note": {
        "text": "初日出船06:20預約額滿，05:30起限量當日票；JR普通首班仙台05:20→松島海岸05:58，未能保證有票。天氣不佳可能取消；普通冬季船09–15，寺院夜間門時未核實。",
        "sources": [
          {
            "label": "船方公告",
            "url": "https://www.matsushima.or.jp/blog/news/1433/"
          },
          {
            "label": "JR時刻",
            "url": "https://timetables.jreast.co.jp/2701/train/040/044141.html"
          },
          {
            "label": "寺院一般",
            "url": "https://zuiganji.or.jp/guide/index.php"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-matsushima-winter",
      "operator": "松島遊覽船・瑞巖寺",
      "route": "普通冬季日間",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "sendai-matsushima"
      ],
      "note": {
        "text": "瑞巖寺通常08:30–15:30末15；普通遊覽船09–15每小時，冬季16:00停航。特殊寺院夜間門時未核實。",
        "sources": [
          {
            "label": "官方時刻",
            "url": "https://www.matsushima.or.jp/timesheet/"
          },
          {
            "label": "寺院一般",
            "url": "https://zuiganji.or.jp/guide/index.php"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-hatsuuri",
      "operator": "仙台商工會議所・S-PAL",
      "route": "初売り店別時段",
      "from": "2027-01-02",
      "to": "2027-01-03",
      "ids": [
        "sendai-spal-parco",
        "sdj-parco-2",
        "sendai-mitsukoshi",
        "sendai-fujisaki",
        "sdj-loft",
        "sdj-ebeans",
        "sdj-aer",
        "sdj-yodobashi"
      ],
      "note": {
        "text": "1/2 Yodobashi06:00、三越／PARCO／S-PAL／EBeanS08:00、藤崎／Loft／AER09:00。S-PAL營運表當日閉20:00（商會另列20:30）；以店方為準，PARCO19:00。1/3亦各店異。",
        "sources": [
          {
            "label": "仙台商會",
            "url": "https://www.sendaicci.or.jp/sendaihatsuuri/store.html"
          },
          {
            "label": "S-PAL官方表",
            "url": "https://www.s-pal.jp/sendai/service/?doing_wp_cron=1735110467.7767429351806640625000"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-gokoku-gift",
      "operator": "宮城護國神社",
      "route": "授與與祈禱",
      "from": "2026-12-31",
      "to": "2027-01-05",
      "ids": [
        "sdj-gokoku-shrine"
      ],
      "note": {
        "text": "授與1/1 00–18、1/2–3 08–18（不是通宵）、1/4+09–16:30；祈禱及神社門時分開。",
        "sources": [
          {
            "label": "12/12 shrine",
            "url": "https://gokokujinja.org/2026/12/12/%E4%BB%A4%E5%92%8C%EF%BC%99%E5%B9%B4%E5%88%9D%E8%A9%A3%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-toshogu-prayer",
      "operator": "仙台東照宮",
      "route": "個人及團體祈禱",
      "from": "2027-01-04",
      "to": "2027-01-05",
      "ids": [
        "sdj-toshogu"
      ],
      "note": {
        "text": "1/4–5只接受預約企業團體08–16:30祈禱，個人不能參加；授與所仍08:30–17:30。",
        "sources": [
          {
            "label": "R9公告",
            "url": "https://s-toshogu.jp/hatsumoude_info/"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-osaki-hat",
      "operator": "大崎八幡宮",
      "route": "新年授與及祈禱",
      "from": "2026-12-31",
      "to": "2027-01-05",
      "ids": [
        "sendai-osaki-hachimangu"
      ],
      "note": {
        "text": "授與時段與祈禱分開，境內參拜動線單向；八幡小學停車場不能使用，首末公共交通另查。",
        "sources": [
          {
            "label": "R9官方PDF",
            "url": "https://www.oosaki-hachiman.or.jp/pdf/hatsumode_r9.pdf"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-atago-parking",
      "operator": "愛宕神社",
      "route": "停車限制",
      "from": "2027-01-01",
      "to": "2027-01-03",
      "ids": [
        "sdj-atago-shrine"
      ],
      "note": {
        "text": "1/1–3神社停車場閉，臨時停車及公共交通另查。",
        "sources": [
          {
            "label": "新年祈禱",
            "url": "https://atago.org/oharai_shinnen_kojin.html"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-shiogama-traffic",
      "operator": "鹽竈神社",
      "route": "年末年始交通",
      "from": "2026-12-31",
      "to": "2027-01-03",
      "ids": [
        "sdj-shiogama-shrine"
      ],
      "note": {
        "text": "12/31 23–1/1 17部分封路，1/2–3 09–17上坡單向；1/3 09:00祭事暫停祈禱、09:30後準備好恢復，不等於門時。",
        "sources": [
          {
            "label": "交通圖",
            "url": "https://shiogamajinja.jp/wp/wp-content/uploads/2026/12/hatsumode-traffic-map-2027.pdf"
          },
          {
            "label": "祈禱公告",
            "url": "https://shiogamajinja.jp/2026/12/25/1-3%E5%85%83%E5%A7%8B%E7%A5%AD%E6%96%8E%E8%A1%8C%E3%81%AB%E4%BC%B4%E3%81%84%E7%A5%88%E7%A5%B7%E3%81%8C%E4%B8%80%E6%99%82%E4%B8%AD%E6%96%AD%E3%81%97%E3%81%BE%E3%81%99/"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-aoba-museum",
      "operator": "青葉城本丸會館",
      "route": "城跡/資料館/餐飲",
      "from": "2026-12-31",
      "to": "2027-01-03",
      "ids": [
        "sdj-aoba-castle"
      ],
      "note": {
        "text": "1/1資料館休，室外城跡及商店另；店08–18，餐區06:30–18、餐食10起。1/2–3館09–18末17:40。VR1/1–8停；Loople1/1–3不停城跡。",
        "sources": [
          {
            "label": "本丸會館",
            "url": "https://honmarukaikan.com/?viewmode=pc"
          },
          {
            "label": "Loople",
            "url": "https://loople-sendai.jp/news/1396/"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-zao-operations",
      "operator": "藏王ロープウェイ",
      "route": "雪況、夜間燈光",
      "from": "2026-12-30",
      "to": "2027-01-03",
      "ids": [
        "sdj-zao-ropeway"
      ],
      "note": {
        "text": "12/30–1/3夜間燈光17–21為預定；兩則12/24公告報導雪上車取消至1/3，但營運者原連結未能直接驗證。夜間上行末19:45、下行末20:30，必須核對即時雪況與營運。",
        "sources": [
          {
            "label": "營運者原連結（未能讀取）",
            "url": "https://zaoropeway.co.jp/winter/info_detail.php?q=11628"
          },
          {
            "label": "山形觀光預定表",
            "url": "https://www.kankou.yamagata.yamagata.jp/zao/winter/jyuhyofes_2026-2027/juhyo_lightup/"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-ginzan-shuttle",
      "operator": "銀山溫泉",
      "route": "日歸自駕轉乘",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "sdj-ginzan-onsen"
      ],
      "note": {
        "text": "私家車/租車日歸在大正浪漫館轉乘；前日17:00預約，當日僅有空位才能搭。去程末18:00、回程末19:30；住宿旅客另查。",
        "sources": [
          {
            "label": "冬季管制",
            "url": "https://www.ginzanonsen.jp/blog/archives/524"
          },
          {
            "label": "接駁預約",
            "url": "https://ginzan-artmuseum.com/shuttle/"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-winter-road",
      "operator": "秋保觀光・仙台市",
      "route": "冬季道路與天然步道",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "sdj-akiu-otaki",
        "sdj-rairaikyo",
        "sdj-akiu-onsen"
      ],
      "note": {
        "text": "林道二口12/1起全線冬季閉鎖，非大瀑布關閉；天然步道有急階梯，積雪結冰需核對。里中心12/31–1/3 09–17、觀光案內09:30–17，與共同浴場不同。",
        "sources": [
          {
            "label": "秋保里中心",
            "url": "https://akiusato.jp/"
          },
          {
            "label": "市交通",
            "url": "https://www.city.sendai.jp/contentsoushutsu/akiuotakibus_r8.html"
          }
        ]
      }
    },
    {
      "city": "sendai",
      "id": "sdj-shiogama-market",
      "operator": "鹽釜仲卸市場",
      "route": "初市及餐飲",
      "from": "2026-12-29",
      "to": "2027-01-05",
      "ids": [
        "sdj-shiogama-market"
      ],
      "note": {
        "text": "12/29–30 03–15，12/31至14，1/1–4休，1/5初賣；12/28後不少店轉賣正月用品，海鮮丼刺身選擇可能減少。",
        "sources": [
          {
            "label": "市旅遊日期表",
            "url": "https://www.sentabi.jp/rails/active_storage/blobs/proxy/eyJfcmFpbHMiOnsiZGF0YSI6MTc2MjMwLCJwdXIiOiJibG9iX2lkIn19--95c54670f6b317995da5dd98f3ffe1572f25a929/2026%E5%B9%B4%E5%BA%A6%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E4%BC%91%E9%A4%A8%E6%97%A5%E3%82%AB%E3%83%AC%E3%83%B3%E3%83%80%E3%83%BC.pdf"
          },
          {
            "label": "市場公告",
            "url": "https://www.nakaoroshi.or.jp/archives/5868"
          }
        ]
      }
    },


  {
    "city": "okinawa",
    "id": "oka-bus-holiday",
    "operator": "那霸巴士・琉球巴士交通・沖繩巴士・東陽・東京巴士",
    "route": "年末年始時刻",
    "from": "2026-12-30",
    "to": "2027-01-03",
    "note": {
      "text": "那霸・琉球・沖繩巴士12/31–1/2假日時刻，1/3週日；東陽12/31–1/3日假日，東京巴士12/30–1/3週末假日。各業者不同，末班及路線另查。",
      "sources": [
        {
          "label": "那霸・琉球巴士12/24公告",
          "url": "https://daiichibus.co.jp/news/202612/"
        },
        {
          "label": "沖繩巴士",
          "url": "https://okinawabus.com/wp/ma_news/16316/"
        },
        {
          "label": "東陽",
          "url": "https://toyo-bus.com/topics/4388/"
        },
        {
          "label": "東京巴士",
          "url": "https://www.tokyobus.jp/okinawa/news/news-844/"
        }
      ]
    }
  },
  {
    "city": "okinawa",
    "id": "oka-naha-airport",
    "operator": "那霸空港",
    "route": "年末年始停車及航廈",
    "from": "2026-12-29",
    "to": "2027-01-03",
    "note": {
      "text": "12/27–1/3機場停車場預計擠迫，優先公共交通；國內航廈一般06–24、國際06–22，不等於每間商店開門。",
      "sources": [
        {
          "label": "12/14公告",
          "url": "https://www.naha-airport.co.jp/news/23251/"
        },
        {
          "label": "航廈規則",
          "url": "https://www.naha-airport.co.jp/common/uploads/ac4a66df66fdacd1078410e063ae10d9.pdf"
        }
      ]
    }
  },
  {
    "city": "okinawa",
    "id": "oka-naminoue-gift",
    "operator": "波上宮",
    "route": "授與所・祈禱",
    "from": "2027-01-01",
    "to": "2027-01-05",
    "ids": [
      "okinawa-naminoue"
    ],
    "note": {
      "text": "1/1授與00–05、07–22；1/2–3 07–22；1/4起09–17，1/4不受祈禱。授與、祈禱與開門不同；請查祭典、婚禮例外。",
      "sources": [
        {
          "label": "波上宮R9公告",
          "url": "https://www.naminouegu.jp/index.html"
        }
      ]
    }
  },
  {
    "city": "okinawa",
    "id": "oka-gokoku-gift",
    "operator": "護國神社",
    "route": "授與所及祈禱",
    "from": "2026-12-31",
    "to": "2027-01-05",
    "ids": [
      "oka-gokoku-shrine"
    ],
    "note": {
      "text": "12/31授與09起至翌02；1/1–3 06–24，1/4 07–20，1/5 08:30–19；祈禱時段不同，1/5僅企業團體。不要當作24h開門。",
      "sources": [
        {
          "label": "12/20公告",
          "url": "https://okinawa-gokoku.jp/information/977/"
        },
        {
          "label": "詳細PDF",
          "url": "https://okinawa-gokoku.jp/web/wp-content/uploads/2026/12/new_year_notice-1.pdf"
        }
      ]
    }
  },
  {
    "city": "okinawa",
    "id": "oka-futenma-cave",
    "operator": "普天滿宮",
    "route": "洞穴休與授與所",
    "from": "2026-12-31",
    "to": "2027-01-05",
    "ids": [
      "oka-futenmagu"
    ],
    "note": {
      "text": "普天滿宮洞穴1/1–11關閉，1/12預定09:30–16:30重開；神社本殿、授與及祈禱是不同服務，1/4–5祈禱僅企業／團體。",
      "sources": [
        {
          "label": "2027海報",
          "url": "https://futenmagu.or.jp/wp-content/uploads/2026/12/page001-1.jpg"
        }
      ]
    }
  },
  {
    "city": "okinawa",
    "id": "oka-kokusai-transit",
    "operator": "那霸國際通商店街",
    "route": "1/3步行者天國及巴士",
    "from": "2027-01-03",
    "to": "2027-01-03",
    "ids": [
      "oka-kokusai-dori",
      "oka-makishi-market",
      "oka-yatai-mura",
      "oka-donki-kokusai"
    ],
    "note": {
      "text": "1/3國際通步行者天國取消；週日只有10號巴士行經國際通，其他路線全日繞道。商戶營業另查。",
      "sources": [
        {
          "label": "官方年度公告",
          "url": "https://naha-kokusaidori.okinawa/transit/%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%83%83%E3%83%88%E3%83%9E%E3%82%A4%E3%83%AB%EF%BC%88%E6%AD%A9%E8%A1%8C%E8%80%85%E5%A4%A9%E5%9B%BD%EF%BC%89%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B-%E5%AE%9F"
        }
      ]
    }
  },
  {
    "city": "okinawa",
    "id": "oka-oceanpark-partial",
    "operator": "海洋博公園",
    "route": "週三部分開園",
    "from": "2026-12-30",
    "to": "2026-12-30",
    "ids": [
      "okinawa-churaumi",
      "oka-tropical-dream"
    ],
    "note": {
      "text": "12/30週三部分開園，水族館08:30–18:30照常；熱帶夢想中心、海洋文化館等休，P1及P8停車場關閉；遊覽車僅水族館往返。",
      "sources": [
        {
          "label": "公園年度表",
          "url": "https://oki-park.jp/kaiyohaku/info/31"
        }
      ]
    }
  },
  {
    "city": "okinawa",
    "id": "oka-shuri-interior",
    "operator": "首里城公園",
    "route": "免費區、付費區與正殿",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "okinawa-shurijo"
    ],
    "note": {
      "text": "首里城免費城郭08–18:30、付費08:30–18末17:30；正殿內部須指定時段預約，未持預約只可查剩餘名額；付費園區本身不需預約。",
      "sources": [
        {
          "label": "公園時段",
          "url": "https://oki-park.jp/shurijo/info/15/"
        },
        {
          "label": "年度新春",
          "url": "https://oki-park.jp/shurijo/events/detail/11583"
        }
      ]
    }
  },
  {
    "city": "okinawa",
    "id": "oka-iias-dmm",
    "operator": "iias Okinawa・DMM",
    "route": "兩館營業時間",
    "from": "2026-12-31",
    "to": "2027-01-01",
    "ids": [
      "oka-iias-toyosaki",
      "oka-dmm-kariyushi"
    ],
    "note": {
      "text": "iias 12/31 10–19，1/1 10–21；DMM水族館兩日09–19（末18），AEON Style09–22；Little Universe除夕11–18、元旦10–19。",
      "sources": [
        {
          "label": "iias公告",
          "url": "https://toyosaki.iias.jp/information/detail/134"
        },
        {
          "label": "DMM月曆",
          "url": "https://kariyushi-aquarium.com/opening-hours/?date=2027-01"
        }
      ]
    }
  },
  {
    "city": "okinawa",
    "id": "oka-tsuboya-museum",
    "operator": "那霸市・育陶園",
    "route": "博物館及陶器街",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "oka-tsuboya-yachimun"
    ],
    "note": {
      "text": "壺屋燒物博物館閉至2027/3/31；育陶園全店及道場1/1–2休。參觀街道時各家獨立，不以館閉等同街道關閉。",
      "sources": [
        {
          "label": "市博物館",
          "url": "https://www.city.naha.okinawa.jp/shisetsu/bunka/1004864/1004867.html"
        },
        {
          "label": "育陶園",
          "url": "https://www.ikutouen.com/"
        }
      ]
    }
  },
  {
    "city": "okinawa",
    "id": "oka-umikaji-transit",
    "operator": "東京巴士・Umikaji Terrace",
    "route": "瀨長島交通",
    "from": "2026-12-30",
    "to": "2027-01-03",
    "ids": [
      "oka-umikaji-terrace"
    ],
    "note": {
      "text": "瀨長島機場接駁TK04一般只週末假日；東京巴士12/30–1/3假日表，但各路線依班表確認，勿按商場閉店推算尾班。",
      "sources": [
        {
          "label": "交通指南",
          "url": "https://www.umikajiterrace.com/accessguide/"
        },
        {
          "label": "東京巴士",
          "url": "https://www.tokyobus.jp/okinawa/news/news-844/"
        }
      ]
    }
  }
,


  {
    "city": "nagoya",
    "id": "ngo-atsuta-road",
    "operator": "愛知縣警察・名古屋市交通局",
    "route": "熱田初詣交通",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "nagoya-atsuta"
    ],
    "note": {
      "text": "熱田1/1–3 09:30–15:30市巴士改道或改站，1/4–5仍有道路管制；停車限制分階段。境內終日參拜，授與所夜間有服務但不等於全夜無休。",
      "sources": [
        {
          "label": "巴士改道",
          "url": "https://map.kotsu.city.nagoya.jp/rp/bus/trp0005667.htm"
        },
        {
          "label": "交通管制",
          "url": "https://www.pref.aichi.jp/police/syokai/sho/atsuta/documents/R09atsutahatuebisu.pdf"
        },
        {
          "label": "授與所",
          "url": "https://www.atsutajingu.or.jp/jingu/visit/amulet.php"
        }
      ]
    }
  },
  {
    "city": "nagoya",
    "id": "ngo-ise-kintetsu",
    "operator": "近鐵・伊勢神宮",
    "route": "跨年與參拜",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "ngo-ise-jingu",
      "ngo-okage-yokocho"
    ],
    "note": {
      "text": "近鐵12/30–1/3假日表，跨年僅指定區間；名古屋–伊勢夜間特急需特急券。伊勢1/4 00:00–20:00（約09–15安檢）、1/5 05:00–20:00；祈禱受付與門不同。",
      "sources": [
        {
          "label": "近鐵年度",
          "url": "https://www.kintetsu.co.jp/railway/Dia/dia_etsunen_20261130.html"
        },
        {
          "label": "特急",
          "url": "https://www.kintetsu.co.jp/gyoumu/Express/2026_etsunen_Lim_nagoya_ise.pdf"
        },
        {
          "label": "伊勢神宮參拜",
          "url": "https://www.isejingu.or.jp/topics/wvljw9wc.html"
        },
        {
          "label": "祈禱受付",
          "url": "https://www.isejingu.or.jp/topics/mzeqsjvf.html"
        }
      ]
    }
  },
  {
    "city": "nagoya",
    "id": "ngo-meguru-holiday",
    "operator": "名古屋觀光路線巴士",
    "route": "メーグル停運",
    "from": "2026-12-29",
    "to": "2027-01-04",
    "note": {
      "text": "メーグル12/29–1/3年末年始運休；1/4週一亦運休，1/5起才可搭一般班。改搭地下鐵或市巴士。",
      "sources": [
        {
          "label": "官方時刻",
          "url": "https://www.nagoya-info.jp/useful/meguru_timetable"
        }
      ]
    }
  },
  {
    "city": "nagoya",
    "id": "ngo-nagashima-bus",
    "operator": "名鐵巴士",
    "route": "長島溫泉・名花之里",
    "from": "2026-12-30",
    "to": "2027-01-04",
    "ids": [
      "nagoya-nagashima-outlet",
      "nagoya-nabana",
      "ngo-nagashima-spaland"
    ],
    "note": {
      "text": "12/30–1/4名鐵巴士長島線假日表。Outlets、名花之里及溫泉各自時刻，返回名古屋前查最後一班，不以閉園時間推算。",
      "sources": [
        {
          "label": "年度路線時刻",
          "url": "https://www.meitetsu-bus.co.jp/express/nagashimaonsen/index.html"
        },
        {
          "label": "度假村月曆",
          "url": "https://www.nagashima-onsen.co.jp/spaland/fee/index.html?ym=202701"
        }
      ]
    }
  },
  {
    "city": "nagoya",
    "id": "ngo-mall-bic",
    "operator": "JR Central Towers",
    "route": "名駅兩館與電器店",
    "from": "2026-12-31",
    "to": "2027-01-03",
    "ids": [
      "nagoya-jr-takashimaya",
      "ngo-jr-gate-tower",
      "ngo-bic-camera"
    ],
    "note": {
      "text": "Gate Tower Mall及JR高島屋1/1–2休，Bic Gate Tower店10–19仍開；部分12–13F餐飲及Gate Walk店舖例外。1/3 Mall 09:30–20，2F正門入場。",
      "sources": [
        {
          "label": "塔樓年度表",
          "url": "https://www.towers.jp/news/253"
        },
        {
          "label": "Mall公告",
          "url": "https://www.jr-tgm.com/informations/detail/706"
        },
        {
          "label": "1/3入場",
          "url": "https://www.jr-tgm.com/informations/detail/708"
        }
      ]
    }
  },
  {
    "city": "nagoya",
    "id": "ngo-noritake-separate",
    "operator": "則武之森・AEON",
    "route": "館與商場",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "ngo-noritake-aeon"
    ],
    "note": {
      "text": "則武博物館12/26–1/3休，1/4週一休，1/5 10:00–17:00重開；AEON 1/1 09–21營業、餐11–22，商店與博物館不同。",
      "sources": [
        {
          "label": "則武公告",
          "url": "https://www.noritake.co.jp/mori/news/notice/"
        },
        {
          "label": "AEON年度表",
          "url": "https://nagoya-noritake-garden.aeonmall.jp/event/4998dfef-355f-41a1-96aa-ca99893405e6"
        }
      ]
    }
  },
  {
    "city": "nagoya",
    "id": "ngo-kinshachi-conflict",
    "operator": "金鯱横丁・鳥開",
    "route": "店舖除夕衝突",
    "from": "2026-12-29",
    "to": "2027-01-04",
    "ids": [
      "ngo-kinshachi-yokocho"
    ],
    "note": {
      "text": "較新金鯱横丁營運方12/31全店休；較早鳥開本店寫12/31 10:30–17:00，來源衝突，勿依賴除夕。1/1指定店營業，1/2重開個別店例外。",
      "sources": [
        {
          "label": "營運方",
          "url": "https://kinshachi-yokocho.com/news-topics/opening-hours-for-the-new-year-holidays-2026/?lang=ja"
        },
        {
          "label": "鳥開本店",
          "url": "https://torikai-nagoyajo-kinshachi-yokocho.com/blog/post-314/314/"
        }
      ]
    }
  },
  {
    "city": "nagoya",
    "id": "ngo-lego-countdown",
    "operator": "LEGOLAND Japan",
    "route": "兒童倒數",
    "from": "2026-12-31",
    "to": "2027-01-01",
    "ids": [
      "ngo-legoland"
    ],
    "note": {
      "text": "12/31 17:40兒童倒數，普通客當日12:00 WEB預約觀覽區，按票種安排；不是午夜。園12/29–31 09:30–18，1/1–3 10–18，1/4–5 10–17。",
      "sources": [
        {
          "label": "倒數規則",
          "url": "https://www.legoland.jp/operation/seasonal-events/new-year/2027/viewing/"
        },
        {
          "label": "營運日曆",
          "url": "https://www.legoland.jp/operation/info/opening-hours/operation-hours-legoland-japan/"
        }
      ]
    }
  },
  {
    "city": "nagoya",
    "id": "ngo-science-maint",
    "operator": "名古屋市科學館",
    "route": "系統維護",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "ngo-science-museum"
    ],
    "note": {
      "text": "館12/28–1/4休；網站12/29 10至1/4 10停，網上售票12/27 18至1/4 08停（預定，可延後），1/5開館。",
      "sources": [
        {
          "label": "12/25公告",
          "url": "https://www.ncsm.city.nagoya.jp/visit/visitors_guide/information/2026/post_438.html"
        }
      ]
    }
  },
  {
    "city": "nagoya",
    "id": "ngo-yodobashi-stores",
    "operator": "Yodobashi・SUNSHINE SAKAE",
    "route": "兩個不同店舖",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "ngo-yodobashi",
      "ngo-sunshine-sakae"
    ],
    "note": {
      "text": "舊松坂屋店遷至名鐵名古屋店（名站街1-2-1 B1–4F）；1/1 08–21。另榮Sunshine Yodobashi 1/1 09:30–21，勿混淆。",
      "sources": [
        {
          "label": "名鐵名古屋",
          "url": "https://www.yodobashi.com/ec/store/0086/"
        },
        {
          "label": "榮年度表",
          "url": "https://www.sunshine-sakae.jp/img02/newyear2027.jpg"
        }
      ]
    }
  },
  {
    "city": "nagoya",
    "id": "ngo-osu-prayers",
    "operator": "大須觀音",
    "route": "初詣祈禱及御朱印",
    "from": "2027-01-01",
    "to": "2027-01-04",
    "ids": [
      "ngo-osu-kannon"
    ],
    "note": {
      "text": "1/1–3初詣須仁王門排隊，初護摩10–17每小時一座；1/1–4只紙本御朱印；門時及授與所不等於祈禱鐘。",
      "sources": [
        {
          "label": "官方2027公告",
          "url": "https://www.osu-kannon.jp/gyouji/2027shinnen.html"
        }
      ]
    }
  }
,

  {
    city: 'sapporo', id: 'spk-chikaho', operator: '札幌駅前通地下廣場', route: '地下通道使用時間',
    from: '2026-12-29', to: '2027-01-05',
    note: { text: 'Chi-Ka-Ho札幌站至大通一般05:45–翌00:30；薄野方向另經Pole Town，通道與商舖入口各自開閉，不保證深夜全程通行。',
      sources: [source('地下廣場營運方','https://www.sapporo-chikamichi.jp/about/')] }
  },

  {
    "city": "sapporo",
    "id": "spk-ny-city-transport",
    "operator": "札幌市交通局・札幌市電",
    "route": "地下鐵・市電年末年始",
    "from": "2026-12-29",
    "to": "2027-01-03",
    "note": {
      "text": "地下鐵12/29–1/3假日時刻；市電12/31–1/3特別時刻（日間約10–12分），不設通宵；暴雪可能臨時停駛。",
      "sources": [
        {
          "label": "市交通局",
          "url": "https://www.city.sapporo.jp/s014/242541.html"
        },
        {
          "label": "市電",
          "url": "https://www.stsp.or.jp/newyear-2027/"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-jr-snow",
    "operator": "JR北海道",
    "route": "冬季計畫停駛及機場",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "note": {
      "text": "一般冬季除雪計畫（12/31–1/2暴風雪另依12/30較新公告）：1/2起札幌23:34千歲、23:38當別、23:59あいの里公園取消；千歲23:59仍排定，學園都市線末班23:08。12/25–26實際暴雪曾停駛，不表示旅行日必然停駛；搭機請查當日JR及機場。",
      "sources": [
        {
          "label": "JR冬季公告",
          "url": "https://www.jrhokkaido.co.jp/CM/Info/press/pdf/20261118_KO_winter.pdf"
        },
        {
          "label": "JR即時",
          "url": "https://www3.jrhokkaido.co.jp/webunkou/area_doo.html"
        },
        {
          "label": "機場公告",
          "url": "https://www.hokkaido-airports.com/ja/new-chitose/info/index_2.html"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-central-bus",
    "operator": "北海道中央巴士",
    "route": "札幌・小樽年末年始",
    "from": "2026-12-29",
    "to": "2027-01-03",
    "note": {
      "text": "12/29–30假日時刻；12/31及1/2–3一般始發站07:00–17:59範圍，1/1 09:00–16:59；個別路線例外，勿當目的地最後到站時間。",
      "sources": [
        {
          "label": "札幌表",
          "url": "https://www.chuo-bus.co.jp/feature/nenmatsu_nenshi_2026/pdf/sapporo.pdf"
        },
        {
          "label": "小樽表",
          "url": "https://www.chuo-bus.co.jp/feature/nenmatsu_nenshi_2026/pdf/otaru.pdf"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-outlet-bus",
    "operator": "北海道中央巴士",
    "route": "北廣島Outlet回程",
    "from": "2026-12-31",
    "to": "2027-01-03",
    "ids": [
      "sapporo-mitsui-outlet"
    ],
    "note": {
      "text": "Outlet→大谷地12/31及1/1–3臨時表最晚18:40，商場開至20:00不代表回程巴士到20時；元旦17:10／17:40／18:40加班。",
      "sources": [
        {
          "label": "中央巴士札幌表",
          "url": "https://www.chuo-bus.co.jp/feature/nenmatsu_nenshi_2026/pdf/sapporo.pdf"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-beer-bus",
    "operator": "北海道中央巴士",
    "route": "啤酒園東61",
    "from": "2027-01-01",
    "to": "2027-01-03",
    "ids": [
      "spk-beer-museum"
    ],
    "note": {
      "text": "啤酒園東61路線1/1–3停駛，另選電車或其他路線；博物館和啤酒園不同。",
      "sources": [
        {
          "label": "中央巴士札幌表",
          "url": "https://www.chuo-bus.co.jp/feature/nenmatsu_nenshi_2026/pdf/sapporo.pdf"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-jozankei-bus",
    "operator": "じょうてつ巴士",
    "route": "定山溪",
    "from": "2026-12-29",
    "to": "2027-01-03",
    "ids": [
      "spk-jozankei-onsen",
      "spk-kokusai-ski"
    ],
    "note": {
      "text": "12/29–30假日時刻；12/31及1/2–3始發06:30–18:30；1/1始發09:00–17:00；預約制Kappa Liner及國際滑雪場線按平常表，仍視天氣。",
      "sources": [
        {
          "label": "年度PDF",
          "url": "https://www.jotetsu.co.jp/bus/news/ash96e000000260a-att/ash96e0000002624.pdf"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-shikotsu-bus",
    "operator": "北海道中央巴士",
    "route": "支笏湖空4返程",
    "from": "2027-01-01",
    "to": "2027-01-01",
    "ids": [
      "spk-shikotsu-onsen"
    ],
    "note": {
      "text": "1/1支笏湖返程最晚15:45，17:45班元旦取消；1/2–3排定17:45，仍須核對當日。",
      "sources": [
        {
          "label": "元旦時刻",
          "url": "https://transfer.navitime.biz/chuo-bus/pc/diagram/TemporaryBusDiagram?course=0005603157&date=2027-01-01&orvCode=00300925&stopNo=1"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-jingu-access",
    "operator": "北海道神宮・札幌市",
    "route": "授與所及交通管制",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "sapporo-hokkaido-jingu",
      "spk-maruyama-zoo"
    ],
    "note": {
      "text": "神宮1/4–5開門06／07時資料不一致，07後較穩妥；授與所1/2–3 06:30、1/4–7 07:00起，與門不同。初詣交通管制覆蓋圓山一帶，先查動物園交通。",
      "sources": [
        {
          "label": "神宮授與所",
          "url": "https://www.hokkaidojingu.or.jp/charm.html"
        },
        {
          "label": "札幌市交通管制",
          "url": "https://www.city.sapporo.jp/zoo/s077/25827.html"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-airport-shopping",
    "operator": "北海道機場・ROYCE",
    "route": "航廈通道及購物",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "spk-cts-terminal",
      "spk-cts-onsen"
    ],
    "note": {
      "text": "3F國內／國際連通通道施工至2027/6末（預定），改用其他樓層。ROYCE一般店08–19、工房08:30–17:30；哆啦A夢樂園2025已結束，不作本次景點；航廈05–23:30並非商舖。",
      "sources": [
        {
          "label": "機場施工公告",
          "url": "https://www.hokkaido-airports.com/en/new-chitose/info/20261109-7624.html"
        },
        {
          "label": "ROYCE",
          "url": "https://www.royce.com/brand/shop/detail/?no=111"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-teine-sun",
    "operator": "札幌手稻",
    "route": "初日出活動取消",
    "from": "2027-01-01",
    "to": "2027-01-01",
    "ids": [
      "spk-teine-ski"
    ],
    "note": {
      "text": "1/1初日出・初滑活動（原Summit Express06:30專票）已確認取消；一般纜車原定09:00，08:00免費豚汁先到200份（仍視天候），非全雪場停駛公告；禁止步行或登山進入滑道。",
      "sources": [
        {
          "label": "手稻公告",
          "url": "https://sapporo-teine.com/snow/news/33015"
        },
        {
          "label": "當日營運",
          "url": "https://sapporo-teine.com/snow/gelande-report"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-otaru-market",
    "operator": "小樽觀光協會",
    "route": "三角市場商戶差異",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "spk-sankaku-market"
    ],
    "note": {
      "text": "較新觀光協會年度表1/1休，市政府一般介紹全年無休；勿依賴元旦市場，向個別店確認。",
      "sources": [
        {
          "label": "觀光協會年度PDF",
          "url": "https://otaru.gr.jp/wp-content/uploads/2026/12/e4be018eb5ba2e501d0bddbf60c6dffa-1.pdf"
        },
        {
          "label": "市政府概覽",
          "url": "https://www.city.otaru.lg.jp/docs/2020112100502/"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-mitsukoshi-marui",
    "operator": "三越・丸井今井",
    "route": "年末各館時段",
    "from": "2026-12-30",
    "to": "2027-01-02",
    "ids": [
      "sapporo-mitsukoshi"
    ],
    "note": {
      "text": "12/31三越10–17、丸井今井10:30–17；兩店B1/B2 09–18，1/1休，1/2 10–18（丸井餐廳11–18）。",
      "sources": [
        {
          "label": "三越",
          "url": "https://www.mitsukoshi.mistore.jp/sapporo/news/news_detail0411.html"
        },
        {
          "label": "丸井今井",
          "url": "https://www.maruiimai.mistore.jp/sapporo/news_list/news_detail0311.html"
        }
      ]
    }
  },
  {
    "city": "sapporo",
    "id": "spk-aquarium-mall",
    "operator": "AOAO・moyuk",
    "route": "水族館與商場",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "spk-moyuk-aoao"
    ],
    "note": {
      "text": "水族館12/31至16、末入14:30，1/1休；商場租戶各自，不等同水族館。",
      "sources": [
        {
          "label": "水族館",
          "url": "https://aoao-sapporo.blue/"
        },
        {
          "label": "商場",
          "url": "https://moyuk.jp/facility/open"
        }
      ]
    }
  }
,


  {
    "city": "osaka",
    "id": "osa-nye-selected-lines",
    "operator": "JR西日本・京阪・近鐵",
    "route": "指定跨年鐵道",
    "from": "2026-12-31",
    "to": "2027-01-01",
    "note": {
      "text": "Osaka Metro、New Tram及南海不設通宵；JR大阪環狀線約00–03，夢咲線櫻島–西九條約23:30–03加開。京阪與近鐵僅指定區間通宵，勿推定JR奈良線全夜開車；先查目的站返程。",
      "sources": [
        {
          "label": "JR西日本",
          "url": "https://www.westjr.co.jp/press/article/2026/10/30/items/261030_00_press_omisoka_rinji.pdf"
        },
        {
          "label": "大阪地鐵",
          "url": "https://subway.osakametro.co.jp/guide/relief_service/2026_2027_nenmatsunenshi_dia.php"
        },
        {
          "label": "京阪",
          "url": "https://www.keihan.co.jp/traffic/news/2026/detail/geishun.html"
        },
        {
          "label": "近鐵",
          "url": "https://www.kintetsu.co.jp/railway/Dia/dia_etsunen_20261130.html"
        }
      ]
    }
  },
  {
    "city": "osaka",
    "id": "osa-fushimi-parking",
    "operator": "伏見稻荷大社",
    "route": "初詣交通・授與所",
    "from": "2026-12-30",
    "to": "2027-01-05",
    "ids": [
      "osa-kyoto-fushimi-inari"
    ],
    "note": {
      "text": "伏見稻荷境內停車場12/30–1/6關閉；12/31至1/1 02:00無攤販，其後至1/5。授與所、祈禱、御朱印不同時間，勿當24小時。",
      "sources": [
        {
          "label": "伏見稻荷年度公告",
          "url": "https://inari.jp/"
        }
      ]
    }
  },
  {
    "city": "osaka",
    "id": "osa-kasuga-traffic",
    "operator": "春日大社",
    "route": "初詣交通・特別參拜",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "osa-nara-kasuga"
    ],
    "note": {
      "text": "12/31 22:00–1/1 17:00及1/2–3 09:00–17:00交通管制；1/1–11僅紙本御朱印、五大龍神及水谷九社巡遊受付休；回廊特別參拜至1/7暫停。",
      "sources": [
        {
          "label": "春日大社12/26公告",
          "url": "https://www.kasugataisha.or.jp/news/2026/17110/"
        },
        {
          "label": "交通管制",
          "url": "https://www.kasugataisha.or.jp/news/2026/9854/"
        },
        {
          "label": "奈良縣元旦00初詣",
          "url": "https://yamatoji.nara-kankou.or.jp/01shaji/01jinja/01north_area/kasugataisha/event/z03r30hn2h/"
        }
      ]
    }
  },
  {
    "city": "osaka",
    "id": "osa-parks-qs",
    "operator": "難波 Parks・阿倍野 Q’s Mall",
    "route": "兩館不同年末年始時段",
    "from": "2026-12-31",
    "to": "2027-01-02",
    "ids": [
      "osaka-namba-parks"
    ],
    "note": {
      "text": "12/31 Parks休（影城例外），Q’s Mall至20:00；1/1兩館商場休，1/2 Parks物販10–21、餐飲11–22；Qs各店見官網。",
      "sources": [
        {
          "label": "Parks官方",
          "url": "https://nambaparks.com/new/493"
        },
        {
          "label": "Q’s Mall官方",
          "url": "https://qs-mall.jp/abeno/information/detail/157"
        }
      ]
    }
  },
  {
    "city": "osaka",
    "id": "osa-expo-nifrel",
    "operator": "EXPOCITY・NIFREL",
    "route": "商場與活生生博物館",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "osa-expocity-nifrel"
    ],
    "note": {
      "text": "兩館時間不同，NIFREL最後入館早1小時；商場12/31至18、1/1至19，NIFREL兩日10–18。",
      "sources": [
        {
          "label": "EXPOCITY年末年始",
          "url": "https://mitsui-shopping-park.com/lalaport/expocity/info/3690880.html"
        },
        {
          "label": "NIFREL官方日曆",
          "url": "https://www.nifrel.jp/guide/open.html"
        }
      ]
    }
  },
  {
    "city": "osaka",
    "id": "osa-kizu-calendar",
    "operator": "大阪木津卸賣市場",
    "route": "年末年始休市",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "osa-kizu-market"
    ],
    "note": {
      "text": "批發市場12/29–31營業、1/1–4休市、1/5首市；相鄰餐廳、超市及溫泉獨立。",
      "sources": [
        {
          "label": "2026市場日曆",
          "url": "https://kizu-ichiba.com/wp/wp-content/themes/theme-kizu/img/calendar/kizu-ichiba-2026.pdf"
        },
        {
          "label": "2027市場日曆",
          "url": "https://kizu-ichiba.com/wp/wp-content/themes/theme-kizu/img/calendar/kizu-ichiba-2027.pdf"
        }
      ]
    }
  },
  {
    "city": "osaka",
    "id": "osa-yodobashi-links",
    "operator": "Yodobashi・LINKS UMEDA",
    "route": "相機店和商場",
    "from": "2026-12-29",
    "to": "2027-01-05",
    "ids": [
      "osa-yodobashi-umeda"
    ],
    "note": {
      "text": "Yodobashi相機12/31 09:30–21、元旦08–21、1/2–3 09:30–21；LINKS各商店另查，不代表全商場。",
      "sources": [
        {
          "label": "Yodobashi年度表",
          "url": "https://www.yodobashi.com/ec/support/news/2612040033654/index.html"
        },
        {
          "label": "LINKS官方",
          "url": "https://links-umeda.jp/"
        }
      ]
    }
  },
  {
    "city": "osaka",
    "id": "osa-usj-night",
    "operator": "USJ",
    "route": "跨年專票・設施維護",
    "from": "2026-12-31",
    "to": "2027-01-01",
    "ids": [
      "osaka-usj"
    ],
    "note": {
      "text": "12/31 17–19園區清場，19起跨年專票；1/1一般票02起，Super Nintendo World 02–06:30保養關閉，實際營運另查。",
      "sources": [
        {
          "label": "USJ當日行程",
          "url": "https://www.usj.co.jp/web/zh/tw/events/countdown-2027/no-limit-countdown-2027/schedule"
        }
      ]
    }
  }
,

  { city: 'tokyo', id: 'tyo-sky-shorten', operator: 'SHIBUYA SKY', route: '展望台縮時', from: '2027-01-02', to: '2027-01-03', ids: ['tokyo-shibuya-sky'], note: {
    text: '1/2–3 SHIBUYA SKY官網宣布縮時，東急票商列10:00–11:20不可入；請以實際預約票面時刻與官網為準。',
    sources: [source('SHIBUYA SKY票務','https://www.shibuya-scramble-square.com/sky/ticket/'), source('東急交通票券','https://www.q-skip.tokyu.co.jp/tickets/73')],
  }},
  { city: 'tokyo', id: 'tyo-takashimaya-branch', operator: '高島屋', route: '新宿／日本橋分店', from: '2027-01-03', to: '2027-01-03', ids: ['tokyo-takashimaya-shinjuku'], note: {
    text: '1/3新宿高島屋09:30–18:30；日本橋本館10:00–19:00、南館10:30–19:00。兩個分店切勿混淆。',
    sources: [source('新宿高島屋','https://www.takashimaya.co.jp/shinjuku/info/2_1_20261030132741/'), source('日本橋高島屋','https://www.takashimaya.co.jp/nihombashi/departmentstore/businesshours/')],
  }},
  { city: 'tokyo', id: 'tyo-borderless-market', operator: '麻布台之丘・teamLab Borderless', route: '商場與展覽分開', from: '2027-01-01', to: '2027-01-03', ids: ['tyo-azabudai-hills'], note: {
    text: 'Market 1/1–3休館，但teamLab Borderless每日08:30–21:00，需指定時間預約；其他商店餐廳另計。',
    sources: [source('麻布台年末年始官告','https://www.azabudai-hills.com/topics/202612/topic_0003.html?page=1&pagemax=30'), source('teamLab Borderless','https://www.teamlab.art/zh-hant/e/tokyo/')],
  }},
  { city: 'tokyo', id: 'tyo-shibuya-countdown', operator: '澀谷區・警視廳', route: '跨年倒數及站前交通', from: '2026-12-31', to: '2027-01-01', note: {
    text: '澀谷跨年倒數活動取消；忠犬八公像預定12/31 06:00–1/1 01:00圍封，部分路段約21:00起交通管制，禁止公共場所飲酒時段18:00–05:00。不要為倒數擠入站前。',
    sources: [source('澀谷區跨年公告', 'https://www.city.shibuya.tokyo.jp/kusei/hodo/hodo-2026/hodo_20261210.html'), source('警視廳道路管制', 'https://www.keishicho.metro.tokyo.lg.jp/about_mpd/shokai/ichiran/kankatsu/shibuya/about_ps/Shibuya_Station.html'), source('澀谷區交通及飲酒提示','https://www.city.shibuya.tokyo.jp/contents/koho-news/1626/20261215_special_mini.html')],
  }},
  { city: 'tokyo', id: 'tyo-airport-holiday', operator: '京急・東京Monorail・京成', route: '羽田／成田機場往返', from: '2026-12-30', to: '2027-01-03', note: {
    text: '京急及東京Monorail 12/30–1/3採休日班表，部分路段末班或機場快速增班；京成跨年夜只在京成上野–京成成田及押上–京成金町指定區間通宵，不等於成田機場／Skyliner通宵。機場深夜抵達先核對所乘車站、末班及替代交通。',
    sources: [source('京急假期公告','https://www.keikyu.co.jp/company/news/2026/20261130HP_26122RK.html'), source('東京Monorail班表','https://www.tokyo-monorail.co.jp/news/pdf/press_20261209.pdf'), source('京成營運方發布','https://prtimes.com/main/html/rd/p/000000109.000164008.html')],
  }},
  { city: 'tokyo', id: 'tyo-keio-overnight', operator: '京王電鐵・JR東日本', route: '指定跨年夜鐵道', from: '2026-12-31', to: '2027-01-01', note: {
    text: '京王線新宿–高尾山口跨年通宵，另有4班迎春號指定席；JR東日本僅6條指定路線加班，不是全網。Tokyo Metro及都營地鐵不通宵。',
    sources: [source('京王公告','https://www.keio.co.jp/news/update/news_release/news_release2026/pdf/nr20261210_syuuyaunntenn.pdf'), source('JR東日本官方公告','https://media.jreast.co.jp/articles/5331')],
  }},
  { city: 'tokyo', id: 'tyo-gotemba-holiday', operator: '御殿場 Premium Outlets', route: '接駁巴士・餐廳', from: '2026-12-31', to: '2027-01-03', ids: ['tokyo-gotemba-outlets'], note: {
    text: '1/2–3御殿場站接駁巴士08:30起；12/31–1/3炭燒餐廳さわやか停店頭發號，只接受手機取號，節日交通繁忙。',
    sources: [source('御殿場官告','https://www.premiumoutlets.co.jp/gotemba/information/info17721.html')],
  }},
  { city: 'tokyo', id: 'tyo-kisarazu-entrance', operator: '三井Outlet Park木更津', route: '開門／店舖時間', from: '2027-01-01', to: '2027-01-03', ids: ['tyo-mitsui-outlet-kisarazu'], note: {
    text: '木更津Outlet元旦場區07:30開門、1/2–3 08:30開門，物販店1/1–3 09:00–20:00；場區開門不等於開始營業。',
    sources: [source('木更津營業表','https://mitsui-shopping-park.com/mop/kisarazu/hour/')],
  }},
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
    text: '福岡城天守台展望台12/29重開；當日1–4號停車場約13:00前停用（或因檢查延長），上午多用途／無障礙洗手間不開放，鴻臚館跡展示館裝修至2027年3月下旬休館。夜展另計。',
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
    text: '12/31夜至1/1凌晨有跨年渡輪（1/1 00:10等），不是每晚通宵。JR廣島往宮島口加班01:00、02:00、03:00、04:00；宮島口返廣島01:18、02:18、03:18、04:18。原班表1/1晚宮島回程末班22:14，宮島口去程末班22:42；1/1確認原定增班取消，改訂班表另見新公告，天候仍可能影響，勿依賴原班表；嚴島神社12/31 17:00閉門，18:00祭典不等於夜間開門，1/1 00:00重開。',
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
