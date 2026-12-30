import type { OtaGeneralQuestion } from "@/features/ota-bills/shared/types/ota-bill";

/**
 * 吉岡町議会の一般質問。今の任期（令和5年4月の選挙から）ぶんを、
 * 町議会の「一般質問通告一覧」（定例会ごとのPDF）から写した。
 * 質問者と登壇日は通告一覧の日程表、項目は「質問事項」の欄による（要旨は載せない）。
 * 会議録は定例会ごとに1つのPDFで公開されるので、minutesUrl はその定例会の会議録を指す。
 * まだ会議録が公開されていない定例会では省いている。
 *
 * 新しい日付から順に並べ、同じ日は質問の順番どおりに並べている。
 */
export const YOSHIOKA_GENERAL_QUESTIONS: readonly OtaGeneralQuestion[] = [
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-04",
    member: "山﨑守人",
    topics: [{ title: "防災関連" }, { title: "児童の安全対策" }],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-04",
    member: "飯島衛",
    topics: [
      { title: "健康福祉関連" },
      { title: "空き家対策に関して" },
      { title: "ゴミの分別に関して" },
      { title: "安心安全関連" },
      { title: "表彰規程に関して" },
    ],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-04",
    member: "飯塚憲治",
    topics: [
      { title: "国土強靭化地域計画" },
      { title: "吉岡町都市計画マスタープラン策定" },
      { title: "吉岡町ICT教育の現状と今後" },
      { title: "町財政の経費節減と増収計画への取り組み" },
    ],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-04",
    member: "大井俊一",
    topics: [
      { title: "吉岡町におけるクマ出没事故防止対策は" },
      {
        title:
          "駒寄スマートインターチェンジ下り線出口渋滞解消による吉岡町の産業振興策は",
      },
      { title: "町内各種イベントの開催案内は" },
      { title: "吉岡町立小中学校の今後の授業の方向性は" },
    ],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-04",
    member: "坂田一広",
    topics: [
      { title: "子育て支援策について" },
      { title: "町の大規模事業について" },
    ],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-04",
    member: "小池春雄",
    topics: [
      { title: "吉岡生活応援プレミアム商品券事業" },
      { title: "都市計画道路の見通し" },
      { title: "子育て支援策と高齢者福祉" },
    ],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-03",
    member: "廣嶋隆",
    topics: [
      { title: "自治会事務委託料と自治会負担軽減について" },
      { title: "タクシー運賃等助成事業について" },
      { title: "外国人の人口と世帯数について" },
    ],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-03",
    member: "藤多ゆかり",
    topics: [
      { title: "こども家庭センターの指導状況について" },
      { title: "発達に課題がある子どもへの支援について" },
      { title: "老人福祉センターの風呂について" },
      { title: "よしおか生活応援プレミアム商品券事業について" },
      { title: "図書館のWi-Fi設置について" },
    ],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-03",
    member: "秋山光浩",
    topics: [
      { title: "タブレット端末の、その後の処分進捗状況は" },
      { title: "タブレット端末を再利用し「電子投票」の準備はできないか" },
    ],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-03",
    member: "小林静弥",
    topics: [
      { title: "総合防災訓練の成果と今後の地域防災力の向上について" },
      { title: "吉岡町の魅力発信について" },
      { title: "道路の安全確保と防犯対策の充実について" },
    ],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-03",
    member: "冨岡栄一",
    topics: [{ title: "産業団地開発ついて" }, { title: "水稲関連" }],
  },
  {
    sessionName: "令和8年第4回定例会",
    date: "2026-12-03",
    member: "宮内正晴",
    topics: [
      { title: "地域福祉ついて" },
      { title: "南新井前橋線の交通量対策について" },
      { title: "防犯灯の電気料金負担ついて" },
      { title: "観光資源について" },
      { title: "児童生徒の自転車の取り扱いについて" },
    ],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-04",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [
      { title: "吉岡町に生息する外来種問題と在来種問題についての対応は" },
      { title: "コロナ後の吉岡町における産業振興策について" },
    ],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-04",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [
      { title: "福祉関連" },
      { title: "道路損傷等通報システムに関して" },
      { title: "地域の課題" },
    ],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-04",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [
      { title: "再生可能エネルギーの活用推進" },
      { title: "吉岡町都市計画マスタープラン策定" },
      { title: "国土強靭化地域計画" },
    ],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-04",
    member: "坂田一広",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [{ title: "町の財政について" }],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-04",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [
      { title: "プレミアム商品券事業" },
      { title: "産業団地、今後の諸問題" },
      { title: "福祉と教育の充実" },
    ],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-03",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [
      { title: "よしおか生活応援プレミアム商品券事業について" },
      { title: "紙おむつ購入助成金について" },
      { title: "小中学生の携帯電話やSNSの利用について" },
      { title: "プレコンセプションケア教育について" },
      { title: "自治体間連携について" },
      { title: "老人福祉センターの風呂について" },
    ],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-03",
    member: "廣嶋隆",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [
      { title: "国スポ・全スポについて" },
      { title: "自治会事務委託料と活動について" },
      { title: "町広報誌配布について" },
      { title: "タクシー運賃等助成事業について" },
    ],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-03",
    member: "秋山光浩",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [{ title: "小中学校の避難訓練の実態は" }],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-03",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [
      { title: "防犯カメラの設置は" },
      { title: "空き家対策は" },
      { title: "町道危険箇所等の情報提供と老朽化は" },
      { title: "人口減少の対策は" },
      { title: "児童生徒のSNSの取り扱いは" },
    ],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-03",
    member: "小林静弥",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [{ title: "災害の多様化に対応した「防災のアップデート」について" }],
  },
  {
    sessionName: "令和8年第3回定例会",
    date: "2026-09-03",
    member: "春山和久",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f1c4a4e43741db10ef750c263060c23c.pdf",
    topics: [
      { title: "伝統芸能・伝統文化について" },
      { title: "国道17号前橋渋川バイパスについて" },
    ],
  },
  {
    sessionName: "令和8年第2回定例会",
    date: "2026-06-04",
    member: "山﨑守人",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/c0a0e0a3da5fa784aae858744e80a93e_1.pdf",
    topics: [
      { title: "町指定のゴミ袋について" },
      { title: "新年度予算について" },
      { title: "町立学校について" },
    ],
  },
  {
    sessionName: "令和8年第2回定例会",
    date: "2026-06-04",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/c0a0e0a3da5fa784aae858744e80a93e_1.pdf",
    topics: [
      { title: "福祉関連" },
      { title: "教育関連" },
      { title: "事業の見直しに関して" },
    ],
  },
  {
    sessionName: "令和8年第2回定例会",
    date: "2026-06-04",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/c0a0e0a3da5fa784aae858744e80a93e_1.pdf",
    topics: [
      { title: "小中学生の町外活動移動時の安全対策について" },
      { title: "吉岡町各施設における利用者の安全対策について" },
      { title: "令和８年度吉岡町の熊対策について" },
      { title: "吉岡町における民間団体について" },
    ],
  },
  {
    sessionName: "令和8年第2回定例会",
    date: "2026-06-04",
    member: "小林静弥",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/c0a0e0a3da5fa784aae858744e80a93e_1.pdf",
    topics: [
      { title: "地域のつながりについて" },
      { title: "町民の安全・安心について" },
    ],
  },
  {
    sessionName: "令和8年第2回定例会",
    date: "2026-06-04",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/c0a0e0a3da5fa784aae858744e80a93e_1.pdf",
    topics: [
      { title: "吉岡町都市計画マスタープラン策定" },
      { title: "増加する外国籍住民への対応" },
      { title: "消防団およびそのほか諸活動の活性化(町民の意識向上策)" },
    ],
  },
  {
    sessionName: "令和8年第2回定例会",
    date: "2026-06-03",
    member: "廣嶋隆",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/c0a0e0a3da5fa784aae858744e80a93e_1.pdf",
    topics: [
      { title: "天神東公園再整備について" },
      { title: "県道前橋伊香保線上野田十字路右折レーンと歩道建設について" },
      { title: "吉岡町における外国人について" },
    ],
  },
  {
    sessionName: "令和8年第2回定例会",
    date: "2026-06-03",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/c0a0e0a3da5fa784aae858744e80a93e_1.pdf",
    topics: [
      { title: "よしおか生活応援プレミアム商品券事業について" },
      { title: "幼保小連携架け橋プログラムについて" },
      { title: "ジェンダー平等について" },
      { title: "図書館の無料Wi-Fiについて" },
      { title: "学童保育の現状について" },
      { title: "シェアサイクルの利用状況について" },
    ],
  },
  {
    sessionName: "令和8年第2回定例会",
    date: "2026-06-03",
    member: "冨岡栄一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/c0a0e0a3da5fa784aae858744e80a93e_1.pdf",
    topics: [
      { title: "漆原総社線について" },
      { title: "産業団地開発について" },
    ],
  },
  {
    sessionName: "令和8年第2回定例会",
    date: "2026-06-03",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/c0a0e0a3da5fa784aae858744e80a93e_1.pdf",
    topics: [
      { title: "生活道路へのハンプ設置は" },
      { title: "防犯灯・街路樹の点検は" },
      { title: "町道危険箇所等の情報提供は" },
      { title: "県道南新井前橋線の今後は" },
      { title: "吉岡町地域福祉計画の取り組みは" },
      { title: "自転車事故の対策は" },
    ],
  },
  {
    sessionName: "令和8年第2回定例会",
    date: "2026-06-03",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/c0a0e0a3da5fa784aae858744e80a93e_1.pdf",
    topics: [
      { title: "高齢者福祉" },
      { title: "子育て支援策" },
      { title: "プレミアム商品券の交換状況" },
      { title: "道の駅周辺整備事業" },
    ],
  },
  {
    sessionName: "令和8年第1回定例会",
    date: "2026-03-06",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ff24b93a3a7a40dc1c93c0859f6df121_1.pdf",
    topics: [
      { title: "教育関連" },
      { title: "健康福祉関連" },
      { title: "開発関連" },
      { title: "公園の整備に関して" },
    ],
  },
  {
    sessionName: "令和8年第1回定例会",
    date: "2026-03-06",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ff24b93a3a7a40dc1c93c0859f6df121_1.pdf",
    topics: [
      { title: "再生可能な行政運営" },
      { title: "ふるさと納税の確保策" },
      { title: "広域組合への職員派遣" },
    ],
  },
  {
    sessionName: "令和8年第1回定例会",
    date: "2026-03-05",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ff24b93a3a7a40dc1c93c0859f6df121_1.pdf",
    topics: [
      { title: "資源ごみの更なる分別回収の推進について" },
      { title: "燃えるごみ回収袋の小サイズの作成の考えは" },
      { title: "生ごみ処理機購入の補助金利用の実績は" },
      { title: "陳情第１号、図書館での無料Wi-Fi環境の整備等の検討は" },
      { title: "世界女性デーに向けた啓発活動の取組は" },
      { title: "スポーツ協会などの団体補助金の削減予定について" },
    ],
  },
  {
    sessionName: "令和8年第1回定例会",
    date: "2026-03-05",
    member: "廣嶋隆",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ff24b93a3a7a40dc1c93c0859f6df121_1.pdf",
    topics: [
      { title: "吉岡中学校の部活動の地域移行は" },
      { title: "部活動の「地域移行」から「地域展開」へ" },
    ],
  },
  {
    sessionName: "令和8年第1回定例会",
    date: "2026-03-05",
    member: "秋山光浩",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ff24b93a3a7a40dc1c93c0859f6df121_1.pdf",
    topics: [
      { title: "個別連携協定を次のステップに" },
      { title: "中学校部活動に新感覚の部を" },
    ],
  },
  {
    sessionName: "令和8年第1回定例会",
    date: "2026-03-05",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ff24b93a3a7a40dc1c93c0859f6df121_1.pdf",
    topics: [
      { title: "カーブミラーの設置・清掃要望" },
      { title: "災害時協定の締結 一時的避難所" },
      { title: "午王頭川の側道の今後は" },
      { title: "防災意識向上の取り組みは" },
      { title: "児童生徒の暴力行為は" },
      { title: "児童生徒の自殺行為防止は" },
    ],
  },
  {
    sessionName: "令和8年第1回定例会",
    date: "2026-03-05",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ff24b93a3a7a40dc1c93c0859f6df121_1.pdf",
    topics: [
      { title: "吉岡町都市計画マスタープラン" },
      { title: "自治会への事務委託などの改訂" },
    ],
  },
  {
    sessionName: "令和7年第4回定例会",
    date: "2025-12-04",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/2ce5a439a259a11cd3c29e4a0785c277.pdf",
    topics: [
      { title: "SDGS・再生可能エネルギーの利用" },
      { title: "都市計画マスタープラン" },
      { title: "日本国の最重要課題の解決に向けて" },
      { title: "町部活動地域移行検討委員会の成果" },
      { title: "令和7年度の出水対策工事の発注状況の確認" },
    ],
  },
  {
    sessionName: "令和7年第4回定例会",
    date: "2025-12-04",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/2ce5a439a259a11cd3c29e4a0785c277.pdf",
    topics: [
      { title: "物価高騰対策" },
      { title: "教育関連" },
      { title: "開発関連" },
      { title: "ふるさと納税に関して" },
    ],
  },
  {
    sessionName: "令和7年第4回定例会",
    date: "2025-12-04",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/2ce5a439a259a11cd3c29e4a0785c277.pdf",
    topics: [
      { title: "ふるさと納税" },
      { title: "子育て支援策 不登校児の現状と対策" },
      { title: "都市計画" },
    ],
  },
  {
    sessionName: "令和7年第4回定例会",
    date: "2025-12-04",
    member: "坂田一広",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/2ce5a439a259a11cd3c29e4a0785c277.pdf",
    topics: [
      { title: "町の子育て支援策等について" },
      { title: "渋川地区広域市町村圏振興整備組合について" },
    ],
  },
  {
    sessionName: "令和7年第4回定例会",
    date: "2025-12-03",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/2ce5a439a259a11cd3c29e4a0785c277.pdf",
    topics: [
      { title: "配偶者や恋人等からの暴力（DV）対策の強化について" },
      { title: "給食センター建設計画について" },
      { title: "体育館のエアコン設置について" },
      { title: "発達障害児（者）の相談窓口について" },
      { title: "子供たちの朝の居場所づくりについて" },
      { title: "災害用ヘルプバンダナの準備について" },
    ],
  },
  {
    sessionName: "令和7年第4回定例会",
    date: "2025-12-03",
    member: "小林静弥",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/2ce5a439a259a11cd3c29e4a0785c277.pdf",
    topics: [
      { title: "地域のつながりについて" },
      { title: "町民の安心・安全について" },
    ],
  },
  {
    sessionName: "令和7年第4回定例会",
    date: "2025-12-03",
    member: "廣嶋隆",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/2ce5a439a259a11cd3c29e4a0785c277.pdf",
    topics: [
      { title: "次期最終処分場建設中止について" },
      { title: "プラスチック類の分別回収について" },
    ],
  },
  {
    sessionName: "令和7年第4回定例会",
    date: "2025-12-03",
    member: "冨岡栄一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/2ce5a439a259a11cd3c29e4a0785c277.pdf",
    topics: [
      { title: "産業団地開発について" },
      { title: "ＳＮＳ型詐欺について" },
    ],
  },
  {
    sessionName: "令和7年第4回定例会",
    date: "2025-12-03",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/2ce5a439a259a11cd3c29e4a0785c277.pdf",
    topics: [
      { title: "町の自治体間交流について" },
      { title: "吉岡町のPRについて" },
      { title: "吉岡町の熊対策について" },
    ],
  },
  {
    sessionName: "令和7年第3回定例会",
    date: "2025-09-04",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/docs/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%AC%AC%EF%BC%93%E5%9B%9E%E5%AE%9A%E4%BE%8B%E4%BC%9A.pdf",
    topics: [
      { title: "公共施設のLED化に関して" },
      { title: "安心安全対策として" },
      { title: "こども誰でも通園制度に関して" },
    ],
  },
  {
    sessionName: "令和7年第3回定例会",
    date: "2025-09-04",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/docs/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%AC%AC%EF%BC%93%E5%9B%9E%E5%AE%9A%E4%BE%8B%E4%BC%9A.pdf",
    topics: [
      { title: "自治体間交流について" },
      { title: "重症熱性血小板減少症候群（SFTS）について" },
      { title: "自治会の夏祭り等の開催状況について" },
      { title: "部活動の地域移行にともなう指導者の処遇について" },
      {
        title: "子供が利用する公園の利用状況と夏季も安全に楽しめる対策について",
      },
      { title: "町施設の自動販売機設置状況について" },
    ],
  },
  {
    sessionName: "令和7年第3回定例会",
    date: "2025-09-04",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/docs/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%AC%AC%EF%BC%93%E5%9B%9E%E5%AE%9A%E4%BE%8B%E4%BC%9A.pdf",
    topics: [
      { title: "経費削減策" },
      { title: "循環型社会の構築" },
      { title: "物産館かざぐるまの運営" },
      { title: "教育制度の充実" },
      { title: "都市計画道路の見通し" },
    ],
  },
  {
    sessionName: "令和7年第3回定例会",
    date: "2025-09-04",
    member: "坂田一広",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/docs/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%AC%AC%EF%BC%93%E5%9B%9E%E5%AE%9A%E4%BE%8B%E4%BC%9A.pdf",
    topics: [{ title: "町の財政について" }],
  },
  {
    sessionName: "令和7年第3回定例会",
    date: "2025-09-03",
    member: "廣嶋隆",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/docs/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%AC%AC%EF%BC%93%E5%9B%9E%E5%AE%9A%E4%BE%8B%E4%BC%9A.pdf",
    topics: [
      { title: "林道粟籠・井堤線について" },
      { title: "タクシー運賃等助成事業について" },
    ],
  },
  {
    sessionName: "令和7年第3回定例会",
    date: "2025-09-03",
    member: "山﨑守人",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/docs/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%AC%AC%EF%BC%93%E5%9B%9E%E5%AE%9A%E4%BE%8B%E4%BC%9A.pdf",
    topics: [
      { title: "こども家庭センターについて" },
      { title: "町内学校について" },
      { title: "給食センターについて" },
    ],
  },
  {
    sessionName: "令和7年第3回定例会",
    date: "2025-09-03",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/docs/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%AC%AC%EF%BC%93%E5%9B%9E%E5%AE%9A%E4%BE%8B%E4%BC%9A.pdf",
    topics: [
      { title: "インフラの整備と地域開発への取り組み" },
      { title: "自治体としての増収対策への取り組み" },
      { title: "吉岡温泉桜並木の管理計画の考え方" },
      { title: "再生可能エネルギーへの取り組み" },
    ],
  },
  {
    sessionName: "令和7年第3回定例会",
    date: "2025-09-03",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/docs/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%AC%AC%EF%BC%93%E5%9B%9E%E5%AE%9A%E4%BE%8B%E4%BC%9A.pdf",
    topics: [
      { title: "吉岡町の観光地・特産品について" },
      { title: "特定外来生物について" },
      { title: "午王頭川側道について" },
      { title: "防災体制について" },
      { title: "電動キックボードについて" },
      { title: "精神疾患の教育について" },
    ],
  },
  {
    sessionName: "令和7年第3回定例会",
    date: "2025-09-03",
    member: "秋山光浩",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/docs/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%AC%AC%EF%BC%93%E5%9B%9E%E5%AE%9A%E4%BE%8B%E4%BC%9A.pdf",
    topics: [
      { title: "今後の町内農業の展望について" },
      { title: "産学官連携の包括協定について" },
    ],
  },
  {
    sessionName: "令和7年第3回定例会",
    date: "2025-09-03",
    member: "春山和久",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/docs/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%AC%AC%EF%BC%93%E5%9B%9E%E5%AE%9A%E4%BE%8B%E4%BC%9A.pdf",
    topics: [
      { title: "役場庁舎とコミュニティーセンターの今後の整備方針について" },
    ],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-05",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [
      { title: "インフラの整備と地域開発、今後の戦略" },
      { title: "吉岡温泉桜並木の維持管理、現在の計画" },
      { title: "出水対策の進展と排水現況の検証" },
      { title: "GIGAスクール教育の現状とAIソフトの導入方針" },
    ],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-05",
    member: "小林静弥",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [
      { title: "地域通貨の可能性について" },
      { title: "移動支援の可能性について" },
      { title: "町民の安心・安全について" },
      { title: "福祉・介護の可能性について" },
      { title: "自治体DXについて" },
    ],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-05",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [
      { title: "吉岡町の認知度アップの施策ついて" },
      {
        title:
          "吉岡町の歴史を活用した子供たちの郷土愛の育成と、郷土愛という心に自信をもって社会や世界に羽ばたいてゆく人材の育成について",
      },
      { title: "愛玩犬のいる、潤いのある地域社会について" },
      { title: "町民生活に潤いをもたらすイベントの開催について" },
      { title: "吉岡町の中の日本一の活用について" },
    ],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-05",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [
      { title: "高齢者福祉と子育て支援策" },
      { title: "家計支援策" },
      { title: "水源の汚染問題" },
      { title: "循環系社会の構築" },
    ],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-05",
    member: "坂田一広",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [{ title: "町の都市計画について" }, { title: "総合計画について" }],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-04",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [
      { title: "第２期男女共同参画基本計画の進捗状況について" },
      { title: "消防団員の増加策について" },
      { title: "体育館のクーラー設置について" },
      { title: "ICT教育の現状について" },
    ],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-04",
    member: "廣嶋隆",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [
      { title: "次期最終処分場施設整備基本計画について" },
      { title: "次期最終処分場の基本方針について" },
      { title: "次期最終処分場の周辺対策について" },
      { title: "住民説明会の報告について" },
    ],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-04",
    member: "冨岡栄一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [{ title: "産業団地開発と企業誘致について" }],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-04",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [
      { title: "ゾーン３０について" },
      { title: "ヘルプマーク・カードについて" },
      { title: "防草シートについて" },
      { title: "防災体制について" },
      { title: "県道前橋伊香保線の滞留について" },
      { title: "学校のセキュリティ対策について" },
    ],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-04",
    member: "秋山光浩",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [{ title: "吉岡町上下水道インフラの現状と将来展望" }],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-04",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [
      { title: "教育委員会関連" },
      { title: "開発関連" },
      { title: "ゴミの回収に関して" },
    ],
  },
  {
    sessionName: "令和7年第2回定例会",
    date: "2025-06-04",
    member: "山﨑守人",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/a43b360ef9c36ef88c5676ae94698e88.pdf",
    topics: [
      { title: "都市計画について" },
      { title: "防犯体制について" },
      { title: "町立学校について" },
    ],
  },
  {
    sessionName: "令和7年第1回定例会",
    date: "2025-03-07",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f56c9588d8a2df39ee4a2fcd61a8064d.pdf",
    topics: [
      { title: "地域開発の進展と今後の計画" },
      { title: "吉岡温泉桜並木の維持管理" },
      { title: "自治体の増収対策" },
    ],
  },
  {
    sessionName: "令和7年第1回定例会",
    date: "2025-03-07",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f56c9588d8a2df39ee4a2fcd61a8064d.pdf",
    topics: [
      { title: "GIGAスクール構想の教育のメリットデメリット" },
      { title: "魚の住める川作り" },
      { title: "子育て支援策と高齢者福祉" },
      { title: "家計支援" },
      { title: "水源への汚染問題" },
    ],
  },
  {
    sessionName: "令和7年第1回定例会",
    date: "2025-03-07",
    member: "山﨑守人",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f56c9588d8a2df39ee4a2fcd61a8064d.pdf",
    topics: [
      { title: "若者支援について" },
      { title: "クラウドファンディングの結果について" },
    ],
  },
  {
    sessionName: "令和7年第1回定例会",
    date: "2025-03-07",
    member: "坂田一広",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f56c9588d8a2df39ee4a2fcd61a8064d.pdf",
    topics: [{ title: "学校教育について" }, { title: "公共交通について" }],
  },
  {
    sessionName: "令和7年第1回定例会",
    date: "2025-03-06",
    member: "富岡大志",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f56c9588d8a2df39ee4a2fcd61a8064d.pdf",
    topics: [{ title: "シビックプライドとシティープロモーションについて" }],
  },
  {
    sessionName: "令和7年第1回定例会",
    date: "2025-03-06",
    member: "冨岡栄一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f56c9588d8a2df39ee4a2fcd61a8064d.pdf",
    topics: [
      { title: "駒寄IC西側周辺の産業団地計画について" },
      { title: "農業関連について" },
      { title: "プラスチック類のごみ分別収集について" },
    ],
  },
  {
    sessionName: "令和7年第1回定例会",
    date: "2025-03-06",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f56c9588d8a2df39ee4a2fcd61a8064d.pdf",
    topics: [
      { title: "町道拡張整備等について" },
      { title: "交通違反防止について" },
      { title: "大松交差点の滞留について" },
      { title: "空き家の防犯・活用について" },
      { title: "教室確保と学童クラブ増員について" },
    ],
  },
  {
    sessionName: "令和7年第1回定例会",
    date: "2025-03-06",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f56c9588d8a2df39ee4a2fcd61a8064d.pdf",
    topics: [
      { title: "健康福祉関連" },
      { title: "安心安全関連" },
      { title: "道路管理に関して" },
      { title: "窓口対応及び情報発信に関して" },
      { title: "地域の課題" },
    ],
  },
  {
    sessionName: "令和7年第1回定例会",
    date: "2025-03-06",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f56c9588d8a2df39ee4a2fcd61a8064d.pdf",
    topics: [
      { title: "吉中生のボランティア活動をとおした人格形成について" },
      { title: "吉岡町への企業誘致の考え方について" },
      { title: "吉岡町児童生徒の各種活動への応援について" },
      { title: "吉岡町内の地域行事等における公共施設の活用について" },
      { title: "アフターコロナのスポーツ振興について" },
      { title: "町道の計画的な整備について" },
    ],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-05",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [
      { title: "国土強靭化施策の進捗と今後の計画" },
      { title: "県道整備計画への今後の取り組みと、関連する地域開発" },
      { title: "業務執行体制の改善と強化への取り組み" },
    ],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-05",
    member: "坂田一広",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [{ title: "高齢者福祉について" }, { title: "地域要望について" }],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-05",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [
      { title: "学校給食の地産地消と無料化について" },
      { title: "鉄鋼スラグ撤去" },
      { title: "循環型社会の構築" },
    ],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-04",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [
      { title: "防犯対策" },
      { title: "交通対策" },
      { title: "教育関連" },
      { title: "ふるさと納税関連" },
      { title: "ゴミ対策" },
    ],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-04",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [
      { title: "吉岡町における動物の愛護及び管理について" },
      { title: "よしおかふるさと祭りの反省点について" },
      { title: "消防団の機能別団員について" },
      { title: "吉岡町における森林環境税の活用について" },
      { title: "自転車を安全に活用する施策について" },
    ],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-04",
    member: "廣嶋隆",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [
      { title: "渋川広域次期最終処分場建設について町の考えは" },
      { title: "渋川広域次期最終処分場建設の広報について" },
    ],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-04",
    member: "春山和久",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [{ title: "東の玄関口について" }, { title: "水害対策について" }],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-04",
    member: "冨岡栄一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [
      { title: "都市計画マスタープランについて" },
      { title: "老人福祉センターについて" },
      { title: "プラスチック類のごみ分別収集について" },
    ],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-03",
    member: "富岡大志",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [
      { title: "都市計画道路に関して（周辺の課題を含む）" },
      { title: "産業団地に関して" },
      { title: "自治体間交流に関して" },
      { title: "小中学校の課題に関して" },
    ],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-03",
    member: "秋山光浩",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [{ title: "群馬大学発ベンチャー企業との包括協定について" }],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-03",
    member: "小林静弥",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [
      { title: "子ども子育て支援の課題について" },
      { title: "町の観光資源について" },
      { title: "防災・減災について" },
      { title: "高齢者福祉について" },
    ],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-03",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [
      { title: "学校給食の充実、食材のより一層の地産地消の推進について" },
      {
        title:
          "地域公共交通計画への取り組みについて（高齢者などの交通弱者の足の確保を中心として）",
      },
      { title: "吉岡温泉利用料について" },
      { title: "体育館のクーラー設置について" },
      { title: "こども家庭センターの設置について" },
    ],
  },
  {
    sessionName: "令和6年第4回定例会",
    date: "2024-12-03",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/f4dab915d596211a651c4213ea72dfe2_1.pdf",
    topics: [
      { title: "吉岡町都市計画について" },
      { title: "資源ごみ回収について" },
      { title: "健康福祉について" },
      { title: "改正道路交通法について" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-04",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      { title: "土地開発関連" },
      { title: "産業団地及び駒寄インター周辺の課題" },
      { title: "健康福祉関連" },
      { title: "高齢者の安心対策" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-04",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      {
        title:
          "吉岡町小中学生の文化活動及び社会奉仕活動をとおした郷土愛の育み方について",
      },
      { title: "部活動地域移行・自転車通学等に係る熱中症対策の現状は" },
      { title: "町内起業者への、町の把握と支援状況は" },
      {
        title:
          "アフターコロナにおける、町内行事への安心安全な上で町民参加者の増加を図る施策は",
      },
      { title: "３歳以上の園児や、ひばりの家利用者の給食費の補助は" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-04",
    member: "坂田一広",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      { title: "町の財政状況について" },
      { title: "町の文化財について" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-04",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      { title: "敬老年金の復活" },
      { title: "吉岡温泉の値下げ" },
      { title: "学校給食のあり方" },
      { title: "循環型社会の構築" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-04",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      { title: "少子化対策の進展と今後の計画" },
      { title: "ICT教育関連" },
      { title: "インフラ整備の現状と将来への取り組み" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-03",
    member: "山﨑守人",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      { title: "吉中大会参加の支援について" },
      { title: "部活動の地域移行について" },
      { title: "吉中吹奏楽部について" },
      { title: "いろいろな町民活動について" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-03",
    member: "富岡大志",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      { title: "地域活性化への取り組みに関して" },
      { title: "小中学校の課題に関して" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-03",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      {
        title:
          "保育園幼稚園（認定こども園）小学校の連携・接続と架け橋プログラムについて",
      },
      { title: "「ひばりの家」の利用状況について" },
      { title: "プラスチックごみの回収について" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-03",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      { title: "ゾーン30プラスについて" },
      { title: "空き家、空き地の荒廃対策について" },
      { title: "南新井前橋線の滞留について" },
      { title: "水難事故防止について" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-03",
    member: "冨岡栄一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      { title: "都市計画マスタープランについて" },
      {
        title:
          "次期最終処分場整備計画で令和６年度の測量・地質調査の進捗状況について",
      },
      { title: "吉岡町老人センターについて" },
    ],
  },
  {
    sessionName: "令和6年第3回定例会",
    date: "2024-09-03",
    member: "秋山光浩",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/814585e302be79adf7e04102beb07354.pdf",
    topics: [
      { title: "３月議会で一般質問した農業関係の関連質問" },
      { title: "保護司の身の安全対策等について" },
      { title: "駒寄スマートインターの名称変更の提案" },
    ],
  },
  {
    sessionName: "令和6年第2回定例会",
    date: "2024-06-05",
    member: "小林静弥",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ffc85b5282f512b81ad2b38a0d43ada6.pdf",
    topics: [
      { title: "新興産業による町の税収について" },
      { title: "町の交通安全について" },
      { title: "町の防災課題について" },
      { title: "町の人口増加に関連した課題について" },
      { title: "町の観光資源について" },
    ],
  },
  {
    sessionName: "令和6年第2回定例会",
    date: "2024-06-05",
    member: "春山和久",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ffc85b5282f512b81ad2b38a0d43ada6.pdf",
    topics: [{ title: "保育園・認定こども園・学童クラブについて" }],
  },
  {
    sessionName: "令和6年第2回定例会",
    date: "2024-06-05",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ffc85b5282f512b81ad2b38a0d43ada6.pdf",
    topics: [
      { title: "再生可能な町作り" },
      { title: "給食費の無料化" },
      { title: "こども誰でも通園制度" },
      { title: "国保18歳未満への全額助成" },
      { title: "ふるさと納税の強化" },
    ],
  },
  {
    sessionName: "令和6年第2回定例会",
    date: "2024-06-05",
    member: "坂田一広",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ffc85b5282f512b81ad2b38a0d43ada6.pdf",
    topics: [
      { title: "町の出資団体について（その１）" },
      { title: "町の出資団体について（その２）" },
      { title: "文化財について" },
    ],
  },
  {
    sessionName: "令和6年第2回定例会",
    date: "2024-06-05",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ffc85b5282f512b81ad2b38a0d43ada6.pdf",
    topics: [
      { title: "少子化対策関連" },
      { title: "各種のハラスメントの実態と対応" },
      { title: "ＩＣＴ教育関連" },
    ],
  },
  {
    sessionName: "令和6年第2回定例会",
    date: "2024-06-04",
    member: "富岡大志",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ffc85b5282f512b81ad2b38a0d43ada6.pdf",
    topics: [
      { title: "工業団地開発と工業系企業誘致に関して" },
      { title: "保健センター・子育て世代包括支援センター・保健師に関して" },
      { title: "受動喫煙防止に関して" },
    ],
  },
  {
    sessionName: "令和6年第2回定例会",
    date: "2024-06-04",
    member: "冨岡栄一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ffc85b5282f512b81ad2b38a0d43ada6.pdf",
    topics: [
      { title: "都市計画マスタープランについて" },
      { title: "消防団員について" },
      { title: "ごみの分別収集について" },
    ],
  },
  {
    sessionName: "令和6年第2回定例会",
    date: "2024-06-04",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ffc85b5282f512b81ad2b38a0d43ada6.pdf",
    topics: [
      { title: "産後ケアについて" },
      { title: "部活動地域移行によるスポーツ少年団等の指導方法について" },
      { title: "プラスチックごみの分別状況について" },
    ],
  },
  {
    sessionName: "令和6年第2回定例会",
    date: "2024-06-04",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ffc85b5282f512b81ad2b38a0d43ada6.pdf",
    topics: [
      { title: "幹線道路の滞留について" },
      { title: "災害対策について" },
      { title: "登下校時の安全について" },
    ],
  },
  {
    sessionName: "令和6年第2回定例会",
    date: "2024-06-04",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/ffc85b5282f512b81ad2b38a0d43ada6.pdf",
    topics: [
      { title: "一人暮らしの高齢者世帯の対策に関して" },
      { title: "認知症関連" },
      { title: "こども誰でも通園制度に関して" },
      { title: "健康福祉関連" },
      { title: "地域の課題" },
    ],
  },
  {
    sessionName: "令和6年第1回定例会",
    date: "2024-03-06",
    member: "山﨑守人",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/78f19641abb587509c9637698ededc3c.pdf",
    topics: [{ title: "防災関連について" }],
  },
  {
    sessionName: "令和6年第1回定例会",
    date: "2024-03-06",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/78f19641abb587509c9637698ededc3c.pdf",
    topics: [
      {
        title:
          "伊勢崎市で重大な咬傷事故が発生したが、町内犬の飼い主に対する飼い方等への啓蒙状況は",
      },
      { title: "障害者の自立支援に対する町の関与の現状は" },
      { title: "渋川ロータリークラブ主催の子供たちとつくる音楽会などについて" },
    ],
  },
  {
    sessionName: "令和6年第1回定例会",
    date: "2024-03-06",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/78f19641abb587509c9637698ededc3c.pdf",
    topics: [
      { title: "スクールバスの無償化" },
      { title: "学校給食費の無料化" },
      { title: "榛東村（渋川市も含む）との共同・協力" },
      { title: "ＳＤＧｓの取り組み" },
    ],
  },
  {
    sessionName: "令和6年第1回定例会",
    date: "2024-03-06",
    member: "坂田一広",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/78f19641abb587509c9637698ededc3c.pdf",
    topics: [{ title: "町の今後の事業（インフラ・施設等）について" }],
  },
  {
    sessionName: "令和6年第1回定例会",
    date: "2024-03-05",
    member: "富岡大志",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/78f19641abb587509c9637698ededc3c.pdf",
    topics: [
      { title: "自治体ＤＸに関して" },
      { title: "学校教育の課題に関して" },
    ],
  },
  {
    sessionName: "令和6年第1回定例会",
    date: "2024-03-05",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/78f19641abb587509c9637698ededc3c.pdf",
    topics: [
      { title: "明治小学校のエレベーター設置について" },
      { title: "学童保育の利用要件の緩和について" },
      { title: "４月から予定されているプラスチックごみの分別について" },
      { title: "審議会などの委員選定について" },
    ],
  },
  {
    sessionName: "令和6年第1回定例会",
    date: "2024-03-05",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/78f19641abb587509c9637698ededc3c.pdf",
    topics: [
      { title: "災害対策に関して" },
      { title: "予防接種に関して" },
      { title: "安心安全対策に関して" },
      { title: "町のアピールに関して" },
      { title: "シルバー人材センターに関して" },
      { title: "スポーツ施設に関して" },
      { title: "教育関連" },
    ],
  },
  {
    sessionName: "令和6年第1回定例会",
    date: "2024-03-05",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/78f19641abb587509c9637698ededc3c.pdf",
    topics: [
      { title: "国土強靭化計画の実際(インフラの整備)" },
      { title: "ＳＤＧｓへの具体的な取り組み" },
      { title: "少子化対策関連" },
    ],
  },
  {
    sessionName: "令和6年第1回定例会",
    date: "2024-03-05",
    member: "秋山光浩",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/78f19641abb587509c9637698ededc3c.pdf",
    topics: [
      { title: "吉岡町の農業就労に関する、行政側の将来的展望について" },
      { title: "休耕地・耕作放棄地・空き家等の雑草類処理について" },
      { title: "小学生の通学路の外側線等の整備について" },
    ],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-05",
    member: "山﨑守人",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [
      { title: "ＨＰＶワクチンについて" },
      { title: "天神東公園について" },
    ],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-05",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [
      { title: "物価高騰対策について" },
      { title: "投票時の支援について" },
      { title: "ふるさと祭りに関して" },
      { title: "不登校問題" },
      { title: "地域の課題" },
      { title: "税収に関して" },
    ],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-05",
    member: "坂田一広",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [{ title: "町の財政等について" }],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-05",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [
      { title: "各委員会からの要望への対処" },
      { title: "トイレの洋式化への改修" },
      { title: "榛東村との共同・協力" },
    ],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-05",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [
      { title: "少子化対策、子育てへの取り組みと現状。行政協力者の増加対策" },
      { title: "教職員の働き方改革および学校・保育現場における実情" },
      { title: "将来に何を残すのか、今後の施作構想は" },
    ],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-04",
    member: "富岡大志",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [
      { title: "聴覚障害・手話の課題に関して" },
      { title: "自治体ＤＸに関して（ＩＣＴ関係全般）" },
    ],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-04",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [
      { title: "幹線道路の渋滞や規制について" },
      { title: "ＪＲ上越線側道について" },
      { title: "空き家、所有者不明地について" },
      { title: "待機児童について" },
      { title: "狂犬病予防注射について" },
      { title: "吉岡町文化財について" },
    ],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-04",
    member: "冨岡栄一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [{ title: "都市計画関連" }, { title: "防犯関連" }],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-04",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [
      {
        title:
          "小さな子供や障害者、高齢者がおむつの交換や着替えなどに活用できる移動式のユニバーサルシートの購入について",
      },
      { title: "新駅設置について" },
      { title: "児童館の今後の整備について" },
    ],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-04",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [
      {
        title:
          "アフターコロナの町民融和と子供たちの心に故郷思い出を作る事業について",
      },
      {
        title:
          "増加が危惧されている群馬県内の中高生の自転車による事故防止のための通学路等における安全対策と、サイクリングブームの安全対策について",
      },
      {
        title: "新規参入大型商業施設の地域行事等への参加等の現状と将来について",
      },
      { title: "町内行事・事業の広報等の方法は" },
    ],
  },
  {
    sessionName: "令和5年第4回定例会",
    date: "2023-12-04",
    member: "小林静弥",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigiroku_r5_4t_1.pdf",
    topics: [
      { title: "感染症の現状" },
      { title: "子ども子育て支援" },
      { title: "防災・防犯" },
      { title: "吉岡町の産業振興" },
      { title: "地域の課題" },
    ],
  },
  {
    sessionName: "令和5年第3回定例会",
    date: "2023-09-05",
    member: "山﨑守人",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/6_kaigiroku_r5_3t.pdf",
    topics: [
      { title: "子育て支援について" },
      { title: "町有施設について" },
      { title: "防災関連について" },
      { title: "多文化共生社会について" },
    ],
  },
  {
    sessionName: "令和5年第3回定例会",
    date: "2023-09-05",
    member: "藤多ゆかり",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/6_kaigiroku_r5_3t.pdf",
    topics: [
      { title: "吉岡町男女共同参画基本計画2019～2023について" },
      { title: "子どもを性暴力、虐待から守るための教育現場の取組みについて" },
      { title: "天神東公園の整備の進捗について" },
    ],
  },
  {
    sessionName: "令和5年第3回定例会",
    date: "2023-09-05",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/6_kaigiroku_r5_3t.pdf",
    topics: [
      { title: "デジタル化推進について" },
      { title: "地域の課題" },
      { title: "教育関連" },
      { title: "高齢者支援" },
    ],
  },
  {
    sessionName: "令和5年第3回定例会",
    date: "2023-09-05",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/6_kaigiroku_r5_3t.pdf",
    topics: [
      { title: "懸案となっている、インフラ整備などの計画とその進捗状況" },
      { title: "人口減少対策、子育てへの取り組みと現状。行政協力者の増加対策" },
    ],
  },
  {
    sessionName: "令和5年第3回定例会",
    date: "2023-09-05",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/6_kaigiroku_r5_3t.pdf",
    topics: [
      { title: "子育て支援策" },
      { title: "スラグ撤去問題" },
      { title: "ふるさと納税の確保策" },
      { title: "ハラスメント防止対策" },
      { title: "町広報の改善" },
      { title: "廃棄物処分場問題" },
    ],
  },
  {
    sessionName: "令和5年第3回定例会",
    date: "2023-09-04",
    member: "富岡大志",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/6_kaigiroku_r5_3t.pdf",
    topics: [
      { title: "防災に関して" },
      { title: "学校教育の課題に関して" },
      { title: "ごみ問題に関して" },
    ],
  },
  {
    sessionName: "令和5年第3回定例会",
    date: "2023-09-04",
    member: "廣嶋隆",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/6_kaigiroku_r5_3t.pdf",
    topics: [
      {
        title:
          "吉岡地内における渋川地区広域市町村圏振興整備組合最終処分場基本構想について",
      },
      { title: "今年３月に全戸配布したハザードマップについて" },
    ],
  },
  {
    sessionName: "令和5年第3回定例会",
    date: "2023-09-04",
    member: "秋山光浩",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/6_kaigiroku_r5_3t.pdf",
    topics: [
      { title: "駒寄スマートインター出入口付近の安全対策などについて" },
      { title: "マイナンバー制度及びマイナンバーカードの町内状況について" },
    ],
  },
  {
    sessionName: "令和5年第3回定例会",
    date: "2023-09-04",
    member: "宮内正晴",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/6_kaigiroku_r5_3t.pdf",
    topics: [
      { title: "小学校、幼稚園、保育園について" },
      { title: "道路の標示、規制について" },
      { title: "福祉、男女共同参画、産後ケアについて" },
    ],
  },
  {
    sessionName: "令和5年第3回定例会",
    date: "2023-09-04",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/6_kaigiroku_r5_3t.pdf",
    topics: [
      {
        title:
          "アフターコロナの町内状況把握と町の対応状況は町内経済の活性化と町民の融和と交流、子どもの郷土愛を育む体験等のための町の事業は",
      },
      { title: "通学路等における安全対策について" },
      {
        title:
          "吉岡中学校、明治小学校、駒寄小学校の部活動及び学外活動等（スポーツ系活動、文化系活動）の把握状況と地域移行の現状について",
      },
      { title: "無形文化財の保護育成について" },
      { title: "子ども食堂、子どもの見守り、子どもの居場所" },
    ],
  },
  {
    sessionName: "令和5年第2回定例会",
    date: "2023-06-05",
    member: "飯塚憲治",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigroku_r5_2t.pdf",
    topics: [
      { title: "地域開発と一層のインフラ整備" },
      { title: "防災マップと災害時避難場所および国土強靭化地域計画" },
      { title: "ゴミの分別とＳＤＧｓへの取り組み" },
    ],
  },
  {
    sessionName: "令和5年第2回定例会",
    date: "2023-06-05",
    member: "大井俊一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigroku_r5_2t.pdf",
    topics: [
      {
        title:
          "茨城県等において、人に危害を与える恐れのあるものとして定められている犬種による、重大な咬傷事故の対応について",
      },
      {
        title:
          "ヤマダホールディングスによる、吉岡中学校部活動の地域移行に関わる対応状況について",
      },
      { title: "八幡山運動公園整備計画の進捗状況について" },
      { title: "急速に交通量の増加してきている町内道路の安全対策について" },
    ],
  },
  {
    sessionName: "令和5年第2回定例会",
    date: "2023-06-05",
    member: "小池春雄",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigroku_r5_2t.pdf",
    topics: [
      { title: "町長の選挙公約を問う" },
      { title: "ＳＤＧｓの取り組み" },
    ],
  },
  {
    sessionName: "令和5年第2回定例会",
    date: "2023-06-02",
    member: "富岡大志",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigroku_r5_2t.pdf",
    topics: [
      { title: "自治体ＤＸ推進に関して" },
      { title: "学校教育の課題に関して" },
      { title: "共生社会への取り組みに関して" },
      { title: "リバートピア吉岡に関して" },
    ],
  },
  {
    sessionName: "令和5年第2回定例会",
    date: "2023-06-02",
    member: "小林静弥",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigroku_r5_2t.pdf",
    topics: [
      { title: "子ども子育て支援、高齢者福祉について" },
      { title: "防災・防犯について" },
      { title: "新型コロナ５類移行について" },
    ],
  },
  {
    sessionName: "令和5年第2回定例会",
    date: "2023-06-02",
    member: "冨岡栄一",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigroku_r5_2t.pdf",
    topics: [
      { title: "都市計画関連" },
      { title: "防犯関連" },
      { title: "消防団について" },
      { title: "猫の不妊去勢手術について" },
    ],
  },
  {
    sessionName: "令和5年第2回定例会",
    date: "2023-06-02",
    member: "飯島衛",
    minutesUrl:
      "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/kaigroku_r5_2t.pdf",
    topics: [
      { title: "道路計画、安心安全対策について" },
      { title: "役場窓口のデジタル化については" },
      { title: "教育関連" },
    ],
  },
];
