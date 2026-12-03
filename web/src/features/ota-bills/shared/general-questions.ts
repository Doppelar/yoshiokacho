import type { OtaGeneralQuestion } from "./types/ota-bill";

/**
 * 太田市議会の一般質問。今の任期（令和5年4月23日の選挙から）ぶんを、
 * 市議会の会議録検索システムの「質問者」一覧から写した。
 * 出典: http://ota.gijiroku.com/voices/g07_Shitsumon.asp
 *
 * scripts/scrape-ota-questions.mjs と scripts/gen-ota-questions.mjs で生成している。
 * 新しい日付から順に並べ、同じ日は質問の順番どおりに並べている。
 */
export const OTA_GENERAL_QUESTIONS: readonly OtaGeneralQuestion[] = [
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-02",
    member: "山水めぐみ",
    topics: [
      { title: "デジタルクリエイティブ人材の継続的な育成と活用について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-02",
    member: "清水梨花",
    topics: [
      {
        title:
          "自動車の依存緩和につながる全世代が利用できる公共交通の利用促進について",
      },
      {
        title: "いざという時、身寄りがなくても、市民が困らない支援体制について",
      },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-02",
    member: "星野一広",
    topics: [
      {
        title:
          "医療的ケア児者が安心して地域で暮らせる支援体制の構築と次期太田市障がい福祉計画について",
      },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-02",
    member: "白石さと子",
    topics: [
      { title: "子ども・高齢者の居場所づくりの現状と事業の推進について" },
      { title: "誰もが安心して暮らせる地域公共交通網の整備について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-02",
    member: "水野正己",
    topics: [
      {
        title:
          "北の杜学園のテニスコート地下に埋没している可能性が、極めて高いと市史から読み取れる不発弾の探査・処理について",
      },
      { title: "公共交通の充実について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-02",
    member: "大川陽一",
    topics: [
      { title: "誰ひとり取り残さない教育の実現について" },
      { title: "本市のシンボル「金山」について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-01",
    member: "岩瀬僚",
    topics: [
      { title: "本市における中堅・中小企業の海外展開支援について" },
      { title: "本市における障がい者アートの展開について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-01",
    member: "高田靖",
    topics: [
      { title: "高齢者が安心して暮らせる介護支援体制の充実について" },
      {
        title: "市民負担の公平性を確保するための滞納対策について",
        subTopics: [
          "（１）外国人住民の増加に伴う国民健康保険(税)の滞納問題について",
          "（２）住宅新築資金等貸付金の滞納について",
          "（３）税外債権等の滞納整理特化体制および債権管理の強化について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-01",
    member: "松川翼",
    topics: [
      { title: "危機管理体制の充実･強化について" },
      { title: "遊水池の管理と今後の整備及び利活用について" },
      { title: "部活動の地域展開と地域スポーツ環境の充実について" },
      { title: "障がい者・障がい児の支援体制の充実について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-01",
    member: "仁藤すぐる",
    topics: [
      {
        title:
          "ごみの不適正排出の再発防止と集合住宅の管理体制の実効性向上について",
      },
      { title: "土葬に関する墓地の管理と公営墓地のあり方について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-01",
    member: "矢部伸幸",
    topics: [{ title: "地域コミュニティの課題と今後について" }],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-01",
    member: "若林卓実",
    topics: [
      { title: "行政評価による歳出削減と市民負担の軽減について" },
      { title: "自主財源の確保に向けたネーミングライツ制度の導入について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-01",
    member: "前田純也",
    topics: [
      { title: "防災庁の設置に伴う本市の防災・減災体制について" },
      { title: "太田市スポーツ施設ストック適正化計画について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-12-01",
    member: "高橋えみ",
    topics: [
      {
        title: "予防医療の推進と高齢者ＲＳウイルスワクチン接種費用助成について",
      },
      { title: "持続可能なごみ収集体制の確保と今後の課題について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-11-30",
    member: "青木雅浩",
    topics: [
      { title: "デジタル関連施策の充実について" },
      { title: "市道における雑草繁茂対策の推進について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-11-30",
    member: "神谷大輔",
    topics: [
      { title: "副市長２人体制について" },
      {
        title:
          "沢野地区南部内水対策事業によりもたらされた安心と避難場所のさらなる確保について",
      },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-11-30",
    member: "八長孝之",
    topics: [{ title: "新たな魅力と賑わいの創出について" }],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-11-30",
    member: "長正祐",
    topics: [{ title: "スポーツを起点とした地域活性化について" }],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-11-30",
    member: "谷之木勇作",
    topics: [
      { title: "本市の社会福祉施策について" },
      { title: "公共施設のキャッシュレス化やＤＸ推進について" },
      { title: "本市の防災対策や空き家等の防犯対策について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-11-30",
    member: "髙野博善",
    topics: [
      { title: "本市の文化財の現状の取り組みと今後のビジョンについて" },
      { title: "物価高騰下における行政区への支援について" },
      { title: "上武地域連携強化について" },
    ],
  },
  {
    sessionName: "令和8年12月定例会",
    date: "2026-11-30",
    member: "川岸靖隆",
    topics: [
      { title: "児童生徒を支える介助員等の配置について" },
      { title: "合併２５周年記念事業開催のことについて" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-02",
    member: "久保田俊",
    topics: [
      {
        title:
          "「beyond OTA すべての可能性は太田から」。の実現に向けた施策について",
      },
      { title: "働く職場として魅力ある太田市役所について" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-02",
    member: "町田正行",
    topics: [
      { title: "本市の防災・減災対策について" },
      { title: "本市の下水道事業について" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-02",
    member: "清水梨花",
    topics: [
      {
        title: "誰もが安心して笑顔で暮らせる太田市をつくる取り組みについて",
        subTopics: [
          "（１）官民連携による経済対策会議の内容と成果について",
          "（２）災害など想定外の事態に備えた対応策について",
          "（３）「シビックプライド」の醸成と太田市の「観光・環境美化」について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-02",
    member: "水野正己",
    topics: [
      { title: "芸術文化振興のための芸術学校の充実について" },
      { title: "介護保険料の引下げについて" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-02",
    member: "尾内謙一",
    topics: [
      { title: "今回本市で発生した豪雨災害への対応について" },
      {
        title: "市民が期待する本市の特色ある事業への対応について",
        subTopics: [
          "（１）太田市ファミリー・サポート・センターの整備について",
          "（２）こども広場Ｂのくにの利用割引券の廃止について",
          "（３）首都圏への通勤、通学補助について",
          "（４）住宅リフォーム補助事業について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-02",
    member: "大川陽一",
    topics: [
      { title: "公共施設マネジメントについて" },
      { title: "コミュニティ・スクールについて" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-01",
    member: "若林卓実",
    topics: [
      { title: "中学校の武道場の空調設備について" },
      { title: "職員の不祥事について" },
      { title: "公用車への企業広告掲載について" },
      { title: "保有する絵画の利活用について" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-01",
    member: "松川翼",
    topics: [
      { title: "保育人材の確保と幼児教育・保育環境の充実について" },
      { title: "不登校対策と多様な学び場の充実について" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-01",
    member: "木村浩明",
    topics: [
      { title: "エアリスベース図書館について" },
      { title: "太田市外三町斎場とね聖苑について" },
      { title: "金山をはじめとする森林の整備と再生について" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-01",
    member: "高橋えみ",
    topics: [{ title: "令和８年７月大雨における市の対応について" }],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-01",
    member: "星野一広",
    topics: [
      { title: "物価高騰から市民生活を守るための支援について" },
      {
        title:
          "令和８年７月豪雨における現時点での検証と人や地域における防災力の充実について",
      },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-01",
    member: "矢部伸幸",
    topics: [
      { title: "冠水対策について" },
      { title: "本市の教育行政について" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-01",
    member: "白石さと子",
    topics: [
      { title: "ライフ・アップおおたの現状と今後について" },
      { title: "空き地等における雑草・樹木繁茂の対策について" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-09-01",
    member: "高木きよし",
    topics: [{ title: "本市の文化財の利活用とその指定について" }],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-08-31",
    member: "髙野博善",
    topics: [{ title: "「太田市独自の交通安全と運転支援」について" }],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-08-31",
    member: "岩瀬僚",
    topics: [
      { title: "群馬大学との連携による「デジタルヘルス」の推進について" },
      { title: "障がいのある方が能力を発揮できる障害者雇用の推進について" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-08-31",
    member: "長正祐",
    topics: [
      { title: "beyond OTAを支える持続可能な公共施設運営について" },
      { title: "～指定管理事業と業務委託事業の現状と課題から～" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-08-31",
    member: "谷之木勇作",
    topics: [
      { title: "本市の認知症政策について" },
      { title: "本市の公共交通の利便性の向上について" },
      { title: "令和８年豪雨災害等を含む防災対策や空き家等の防犯対策について" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-08-31",
    member: "青木雅浩",
    topics: [
      {
        title: "公共施設・公共空間における利活用の方向性について",
        subTopics: [
          "（１）市役所本庁舎、市民会館広場について",
          "（２）駅なか文化館について",
        ],
      },
      { title: "感震ブレーカーの普及促進に向けた取り組みについて" },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-08-31",
    member: "神谷大輔",
    topics: [
      {
        title: "本市の「品格」と、その逆行性が問われる事案について",
        subTopics: [
          "（１）「道の駅おおた」におけるヤマトイモの量目不足販売について",
          "（２）本市直営のメガソーラー事業について",
          "（３）公営葬儀式場の廃止と、廃止による福祉行政における懸念について",
          "（４）公用車への企業広告の掲載と、掲載企業の逮捕事案について",
          "（５）「人と自然にやさしく、品格のあるまち太田」について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年9月定例会",
    date: "2026-08-31",
    member: "山水めぐみ",
    topics: [
      { title: "動物福祉の推進と災害時における動物救護体制の整備について" },
      { title: "16歳未満まちづくり事業について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-16",
    member: "山水めぐみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=16&TYY=2026&TMM=06&TDD=16&NAME=%8ER%90%85%82%DF%82%AE%82%DD&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "市内周遊促進の仕組みづくりについて" }],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-16",
    member: "星野一広",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=16&TYY=2026&TMM=06&TDD=16&NAME=%90%AF%96%EC%88%EA%8DL&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "防犯カメラ設置拡大による防犯体制強化について" },
      {
        title:
          "若者の市内定着と地元産業の活性化に向けた奨学金返還支援の拡充について",
      },
      { title: "物価高騰における修学旅行費補助支援について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-16",
    member: "木村浩明",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=16&TYY=2026&TMM=06&TDD=16&NAME=%96%D8%91%BA%8D%5F%96%BE&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "財政調整基金の活用について" },
      { title: "公共交通の運転手不足対策について" },
      { title: "本市の平和教育について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-16",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=16&TYY=2026&TMM=06&TDD=16&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "交通安全対策について" },
      { title: "児童館の管理運営について" },
      { title: "補助金・助成金制度の現状と今後について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-16",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=16&TYY=2026&TMM=06&TDD=16&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "全市民対象の物価高対策について" },
      { title: "斎場使用料補助の継続について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-16",
    member: "尾内謙一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=16&TYY=2026&TMM=06&TDD=16&NAME=%94%F6%93%E0%8C%AA%88%EA&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "本市の看板政策とも言える魅力（特色）あるまちづくりに向けた施策の展開について",
      },
      {
        title:
          "穂積市長の令和８年度における市政への取り組みと、本市の目指すべき方向性について",
      },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-16",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=16&TYY=2026&TMM=06&TDD=16&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "｢書かないワンストップ窓口｣と市民サービス改革について" }],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-15",
    member: "岩瀬僚",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=15&TYY=2026&TMM=06&TDD=15&NAME=%8A%E2%90%A3%97%BB&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "社会的養護経験者（ケアリーバー）の自立支援について" },
      {
        title: "地域や福祉分野でのeスポーツの活用について",
        subTopics: [
          "（１）eスポーツを活用した地域交流の促進について",
          "（２）eスポーツを活用した高齢者向けの健康活動について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-15",
    member: "八長孝之",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=15&TYY=2026&TMM=06&TDD=15&NAME=%94%AA%92%B7%8DF%94V&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "中東情勢を見据えた本市の行財政運営とリスクマネジメントについて",
      },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-15",
    member: "若林卓実",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=15&TYY=2026&TMM=06&TDD=15&NAME=%8E%E1%97%D1%91%EC%8E%C0&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "交通弱者への支援策について" },
      { title: "子ども達と高齢者を守る防犯対策について" },
      { title: "外国人市民の増加に伴う地域課題について" },
      { title: "北朝鮮による拉致問題について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-15",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=15&TYY=2026&TMM=06&TDD=15&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "民生委員・児童委員の処遇改善について" },
      { title: "福祉施策の充実について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-15",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=15&TYY=2026&TMM=06&TDD=15&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "ごみ集積場の管理とごみ飛散対策について" },
      { title: "資源ごみ回収拠点の利便性と盗難対策について" },
      { title: "路上喫煙及びたばこのポイ捨て対策について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-15",
    member: "矢部伸幸",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=15&TYY=2026&TMM=06&TDD=15&NAME=%96%EE%95%94%90L%8DK&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "農地防災事業の今後について" },
      { title: "本市の防犯対策について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-15",
    member: "高橋えみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=15&TYY=2026&TMM=06&TDD=15&NAME=%8D%82%8B%B4%82%A6%82%DD&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "単身（独居）高齢者の身元保証及び死後事務支援体制の構築について",
      },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-15",
    member: "前田純也",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=15&TYY=2026&TMM=06&TDD=15&NAME=%91O%93c%8F%83%96%E7&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "気候変動から市民の命を守るための熱中症対策について" },
      { title: "持続可能な財政運営に向けたネーミングライツの拡大について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-12",
    member: "川岸靖隆",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=12&TYY=2026&TMM=06&TDD=12&NAME=%90%EC%8A%DD%96%F5%97%B2&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "自転車の安全で適正な利用促進について" },
      {
        title:
          "ロケ誘致を通じた観光振興とフィルムコミッション機能の構築について",
      },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-12",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=12&TYY=2026&TMM=06&TDD=12&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "開設以来、解決に至らない「道の駅おおた」の運営の課題について" },
      { title: "地域の担い手の健全な選任と、その確保について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-12",
    member: "青木雅浩",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=12&TYY=2026&TMM=06&TDD=12&NAME=%90%C2%96%D8%89%EB%8D%5F&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "行財政運営における今後の方向性について" }],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-12",
    member: "髙野博善",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=12&TYY=2026&TMM=06&TDD=12&NAME=%FB%FC%96%EC%94%8E%91P&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "中島飛行機の歴史を未来に活かすことについて" },
      { title: "平均寿命・健康寿命の延伸と中高年向け軽スポーツの推進について" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-12",
    member: "谷之木勇作",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=12&TYY=2026&TMM=06&TDD=12&NAME=%92J%94V%96%D8%97E%8D%EC&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "高齢者や障がい者、介護など、本市の社会福祉政策について" },
      { title: "防災・減災への取り組みについて" },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-12",
    member: "長正祐",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=12&TYY=2026&TMM=06&TDD=12&NAME=%92%B7%90%B3%97S&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "本市のスポーツ施設の活用による財源確保と生涯スポーツの推進について",
      },
    ],
  },
  {
    sessionName: "令和8年6月定例会",
    date: "2026-06-12",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=06&FDD=12&TYY=2026&TMM=06&TDD=12&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82W%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "パラスポーツの推進について" },
      {
        title:
          "「自動車のまち太田」における陸運局誘致及びご当地ナンバーを活用したブランド強化について",
      },
      { title: "地域活性化につながる国際交流の推進について" },
    ],
  },
  {
    sessionName: "令和8年3月定例会",
    date: "2026-02-26",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=02&FDD=26&TYY=2026&TMM=02&TDD=26&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82W%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和８年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）子育て支援の方向性について",
          "（２）外国人児童・幼児の日本語教育について",
          "（３）今後の国際姉妹都市・友好都市の交流について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年3月定例会",
    date: "2026-02-26",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=02&FDD=26&TYY=2026&TMM=02&TDD=26&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82W%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "市民の『安全・安心な暮らし』に資するための令和８年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）市民の安全・安心な暮らしの確保について",
          "（２）インフラマネジメントの現状と計画性について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年3月定例会",
    date: "2026-02-26",
    member: "仁藤すぐる",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=02&FDD=26&TYY=2026&TMM=02&TDD=26&NAME=%90m%93%A1%82%B7%82%AE%82%E9&TITL=%97%DF%98a%82W%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和８年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）太田駅南口再開発について",
          "（２）デジタル地域通貨事業について",
          "（３）行政ＤＸの推進について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年3月定例会",
    date: "2026-02-26",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=02&FDD=26&TYY=2026&TMM=02&TDD=26&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82W%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "公共工事における労務単価の末端下請業者までの保障について" },
      { title: "請負労働者支援について" },
      { title: "ひとづくり―芸術学校事業・予算の確保について" },
      { title: "職員の処分後の人事配置について" },
    ],
  },
  {
    sessionName: "令和8年3月定例会",
    date: "2026-02-25",
    member: "松浦武志",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=02&FDD=25&TYY=2026&TMM=02&TDD=25&NAME=%8F%BC%89Y%95%90%8Eu&TITL=%97%DF%98a%82W%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和８年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）令和８年度予算編成について",
          "（２）第３次太田市総合計画 第２次実施計画の推進について",
          "（３）ミライにつながる産業振興について",
          "（４）快適な地域交通の推進について",
          "（５）市民に寄り添うデジタルシフトについて",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年3月定例会",
    date: "2026-02-25",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=02&FDD=25&TYY=2026&TMM=02&TDD=25&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82W%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和８年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）令和８年度予算編成について",
          "（２）第３次太田市総合計画第２次実施計画の推進について",
          "（３）子育て支援について",
          "（４）空き家対策について",
          "（５）観光振興について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年3月定例会",
    date: "2026-02-25",
    member: "久保田俊",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=02&FDD=25&TYY=2026&TMM=02&TDD=25&NAME=%8Bv%95%DB%93c%8Fr&TITL=%97%DF%98a%82W%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和８年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）新年度予算及び財政運営について",
          "（２）職員体制について",
          "（３）子育て支援事業について",
          "（４）公共交通政策について",
          "（５）まちづくり施策について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年3月定例会",
    date: "2026-02-25",
    member: "前田純也",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=02&FDD=25&TYY=2026&TMM=02&TDD=25&NAME=%91O%93c%8F%83%96%E7&TITL=%97%DF%98a%82W%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和８年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）予算編成について",
          "（２）公共施設等総合管理計画及び個別施設計画について",
          "（３）不登校対策について",
          "（４）ひとり親世帯への支援について",
          "（５）災害対策について",
        ],
      },
    ],
  },
  {
    sessionName: "令和8年3月定例会",
    date: "2026-02-25",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2026&FMM=02&FDD=25&TYY=2026&TMM=02&TDD=25&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82W%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和８年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）令和８年度予算編成について",
          "（２）太田市マネジメントシステムについて",
          "（３）農業振興について",
          "（４）「支え合い」の強化について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-02",
    member: "矢部伸幸",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=02&TYY=2025&TMM=12&TDD=02&NAME=%96%EE%95%94%90L%8DK&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "エアリススケートパーク太田の現状と今後について" },
      { title: "子育ての見守りと支援について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-02",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=02&TYY=2025&TMM=12&TDD=02&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "地域包括支援センターの機能強化と持続可能な地域包括ケア体制について",
      },
      {
        title:
          "太田ブランドの創出に向けた観光施策と地域イベント・情報発信戦略について",
      },
      { title: "渋滞緩和と公共交通の充実を通じた暮らしやすい都市形成について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-02",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=02&TYY=2025&TMM=12&TDD=02&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "藪塚本町地区における中央公民館の移転、保健センター廃止など公共施設再編について",
      },
      { title: "２０２６年度予算編成方針について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-02",
    member: "八長孝之",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=02&TYY=2025&TMM=12&TDD=02&NAME=%94%AA%92%B7%8DF%94V&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "多文化共生の推進について" },
      { title: "本市の組織体制について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-02",
    member: "尾内謙一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=02&TYY=2025&TMM=12&TDD=02&NAME=%94%F6%93%E0%8C%AA%88%EA&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和８年度の予算編成について",
        subTopics: [
          "（１）第３次太田市総合計画を踏まえた新年度の予算措置と本市の財政状況について",
          "（２）現下の物価高やトランプ関税の市内経済に与える影響について",
        ],
      },
      {
        title: "本市が取り組む子育て支援策の充実について",
        subTopics: [
          "（１）義務教育現場における発達障がい児の現状と今後の対応について",
          "（２）幼稚園・こども園等における発達障がい児の現状と今後の対応について",
          "（３）本市の子育て支援を担う太田市ファミリー・サポート・センター事業の更なる充実について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-02",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=02&TYY=2025&TMM=12&TDD=02&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市のひきこもりの現状と課題について" },
      { title: "本市の公共施設等総合管理計画について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-01",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=01&TYY=2025&TMM=12&TDD=01&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "「道の駅おおた」「旧おおた・北茨城交流物産館」を巡る「選定」の検証について",
      },
      { title: "入札におけるインセンティブ発注について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-01",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=01&TYY=2025&TMM=12&TDD=01&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "王子山公園墓地の分譲条件の緩和について" },
      { title: "太田市長旗争奪東日本還暦軟式野球大会（太田市長杯）について" },
      { title: "働きやすい職場づくりについて" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-01",
    member: "渡辺謙一郎",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=01&TYY=2025&TMM=12&TDD=01&NAME=%93n%95%D3%8C%AA%88%EA%98Y&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "日銀金利利上げ局面における地域経済の受け皿と制度融資による成長支援について",
      },
      {
        title:
          "渡良瀬川におけるクマ出没対策と広域連携危機管理体制の強化について",
      },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-01",
    member: "仁藤すぐる",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=01&TYY=2025&TMM=12&TDD=01&NAME=%90m%93%A1%82%B7%82%AE%82%E9&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "潜在保育士の復帰支援と保育現場の負担軽減について" },
      { title: "市長公約「有機農産物の利用促進」と学校給食への展開について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-01",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=01&TYY=2025&TMM=12&TDD=01&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "文化を育てるまちづくりについて" },
      { title: "こども計画策定について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-01",
    member: "高橋えみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=01&TYY=2025&TMM=12&TDD=01&NAME=%8D%82%8B%B4%82%A6%82%DD&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "カスタマーハラスメント対策について" }],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-01",
    member: "久保田俊",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=01&TYY=2025&TMM=12&TDD=01&NAME=%8Bv%95%DB%93c%8Fr&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "太田市都市計画マスタープランにみる本市の土地利用について" },
      { title: "スポーツでまちを盛り上げる施策について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-12-01",
    member: "高木きよし",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=12&FDD=01&TYY=2025&TMM=12&TDD=01&NAME=%8D%82%96%D8%82%AB%82%E6%82%B5&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市のまつりの支援について" },
      { title: "長楽寺境内の蓮池の課題について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-11-28",
    member: "長正祐",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=11&FDD=28&TYY=2025&TMM=11&TDD=28&NAME=%92%B7%90%B3%97S&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市のブランド化に向けた現状と課題、そして今後の展開について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-11-28",
    member: "髙野博善",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=11&FDD=28&TYY=2025&TMM=11&TDD=28&NAME=%FB%FC%96%EC%94%8E%91P&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "本市の自動車産業が行うモータースポーツ活動を通じた地域の活力増進、ＰＲと支援のあり方について",
      },
      { title: "単身生活者の増加に対応した公営納骨施設の今後について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-11-28",
    member: "青木雅浩",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=11&FDD=28&TYY=2025&TMM=11&TDD=28&NAME=%90%C2%96%D8%89%EB%8D%5F&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "こども・子育て支援の推進について" },
      { title: "市民・地域住民との対話を通じた行政運営について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-11-28",
    member: "谷之木勇作",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=11&FDD=28&TYY=2025&TMM=11&TDD=28&NAME=%92J%94V%96%D8%97E%8D%EC&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "空き家対策の推進と空き家の有効活用について" },
      { title: "介護職への支援について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-11-28",
    member: "高田靖",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=11&FDD=28&TYY=2025&TMM=11&TDD=28&NAME=%8D%82%93c%96%F5&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "１市２制度のまま停滞している都市計画について" },
      { title: "令和８年度予算編成に向けた基本的な考え方について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-11-28",
    member: "岩瀬僚",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=11&FDD=28&TYY=2025&TMM=11&TDD=28&NAME=%8A%E2%90%A3%97%BB&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "学校におけるオーバードーズ対策と学校薬剤師との連携について" },
      { title: "東武鉄道との連携による誘客事業について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-11-28",
    member: "前田純也",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=11&FDD=28&TYY=2025&TMM=11&TDD=28&NAME=%91O%93c%8F%83%96%E7&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "集会所における防犯対策の強化等について" },
      { title: "ごみステーション管理における諸課題について" },
    ],
  },
  {
    sessionName: "令和7年12月定例会",
    date: "2025-11-28",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=11&FDD=28&TYY=2025&TMM=11&TDD=28&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82V%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "放課後デイサービスの支援体制強化について" },
      { title: "病児・病後児保育の現状と今後の体制強化について" },
      { title: "部活動の地域移行を見据えた学校施設等利用体制の整備について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-08",
    member: "高木きよし",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=08&TYY=2025&TMM=09&TDD=08&NAME=%8D%82%96%D8%82%AB%82%E6%82%B5&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "中島知久平翁立像の移設について" },
      { title: "太田西部幹線の南進の推進について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-08",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=08&TYY=2025&TMM=09&TDD=08&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の教育の諸課題について",
        subTopics: [
          "（１）北の杜学園とコミュニティスクールについて",
          "（２）不登校児童生徒の現状と課題について",
          "（３）５歳児健診と発達障がい児者の支援について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-08",
    member: "渡辺謙一郎",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=08&TYY=2025&TMM=09&TDD=08&NAME=%93n%95%D3%8C%AA%88%EA%98Y&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "アメリカで導入された自動車関連の関税対策について" },
      { title: "太田警察署との連携による安全安心なまちづくりの推進について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-08",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=08&TYY=2025&TMM=09&TDD=08&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "公共交通政策の充実について" },
      { title: "市における障がい者の法定雇用率未達成の是正について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-08",
    member: "尾内謙一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=08&TYY=2025&TMM=09&TDD=08&NAME=%94%F6%93%E0%8C%AA%88%EA&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "穂積市長の政治姿勢について" },
      { title: "副市長の登用とその責務について" },
      {
        title:
          "「活力あふれるまち太田」の次代に向けたまちづくりの推進と今後の市政運営について",
      },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-05",
    member: "山水めぐみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=05&TYY=2025&TMM=09&TDD=05&NAME=%8ER%90%85%82%DF%82%AE%82%DD&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "補助金等の適正な執行と透明性の確保について" }],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-05",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=05&TYY=2025&TMM=09&TDD=05&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "難病患者への支援について",
        subTopics: [
          "（１）医療的支援・福祉的支援について",
          "（２）啓発事業への共催・後援について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-05",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=05&TYY=2025&TMM=09&TDD=05&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "「道の駅おおた」における出荷者との関係悪化の清算に向けた取り組みについて",
      },
      { title: "共助を育む「地域の担い手」の健全な確保について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-05",
    member: "若林卓実",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=05&TYY=2025&TMM=09&TDD=05&NAME=%8E%E1%97%D1%91%EC%8E%C0&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "投票率向上に向けた本市の取り組みについて" },
      { title: "市内経済活性化事業について" },
      {
        title:
          "デジタルデバイド（情報格差）の解消に向けた本市の取り組みについて",
      },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-05",
    member: "高橋えみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=05&TYY=2025&TMM=09&TDD=05&NAME=%8D%82%8B%B4%82%A6%82%DD&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "市営住宅の諸課題について" },
      { title: "保育施設における熱中症対策について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-05",
    member: "仁藤すぐる",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=05&TYY=2025&TMM=09&TDD=05&NAME=%90m%93%A1%82%B7%82%AE%82%E9&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "１％まちづくり事業と地域コミュニティの活性化について" },
      { title: "人口減少社会における本市の将来像について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-05",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=05&TYY=2025&TMM=09&TDD=05&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "高齢者の金銭・財産管理について" },
      { title: "子どもの金融経済教育について" },
      { title: "本市の道路交通指導について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-04",
    member: "川岸靖隆",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=04&TYY=2025&TMM=09&TDD=04&NAME=%90%EC%8A%DD%96%F5%97%B2&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "リチウムイオン電池の火災予防と回収体制の充実について" },
      { title: "民間の力と関係人口で拓く太田の未来について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-04",
    member: "髙野博善",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=04&TYY=2025&TMM=09&TDD=04&NAME=%8D%82%96%EC%94%8E%91P&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "市外からの交流人口増加を活かした観光事業の強化について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-04",
    member: "青木雅浩",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=04&TYY=2025&TMM=09&TDD=04&NAME=%90%C2%96%D8%89%EB%8D%5F&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "街路樹の管理について" },
      { title: "災害への備えについて" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-04",
    member: "長正祐",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=04&TYY=2025&TMM=09&TDD=04&NAME=%92%B7%90%B3%97S&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市の持続可能な行政運営に向けた事業の選択と集中について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-04",
    member: "谷之木勇作",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=04&TYY=2025&TMM=09&TDD=04&NAME=%92J%94V%96%D8%97E%8D%EC&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "防犯・防災対策について" },
      { title: "アピアランスケアの拡充について" },
      { title: "酷暑・熱中症対策について" },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-04",
    member: "木村浩明",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=04&TYY=2025&TMM=09&TDD=04&NAME=%96%D8%91%BA%8D%5F%96%BE&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "補助金の一元的見える化とさらなる適正化について",
        subTopics: [
          "（１）補助金の一元的見える化について",
          "（２）補助金の見直しと適正化について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年9月定例会",
    date: "2025-09-04",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=09&FDD=04&TYY=2025&TMM=09&TDD=04&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82V%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "発達障がいの早期発見・早期療育体制の整備と連携強化について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-17",
    member: "前田純也",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=17&TYY=2025&TMM=06&TDD=17&NAME=%91O%93c%8F%83%96%E7&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "平和祈念展示資料室を活用した取り組みについて" },
      { title: "今年度における防災対策の取り組みについて" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-17",
    member: "高木きよし",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=17&TYY=2025&TMM=06&TDD=17&NAME=%8D%82%96%D8%82%AB%82%E6%82%B5&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "幼児教育・保育の無償化について" },
      { title: "本市の治水対策について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-17",
    member: "木村浩明",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=17&TYY=2025&TMM=06&TDD=17&NAME=%96%D8%91%BA%8D%5F%96%BE&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "学習スペースの拡充について" },
      { title: "本市の公共交通について" },
      { title: "本市の都市計画について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-17",
    member: "町田正行",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=17&TYY=2025&TMM=06&TDD=17&NAME=%92%AC%93c%90%B3%8Ds&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市の農業政策について" },
      { title: "本市の１％まちづくり事業について" },
      { title: "藪塚地区の土地利用について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-17",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=17&TYY=2025&TMM=06&TDD=17&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "開かれた市政運営について" },
      { title: "インフラ老朽化対策について" },
      { title: "少子化対策について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-17",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=17&TYY=2025&TMM=06&TDD=17&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "市民の政治への関心と投票率を高める取り組みについて" },
      { title: "新しい時代の職員育成について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-17",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=17&TYY=2025&TMM=06&TDD=17&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市のまちづくりについて",
        subTopics: [
          "（１）大光院を中心としたまちづくりについて",
          "（２）太田駅南口周辺のウォーカブルなまちづくりについて",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-16",
    member: "八長孝之",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=16&TYY=2025&TMM=06&TDD=16&NAME=%94%AA%92%B7%8DF%94V&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "聴覚障がい者への支援体制の拡充について" }],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-16",
    member: "高田靖",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=16&TYY=2025&TMM=06&TDD=16&NAME=%8D%82%93c%96%F5&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "水質環境保全に向けた下水道等事業の推進について" },
      { title: "滞納の現状と今後の徴収体制について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-16",
    member: "若林卓実",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=16&TYY=2025&TMM=06&TDD=16&NAME=%8E%E1%97%D1%91%EC%8E%C0&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市の子ども・子育て支援政策について" },
      { title: "本市の障がい者福祉政策について" },
      { title: "本市の自殺対策について" },
      { title: "本市の教育行政方針について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-16",
    member: "高橋えみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=16&TYY=2025&TMM=06&TDD=16&NAME=%8D%82%8B%B4%82%A6%82%DD&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "市長公約について",
        subTopics: [
          "（１）『研究とイノベーションが生まれるまち・太田市』の実現に向けた行政の取り組みと今後について",
          "（２）『物価高への支援策・お米にも使えるクーポンの配布』について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-16",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=16&TYY=2025&TMM=06&TDD=16&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "陳情案件の早期対応について" },
      { title: "スポーツ施設の再編と公園の整備について" },
      { title: "文化財等の管理について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-16",
    member: "久保田俊",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=16&TYY=2025&TMM=06&TDD=16&NAME=%8Bv%95%DB%93c%8Fr&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "太田強戸スマートインターチェンジ周辺開発について" },
      { title: "市長の施政方針と市政運営について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-16",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=16&TYY=2025&TMM=06&TDD=16&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "指定管理者の運営による「道の駅おおた」の検証と課題について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-16",
    member: "仁藤すぐる",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=16&TYY=2025&TMM=06&TDD=16&NAME=%90m%93%A1%82%B7%82%AE%82%E9&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "市庁舎への喫煙所設置と分煙環境整備について" },
      {
        title:
          "太田市環境、景観等と太陽光発電設備設置事業との調和に関する条例と今後について",
      },
      { title: "外国人への生活保護支給について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-13",
    member: "青木雅浩",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=13&TYY=2025&TMM=06&TDD=13&NAME=%90%C2%96%D8%89%EB%8D%5F&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "情報発信について" }, { title: "公共交通について" }],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-13",
    member: "長正祐",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=13&TYY=2025&TMM=06&TDD=13&NAME=%92%B7%90%B3%97S&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市におけるＡＩの活用状況と課題、そして今後の展開について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-13",
    member: "髙野博善",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=13&TYY=2025&TMM=06&TDD=13&NAME=%8D%82%96%EC%94%8E%91P&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "「ものづくりミュージアム構想」の検討について" },
      { title: "物価高とトランプ関税に対応する経済支援策について" },
      { title: "「文化財保存活用地域計画」の認定を目指すことについて" },
      { title: "空き家対策の拡充について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-13",
    member: "谷之木勇作",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=13&TYY=2025&TMM=06&TDD=13&NAME=%92J%94V%96%D8%97E%8D%EC&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "地域活性化の取り組みについて" },
      { title: "高齢者や介護など社会福祉の取り組みについて" },
      { title: "災害対策について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-13",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=13&TYY=2025&TMM=06&TDD=13&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "産後ケアについて" },
      { title: "消防体制について" },
      { title: "渡良瀬スポーツ広場について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-13",
    member: "川岸靖隆",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=13&TYY=2025&TMM=06&TDD=13&NAME=%90%EC%8A%DD%96%F5%97%B2&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "近年の物価高に対する支援等について" },
      { title: "教育現場の不審者対策について" },
    ],
  },
  {
    sessionName: "令和7年6月定例会",
    date: "2025-06-13",
    member: "岩瀬僚",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=06&FDD=13&TYY=2025&TMM=06&TDD=13&NAME=%8A%E2%90%A3%97%BB&TITL=%97%DF%98a%82V%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市の自殺対策について" },
      { title: "本市のフードバンク事業について" },
    ],
  },
  {
    sessionName: "令和7年3月定例会",
    date: "2025-02-27",
    member: "岩瀬僚",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=02&FDD=27&TYY=2025&TMM=02&TDD=27&NAME=%8A%E2%90%A3%97%BB&TITL=%97%DF%98a%82V%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和７年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）インクルーシブ教育について",
          "（２）農福連携について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年3月定例会",
    date: "2025-02-27",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=02&FDD=27&TYY=2025&TMM=02&TDD=27&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82V%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "本市の消防行政及び災害対応について" }],
  },
  {
    sessionName: "令和7年3月定例会",
    date: "2025-02-27",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=02&FDD=27&TYY=2025&TMM=02&TDD=27&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82V%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "太田駅南口第三・第四地区市街地再開発事業、桐生大学誘致について",
      },
      { title: "市営住宅の入居要件の拡大について" },
      { title: "介護事業所への物価高対策・処遇改善支援について" },
    ],
  },
  {
    sessionName: "令和7年3月定例会",
    date: "2025-02-27",
    member: "尾内謙一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=02&FDD=27&TYY=2025&TMM=02&TDD=27&NAME=%94%F6%93%E0%8C%AA%88%EA&TITL=%97%DF%98a%82V%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和７年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）第３次太田市総合計画の推進と次代に向けたまちづくりについて",
          "（２）本市から東京圏に通う通勤・通学者への交通費（東武鉄道特急料金）の助成について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年3月定例会",
    date: "2025-02-27",
    member: "矢部伸幸",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=02&FDD=27&TYY=2025&TMM=02&TDD=27&NAME=%96%EE%95%94%90L%8DK&TITL=%97%DF%98a%82V%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和７年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）長期的な健全財政を維持する予算編成について",
          "（２）本市の健康増進事業と認知症予防について",
          "（３）市民サービスの向上について",
          "（４）本市の行政を中心とした農業政策について",
          "（５）取り残されない教育環境の整備について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年3月定例会",
    date: "2025-02-26",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=02&FDD=26&TYY=2025&TMM=02&TDD=26&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82V%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和７年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１） 予算編成について",
          "（２） 太田駅周辺土地区画整理事業について",
          "（３） 太田駅南口周辺のまちづくりについて",
          "（４） 公共施設等総合管理計画について",
          "（５） 金山再生プロジェクトについて",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年3月定例会",
    date: "2025-02-26",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=02&FDD=26&TYY=2025&TMM=02&TDD=26&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82V%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和７年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）令和７年度の予算編成と行政運営について",
          "（２）農業振興について",
          "（３）教育行政について",
          "（４）スポーツ・芸術文化の振興について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年3月定例会",
    date: "2025-02-26",
    member: "松浦武志",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=02&FDD=26&TYY=2025&TMM=02&TDD=26&NAME=%8F%BC%89Y%95%90%8Eu&TITL=%97%DF%98a%82V%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和７年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）令和７年度予算編成について",
          "（２）第３次太田市総合計画 第１次実施計画の推進について",
          "（３）産業の活性化について",
          "（４）安全・安心なまちづくりについて",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年3月定例会",
    date: "2025-02-26",
    member: "星野一広",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=02&FDD=26&TYY=2025&TMM=02&TDD=26&NAME=%90%AF%96%EC%88%EA%8DL&TITL=%97%DF%98a%82V%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和７年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）予算編成について",
          "（２）南一番街通りリニューアルと活性化について",
          "（３）人材確保のための企業支援について",
          "（４）子育て支援について",
          "（５）給付型奨学金について",
          "（６）帯状疱疹ワクチン定期接種について",
          "（７）高齢化社会に対する施策について",
        ],
      },
    ],
  },
  {
    sessionName: "令和7年3月定例会",
    date: "2025-02-26",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2025&FMM=02&FDD=26&TYY=2025&TMM=02&TDD=26&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82V%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和７年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）ユーランド新田について",
          "（２）本市の公共施設の維持管理に係る財政負担について",
          "（３）交流人口の獲得について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-29",
    member: "星野一広",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=29&TYY=2024&TMM=11&TDD=29&NAME=%90%AF%96%EC%88%EA%8DL&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "農業者支援の拡充について" },
      { title: "高齢者の運転免許証自主返納サポートの充実について" },
      { title: "戦後８０年を記念する本市事業について" },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-29",
    member: "渡辺謙一郎",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=29&TYY=2024&TMM=11&TDD=29&NAME=%93n%95%D3%8C%AA%88%EA%98Y&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "プロスポーツ及びトップレベルスポーツを活用したスポーツの振興と本市の魅力向上について",
      },
      { title: "こども達へのメディアリテラシー教育について" },
      { title: "除草事業の現状と今後の改善について" },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-29",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=29&TYY=2024&TMM=11&TDD=29&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "観光資源・文化財の現状と今後の取り組みと地域経済活性化策について",
        subTopics: [
          "（１）観光資源の整備状況と本市２０周年の取り組みについて",
          "（２）文化財の整備状況と本市２０周年の取り組みについて",
          "（３）新たな観光資源の創出について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-29",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=29&TYY=2024&TMM=11&TDD=29&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "北の杜学園のテニスコート地下に埋没している可能性が、極めて高いと市史から読み取れる不発弾の探査・処理について",
      },
      { title: "環境や景観と調和のとれた営農型太陽光発電の設置について" },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-29",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=29&TYY=2024&TMM=11&TDD=29&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の健康づくりとまちづくりについて",
        subTopics: [
          "（１）本市の健康づくりについて",
          "（２）ウォーカブルなまちづくりについて",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-28",
    member: "山水めぐみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=28&TYY=2024&TMM=11&TDD=28&NAME=%8ER%90%85%82%DF%82%AE%82%DD&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "第三セクターの方向性について" }],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-28",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=28&TYY=2024&TMM=11&TDD=28&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市におけるマネジメントシステムと文書主義について" },
      { title: "本市における地域農業の展望について" },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-28",
    member: "高木きよし",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=28&TYY=2024&TMM=11&TDD=28&NAME=%8D%82%96%D8%82%AB%82%E6%82%B5&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "本市の歴史資産の利活用について" }],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-28",
    member: "前田純也",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=28&TYY=2024&TMM=11&TDD=28&NAME=%91O%93c%8F%83%96%E7&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "特殊詐欺等から高齢者を守るための施策について" },
      { title: "特定疾患等患者に対する支援の強化について" },
      { title: "特定外来生物セアカゴケグモに対する注意喚起について" },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-28",
    member: "高橋えみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=28&TYY=2024&TMM=11&TDD=28&NAME=%8D%82%8B%B4%82%A6%82%DD&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "包括的性教育について" }],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-28",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=28&TYY=2024&TMM=11&TDD=28&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "放課後児童クラブ・こどもプラッツの充実について" }],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-28",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=28&TYY=2024&TMM=11&TDD=28&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "損害賠償に係る専決処分の内容と対応について" },
      { title: "１％まちづくり事業の現状と課題について" },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-27",
    member: "八長孝之",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=27&TYY=2024&TMM=11&TDD=27&NAME=%94%AA%92%B7%8DF%94V&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "本市における脱炭素の取り組みについて" }],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-27",
    member: "髙野博善",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=27&TYY=2024&TMM=11&TDD=27&NAME=%8D%82%96%EC%94%8E%91P&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の魅力をアピールする取り組みについて",
        subTopics: [
          "（１）市外でのアピール活動の強化について",
          "（２）スバル360を本市のアイコンのひとつとして活用することについて",
          "（３）新田氏の歴史をアピールすることについて",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-27",
    member: "谷之木勇作",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=27&TYY=2024&TMM=11&TDD=27&NAME=%92J%94V%96%D8%97E%8D%EC&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "教育・保育環境向上の取り組みについて" },
      { title: "本市の住宅政策について" },
      { title: "高齢者へのサポートについて" },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-27",
    member: "青木雅浩",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=27&TYY=2024&TMM=11&TDD=27&NAME=%90%C2%96%D8%89%EB%8D%5F&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "不登校児童生徒への対応について" }],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-27",
    member: "川岸靖隆",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=27&TYY=2024&TMM=11&TDD=27&NAME=%90%EC%8A%DD%96%F5%97%B2&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "小・中・義務教育学校のエアコンの整備について" },
      { title: "水辺や池のある公園等の整備について" },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-27",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=27&TYY=2024&TMM=11&TDD=27&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市の人事管理について" },
      { title: "小中学校の教育環境について" },
    ],
  },
  {
    sessionName: "令和6年12月定例会",
    date: "2024-11-27",
    member: "仁藤すぐる",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=11&FDD=27&TYY=2024&TMM=11&TDD=27&NAME=%90m%93%A1%82%B7%82%AE%82%E9&TITL=%97%DF%98a%82U%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "パブリックコメントの現状と拡充について" },
      { title: "太陽光発電設備の火災時の対応について" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-05",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=05&TYY=2024&TMM=09&TDD=05&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "妊娠・出産から育児まで切れ目のない子ども支援事業について" },
      { title: "都市計画道路整備事業の現状と今後について" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-05",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=05&TYY=2024&TMM=09&TDD=05&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市における農業・農家・農地を守る取り組みについて" },
      {
        title: "地方自治体としての本市における監査とその果たすべき機能について",
      },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-05",
    member: "矢部伸幸",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=05&TYY=2024&TMM=09&TDD=05&NAME=%96%EE%95%94%90L%8DK&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "本市の景観を重視した公園管理について" }],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-05",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=05&TYY=2024&TMM=09&TDD=05&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "公共工事や委託など公契約制度の充実について" }],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-05",
    member: "尾内謙一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=05&TYY=2024&TMM=09&TDD=05&NAME=%94%F6%93%E0%8C%AA%88%EA&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "王子山公園（北部運動公園）の今後の整備計画と利活用について" },
      { title: "本市の持続可能なまちづくりと定住化に向けた取り組みについて" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-05",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=05&TYY=2024&TMM=09&TDD=05&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の不登校児童生徒の現状と課題について",
        subTopics: [
          "（１）フリースクールの概要と現状について",
          "（２）不登校児童生徒の現状と課題について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-04",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=04&TYY=2024&TMM=09&TDD=04&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "小中学校の熱中症対策について" },
      { title: "選挙体制の新たな取り組みについて" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-04",
    member: "前田純也",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=04&TYY=2024&TMM=09&TDD=04&NAME=%91O%93c%8F%83%96%E7&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "学校部活動の現状と今後の取り組みについて" },
      { title: "熱中症対策への取り組みについて" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-04",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=04&TYY=2024&TMM=09&TDD=04&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の保育・教育体制等の充実について",
        subTopics: [
          "（１）就学前教育・保育体制の充実・強化について",
          "（２）学校教育体制の充実及び放課後の支援のあり方について",
        ],
      },
      { title: "交通事故防止・渋滞緩和に向けた取り組みについて" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-04",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=04&TYY=2024&TMM=09&TDD=04&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "本市のこども施策について" }],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-04",
    member: "松浦武志",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=04&TYY=2024&TMM=09&TDD=04&NAME=%8F%BC%89Y%95%90%8Eu&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "行政施設への公衆無線LANの整備状況について" },
      { title: "市営バスの停留所の環境整備について" },
      { title: "市営駐車場料金の見える化とキャッシュレス化について" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-04",
    member: "高橋えみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=04&TYY=2024&TMM=09&TDD=04&NAME=%8D%82%8B%B4%82%A6%82%DD&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "ファミリー・サポート・センター事業並びにママヘルプ事業について",
      },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-04",
    member: "町田正行",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=04&TYY=2024&TMM=09&TDD=04&NAME=%92%AC%93c%90%B3%8Ds&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市の農業政策について" },
      { title: "本市の公園整備について" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-03",
    member: "谷之木勇作",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=03&TYY=2024&TMM=09&TDD=03&NAME=%92J%94V%96%D8%97E%8D%EC&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "児童や高齢者などへの虐待防止について" },
      { title: "防災対策について" },
      { title: "保育士などの保育者への支援について" },
      { title: "子どもから若者までの支援について" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-03",
    member: "髙野博善",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=03&TYY=2024&TMM=09&TDD=03&NAME=%8D%82%96%EC%94%8E%91P&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "運転寿命向上のための取り組みについて" },
      { title: "太田市尾島ＲＣスカイポートのイベントへの活用について" },
      { title: "新キャラクター「ＮＥＯＴＡ」の活用・運用について" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-03",
    member: "青木雅浩",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=03&TYY=2024&TMM=09&TDD=03&NAME=%90%C2%96%D8%89%EB%8D%5F&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "遊休不動産の利活用について" }],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-03",
    member: "岩瀬僚",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=03&TYY=2024&TMM=09&TDD=03&NAME=%8A%E2%90%A3%97%BB&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "インクルーシブ防災について" },
      { title: "インターネット上の人権侵害と差別されない権利について" },
      { title: "手話コミュニケーションのできる職員の育成について" },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-03",
    member: "高木きよし",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=03&TYY=2024&TMM=09&TDD=03&NAME=%8D%82%96%D8%82%AB%82%E6%82%B5&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "流域治水プロジェクトと本市の更なる雨水対策について" }],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-03",
    member: "仁藤すぐる",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=03&TYY=2024&TMM=09&TDD=03&NAME=%90m%93%A1%82%B7%82%AE%82%E9&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の予防接種について",
        subTopics: [
          "（１）ＨＰＶワクチンについて",
          "（２）自己増殖型ワクチン（レプリコンワクチン）について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年9月定例会",
    date: "2024-09-03",
    member: "山水めぐみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=09&FDD=03&TYY=2024&TMM=09&TDD=03&NAME=%8ER%90%85%82%DF%82%AE%82%DD&TITL=%97%DF%98a%82U%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "思いやり駐車場について" }],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-18",
    member: "若林卓実",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=18&TYY=2024&TMM=06&TDD=18&NAME=%8E%E1%97%D1%91%EC%8E%C0&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "ゴミステーションについて" },
      { title: "災害対策について" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-18",
    member: "矢部伸幸",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=18&TYY=2024&TMM=06&TDD=18&NAME=%96%EE%95%94%90L%8DK&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "多文化共生のための環境整備について" }],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-18",
    member: "星野一広",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=18&TYY=2024&TMM=06&TDD=18&NAME=%90%AF%96%EC%88%EA%8DL&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "多文化共生センターと外国人児童生徒教育について" },
      { title: "奨学金の拡充等における若者支援の充実について" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-18",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=18&TYY=2024&TMM=06&TDD=18&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "農業振興と耕作放棄地の再生について" },
      { title: "農業振興と都市計画について" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-18",
    member: "尾内謙一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=18&TYY=2024&TMM=06&TDD=18&NAME=%94%F6%93%E0%8C%AA%88%EA&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の今後の地域振興と各行政センターの役割について",
        subTopics: [
          "（１）各地区が抱える諸課題と市としての対応について",
          "（２）各行政センターへの職員配置について",
          "（３）地域振興と財政方針について",
        ],
      },
      {
        title:
          "太田強戸スマートインターチェンジの周辺整備と周辺施設の活用について",
        subTopics: [
          "（１）八王子山公園（北部運動公園）の今後の整備と利活用について",
          "（２）インターチェンジ隣接の市有地の現状と今後の活用について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-18",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=18&TYY=2024&TMM=06&TDD=18&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市のシンボル金山と大光院の今後について" },
      { title: "中心市街地の活性化と再開発事業について" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-17",
    member: "岩瀬僚",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=17&TYY=2024&TMM=06&TDD=17&NAME=%8A%E2%90%A3%97%BB&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "認知症と向き合う「幸齢社会」の実現について" },
      { title: "無料学習支援による「教育格差」の解消について" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-17",
    member: "高木きよし",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=17&TYY=2024&TMM=06&TDD=17&NAME=%8D%82%96%D8%82%AB%82%E6%82%B5&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "太田市国土強靭化地域計画の推進について" }],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-17",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=17&TYY=2024&TMM=06&TDD=17&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "通学路交通安全プログラムについて" },
      { title: "本市の公文書管理・情報公開制度及び行政の透明性の確保について" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-17",
    member: "木村浩明",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=17&TYY=2024&TMM=06&TDD=17&NAME=%96%D8%91%BA%8D%5F%96%BE&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "プログラミング学校の現状と今後の展開について" },
      { title: "公園の屋外トイレの改修について" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-17",
    member: "前田純也",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=17&TYY=2024&TMM=06&TDD=17&NAME=%91O%93c%8F%83%96%E7&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "孤独・孤立対策推進法の施行に伴う課題並びに今後の取り組みについて",
      },
      {
        title:
          "第６次「学校図書館図書整備等５か年計画」に基づく学校図書館の整備について",
      },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-17",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=17&TYY=2024&TMM=06&TDD=17&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "妊産婦の支援について" },
      { title: "スポーツ推進のまちづくりについて" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-17",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=17&TYY=2024&TMM=06&TDD=17&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "本市の道路交通網の現状課題と対策について" }],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-17",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=17&TYY=2024&TMM=06&TDD=17&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "健康づくりについて" },
      { title: "循環型社会の現状と取り組みについて" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-14",
    member: "谷之木勇作",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=14&TYY=2024&TMM=06&TDD=14&NAME=%92J%94V%96%D8%97E%8D%EC&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "太田駅周辺土地区画整理事業について" },
      { title: "防犯対策について" },
      { title: "ヤングケアラーへの支援について" },
      { title: "高齢者支援について" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-14",
    member: "長正祐",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=14&TYY=2024&TMM=06&TDD=14&NAME=%92%B7%90%B3%97S&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "本市の多文化共生社会の実現に向けた取組について" }],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-14",
    member: "川岸靖隆",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=14&TYY=2024&TMM=06&TDD=14&NAME=%90%EC%8A%DD%96%F5%97%B2&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市のシティプロモーションについて" },
      { title: "太田市体育施設の長寿命化計画について" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-14",
    member: "八長孝之",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=14&TYY=2024&TMM=06&TDD=14&NAME=%94%AA%92%B7%8DF%94V&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "運動公園周辺駐車場について" },
      { title: "認知症施策について" },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-14",
    member: "髙野博善",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=14&TYY=2024&TMM=06&TDD=14&NAME=%8D%82%96%EC%94%8E%91P&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "移住・定住促進のための取り組みについて" }],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-14",
    member: "仁藤すぐる",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=14&TYY=2024&TMM=06&TDD=14&NAME=%90m%93%A1%82%B7%82%AE%82%E9&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "学校給食について",
        subTopics: [
          "（１）給食残渣に関する取り組みについて",
          "（２）給食時における黙食について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年6月定例会",
    date: "2024-06-14",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=06&FDD=14&TYY=2024&TMM=06&TDD=14&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82U%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の樹木・雑草の管理について",
        subTopics: [
          "（１）市有施設の雑草の管理について",
          "（２）街路樹の管理について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-27",
    member: "岩瀬僚",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=27&TYY=2024&TMM=02&TDD=27&NAME=%8A%E2%90%A3%97%BB&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和６年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）保育の安全・安心への取組について",
          "（２）障がい者に対する施策について",
          "（３）不登校児童生徒への取組について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-27",
    member: "渡辺謙一郎",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=27&TYY=2024&TMM=02&TDD=27&NAME=%93n%95%D3%8C%AA%88%EA%98Y&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和６年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）経営発展支援について",
          "（２）交通安全対策について",
          "（３）公園整備について",
          "（４）公共施設の管理について",
          "（５）多文化共生センターについて",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-27",
    member: "町田正行",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=27&TYY=2024&TMM=02&TDD=27&NAME=%92%AC%93c%90%B3%8Ds&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和６年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）予算編成について",
          "（２）学校教育環境について",
          "（３）本市の農業振興策について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-27",
    member: "前田純也",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=27&TYY=2024&TMM=02&TDD=27&NAME=%91O%93c%8F%83%96%E7&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和６年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）令和６年度組織機構について",
          "（２）高齢者支援について",
          "（３）災害対策について",
          "（４）平和展示資料室整備事業について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-27",
    member: "尾内謙一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=27&TYY=2024&TMM=02&TDD=27&NAME=%94%F6%93%E0%8C%AA%88%EA&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和６年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）本市の総合計画と持続可能なまちづくりについて",
          "（２）元気なまち太田の高齢者にやさしい施策について",
          "（３）八王子丘陵一帯の里山自然公園構想について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-27",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=27&TYY=2024&TMM=02&TDD=27&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "芸術文化振興について" },
      { title: "公共交通の充実について" },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-26",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=26&TYY=2024&TMM=02&TDD=26&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和６年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）予算編成について",
          "（２）人口減少問題について",
          "（３）多文化共生の取り組みについて",
          "（４）本市のＤＸの取り組みについて",
          "（５）中心市街地の再開発による賑わい創出について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-26",
    member: "高木きよし",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=26&TYY=2024&TMM=02&TDD=26&NAME=%8D%82%96%D8%82%AB%82%E6%82%B5&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和６年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）予算編成について",
          "（２）（仮称）太田西複合拠点公共施設について",
          "（３）まちづくりについて",
          "（４）農政事業について",
          "（５）緑地景観整備について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-26",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=26&TYY=2024&TMM=02&TDD=26&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和６年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）令和６年度の予算編成と行政運営について",
          "（２）農業振興について",
          "（３）高齢者福祉について",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-26",
    member: "星野一広",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=26&TYY=2024&TMM=02&TDD=26&NAME=%90%AF%96%EC%88%EA%8DL&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "令和６年度施政並びに財政方針及び予算について",
        subTopics: [
          "（１）子育て支援について",
          "（２）介護予防について",
          "（３）農業振興について",
          "（４）まちづくりについて",
        ],
      },
    ],
  },
  {
    sessionName: "令和6年3月定例会",
    date: "2024-02-26",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2024&FMM=02&FDD=26&TYY=2024&TMM=02&TDD=26&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82U%94N%81%40%82R%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "令和６年度施政並びに財政方針及び予算について" },
      { title: "（仮称）太田西複合拠点公共施設と周辺整備について" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-04",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=04&TYY=2023&TMM=12&TDD=04&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の女性に対する支援について",
        subTopics: [
          "（１）女性の働く環境と雇用について",
          "（２）女性の生理用品配布について",
        ],
      },
      { title: "市民の健康づくりについて" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-04",
    member: "高木きよし",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=04&TYY=2023&TMM=12&TDD=04&NAME=%8D%82%96%D8%82%AB%82%E6%82%B5&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "妊娠期から子育てまでの切れ目のない支援について" },
      { title: "上堀口排水機場の改修工事について" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-04",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=04&TYY=2023&TMM=12&TDD=04&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "ごみ問題について" },
      { title: "公共施設の貸館利用と用途拡大について" },
      { title: "行政区ごとに任命される委員等の役職のあり方の検証状況について" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-04",
    member: "星野一広",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=04&TYY=2023&TMM=12&TDD=04&NAME=%90%AF%96%EC%88%EA%8DL&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "住宅確保要配慮者に対する支援について" },
      { title: "奨学金返還支援について" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-04",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=04&TYY=2023&TMM=12&TDD=04&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "お茶の間カフェサポーターの時給が最低賃金を下回っている問題の是正について",
      },
      { title: "要介護認定に係る期間の短縮について" },
      {
        title:
          "芸術学校によるおおた混声合唱団、おおたウィンドオーケストラ、おおた管弦楽団「リジョイス」の事業・活動の継続について",
      },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-04",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=04&TYY=2023&TMM=12&TDD=04&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市の学校規模適正化について" },
      { title: "本市のコミュニティ・スクールの取り組みについて" },
      { title: "渋滞解消に向けた道路整備の取り組みについて" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-01",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=01&TYY=2023&TMM=12&TDD=01&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市の学校給食について" },
      { title: "本市の人事管理について" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-01",
    member: "前田純也",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=01&TYY=2023&TMM=12&TDD=01&NAME=%91O%93c%8F%83%96%E7&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市における認知症対策への取り組みについて" },
      { title: "市販薬の過剰摂取から青少年を守るための取り組みについて" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-01",
    member: "山水めぐみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=01&TYY=2023&TMM=12&TDD=01&NAME=%8ER%90%85%82%DF%82%AE%82%DD&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "学校給食について" }, { title: "公益通報窓口について" }],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-01",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=01&TYY=2023&TMM=12&TDD=01&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "公共施設のオンライン予約化について" },
      { title: "今後の国際交流都市、姉妹都市、友好都市について" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-01",
    member: "高橋えみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=01&TYY=2023&TMM=12&TDD=01&NAME=%8D%82%8B%B4%82%A6%82%DD&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "空き家対策について" }, { title: "防犯対策について" }],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-01",
    member: "木村浩明",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=01&TYY=2023&TMM=12&TDD=01&NAME=%96%D8%91%BA%8D%5F%96%BE&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "藪塚地域の土地利用について" }],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-01",
    member: "若林卓実",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=01&TYY=2023&TMM=12&TDD=01&NAME=%8E%E1%97%D1%91%EC%8E%C0&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "市営住宅の現状と空き家対策について" }],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-12-01",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=12&FDD=01&TYY=2023&TMM=12&TDD=01&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "おおた・北茨城交流物産館の事後処理の適正について",
        subTopics: [
          "（１）交流物産館の開館から閉館・契約解除に至る経緯の検証について",
          "（２）閉館した当該建物の購入をめぐる折衝・合意について",
          "（３）公共施設再編計画（短期計画）と当該建物の事後処理について",
        ],
      },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-11-30",
    member: "川岸靖隆",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=11&FDD=30&TYY=2023&TMM=11&TDD=30&NAME=%90%EC%8A%DD%96%F5%97%B2&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "通学中の安全管理について" },
      { title: "本市のマスコットキャラクターについて" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-11-30",
    member: "谷之木勇作",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=11&FDD=30&TYY=2023&TMM=11&TDD=30&NAME=%92J%94V%96%D8%97E%8D%EC&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "児童館・こども館の全館休館日における一部開館について" },
      { title: "おうかがい市バス及び路線バスの利便性向上について" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-11-30",
    member: "長正祐",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=11&FDD=30&TYY=2023&TMM=11&TDD=30&NAME=%92%B7%90%B3%97S&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "本市の賑わい創出・地域活性化事業について" }],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-11-30",
    member: "青木雅浩",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=11&FDD=30&TYY=2023&TMM=11&TDD=30&NAME=%90%C2%96%D8%89%EB%8D%5F&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "職員の働き方と業務の効率化について" },
      { title: "道の駅おおたについて" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-11-30",
    member: "岩瀬僚",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=11&FDD=30&TYY=2023&TMM=11&TDD=30&NAME=%8A%E2%90%A3%97%BB&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "教職員の多忙化の解消について" },
      { title: "人親世帯を対象とした新たなフードバンク事業の展開について" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-11-30",
    member: "髙野博善",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=11&FDD=30&TYY=2023&TMM=11&TDD=30&NAME=%8D%82%96%EC%94%8E%91P&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "市民の交通安全意識向上のためのモータースポーツ振興について" },
      { title: "「新田義貞公挙兵７００年祭」に向けての取り組みについて" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-11-30",
    member: "仁藤すぐる",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=11&FDD=30&TYY=2023&TMM=11&TDD=30&NAME=%90m%93%A1%82%B7%82%AE%82%E9&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "ＬＧＢＴ理解増進法の成立を受けての本市における対応について" },
    ],
  },
  {
    sessionName: "令和5年12月定例会",
    date: "2023-11-30",
    member: "八長孝之",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=11&FDD=30&TYY=2023&TMM=11&TDD=30&NAME=%94%AA%92%B7%8DF%94V&TITL=%97%DF%98a%82T%94N%82P%82Q%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "少子化対策について" }],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-06",
    member: "久保田俊",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=06&TYY=2023&TMM=09&TDD=06&NAME=%8Bv%95%DB%93c%8Fr&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "太田強戸スマートインターチェンジ周辺開発について" },
      { title: "各種選挙における投票率の現状と課題について" },
    ],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-06",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=06&TYY=2023&TMM=09&TDD=06&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "人ひとりが安全・安心に暮らせるまちづくりについて" }],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-06",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=06&TYY=2023&TMM=09&TDD=06&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "８０５０問題とひきこもりの対策及び支援について" }],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-06",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=06&TYY=2023&TMM=09&TDD=06&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "太田市総合体育館の管理・運営の是正について" }],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-06",
    member: "尾内謙一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=06&TYY=2023&TMM=09&TDD=06&NAME=%94%F6%93%E0%8C%AA%88%EA&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "太田強戸スマートインターチェンジ周辺地域の開発計画とその後について",
        subTopics: [
          "（１）インターと国道５０号線（桐生広沢方面）を結ぶトンネル道構想について",
          "（２）インター南東の強戸町に計画された産業団地について",
          "（３）インター出入口に隣接した市有地（旧スケートボードパーク予定地）の今後の活用について",
          "（４）インター周辺の主要施設である八王子山公園（北部運動公園）の更なる活用について",
        ],
      },
      { title: "太田市運動公園の全面リニューアル事業について" },
    ],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-05",
    member: "山水めぐみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=05&TYY=2023&TMM=09&TDD=05&NAME=%8ER%90%85%82%DF%82%AE%82%DD&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "主権者教育の現状と投票率向上について" }],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-05",
    member: "高木きよし",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=05&TYY=2023&TMM=09&TDD=05&NAME=%8D%82%96%D8%82%AB%82%E6%82%B5&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "樹木の安全管理について" },
      { title: "市道の管理と改良について" },
    ],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-05",
    member: "松浦武志",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=05&TYY=2023&TMM=09&TDD=05&NAME=%8F%BC%89Y%95%90%8Eu&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "道路整備の進捗状況と今後の対応について" },
      { title: "運動施設の管理状況と今後の対応について" },
    ],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-05",
    member: "木村浩明",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=05&TYY=2023&TMM=09&TDD=05&NAME=%96%D8%91%BA%8D%5F%96%BE&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "（仮称）太田西複合拠点公共施設について" }],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-05",
    member: "仁藤すぐる",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=05&TYY=2023&TMM=09&TDD=05&NAME=%90m%93%A1%82%B7%82%AE%82%E9&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "学校給食について" }, { title: "乳児の支援について" }],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-05",
    member: "清水梨花",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=05&TYY=2023&TMM=09&TDD=05&NAME=%90%B4%90%85%97%9C%89%D4&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の観光事業における現状の取り組みと今後の計画について",
        subTopics: [
          "（１）観光事業の現状及び今後の取り組みとアニメによる地域産業活性化について",
          "（２）観光地と観光事業の課題と対応について",
        ],
      },
    ],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-05",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=05&TYY=2023&TMM=09&TDD=05&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "ふるさと納税の推進について" },
      {
        title: "少子化対策、子育て支援について",
        subTopics: [
          "（１）結婚支援について",
          "（２）父親の育児参画の取り組みについて",
        ],
      },
    ],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-04",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=04&TYY=2023&TMM=09&TDD=04&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "災害時避難行動要支援者の個別避難計画策定について" },
      { title: "鶴生田町のまちづくりについて" },
    ],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-04",
    member: "谷之木勇作",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=04&TYY=2023&TMM=09&TDD=04&NAME=%92J%94V%96%D8%97E%8D%EC&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "おくやみコーナー（窓口）等の開設について" },
      { title: "市役所及び公的機関等の窓口キャッシュレス化について" },
      {
        title:
          "市役所や公的機関等の窓口において、市民の申請手続き等のデジタル化によるサービス向上への取り組みについて",
      },
    ],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-04",
    member: "青木雅浩",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=04&TYY=2023&TMM=09&TDD=04&NAME=%90%C2%96%D8%89%EB%8D%5F&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "カーボンニュートラルの実現に向けた取り組みについて" }],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-04",
    member: "八長孝之",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=04&TYY=2023&TMM=09&TDD=04&NAME=%94%AA%92%B7%8DF%94V&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "公園の利用・活用について" },
      { title: "太田駅南口地区市街地総合再生計画について" },
    ],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-04",
    member: "岩瀬僚",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=04&TYY=2023&TMM=09&TDD=04&NAME=%8A%E2%90%A3%97%BB&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "図書館司書の処遇改善について" }],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-04",
    member: "高田靖",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=04&TYY=2023&TMM=09&TDD=04&NAME=%8D%82%93c%96%F5&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "おうかがい市バスの利便性向上について" },
      { title: "公共施設の適正配置・再編成について" },
      { title: "市民重要度の高い道路網の整備について" },
    ],
  },
  {
    sessionName: "令和5年9月定例会",
    date: "2023-09-04",
    member: "大川敬道",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=09&FDD=04&TYY=2023&TMM=09&TDD=04&NAME=%91%E5%90%EC%8Ch%93%B9&TITL=%97%DF%98a%82T%94N%81%40%82X%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市のＩＣＴ教育について" },
      { title: "ごみステーションの美化について" },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-19",
    member: "水野正己",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=19&TYY=2023&TMM=06&TDD=19&NAME=%90%85%96%EC%90%B3%8C%C8&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "公共交通の利便性向上について" }],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-19",
    member: "大川陽一",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=19&TYY=2023&TMM=06&TDD=19&NAME=%91%E5%90%EC%97z%88%EA&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市における小中学校の適正規模及び適正配置について" },
      { title: "発達障がい児者への支援について" },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-16",
    member: "前田純也",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=16&TYY=2023&TMM=06&TDD=16&NAME=%91O%93c%8F%83%96%E7&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "（旧）学校教育センター解体に伴う諸課題について" },
      { title: "ごみ排出量実績に基づく今後のごみ減量対策について" },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-16",
    member: "谷之木勇作",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=16&TYY=2023&TMM=06&TDD=16&NAME=%92J%94V%96%D8%97E%8D%EC&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "物価高騰対策の本市の取り組みについて" },
      { title: "買い物弱者サポート事業の取り組みについて" },
      { title: "太田市総合体育館周辺の混雑時における住民への対応について" },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-16",
    member: "高橋えみ",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=16&TYY=2023&TMM=06&TDD=16&NAME=%8D%82%8B%B4%82%A6%82%DD&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "子どもの見守り体制強化について" },
      { title: "（仮称）太田西複合拠点公共施設と周辺の整備について" },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-16",
    member: "高木きよし",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=16&TYY=2023&TMM=06&TDD=16&NAME=%8D%82%96%D8%82%AB%82%E6%82%B5&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "タクシー補助を含めた、高齢者へのベーシックサービスについて" },
      { title: "コロナ禍後の尾島ねぷたまつりの取り組みについて" },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-16",
    member: "白石さと子",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=16&TYY=2023&TMM=06&TDD=16&NAME=%94%92%90%CE%82%B3%82%C6%8Eq&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "行政区ごとに任命される委員等役職のあり方について" },
      { title: "学校生活を安心安全に過ごすための環境整備について" },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-16",
    member: "仁藤すぐる",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=16&TYY=2023&TMM=06&TDD=16&NAME=%90m%93%A1%82%B7%82%AE%82%E9&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "新型コロナウイルス感染症対策について" }],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-15",
    member: "星野一広",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=15&TYY=2023&TMM=06&TDD=15&NAME=%90%AF%96%EC%88%EA%8DL&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "帯状疱疹ワクチン接種に対する助成について" },
      {
        title:
          "身体障がい児・者とその家族に対しての介護用車両購入及び改造に対する補助について",
      },
      {
        title:
          "誰一人取り残されない学びの保障に向けた不登校対策「ＣＯＣＯＬＯプラン」と本市の対応について",
      },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-15",
    member: "松川翼",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=15&TYY=2023&TMM=06&TDD=15&NAME=%8F%BC%90%EC%97%83&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "新たな賑わいの創出について",
        subTopics: [
          "（１）芸術・文化について",
          "（２）スポーツについて",
          "（３）食について",
        ],
      },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-15",
    member: "神谷大輔",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=15&TYY=2023&TMM=06&TDD=15&NAME=%90%5F%92J%91%E5%95%E3&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title:
          "業績不振により休館となった「おおた・北茨城交流物産館」の検証について",
      },
      { title: "本市独自の「田んぼダム事業」における流域治水について" },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-15",
    member: "川岸靖隆",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=15&TYY=2023&TMM=06&TDD=15&NAME=%90%EC%8A%DD%96%F5%97%B2&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      { title: "本市の公園と遊具について" },
      { title: "太田市北部運動公園の今後の展望について" },
    ],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-15",
    member: "長正祐",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=15&TYY=2023&TMM=06&TDD=15&NAME=%92%B7%90%B3%97S&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [{ title: "本市の指定管理者制度について" }],
  },
  {
    sessionName: "令和5年6月定例会",
    date: "2023-06-15",
    member: "髙野博善",
    minutesUrl:
      "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?Kmode=1&Sflg=1&FYY=2023&FMM=06&FDD=15&TYY=2023&TMM=06&TDD=15&NAME=%8D%82%96%EC%94%8E%91P&TITL=%97%DF%98a%82T%94N%81%40%82U%8C%8E%92%E8%97%E1%89%EF&FBKEY1=&FBKEY2=",
    topics: [
      {
        title: "本市の自動車産業の将来に向けた支援について",
        subTopics: [
          "（１）自動車文化振興のためのイベント開催について",
          "（２）自動車産業振興のための交通安全・運転技術向上への取り組みについて",
        ],
      },
    ],
  },
];
