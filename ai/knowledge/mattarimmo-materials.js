/**
 * MattariMMO - 素材アイテム情報（採集スキル素材・採掘ボーナス・魚解体・クラフト素材）
 * items.yml / drops.yml / shops.yml / 各採集yml と照合
 */

const MATTARIMMO_MATERIALS = `
## 採集スキル系MMO素材
各採集の採集物は、システムごとに6種のMMO素材（例: 農業→野草の束〜神話のエッセンス）に集約されます。集約先・必要Lv・売値・出現条件は「採集システム総覧」を参照してください。以下は集約前の採集物ごとのデータです。

## 農業の採集物データ（全18種: ID/レア度/必要Lv/ツール/EXP/売値）

- 野生の種 (wild_seed): COMMON / Lv1 / WOOD / EXP5 / 2E … 草むらから
- 野生の薬草 (wild_herb): COMMON / Lv1 / WOOD / EXP6 / 3E
- 砂漠の雑草 (desert_weed): COMMON / Lv1 / WOOD / EXP7 / 3E … 枯れ木から
- シダ繊維 (fern_fiber): COMMON / Lv1 / WOOD / EXP7 / 4E
- 平原の薬草 (plains_herb): COMMON / Lv1 / WOOD / EXP8 / 5E … タンポポから
- 森のキノコ (forest_mushroom): COMMON / Lv1 / WOOD / EXP9 / 6E
- 赤花のエッセンス (poppy_essence): UNCOMMON / Lv5 / STONE / EXP14 / 12E … ケシから
- サボテン繊維 (cactus_fiber): UNCOMMON / Lv5 / STONE / EXP13 / 10E
- 菌糸の胞子 (mycelium_spore): UNCOMMON / Lv8 / STONE / EXP16 / 15E
- 沼根 (swamp_root): UNCOMMON / Lv8 / STONE / EXP15 / 14E
- 真紅草 (crimson_herb): UNCOMMON / Lv15 / STONE / EXP18 / 20E … ネザー
- ネザースパイス (nether_spice): UNCOMMON / Lv15 / STONE / EXP20 / 25E … ネザーウォート
- 高原の花粉 (meadow_blossom): RARE / Lv20 / COPPER / EXP28 / 45E … フランスギクから
- 毒草 (poison_herb): RARE / Lv20 / COPPER / EXP35 / 60E … ウィザーローズから
- 古木の樹皮草 (ancient_bark_herb): RARE / Lv25 / COPPER / EXP32 / 50E
- 歪んだ花 (warped_blossom): RARE / Lv25 / IRON / EXP40 / 70E … ネザー限定
- 伝説の花 (legendary_blossom): LEGENDARY / Lv50 / DIAMOND / EXP100 / 500E … ヒマワリ・満月の真夜中
- 神話の霊草 (mythic_herb): MYTHIC / Lv70 / NETHERITE / EXP250 / 2000E … スズラン・満月の真夜中+雷雨

## 採掘の鉱石データ（全13種: レア度/必要Lv/ツール/EXP/売値/ボーナス率）

- 化石燃料 (coal): COMMON / Lv1 / WOOD / EXP25 / 5E / 5%
- 銅 (copper): COMMON / Lv1 / WOOD / EXP30 / 6E / 5%
- 深層化石燃料 (deepslate_coal): COMMON / Lv5 / STONE / EXP40 / 8E / 8%
- ラピスラズリ (lapis): UNCOMMON / Lv8 / STONE / EXP60 / 18E / 8%
- 希少鉱石 (iron): UNCOMMON / Lv10 / COPPER / EXP75 / 20E / 12%
- 深層希少鉱石 (deepslate_iron): UNCOMMON / Lv10 / COPPER / EXP75 / 20E / 12%
- レッドストーン (redstone): RARE / Lv12 / COPPER / EXP90 / 30E / 12%
- 金 (gold): RARE / Lv15 / IRON / EXP100 / 40E / 15%
- 深層金 (deepslate_gold): RARE / Lv20 / IRON / EXP125 / 50E / 18%
- ダイヤモンド (diamond): EPIC / Lv30 / DIAMOND / EXP250 / 150E / 20%
- 深層ダイヤ (deepslate_diamond): EPIC / Lv35 / DIAMOND / EXP300 / 180E / 25%
- エメラルド (emerald): EPIC / Lv40 / DIAMOND / EXP275 / 200E / 18%
- 古代の残骸 (ancient_debris): LEGENDARY / Lv60 / NETHERITE / EXP750 / 500E / 30% … ネザー

## 発掘の採集物データ（全13種: レア度/必要Lv/ツール/EXP/売値）

- 砂 (common_sand): COMMON / Lv1 / WOOD / EXP5 / 2E
- 普通の土 (common_soil): COMMON / Lv1 / WOOD / EXP5 / 2E
- 砂利 (common_gravel): COMMON / Lv1 / WOOD / EXP6 / 3E
- 赤砂 (red_sand): COMMON / Lv3 / WOOD / EXP7 / 4E
- 粘土塊 (clay_chunk): UNCOMMON / Lv5 / STONE / EXP12 / 8E
- 魂の砂の欠片 (soul_sand_fragment): UNCOMMON / Lv10 / STONE / EXP15 / 12E
- 彩色陶石 (terracotta_ore): UNCOMMON / Lv10 / STONE / EXP18 / 15E
- 化石の欠片 (fossil_shard): RARE / Lv15 / COPPER / EXP30 / 40E
- 宝石砂 (gem_sand): RARE / Lv20 / IRON / EXP35 / 55E
- 古代の遺物 (ancient_relic): RARE / Lv25 / IRON / EXP45 / 80E
- 深層粘土 (deep_clay): EPIC / Lv30 / IRON / EXP60 / 120E … 夜間
- 虚無砂 (void_sand): EPIC / Lv40 / DIAMOND / EXP80 / 200E … 満月
- 神話の遺物 (mythic_relic): MYTHIC / Lv60 / NETHERITE / EXP200 / 1000E … 満月の真夜中

## 考古学の遺物データ（全15種: レア度/必要Lv/ツール/EXP/売値）

- 陶器の欠片 (pottery_shard): COMMON / Lv1 / BASIC / EXP18 / 25E
- 古びたコイン (old_coin): COMMON / Lv1 / BASIC / EXP20 / 30E
- 石板の断片 (stone_tablet_fragment): COMMON / Lv5 / BASIC / EXP22 / 35E
- 青銅のペンダント (bronze_pendant): UNCOMMON / Lv10 / BASIC / EXP45 / 80E
- 古代の巻物 (ancient_scroll): UNCOMMON / Lv15 / EXPERT / EXP50 / 90E
- 彫刻された偶像 (carved_idol): UNCOMMON / Lv15 / BASIC / EXP48 / 85E
- 黄金の羅針盤 (golden_compass): RARE / Lv25 / EXPERT / EXP90 / 200E
- 古代武器の断片 (ancient_weapon_fragment): RARE / Lv30 / EXPERT / EXP95 / 220E
- 神秘の宝石片 (mystic_gem_fragment): RARE / Lv30 / EXPERT / EXP100 / 250E
- 王家の印章 (royal_signet): EPIC / Lv40 / EXPERT / EXP180 / 600E
- 失われた法典 (lost_codex): EPIC / Lv40 / MASTER / EXP190 / 700E
- 秘法の結晶 (arcane_crystal): EPIC / Lv45 / MASTER / EXP200 / 800E
- 英雄の勲章 (hero_medallion): LEGENDARY / Lv60 / MASTER / EXP380 / 2800E
- 神聖な遺物 (divine_relic): LEGENDARY / Lv60 / MASTER / EXP400 / 3000E
- 原初の破片 (primordial_shard): MYTHIC / Lv80 / MASTER / EXP1000 / 10000E … 満月の真夜中+雷雨

## 採集（ハサミ）の採集物データ（全15種: レア度/必要Lv/ツール/EXP/売値）

- 草繊維 (grass_fiber): COMMON / Lv1 / IRON / EXP5 / 2E
- オーク葉の繊維 (oak_leaf_fiber): COMMON / Lv1 / IRON / EXP6 / 3E
- シラカバ葉の繊維 (birch_leaf_fiber): COMMON / Lv1 / IRON / EXP6 / 3E
- 蜘蛛糸 (cobweb_thread): COMMON / Lv1 / GOLD / EXP8 / 5E
- 特別な毛 (special_wool): COMMON / Lv1 / IRON / EXP10 / 8E … 羊から採取
- アカシア樹皮繊維 (acacia_bark_fiber): UNCOMMON / Lv5 / IRON / EXP14 / 12E
- トウヒ樹脂 (spruce_resin): UNCOMMON / Lv5 / IRON / EXP14 / 12E
- ジャングル蔓 (jungle_vine): UNCOMMON / Lv5 / IRON / EXP15 / 14E
- アザレア花粉 (azalea_pollen): UNCOMMON / Lv8 / IRON / EXP18 / 18E
- マングローブ根繊維 (mangrove_root_fiber): UNCOMMON / Lv10 / IRON / EXP16 / 15E
- ダークオーク精油 (dark_oak_essence): RARE / Lv20 / GOLD / EXP28 / 40E
- 桜の花びら (cherry_blossom_petal): RARE / Lv20 / GOLD / EXP32 / 55E
- 魔法の羊毛 (magic_fleece): RARE / Lv30 / DIAMOND / EXP40 / 80E … 満月の夜の羊
- 古代葉のエッセンス (ancient_leaf_essence): EPIC / Lv40 / DIAMOND / EXP70 / 200E … ノード限定
- 神話の葉 (mythic_leaf): MYTHIC / Lv70 / NETHERITE / EXP200 / 1500E … 満月+夜明け+晴れ・ノード限定

## 採掘ボーナスドロップ素材の詳細

採掘成功時、鉱石の種類に関係なく低確率で追加ドロップする素材です。採掘レベルが上がるほど確率が上昇します。

- 鉱石の断片（ore_fragment・売却15E）: 必要採掘Lv10以上 / 基礎確率5%
  - 用途: 採集系装備のクロス素材（考古学者のサングラス・豊穣の長靴・化石の指輪など）、カケラ変換
- 稀少な宝玉（rare_gem・売却120E）: 必要採掘Lv30以上 / 基礎確率1%
  - 用途: 宝玉の指輪・鉱石の王冠・深淵/影王/世界樹系アクセサリなど中〜高位レシピで頻出
- 神秘のクリスタル（mythic_crystal・売却500E・購入不可）: 必要採掘Lv50以上 / 低確率（レベル補正で実用域）
  - 用途: 神秘のロッド（LEGENDARY杖）、世界樹シリーズ装備、強化石の欠片×5への分解
  - コツ: 採掘Lv50以降は掘りやすい低Lv鉱石を量産するのが効率的です（どの鉱石でもボーナス判定は同じ）

## 強化石の欠片への変換（カケラ変換）

余った採集ボーナス素材は、素材加工レシピで強化石の欠片に変換できます。
- 鉱石の断片×10 または 樹木の断片×10（クラフトLv1）
- 古木の樹脂×3 または 稀少な宝玉×3（クラフトLv8）
- 神秘のクリスタル×1 または 精霊樹の結晶×1（クラフトLv20）

## 主要クラフト素材

- 丈夫な糸（STURDY_THREAD）
  - 蜘蛛系の敵がドロップする基本素材です。素材屋で1個4Eで売却できます。
  - 精製レシピ「糸の精紡」（クラフトLv5）: 丈夫な糸×5 + ラピスラズリ×1 → 高品質化（品質×1.4）
  - 釣り竿・弓・防具レシピの基本素材として序盤から頻出します。
- 魔法の糸（クラフトLv3）: 丈夫な糸×5 + ラピスラズリ×2。中位装備の定番素材です。
- 延べ棒系（クラフトLv1）: 銅/鉄/金の延べ棒は「鉱石+化石燃料」で精錬します。精錬鉄は鉄の延べ棒×3+化石燃料です。
- 革（クラフトLv1）: 狼の毛皮×2 + 狼の牙×1。粗革は古びた靴（釣りゴミ）からも作れます。
- 鉄樹の棒（クラフトLv7）: アカシア原木×2 + 鉄の延べ棒×1。武器・ツールの柄に使います。
- 城砦合金（Lv20）/ 守護宝珠（Lv22）/ 洞窟の宝珠（Lv13）/ 蜘蛛の絹糸（Lv10）: 章ボス素材を加工した中位の核素材です。
- グレードアップ精錬: 糸・革・鉄・銅・金・ラピス・精錬鉄・魔法の糸・ダイヤに「同種×5 → 品質×1.4」の再精錬レシピがあります。

## 古代の残骸（ancient_debris）

- レアリティ: LEGENDARY。ネザーの古代の残骸ブロックを採掘して入手します。
- 必要採掘Lv60 / NETHERITEティアのMMOツルハシ必須 / 採掘EXP+750 / 売却500E
- 別経路: サブクエスト「封印の聖域」クリア報酬（封印破壊者ザクリエル討伐・EXP50,000+5,000E）で
  クエスト版（item-level 72・売却3000E）を1個入手できます。
- 用途: ネザライト製ツール一式（各ツールLv50レシピ）、影の刃、深淵/影王/世界樹シリーズ武器、
  ドレイク防具など最上位帯のクラフトで20件以上のレシピに登場する最重要素材です。

## 属性帯・最終帯のボス素材（Lv88〜120装備の中核）

- 灼炎の核（Lv88 EPIC・売却2200E）… 灼炎シリーズ装備の核
- 潮霊の真珠（Lv92 EPIC・2600E）… 潮霊シリーズ
- 雷霆の核（Lv96 EPIC・3000E）… 雷霆シリーズ
- 大地の心臓（Lv98 EPIC・3400E）… 巌シリーズ
- 蒼風の羽根（Lv100 EPIC・3800E）… 蒼風シリーズ
- いずれも対応する属性ダンジョンのボス帯で入手し、古代の残響片と組み合わせて防具を作ります。
- 中華風帯（Lv86〜100）は翡翠片・古鉄インゴット・五行石片・龍涎香・四神素材
  （白虎の月牙・朱雀の不滅羽・黄龍の逆鱗など）が中核素材です。

## 釣り魚と解体素材

魚は「魚の解体台」で解体すると専用素材になります。解体対象は冒険者バッグの「魚」タブの魚です。
通常クリックで1匹、Shiftクリックでスタック全部、一括ボタンでページ全体を解体できます。
※統合版（スマホ等）ではShiftクリックが使えない場合があるので、一括ボタンを使ってください。

- サーモン（UNCOMMON・釣りLv5・出現12%・売却35E）
  - 幸運のポーション（金魚×1+サーモン×3+空のフラスコ）や
    エサ「サーモンの切り身」「光るエサ」の材料になります。
- マグロ（RARE・釣りLv15・出現5%・売却100E）
  - 解体で赤身肉・大骨・レアの鱗が取れます。マグロの刃（攻撃+28）や料理（マグロの刺身・マグロ丼）に使います。
  - 上位種に紅マグロ（EPIC・Lv35・売却420E・赤身肉2〜4個）がいます。
- 金魚（golden_fish・EPIC・釣りLv40・出現1%・売却400E）
  - 解体で黄金の鱗×1〜2とEPICの鱗×1が取れます。黄金の鱗の唯一の入手経路です。
  - 黄金の鱗の用途: 金魚の祝福（LUKバフ）、太陽鯉の輝き（全能力+バフ）、黄金鱗の王冠・ネックレス、黄金のエサなど。
- EPIC帯の解体例: 巨大ガニ→大型の鱗、リュウグウノツカイ→白身の切り身+大骨、
  ジンベイザメ→赤身肉+大骨、デンキウナギ→電気素材、幽霊魚→幽霊の鱗、アンコウ→発光器（誘い餌素材）。
- LEGENDARY/MYTHIC帯からは伝説の鱗・伝説の骨・魚のエッセンス・神話の欠片・深淵のエキスが取れ、
  伝説の三叉槍・神話の霊剣・深淵の核・神話の核など最上位レシピに使います。

## 魚素材を使う主なクラフト先

- 武器: 魚牙の短剣(Lv12) / 口吻の短剣(Lv15) / 大骨の槍(Lv15) / 誘蛾灯の杖(Lv18) / マグロの刃(Lv20) /
  電撃ウナギの爪(Lv25) / 伝説の骨の杖(Lv45) / 伝説の三叉槍(Lv50) / 神話の霊剣(Lv50)
- 防具: 魚骨シリーズ(Lv12) / 大型鱗シリーズ(Lv25) / 漁師シリーズ(Lv30・釣りEXP+) /
  EPIC魚シリーズ(Lv35・魔法攻撃+) / 伝説の鱗シリーズ(Lv45) / 神話シリーズ(Lv50)
- アクセ: 鱗の腕輪(Lv8) / 彩鱗の指輪(Lv10) / 深海の誘蛾灯(Lv15) / 黄金鱗のネックレス(Lv20) /
  深海神のリング(Lv30) / 釣り師の手袋(Lv30)
- 消耗品・エサ: 赤身の活力薬 / 金魚の祝福 / リヴァイアサンの雫 / 各種エサ8種

## モブドロップ素材の代表例（素材屋で売却可能）

- スライムゼリー(3〜5E) / スライムコア(10〜25E) / 蜘蛛の糸(2E) / 上質な蜘蛛の糸(5E) / 蜘蛛の牙(8E) / 毒袋(5E)
- 狼の牙(5E) / 狼の毛皮(4E) / 解毒草(3E) / 魔法草(8E) / 水のエッセンス(6E)
- オークの牙(6E) / オークの戦斧(8E) / ゴーレムコア(12E) / 呪文書(10E) / マナクリスタル(8〜10E)
- 闇のエッセンス(8〜12E) / 妖精の粉(14E) / 古代の樹液(20E) / 腐食のコア(25E)
- ヒュドラの牙(60E) / ヒュドラの鱗(120E) / 深淵の宝玉(80E) / 影竜の鱗・牙(各60E) / 影の王冠(150E)
- 守護者の心核(200E) / 世界樹の枝(250E) / 守護者の鎧(500E) / 巨人の核(800E) / 最高看守章(1000E)
- ドラゴン系: 竜の牙(20E) / 竜の心臓(4000E) / 竜王の心臓(8000E) / 竜王の剣(30000E) / ドラゴンスレイヤー(40000E)

## マングローブの原木

- 主要経路は伐採です: 伐採Lv30 + IRONティア以上のMMO斧でマングローブノードを伐採します。
- モブドロップは NORMAL モブのトロール（Lv23・5%）と腐食エント（Lv42・7%）のみで、ボスからは出ません。
- ギルドアトリエの植樹（マングローブの種苗）でもまとまった数を回収できます。
- 売却は1個1Eです。建築・装飾系クラフトと鉄製の斧レシピに使います。

## 家主シリーズ素材（Lv100・盗賊団エリア）

- 折れた椅子の脚(35E) / 割れた花瓶の破片(45E) / 錆びた蝶番(50E) / 破れた絨毯の切れ端(40E) /
  蝋燭の溶け塊(45E) / 古い書物の断片(55E) などを
  盗賊団エリアの敵（コソ泥・見張り役・罠師・毒使いなど）がドロップします。
- 家主シリーズ防具・家主の護身短剣（Lv100クラフト）の素材です。
- 預かり証はNPCに渡すと報酬がもらえる換金アイテムです。

## 売却の基本

- 素材屋（MATERIAL_SHOP・254品目）は売却専用です。採集素材・モブ素材・魚素材の大半はここで売れます。
- 鉱石系素材の売却例: ダイヤモンドの原石50E / エメラルド35E / 採掘したばかりの金鉱石8E /
  採掘したばかりの鉄鉱石4E / 紫色のアメジストの破片5E（すべてMMOアイテムです）
- 高額素材は売却よりクラフト優先がおすすめです（王家の遺物・英雄の遺物・神秘のクリスタルなど）。
- マーケット（/market）でプレイヤー間取引もできます（手数料5%）。
`;

module.exports = { MATTARIMMO_MATERIALS };
