/**
 * MattariMMO - 実績・称号・ランキングシステム
 * AchievementManager / TitleConfigLoader / RankingType / FishingManager / MuseumManager / titles.yml と照合
 */

const MATTARIMMO_ACHIEVEMENTS = `
━━━━ 実績システム（Achievement）━━━━

条件を満たすと実績が解除され、エメラルド・経験値がもらえます（アイテムや称号の報酬は現在ありません）。
達成時は全体アナウンスが流れます。前提実績があるものは順番に解除されます。
- カテゴリ: 一般 / 戦闘 / 探索 / 採集 / 製作 / 交流 / ダンジョン / アリーナ / 経済 / 特別（探索・採集・製作・特別の実績は現在ありません）
- レアリティ: COMMON / UNCOMMON / RARE / EPIC / LEGENDARY

【実績一覧（全16件。名称: 条件 → 報酬G/EXP）】
■ 一般
- はじめの一歩（first_step）: サーバーにログイン → 50E/25
- 常連さん（weekly_login）: 7日間ログイン → 200E/100
- ベテラン冒険者（monthly_login）: 30日間ログイン → 1000E/500
- 駆け出し冒険者（level_10）: レベル10到達 → 100E/50
- 一人前の冒険者（level_25）: レベル25到達 → 300E/150
- 熟練の冒険者（level_50）: レベル50到達 → 1000E/500
■ 戦闘
- ゾンビハンター（zombie_slayer）: ゾンビ型の敵50体討伐 → 100E/50
- 骨コレクター（skeleton_slayer）: スケルトン型の敵50体討伐 → 100E/50
  ※MMOに「ゾンビ」という名前の敵はおらず、見た目がゾンビ/スケルトンの敵（例: ゴブリンはゾンビ型）が対象です
- モンスターハンター（monster_hunter）: モンスター500体討伐 → 500E/250
■ 経済
- 初めての稼ぎ（first_gold）: 100E獲得 → 50E
- お金持ち（rich_man）: 累計10000E獲得 → 500E/250
■ ダンジョン
- ダンジョン攻略者（first_dungeon）: ダンジョン初クリア → 200E/100
- ダンジョンマスター（dungeon_master）: ダンジョン10回クリア → 1000E/500
■ アリーナ
- 初勝利（first_win）: アリーナ初勝利 → 200E/100
- グラディエーター（gladiator）: アリーナ10勝 → 1000E/500
■ 交流
- ギルドメンバー（guild_member）: ギルドに加入 → 100E/50

【コマンド】
- /achievement list … 全実績一覧 / info <id> … 詳細 / progress … 進捗 / category … カテゴリ別 / help
- 別名: /実績 / /ach / /achievements

━━━━ 称号システム（Title）━━━━

条件達成で称号を獲得し、名前の前（チャット・頭上）に表示できます。初期称号は「新人冒険者」です。
- レアリティ: COMMON / UNCOMMON / RARE / EPIC / LEGENDARY / SPECIAL
- 獲得条件の種類: レベル / 職業レベル / クエストクリア / 敵討伐数 / ボス討伐 / プレイ時間 / 実績達成 / 手動付与（運営・システム）

【称号一覧（titles.yml・全31種。ID 名前 条件・レアリティ）】
- レベル系: NEWCOMER 新人冒険者 Lv1・COMMON / ADVENTURER 冒険者 Lv10・COMMON / VETERAN 歴戦の冒険者 Lv25・UNCOMMON /
  ELITE エリート Lv50・RARE / HERO 英雄 Lv75・EPIC / LEGEND 伝説 Lv100・LEGENDARY
- 職業系（職業Lv50）: MASTER_WARRIOR 剣聖（ウォリアー）/ MASTER_MAGE 大魔導師（メイジ）/ MASTER_PRIEST 大司祭（プリースト）… いずれもEPIC
- 討伐系: SLAYER スレイヤー 100体・UNCOMMON / MONSTER_HUNTER モンスターハンター 1000体・RARE / BOSS_SLAYER ボススレイヤー ボス討伐・RARE
- 経済系: RICH 大富豪（100万エメラルド・RARE。対応する実績が無いため、現在は自動では獲得できない可能性があります）
- 釣り図鑑系（図鑑の登録種類数で自動付与）: FISH_LOVER 魚好き 5種・COMMON / FISHER 釣り師 10種・UNCOMMON /
  SEA_EXPLORER 海の探求者 20種・UNCOMMON / DEEP_SEA_FISHER 深海の釣り師 30種・RARE /
  LEGENDARY_FISHER 伝説の釣り師 35種・EPIC / FISHING_GOD 釣りの神 47種（全種コンプ）・LEGENDARY
- 博物館系（各セットの初回交換で自動付与）: スライム博士 / 蜘蛛殺し / ゴブリンハンター / オークスレイヤー /
  下水道の英雄 / 闇の研究者 / 深淵の征服者 / 魚類の収集家 / 四神を統べる者 / 大博物館長（全9セット制覇・サーバー告知）
- 特別（運営付与・隠し称号）: BETA_TESTER βテスター・SPECIAL / FOUNDER 創設者・LEGENDARY

【コマンド】
- /title list … 所持称号一覧 / /title equip <ID> … 装備（別名: set）/ /title unequip … 外す（別名: remove）/ /title info <ID> … 詳細・解除条件
- 別名: /称号 / /titles

━━━━ ランキングシステム（Ranking）━━━━

【カテゴリ（全12種）】
- LEVEL（レベル）/ GOLD（所持金）/ TOTAL_GOLD（総獲得金）/ MOB_KILLS（モンスター討伐）/ BOSS_KILLS（ボス討伐）
- DUNGEON_CLEARS（ダンジョンクリア回数）/ ARENA_WINS（アリーナ勝利）/ ARENA_KILLS（アリーナキル）/ ACHIEVEMENT（実績達成数）
- FISHING（釣り上げ回数）/ MINING（採掘回数）/ PLAY_TIME（プレイ時間。「50分」「5時間20分」「3日5時間」の形式で表示）

【コマンド】
- /mmoranking list … カテゴリ一覧 / top <カテゴリ> … トップ10 / me [カテゴリ] … 自分の順位 / player <名前> … 他人の順位 / help
- /mmoranking <カテゴリ> だけでもトップ表示できます（例: /mmoranking arena_wins）
- 別名: /ランキング

━━━━ 関連システム ━━━━
- 博物館: 素材セットを寄贈して報酬（詳細は「博物館システム」セクション）
- デイリーログイン（/daily）: ログイン日数系の実績「常連さん」「ベテラン冒険者」とも連動
`;

module.exports = { MATTARIMMO_ACHIEVEMENTS };
