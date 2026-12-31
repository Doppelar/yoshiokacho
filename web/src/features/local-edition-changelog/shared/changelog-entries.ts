import { routes } from "@/lib/routes";

export type LocalEditionChangelogEntry = {
  /** YYYY-MM-DD（JST） */
  date: string;
  title: string;
  href?: string;
};

/**
 * みらい議会地方版（連載）の更新履歴。新しい順に並べる。
 * 自治体の追加・公開などがあったら先頭に追記する。
 */
export const LOCAL_EDITION_CHANGELOG: readonly LocalEditionChangelogEntry[] = [
  {
    date: "2026-12-31",
    title: "みらい議会＠藤沢市（神奈川県）を追加しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-31",
    title: "みらい議会＠矢板市（栃木県）を追加しました",
    href: routes.tochigiMap(),
  },
  {
    date: "2026-12-30",
    title: "みらい議会＠城里町（茨城県）を追加しました",
    href: routes.ibarakiMap(),
  },
  {
    date: "2026-12-30",
    title:
      "みらい議会＠吉岡町に、議員ごとの質問回数と質問内容のページを追加しました",
    href: routes.yoshiokaQuestionCounts(),
  },
  {
    date: "2026-12-29",
    title:
      "岐阜県東白川村は、村の公式サイトがセキュリティ調査のため一時停止中のため、掲載を一時取りやめました",
    href: routes.gifuMap(),
  },
  {
    date: "2026-12-29",
    title:
      "議会の資料の無断引用を禁止している16自治体（郡山市・棚倉町・鹿嶋市・宇都宮市・栃木市・益子町・富士見町・大垣市・岐阜県池田町・精華町・久御山町・兵庫県太子町・鳥取県南部町・唐津市・山鹿市・中種子町）は二次利用の確認中とし、確認が取れるまで掲載を控えて掲載率の分母からも外しました",
  },
  {
    date: "2026-12-29",
    title:
      "議会の資料の利用に事前の相談・許可が必要な中山町・飯島町・長泉町を二次利用の確認中とし、確認が取れるまで掲載を控えます",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-28",
    title:
      "岐阜県の本巣市・瑞穂市・山県市・可児市・土岐市・美濃加茂市・恵那市・羽島市・瑞浪市・郡上市・海津市・岐南町・笠松町・養老町・垂井町・関ケ原町・神戸町・輪之内町・安八町・揖斐川町・大野町・池田町・北方町・坂祝町・富加町・川辺町・七宗町・八百津町・白川町・御嵩町・東白川村・白川村を追加し、飛騨市・各務原市・下呂市を新しいサイトに切り替えました（これまでのMUSE版も別サイトとして掲載）",
    href: routes.gifuMap(),
  },
  {
    date: "2026-12-28",
    title:
      "栃木県の那須町・上三川町を追加し、宇都宮市を新しいサイトに切り替えました（これまでのMUSE版も別サイトとして掲載）",
    href: routes.tochigiMap(),
  },
  {
    date: "2026-12-28",
    title: "北海道札幌市に別サイトを追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-12-25",
    title:
      "奈良県の三郷町・斑鳩町・安堵町・川西町・三宅町・田原本町・高取町・上牧町・広陵町・河合町・吉野町・大淀町・下市町・山添村・曽爾村・御杖村・明日香村・黒滝村・天川村・野迫川村・十津川村・下北山村・上北山村・川上村・東吉野村を新しいサイトに切り替えました（これまでのMUSE版も別サイトとして掲載）",
    href: routes.naraMap(),
  },
  {
    date: "2026-12-25",
    title:
      "奈良県の大和高田市・大和郡山市・天理市・橿原市・桜井市・五條市・御所市・香芝市・葛城市・宇陀市・平群町を新しいサイトに切り替えました（これまでのMUSE版も別サイトとして掲載）",
    href: routes.naraMap(),
  },
  {
    date: "2026-12-25",
    title: "福岡県北九州市を追加しました",
    href: routes.fukuokaMap(),
  },
  {
    date: "2026-12-25",
    title: "千葉県松戸市を追加しました",
    href: routes.chibaMap(),
  },
  {
    date: "2026-12-25",
    title:
      "静岡県の三島市・御殿場市・袋井市・下田市・裾野市・湖西市・伊豆市・御前崎市・菊川市・伊豆の国市・牧之原市・東伊豆町・河津町・南伊豆町・松崎町・西伊豆町・函南町・清水町・長泉町・小山町・吉田町・川根本町・森町を追加し、静岡県の全35市町がそろいました（沼津市は新しいサイトに切り替え、これまでのサイトも別サイトとして掲載）",
    href: routes.shizuokaMap(),
  },
  {
    date: "2026-12-25",
    title: "山形県中山町を追加しました",
    href: routes.yamagataMap(),
  },
  {
    date: "2026-12-24",
    title:
      "静岡県の静岡市・浜松市・熱海市・富士宮市・伊東市・島田市・富士市・磐田市・焼津市・掛川市・藤枝市を追加しました（浜松市はこれまでのMUSE版も別サイトとして掲載）",
    href: routes.shizuokaMap(),
  },
  {
    date: "2026-12-24",
    title:
      "愛知県の美浜町・武豊町・幸田町・設楽町・東栄町・飛島村・豊根村を追加し、愛知県の全54市町村がそろいました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-24",
    title:
      "愛知県のあま市・長久手市・東郷町・豊山町・大口町・扶桑町・大治町・蟹江町・阿久比町・東浦町・南知多町を追加しました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-24",
    title: "愛知県豊田市を追加しました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-23",
    title:
      "愛知県の知立市・尾張旭市・高浜市・岩倉市・豊明市・日進市・田原市・愛西市・清須市・北名古屋市・弥富市・みよし市を追加しました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-23",
    title:
      "愛知県の安城市・西尾市・蒲郡市・犬山市・常滑市・江南市・小牧市・稲沢市・新城市・東海市・大府市・知多市を追加しました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-22",
    title:
      "神奈川県の鎌倉市・茅ヶ崎市・三浦市を追加し、横須賀市・小田原市のリンクを新しいサイトに差し替えました（MUSE版は別サイトとして併記）",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-22",
    title: "愛知県刈谷市を追加しました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-22",
    title: "愛知県碧南市を追加しました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-22",
    title: "愛知県豊川市・津島市を追加しました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-22",
    title: "愛知県春日井市を追加しました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-22",
    title: "愛知県半田市を追加しました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-22",
    title:
      "宮城県の丸森町・山元町・亘理町・大衡村・大河原町・村田町・柴田町・松島町・美里町・涌谷町・加美町・色麻町・七ヶ浜町を追加し、川崎町・大崎市・白石市・岩沼市のリンクを新しいサイトに差し替えました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-22",
    title:
      "愛知県の豊橋市・岡崎市・瀬戸市を追加し、一宮市のリンクを新しいサイトに差し替えました（MUSE版は別サイトとして併記）",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-21",
    title: "宮城県栗原市・蔵王町・七ヶ宿町を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-21",
    title: "長崎県の市町村地図を新設し、平戸市を追加しました",
    href: routes.nagasakiMap(),
  },
  {
    date: "2026-12-21",
    title: "宮城県角田市を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-21",
    title: "兵庫県高砂市を追加しました",
    href: routes.hyogoMap(),
  },
  {
    date: "2026-12-21",
    title: "宮城県大和町を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-21",
    title: "宮城県大郷町を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-21",
    title: "兵庫県加古川市にMUSE版を別サイトとして併記しました",
    href: routes.hyogoMap(),
  },
  {
    date: "2026-12-21",
    title:
      "宮城県富谷市のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-21",
    title:
      "宮城県利府町のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-21",
    title:
      "宮城県南三陸町のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-21",
    title:
      "宮城県気仙沼市のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-20",
    title: "群馬県大泉町のMUSE版の併記を取りやめました",
    href: routes.gunmaMap(),
  },
  {
    date: "2026-12-20",
    title: "神奈川県の中井町・大井町・松田町・山北町・開成町を追加しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-20",
    title:
      "高知県の南国市・香南市・四万十市など33市町村を追加し、高知県の全34市町村がそろいました",
    href: routes.kochiMap(),
  },
  {
    date: "2026-12-20",
    title: "岐阜県飛騨市・下呂市を追加しました",
    href: routes.gifuMap(),
  },
  {
    date: "2026-12-20",
    title: "愛知県一宮市を追加しました",
    href: routes.aichiMap(),
  },
  {
    date: "2026-12-20",
    title: "宮城県岩沼市を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-20",
    title:
      "宮城県白石市のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-20",
    title: "埼玉県熊谷市・群馬県大泉町のリンクを正式なサイトに差し替えました",
    href: routes.saitamaMap(),
  },
  {
    date: "2026-12-19",
    title:
      "埼玉県熊谷市のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.saitamaMap(),
  },
  {
    date: "2026-12-19",
    title: "群馬県大泉町のリンクを新しいサイトに差し替え、MUSE版を併記しました",
    href: routes.gunmaMap(),
  },
  {
    date: "2026-12-19",
    title:
      "宮城県女川町のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-19",
    title:
      "宮城県東松島市のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-19",
    title:
      "宮城県登米市のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-19",
    title: "高知県の市町村地図を新設し、高知市を追加しました",
    href: routes.kochiMap(),
  },
  {
    date: "2026-12-19",
    title:
      "宮城県石巻市のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-19",
    title: "京都府南丹市を追加しました",
    href: routes.kyotoMap(),
  },
  {
    date: "2026-12-19",
    title:
      "奈良県奈良市・生駒市のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.naraMap(),
  },
  {
    date: "2026-12-18",
    title: "兵庫県姫路市を追加しました",
    href: routes.hyogoMap(),
  },
  {
    date: "2026-12-18",
    title: "福島県福島市・いわき市、山形県鶴岡市を追加しました",
    href: routes.fukushimaMap(),
  },
  {
    date: "2026-12-18",
    title:
      "埼玉県草加市と山形県米沢市のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.saitamaMap(),
  },
  {
    date: "2026-12-16",
    title: "福島県喜多方市を追加しました",
    href: routes.fukushimaMap(),
  },
  {
    date: "2026-12-16",
    title:
      "岐阜県高山市のリンクを新しいサイトに差し替え、MUSE版を別サイトとして併記しました",
    href: routes.gifuMap(),
  },
  {
    date: "2026-12-16",
    title:
      "高崎市の12月定例会（第6回）の議決結果22件（原案可決20件・同意1件・報告1件）を追加しました",
    href: routes.takasakiHome("r8-6"),
  },
  {
    date: "2026-12-15",
    title: "神奈川県の真鶴町・箱根町を地方版に更新しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-15",
    title: "神奈川県の湯河原町・愛川町・清川村を地方版に更新しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-15",
    title: "栃木県さくら市を追加しました",
    href: routes.tochigiMap(),
  },
  {
    date: "2026-12-15",
    title: "神奈川県の南足柄市を追加し、平塚市を地方版に更新しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-15",
    title: "宮城県の南三陸町・利府町を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-15",
    title: "神奈川県の大和市・座間市・綾瀬市・秦野市を地方版に更新しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-15",
    title: "宮城県の富谷市・東松島市を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-14",
    title: "神奈川県横浜市を追加しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-14",
    title: "宮城県白石市を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-14",
    title: "山形県米沢市を追加し、宮城県登米市のリンクを新しい版に更新しました",
    href: routes.yamagataMap(),
  },
  {
    date: "2026-12-14",
    title: "宮城県川崎町を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-14",
    title: "北海道石狩市を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-12-14",
    title: "北海道伊達市を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-12-14",
    title: "大分県別府市のみらい議会地方版を追加しました",
    href: routes.oitaMap(),
  },
  {
    date: "2026-12-14",
    title: "神奈川県伊勢原市・海老名市のみらい議会地方版を追加しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-13",
    title: "千葉県佐倉市を追加しました",
    href: routes.chibaMap(),
  },
  {
    date: "2026-12-13",
    title: "愛媛県松野町を追加し、愛媛県の全20市町がそろいました",
    href: routes.ehimeMap(),
  },
  {
    date: "2026-12-13",
    title: "愛媛県上島町を追加しました",
    href: routes.ehimeMap(),
  },
  {
    date: "2026-12-13",
    title: "愛媛県伊方町を追加しました",
    href: routes.ehimeMap(),
  },
  {
    date: "2026-12-13",
    title: "愛媛県鬼北町を追加しました",
    href: routes.ehimeMap(),
  },
  {
    date: "2026-12-13",
    title: "愛媛県内子町を追加しました",
    href: routes.ehimeMap(),
  },
  {
    date: "2026-12-13",
    title: "愛媛県宇和島市・大洲市・八幡浜市・西予市・愛南町を追加しました",
    href: routes.ehimeMap(),
  },
  {
    date: "2026-12-13",
    title: "愛媛県今治市・新居浜市・西条市・四国中央市を追加しました",
    href: routes.ehimeMap(),
  },
  {
    date: "2026-12-13",
    title: "大分県別府市を追加しました",
    href: routes.oitaMap(),
  },
  {
    date: "2026-12-13",
    title: "大分県大分市のMUSE版を別サイトとして追加しました",
    href: routes.oitaMap(),
  },
  {
    date: "2026-12-13",
    title: "神奈川県厚木市のみらい議会地方版を追加しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-13",
    title: "宮城県大崎市を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-13",
    title: "北海道陸別町を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-12-12",
    title:
      "兵庫県の地図を追加し、加古川市を公開しました（宝塚市も地図から開けます）",
    href: routes.hyogoMap(),
  },
  {
    date: "2026-12-12",
    title: "茨城県の地図を追加し、水戸市を公開しました",
    href: routes.ibarakiMap(),
  },
  {
    date: "2026-12-12",
    title:
      "岐阜県各務原市・和歌山県新宮市・静岡県浜松市・宮城県女川町・北海道えりも町・埼玉県熊谷市・千葉県浦安市を追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-12",
    title:
      "群馬県大泉町のリンクを新しい版に差し替え、高崎市にMUSE版へのリンクを併記しました",
    href: routes.gunmaMap(),
  },
  {
    date: "2026-12-12",
    title:
      "大分県のページに、大分県議会のみらい議会（みらいぎかいっち＠大分県）へのリンクを追加しました",
    href: routes.oitaMap(),
  },
  {
    date: "2026-12-12",
    title: "宮城県名取市を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-12",
    title: "熊本県の地図を追加し、八代市を公開しました",
    href: routes.kumamotoMap(),
  },
  {
    date: "2026-12-12",
    title:
      "沖縄県石垣市のサイトが一時的に見られないため、工事中の表示にしました",
    href: routes.okinawaMap(),
  },
  {
    date: "2026-12-12",
    title:
      "北海道の釧路・根室・十勝の12町（白糠町・羅臼町・標津町・別海町・中標津町・標茶町・弟子屈町・厚岸町・浜中町・浦幌町・釧路町・足寄町）を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-12-12",
    title: "千葉県館山市・神奈川県横須賀市を追加しました",
    href: routes.chibaMap(),
  },
  {
    date: "2026-12-12",
    title: "山梨県の市町村地図を追加し、甲府市を掲載しました",
    href: routes.yamanashiMap(),
  },
  {
    date: "2026-12-11",
    title: "北海道猿払村・西興部村・中札内村・更別村を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-12-11",
    title: "福井県の市町村地図を追加し、福井市を掲載しました",
    href: routes.fukuiMap(),
  },
  {
    date: "2026-12-11",
    title: "北海道泊村・神恵内村・占冠村・音威子府村・初山別村を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-12-11",
    title: "北海道新篠津村・真狩村・留寿都村を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-12-11",
    title: "北海道島牧村を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-12-11",
    title:
      "宮城県多賀城市の案内先を、みらい議会＠多賀城市の専用サイトに変更しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-11",
    title:
      "山形県の市町村地図を追加して山形市を掲載し、福島県郡山市を追加しました",
    href: routes.yamagataMap(),
  },
  {
    date: "2026-12-11",
    title: "奈良県の残り15町村を追加し、奈良県の全市町村が揃いました",
    href: routes.naraMap(),
  },
  {
    date: "2026-12-11",
    title:
      "宮城県仙台市の案内先を、みらい議会＠仙台市の専用サイトに変更しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-12-10",
    title: "千葉県我孫子市を追加しました",
    href: routes.chibaMap(),
  },
  {
    date: "2026-12-10",
    title: "福島県桑折町・国見町・川俣町を追加しました",
    href: routes.fukushimaMap(),
  },
  {
    date: "2026-12-10",
    title: "福島県玉川村・平田村・川内村・葛尾村・飯舘村を追加しました",
    href: routes.fukushimaMap(),
  },
  {
    date: "2026-12-09",
    title: "栃木県芳賀町を追加しました",
    href: routes.tochigiMap(),
  },
  {
    date: "2026-12-09",
    title: "栃木県那珂川町を追加しました",
    href: routes.tochigiMap(),
  },
  {
    date: "2026-12-09",
    title:
      "富山県魚津市・滑川市・黒部市・上市町・立山町・入善町・朝日町を追加し、富山県の全市町村が揃いました",
    href: routes.toyamaMap(),
  },
  {
    date: "2026-12-09",
    title: "福島県中島村・鮫川村を追加しました",
    href: routes.fukushimaMap(),
  },
  {
    date: "2026-12-09",
    title:
      "福島県北塩原村・檜枝岐村・湯川村・昭和村・西郷村・泉崎村を追加しました",
    href: routes.fukushimaMap(),
  },
  {
    date: "2026-12-09",
    title: "京都府八幡市を追加しました",
    href: routes.kyotoMap(),
  },
  {
    date: "2026-12-08",
    title: "福島県大玉村・天栄村を追加しました",
    href: routes.fukushimaMap(),
  },
  {
    date: "2026-12-08",
    title: "富山県高岡市・氷見市・小矢部市・南砺市・射水市を追加しました",
    href: routes.toyamaMap(),
  },
  {
    date: "2026-12-08",
    title: "千葉県千葉市を追加しました",
    href: routes.chibaMap(),
  },
  {
    date: "2026-12-08",
    title: "岩手県山田町・岩泉町・軽米町・洋野町・一戸町を追加しました",
    href: routes.iwateMap(),
  },
  {
    date: "2026-12-08",
    title:
      "高崎市の12月定例会（第6回）を追加し、一般質問27人の質問項目を掲載しました",
    href: routes.takasakiHome("r8-6"),
  },
  {
    date: "2026-12-07",
    title: "和歌山県の市町村地図を追加し、串本町・古座川町を掲載しました",
    href: routes.wakayamaMap(),
  },
  {
    date: "2026-12-07",
    title: "大阪府豊能町、岩手県平泉町・金ケ崎町・住田町・大槌町を追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-07",
    title: "大阪府池田市・箕面市・摂津市、岩手県矢巾町・西和賀町を追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-07",
    title: "神奈川県逗子市・千葉県成田市を追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-07",
    title: "神奈川県川崎市のリンクを新しいサイトに変更しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-07",
    title:
      "大阪府茨木市・高槻市・島本町、岩手県紫波町・岩手町・九戸村・野田村を追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-07",
    title: "掲載自治体数の推移のページを追加しました",
    href: routes.municipalityCoverageHistory(),
  },
  {
    date: "2026-12-07",
    title:
      "埼玉県草加市・京都府長岡京市・宮城県石巻市を追加し、神奈川県川崎市・滋賀県草津市の別サイトを併記しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-07",
    title: "富山県砺波市を追加しました",
    href: routes.toyamaMap(),
  },
  {
    date: "2026-12-07",
    title: "岩手県雫石町・葛巻町・田野畑村・普代村を追加しました",
    href: routes.iwateMap(),
  },
  {
    date: "2026-12-06",
    title:
      "奈良県安堵町・川西町・三宅町・上牧町・河合町・大淀町、神奈川県湯河原町を追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-06",
    title: "奈良県御所市・平群町・三郷町を追加しました",
    href: routes.naraMap(),
  },
  {
    date: "2026-12-06",
    title: "奈良県五條市・宇陀市・王寺町を追加しました",
    href: routes.naraMap(),
  },
  {
    date: "2026-12-06",
    title:
      "神奈川県箱根町・真鶴町、千葉県木更津市・鴨川市、奈良県大和高田市・桜井市・葛城市・斑鳩町・田原本町・広陵町を追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-06",
    title: "神奈川県愛川町を追加しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-12-06",
    title: "岐阜県の市町村地図を追加し、高山市を掲載しました",
    href: routes.gifuMap(),
  },
  {
    date: "2026-12-06",
    title:
      "神奈川県平塚市・秦野市・厚木市・大和市・海老名市・座間市・綾瀬市・清川村、奈良県大和郡山市・天理市・橿原市・香芝市、北海道砂川市・富良野市・北広島市、大阪府大阪市・豊中市・吹田市を追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-06",
    title: "岩手県の市町村地図を追加し、大船渡市を掲載しました",
    href: routes.iwateMap(),
  },
  {
    date: "2026-12-06",
    title:
      "宮城県登米市・気仙沼市、奈良県奈良市・生駒市、千葉県富津市、神奈川県伊勢原市を追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-12-06",
    title: "群馬県吉岡町に、MUSEで作成された版へのリンクを併記しました",
    href: routes.gunmaMap(),
  },
  {
    date: "2026-12-05",
    title: "北海道札幌市を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-12-03",
    title:
      "みらい議会＠太田市に、議員ごとの質問回数と質問内容のページを追加しました",
    href: routes.otaQuestionCounts(),
  },
  {
    date: "2026-12-02",
    title:
      "みらい議会＠高崎市に、議員ごとの質問回数と質問内容のページを追加しました",
    href: routes.takasakiQuestionCounts(),
  },
  {
    date: "2026-12-02",
    title: "愛媛県伊予市・松前町・久万高原町を追加しました",
    href: routes.ehimeMap(),
  },
  {
    date: "2026-12-01",
    title:
      "愛媛県砥部町を追加し、中国地方（鳥取・島根・岡山・広島・山口）の全市町村が揃いました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-30",
    title: "北海道鶴居村を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-11-29",
    title: "愛媛県東温市を追加しました",
    href: routes.ehimeMap(),
  },
  {
    date: "2026-11-29",
    title:
      "北海道の三笠市・根室市・深川市・滝川市・千歳市・名寄市・士別市・紋別市・登別市・江別市・美唄市・稚内市・苫小牧市・留萌市を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-11-29",
    title: "北海道網走市を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-11-29",
    title: "北海道夕張市・岩見沢市を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-11-29",
    title: "北海道旭川市・釧路市を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-11-29",
    title: "宮城県塩竈市を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-11-29",
    title: "富山県舟橋村を追加しました",
    href: routes.toyamaMap(),
  },
  {
    date: "2026-11-29",
    title: "富山県の市町村地図を追加し、富山市を掲載しました",
    href: routes.toyamaMap(),
  },
  {
    date: "2026-11-29",
    title: "神奈川県小田原市を追加しました",
    href: routes.kanagawaMap(),
  },
  {
    date: "2026-11-28",
    title: "北海道函館市を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-11-28",
    title: "北海道赤平市・愛別町を追加しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-11-28",
    title: "宮城県多賀城市を追加しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-11-28",
    title:
      "北海道の市町村地図を追加し、室蘭市・帯広市・北見市・赤井川村を掲載しました",
    href: routes.hokkaidoMap(),
  },
  {
    date: "2026-11-26",
    title: "宮城県の市町村地図を追加し、仙台市を掲載しました",
    href: routes.miyagiMap(),
  },
  {
    date: "2026-11-26",
    title: "福島県会津坂下町を追加しました",
    href: routes.fukushimaMap(),
  },
  {
    date: "2026-11-24",
    title:
      "太田市の令和4年5月以降23会期で、賛否が分かれた議案144件に議員ごとの賛成・反対を載せました",
    href: routes.otaHome(),
  },
  {
    date: "2026-11-24",
    title:
      "太田市の令和3年12月から令和6年12月までの16会期・462件の議決結果を追加しました",
    href: routes.otaHome(),
  },
  {
    date: "2026-11-24",
    title:
      "高崎市の令和2年3月から令和5年3月までの16会期の議決結果を追加し、賛否が分かれた議案36件に議員ごとの賛成・反対とその理由を載せました",
    href: routes.takasakiHome("r5-1"),
  },
  {
    date: "2026-11-24",
    title: "広島県呉市を追加しました",
    href: routes.hiroshimaMap(),
  },
  {
    date: "2026-11-24",
    title: "福島県会津若松市を追加しました",
    href: routes.fukushimaMap(),
  },
  {
    date: "2026-11-24",
    title: "福島県の市町村地図を追加し、西会津町を掲載しました",
    href: routes.fukushimaMap(),
  },
  {
    date: "2026-11-24",
    title:
      "高崎市の今の議員の任期（令和5年4月の選挙後）にあわせ、令和5年5月から令和6年12月までの9会期の議決結果を追加し、賛否が分かれた議案20件に議員ごとの賛成・反対とその理由を載せました",
    href: routes.takasakiHome("r6-5"),
  },
  {
    date: "2026-11-24",
    title:
      "高崎市の賛否が分かれた議案18件に、議員ごとの賛成・反対と、討論で述べられた賛成・反対の理由を載せました",
    href: routes.takasakiHome(),
  },
  {
    date: "2026-11-24",
    title:
      "高崎市の各会期の先頭に、議案の件数と可決・全会一致・賛否が分かれた件数の総まとめを載せ、賛否が分かれた議案を上に並べました",
    href: routes.takasakiHome(),
  },
  {
    date: "2026-11-24",
    title:
      "高崎市の令和7年の全5会期に、議案179件の解説と総括質疑・一般質問の要旨を掲載しました",
    href: routes.takasakiHome("r7-5"),
  },
  {
    date: "2026-11-23",
    title:
      "高崎市の令和8年第5回定例会（9月）の全31議案に、内容と議論の解説を掲載しました",
    href: routes.takasakiHome("r8-5"),
  },
  {
    date: "2026-11-23",
    title:
      "高崎市の令和8年第5回定例会（9月）の総括質疑・一般質問の要旨を掲載しました",
    href: routes.takasakiHome("r8-5"),
  },
  {
    date: "2026-11-23",
    title: "千葉県いすみ市を追加しました",
    href: routes.chibaMap(),
  },
  {
    date: "2026-11-21",
    title: "広島県江田島市を追加しました",
    href: routes.hiroshimaMap(),
  },
  {
    date: "2026-11-20",
    title: "愛媛県松山市・広島県福山市のリンク先を新しいページに差し替えました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-20",
    title: "京都府京都市のリンク先を新しいページに差し替えました",
    href: routes.kyotoMap(),
  },
  {
    date: "2026-11-19",
    title: "栃木県日光市を追加しました",
    href: routes.tochigiMap(),
  },
  {
    date: "2026-11-19",
    title: "栃木県栃木市を追加しました",
    href: routes.tochigiMap(),
  },
  {
    date: "2026-11-18",
    title: "ラッパのマークを外し、MUSEの表示に説明を統一しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-18",
    title:
      "暫定版の作成者は有志であり、掲載内容を保証できないことを明記しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-18",
    title:
      "掲載情報と共有範囲の注意書き、検索除外設定、MUSEマークを追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-17",
    title: "全国地図の共有プレビューを「みらい議会 地方版」に変更しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-17",
    title: "栃木県下野市を追加しました",
    href: routes.tochigiMap(),
  },
  {
    date: "2026-11-17",
    title: "石川県の市町地図と能美市・かほく市を追加しました",
    href: routes.ishikawaMap(),
  },
  {
    date: "2026-11-17",
    title:
      "長野県の小布施町・高山村・山ノ内町・木島平村・野沢温泉村を追加しました",
    href: routes.naganoMap(),
  },
  {
    date: "2026-11-17",
    title: "埼玉県八潮市を追加しました",
    href: routes.saitamaMap(),
  },
  {
    date: "2026-11-17",
    title: "東京都品川区を追加しました",
    href: routes.tokyoMap(),
  },
  {
    date: "2026-11-16",
    title: "広島県広島市を追加しました",
    href: routes.hiroshimaMap(),
  },
  {
    date: "2026-11-16",
    title: "京都府の市町村地図と京都市（暫定公開）を追加しました",
    href: routes.kyotoMap(),
  },
  {
    date: "2026-11-16",
    title: "青森県の21市町を追加しました（十和田市・むつ市・七戸町など）",
    href: routes.aomoriMap(),
  },
  {
    date: "2026-11-16",
    title:
      "暫定公開（運営者募集中）のページにマークを付け、全国版のサイト名を「みらい議会 全国版」にしました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-16",
    title:
      "群馬・埼玉・千葉・神奈川・静岡・愛知・滋賀・奈良・広島・福岡・大分・沖縄の地図を見やすい市町村境界図に変更しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-16",
    title: "東京都の地図を見やすい区市町村境界図と23区の拡大図に変更しました",
    href: routes.tokyoMap(),
  },
  {
    date: "2026-11-15",
    title: "青森市・弘前市・八戸市・黒石市・五所川原市を追加しました",
    href: routes.aomoriMap(),
  },
  {
    date: "2026-11-15",
    title: "群馬県神流町を追加しました",
    href: routes.gunmaMap(),
  },
  {
    date: "2026-11-15",
    title:
      "リンク集と照合し、新宿区・世田谷区・墨田区・相模原市・枚方市・桑名市・唐津市を追加しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-15",
    title: "愛媛県の市町村地図と松山市を追加しました",
    href: routes.ehimeMap(),
  },
  {
    date: "2026-11-15",
    title: "広島県福山市を追加しました",
    href: routes.hiroshimaMap(),
  },
  {
    date: "2026-11-15",
    title: "東京都立川市を追加しました",
    href: routes.tokyoMap(),
  },
  {
    date: "2026-11-15",
    title: "栃木県鹿沼市を追加しました",
    href: routes.tochigiMap(),
  },
  {
    date: "2026-11-15",
    title: "山口県・鳥取県・島根県・岡山県の公開URLを修正しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-15",
    title: "全国地図の先頭に自治体掲載数と全国での掲載率を表示しました",
    href: routes.japanMap(),
  },
  {
    date: "2026-11-15",
    title: "青森県の市町村地図と三戸町を追加しました",
    href: routes.aomoriMap(),
  },
  {
    date: "2026-11-15",
    title: "長野県の33町村リンクを追加しました",
    href: routes.naganoMap(),
  },
  {
    date: "2026-11-15",
    title: "栃木県の市町村地図と宇都宮市・益子町を追加しました",
    href: routes.tochigiMap(),
  },
  {
    date: "2026-11-15",
    title: "岡山県の全27市町村リンクを公開しました",
    href: routes.okayamaMap(),
  },
  {
    date: "2026-11-15",
    title: "山口県の市町村地図と全19市町村を追加しました",
    href: routes.yamaguchiMap(),
  },
  {
    date: "2026-11-15",
    title: "鳥取県の市町村地図と全19市町村を追加しました",
    href: routes.tottoriMap(),
  },
  {
    date: "2026-11-15",
    title: "島根県の市町村地図と全19市町村を追加しました",
    href: routes.shimaneMap(),
  },
  {
    date: "2026-11-15",
    title: "吉岡町の2025・2026年の議案データを追加しました",
    href: routes.billsList(),
  },
  {
    date: "2026-11-15",
    title: "高崎市の2025・2026年の全10会期の議案・議決結果を掲載しました",
    href: routes.takasakiHome(),
  },
  {
    date: "2026-11-15",
    title: "太田市の2025・2026年の9会議の議案・議決結果を掲載しました",
    href: routes.otaHome(),
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠喬木村（長野県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-takagi-mura-dxe6oxmxtxexexsvxb/P5aWpRkliRhpo1FJMDpPJfGBfh_IKsW4q3sk5I02RhI",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠天龍村（長野県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-tenryu-mura-hc6oxmxnxn0xvbxb/wZ_cjrn3T7F_j5QJPJAO905w2dIby50djaoYZ4szW_g",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠泰阜村（長野県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-yasuoka-mura-xoxj6oxmxnxnexul2/F1HOR6jPU8UYtHJDSLnu6cw20p0F-Aom6ntErqpSJAc",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠中之条町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-nakanojo-machi-lq6oxmisgxgzd/c5_rZrHZhHjMh5ndrTSZhg3SU8cpAoVjo2RuHJhAM6I",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠長野原町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-naganohara-machi-axx6oxmixwgxrxo8/YCeECnjfRj2ov5Q7rwnDHbi6rnek8ngsjdwct6VKPYs",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠嬬恋村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-tsumagoi-mura-sq6oxmixwxixq70/e_C6qE6vM3Nk7JQrvCwaTc7-rgHyebWQRXZq81FZ6D8",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠草津町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-kusatsu-machi-xlxe6oxmixtxn18l/qzCev56-V92VjvRIhb578fWPiOtoi7784u8sanafdsg",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠高山村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-takayama-mura-xgxe6oxmixxaxopxs/QSha2mH-pwFrws05gRFnm_DhGL0o_5jqJuzpvraZGFU",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠東吾妻町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-higashiagatsuma-machi-exx6oxmixtz1xyxu/iQwgIjk73TpTH2lDf32exvhi2YbbEl65Ww4jOpAzEck",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠片品村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-katashina-mura-pq6oxmixyxkxitxv/PVfGe6kd6qS0-RYFLyIRA6zdgWD63CvEpIzu0flwjaw",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠川場村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-kawaba-mura-zq6oxmixrx07xuxr/Mwm900G_7k6CvRafLNVubPZDwsTvNCVZ8qiwPtqfIC4",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠昭和村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-showa-mura-ixx6oxmixqxrc9xg/GpXukd6Q36aV5ojxJBQmysTyriPOEHT7cMaQwThDHgA",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠みなかみ町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-minakami-machi-oxx6oxmjlx0j9xm/78yk8ekZc3N_FKbBIbB_Yc9cjNKrI6JRe3rR_V5a3M4",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠大泉町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-oizumi-machi-zp6oxmjot9xpz/J-1FOvVXMtWAeYuU4UQ4kTCCBfkYCl6dCtK8dLMFRE4",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠邑楽町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-ora-machi-rxx6oxmjjxxqxmxr/CVBsGdMgafUYIV3VL22z3LOZh1jmGBb4fpb0oPlHAYM",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠千代田町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-chiyoda-machi-xwxe6oxmjlxzkxqxu/t-7f9DyOgWJgJeZompcJtpKRA-KQPi4spet2DvPuLt4",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠明和町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-meiwa-machi-txx6oxmjixbvxsf/8pbi5F8TZehiPnTkbv0Ezqo4fT3Td2-nWPAAhJKLzQo",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠板倉町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-itakura-machi-kxx6oxmjoxh8x00/lCDNm3OjQUzV50RZhSSVTqmBvGgR-iOO3G3kpshIS9I",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠長野市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-nagano-shi-xip6oxmjinwxixo/S_ZGgztqfYyESl9_igQqxItDVfWkdKESaJZ_4Yx_UKo",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠松本市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-matsumoto-shi-sxx6oxmjjhtky/ouWE6QrgmwGG_wTzFON0acC-8OlSUaq3mHR-nTFrHaA",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠上田市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-ueda-shi-xcp6oxmjxvxd9cxa/2MqZiuoNHNN17782mK91N5Ak0Y23XqN0Wn9Qa0ywbyE",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠岡谷市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-okaya-shi-xoxd6oxmjxxr2q4/YBM05Hff1kXTubUEJdtVUc8GdgvTScVUeOlEIxHjtMI",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠飯田市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-iida-shi-xnxd6oxmjxy6x0xsn/q4PEJFqQMxK4kA8RzKaK5DSN8n35eowuhPKPHezOiqc",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠諏訪市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-suwa-shi-kxw6oxmjxvbaxtxi/KpzXmryIqp2E-yRHs16KEtPEePws1bDWv6uJyvQIlxo",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠須坂市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-suzaka-shi-xrxd6oxmjxvpa39/WFpyYLxtXZiYvPvHkn_XcdEn5mCRs3SPctkwcFuhb40",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠伊那市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-ina-shi-xuxd6oxmjxtnhxge/Tg3Lrxl2s0qg63gtlLLYAfvLw7oxgyqMihbgCe93lk8",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠駒ヶ根市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-komagane-shi-nxw6oxmjxt9iwxn/REP7b1Le6fY84Frh-4RFgV_dBWiuT5_ihnHDBZyblF8",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠中野市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-nakano-shi-xip6oxmjxrzosxk/eYR_ziGmewh5QGqh_AJG7UYBKrjm35bLskBL7i22NO4",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠大町市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-omachi-shi-gp6oxmkawffk/g4EEU7kteYoB9-YEtkdxa12B3ynrTendWGObbB3nujc",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠飯山市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-iiyama-shi-cp6oxmkde54y/lzc8Fma3SPJ-E0kvKZqy-vRAdkQj4xr5L3IN1wrQ6_g",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠茅野市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-chino-shi-oxd6oxmkf1xyi2/LX3WsuvueauNuu8PPs_S_aHvNPYX_tqDWvPVG2jRo_E",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠塩尻市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-shiojiri-shi-xnxw6oxmkaxkeoxl/i4TVofo1PyvQFREed8PnRrwTrKT8xSn8GxUSDJK7ZCs",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠佐久市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-saku-shi-txd6oxmkbxeb0v/mlzEQRDIvzvpPLwrJaA1FsAJJZU6kInGApd2luY3rkc",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠千曲市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-chikuma-shi-ap6oxmkezx0x0a/QL9Xe4mQUKJ_l3dRKJfTqZpYWb46EEI7ZdhvXtQB7Hs",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠東御市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-tomi-shi-mxd6oxmkgnxtcxe/l3c23vSFTBKCHEmTOuBuG43cdbz7Mk9BijGYxU7mG4o",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠安曇野市を追加しました",
    href: "https://muse.ai/s/mirai-gikai-azumino-shi-wxd6oxmk9xcixdxa/AjNMJckKsQqFKpW67v004kkThA2hYrA25qeU3b8lMHM",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠下諏訪町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-shimosuwa-machi-eo6oxmkximc4xe/XBoTvF7bKCxi4R47Ou7tlLTmEkt8eQWIy53UkaQlt4c",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠富士見町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-fujimi-machi-xqxv6oxmkxfcnxwy/TauSKpIop7s9Uz3HwpkdPrTV1T86D_ZR7f_T9-aaCTA",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠原村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-hara-mura-xnxv6oxmkxhegjt/LR_KaRZXinIIyxh6as6SZtevf201nwgqU5y166SVUD4",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠辰野町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-tatsuno-machi-xzxd6oxmkxi8cxvd/dDaj_OkEnmaclCSt2qsJ3B7tEUwinEeW886i4awc_BU",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠箕輪町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-minowa-machi-xuxv6oxmkxcuy7k/aaBdFHhXzAo-BF_iIoGPI1xZVVHtOL-cm2WbARBnH_Y",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠飯島町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-iijima-machi-lo6oxmkxdxctxsv/lLVE9OD-f-7OTLTTz7_lZE7zBaBwR9iE09OolmzauhU",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠南箕輪村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-minamiminowa-mura-io6oxmkxfxemfq/bFb4OUXN0GnMmeYdETnoGLrNA59T3HoeJSig0FulmM0",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠中川村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-nakagawa-mura-xhxd6oxmkxbmxcm9/-QhetC-_8aYFo2O8i8tHqmyIRdbnpL0kOFPsXuGBEcE",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠宮田村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-miyada-mura-xmxv6oxmlh65vxi/6yWuRuM646nZAdkvodYkiwF0HESs9S0gMIJZwI63kDA",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠松川町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-matsukawa-machi-xixv6oxmljxnxvkxw/PSS4Yd7caS2UT2SPLZ5f2YuwzovbPgU2JtB94njZhFk",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠高森町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-takamori-machi-bo6oxmljzxwbv/2M2InbBNB6DvLxgs1X37_kwGt0yljpfaEom6nsW3iMI",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠阿南町を追加しました",
    href: "https://muse.ai/s/mirai-gikai-anan-machi-xgxv6oxmll9xqfy/LLX4T7DdrAwUwfqGi19gzmvxus0VEYb1fQZWofusXE0",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠阿智村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-achi-mura-lxc6oxmlmxjxkjxb/3lryEmzeJrmONG2e6PyNoy22_pODX-Sa_-F9kCeSmc8",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠平谷村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-hiraya-mura-xvn6oxmlkxvxr67/iM8r_NYba0zM8fV8VCTsDChwWzOohU6ltvE6bq8Ld5g",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠根羽村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-neba-mura-txc6oxmlhk4xf9/kk9BJW65vm0hWCdF19EOP73IBY1o24nmgMQ632L7oHA",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠下條村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-shimojo-mura-do6oxmlie1gxt/B7_ADHUb-MFtOpQ_8O1bt1CV1WBleNovoGvYn4dbBMw",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠売木村を追加しました",
    href: "https://muse.ai/s/mirai-gikai-urugi-mura-jm6oxmmxqkc6p/yhmeqa1q6yIGDDfOvm6hv3jzqG35pC5Kob0o6zMMros",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠玉村町（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-tamamura-machi-xjxy6oxfexqxbkxwxh/rz4DZv-JUwAyKvGDcEJzXN3m6xAko3iiD0tTXOCDBCA",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠上野村（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-ueno-mura-ch6oxfpxl8klxi/CMtC4yI7SgXoZwvQEuH15ySt8nNS7LVBOhl0qjIkHXk",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠南牧村（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-nanmoku-mura-mxc6oxfxd728xrxw/RWOK9uxlFqlS8W-EVZ5e52xfi8oAVJb9roy0lK5RiwA",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠下仁田町（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-shimonita-machi-qxp6oxfx0goxtna/x2DwSIt6M2vzwL-4qErWr8wWO73GcIVLT9gWIhgW2yI",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠甘楽町（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-kanra-machi-nh6oxg01y2bb/Y_xxbkz6H_RCtuEzHtLJxCwWkNuMDtUVd9sRw5q1L-w",
  },
  {
    date: "2026-11-15",
    title: "長野県の市町村地図を公開しました",
    href: routes.naganoMap(),
  },
  {
    date: "2026-11-15",
    title: "全国版ポータルへのリンクを追加しました",
    href: "https://mirai-gikai-portal.vercel.app/",
  },
  {
    date: "2026-11-15",
    title: "岡山県の市町村地図を公開しました",
    href: routes.okayamaMap(),
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠榛東村（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-shinto-mura-cm6oxf0uxfhzxi/9ARbts_J3wHzQUWSj1DbvFtLw3vzqAMvGmY6TiA3HYg",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠安中市（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-annaka-shi-dg6oxew4x0xasv/qtAfuthZNIlWGmmbE3zPM8lwN6oFhm53OSXbLE9aMEk",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠みどり市（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-midori-shi-xrxt6oxexkoxtxlsz/o8DSmjeo8DXEgZp3OnyQrEhTdBMvHLjGvDvIB0KYIiQ",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠沼田市（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-numata-shi-wxj6oxdxkxm9mxtxm/oAOFO2A_fVAnXjd0MaaMdWQ_zxyyCKuPCBVCP9cMStI",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠渋川市（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-shibukawa-shi-x0xy6oxe4tflxg3/RAvzrb2s8Y_IZMCE7_slRG4LRPCCpSSs6gTWR202ViI",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠富岡市（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-tomioka-shi-jn6oxe8xvxoxafxx/3fWAWp6KIpMsiNANLgUdrBtbvd3cUhxP4DhvekE1Oko",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠伊勢崎市（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-isesaki-shi-xuxg6oxdtpxexcxfxe/1KTMitQELYirud_ViIgA-Rh6GFzuNlsecywXjBlITcs",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠桐生市（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-kiryu-shi-gu6oxdqn43rxa/X0vBZIvHWen-inurtgds-tIewZLRaMLevM9Ht3MdevI",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠藤岡市（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-fujioka-shi-dxk6oxdpw3gxgf/T8uk_GzLez9gTYvH74NfGh62uueKDSAIccT334cf-Eg",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠前橋市（群馬県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-maebashi-shi-xixn6oxd5kh9cxk/-YH3T0WZJ_7GYS7hQleRGRScO5wr2f5wo-B1GayEiW4",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠館林市のリンクを新しいサイトに変更しました",
    href: "https://muse.ai/s/mirai-gikai-tatebayashi-shi-xuxc6oxaxbxr3xw22/zDtxaeX2ZAIDDsQD_GQmKJWMiT0TpShYu6hA-TI7Lq4",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠奈義町（岡山県）を追加しました",
    href: "https://muse.ai/s/mirai-gikai-nagi-xtq6sqxakgwxvxp/q2nMcOrMbt6FUGCkTYThe4ns35jGA4XZC67zhdeO7Yk",
  },
  {
    date: "2026-11-15",
    title: "みらい議会＠小諸市（長野県）を追加しました",
    href: "https://mirai-gikai-komoro-web.vercel.app/",
  },
  {
    date: "2026-10-30",
    title: "みらい議会＠高崎市（群馬県）を追加しました",
  },
  {
    date: "2026-10-25",
    title: "みらい議会＠君津市（千葉県）を追加しました",
    href: "https://mirai-gikai-kimitsu-web.vercel.app/",
  },
  {
    date: "2026-10-25",
    title: "みらい議会＠大分市のリンクを新しいサイトに変更しました",
    href: "https://mirai-gikai-oitacity-web.vercel.app/",
  },
  {
    date: "2026-10-24",
    title: "県議会のみらい議会（全国版）へのリンクを追加しました",
    href: "https://mirai-gikai-zenkoku.vercel.app/",
  },
  {
    date: "2026-10-24",
    title: "みらい議会＠遠賀町（福岡県）を追加しました",
    href: "https://miraigikai.onga-mirai-tech.com/",
  },
  {
    date: "2026-10-24",
    title: "みらい議会地方版の連載申請の受付を開始しました",
  },
  {
    date: "2026-09-23",
    title: "全国の都道府県から各地のみらい議会を開ける地図を公開しました",
  },
  {
    date: "2026-09-13",
    title: "みらい議会＠吉岡町を公開しました",
  },
];
