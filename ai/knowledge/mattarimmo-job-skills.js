/**
 * MattariMMO - 職業別習得スキル一覧（skills.yml / jobs.yml と照合）
 * 表記の必要Lvは基準値。上位職では下位職由来スキルの必要Lvが50%（端数切上げ・最低1）に緩和される
 */

const MATTARIMMO_JOB_SKILLS = `
## 職業別の習得スキル一覧（必要レベル順）
- 習得は必要Lv到達＋1SP（/skill learn）。レベルアップのSPコストはスキルの知識を参照
- 「○○マスタリー（コンボ）」は対応コンボスタックの上限を上げる独立スキル（Lv5で+1、Lv10で+2）
- 上位職では下位職由来スキルの必要Lvが50%（端数切上げ・最低1）に緩和（例: アイアンウォールLv45 → 聖騎士Lv23）

## Tier 0: 冒険者 / NONE（16スキル）
- Lv1 初撃(BASIC_SLASH) / Lv3 体力強化(VITALITY) / Lv5 防御姿勢(BASIC_GUARD) / Lv6 荒打ち(ROUGH_SLASH)
- Lv7 集中(FOCUS) / Lv9 魔法の矢(MAGIC_ARROW) / Lv10 応急手当(FIRST_AID) / Lv11 牽制射(THROWING_STONE)
- Lv12 野生の勘(WILD_INSTINCT) / Lv13 鼓舞(CHEERING) / Lv14 反骨心(REBELS_SPIRIT) / Lv16 清光(HOLY_SPARK)
- Lv17 魔力感知(MANA_SENSE) / Lv18 瞬歩(FLASH_STEP) / Lv20 生存本能(SURVIVAL) / Lv22 器用貧乏(JACK_OF_ALL)
- 16種すべて冒険者専用。転職すると全て使えなくなります

## Tier 1: ウォリアー / WARRIOR（13スキル）
- Lv15 ガード(GUARD)・HP強化(HP_BOOST)・強打(SLASH) / Lv18 武器投げ(WEAPON_THROW)
- Lv20 戦闘態勢(BATTLE_STANCE)・連続斬り(COMBO_SLASH)・剣マスタリー(SWORD_MASTERY)・剣マスタリー(コンボ)
- Lv22 カウンター(COUNTER_STANCE) / Lv25 アドレナリン(ADRENALINE)・挑発(TAUNT) / Lv28 フィアー(FEAR_SHOUT) / Lv30 踏ん張り(IRON_FOOTING)

## Tier 1: メイジ / MAGE（13スキル）
- Lv15 ファイアボルト(FIRE_BOLT)・MP強化(MP_BOOST) / Lv17 ストーンランス(STONE_LANCE)
- Lv18 アイスボルト(ICE_BOLT)・テレポート(TELEPORT)
- Lv20 魔法マスタリー(MAGIC_MASTERY)・魔法マスタリー(コンボ)・マナシールド(MANA_SHIELD)・サンダーボルト(THUNDER_BOLT)
- Lv22 ウィンドカッター(WIND_CUTTER) / Lv25 ファイアボール(FIREBALL)・マジックアーマー(MAGIC_ARMOR) / Lv28 スペルブースト(SPELL_BOOST)

## Tier 1: アーチャー / ARCHER（12スキル）
- Lv15 クリティカル強化(CRITICAL_BOOST)・パワーショット(POWER_SHOT) / Lv18 毒矢(POISON_ARROW)
- Lv20 バックステップ(BACK_STEP)・弓マスタリー(BOW_MASTERY)・弓マスタリー(コンボ)・回避(EVASION)・速射(RAPID_FIRE)
- Lv22 ペネトレーション(PENETRATION) / Lv25 鷹の目(HAWKS_EYE) / Lv28 アローレイン(ARROW_RAIN) / Lv30 スナイプ(SNIPE)

## Tier 1: プリースト / PRIEST（12スキル）
- Lv15 ヒール(HEAL)・MP強化(MP_BOOST) / Lv18 リジェネ(REGEN_SKILL)
- Lv20 キュア(CURE)・回復マスタリー(HEAL_MASTERY)・回復マスタリー(コンボ)・ホーリーライト(HOLY_LIGHT)
- Lv22 プロテクション(PROTECTION) / Lv25 ブレス(BLESS)・スロウポイズン(SLOW_POISON)
- Lv30 聖なる地(HOLY_GROUND)・パーティヒール(PARTY_HEAL)

## Tier 1: 釣り師 / FISHER（3スキル）
- Lv15 感知(SENSE_FISH)・釣り人の勘(ANGLERS_HUNCH) / Lv20 大物の手応え(HEAVY_BITE)

## Tier 1: 採集家 / GATHERER（4スキル）
- Lv20 大地の感知(EARTH_SENSE)・採集家の手際(GATHERERS_KNACK) / Lv24 豊穣の指先(BOUNTIFUL_HANDS) / Lv28 体力配分(STAMINA_CONTROL)

## Tier 2: 騎士 / KNIGHT（20スキル）
ウォリアーのスキル（フィアー以外の12種）に加えて:
- Lv35 パーティガード(PARTY_GUARD)・ウォークライ(WAR_CRY) / Lv42 シールドバッシュ(SHIELD_BASH)
- Lv45 アイアンウォール(IRON_WALL)・全体挑発(PROVOKE_ALL) / Lv48 セイクリッドオーラ(SACRED_AURA) / Lv50 処刑(EXECUTION) / Lv55 不屈(UNDYING_WILL)

## Tier 2: バーサーカー / BERSERKER（16スキル）
ウォリアーのスキル（ガード・カウンター・挑発以外の10種）に加えて:
- Lv35 ウォークライ(WAR_CRY) / Lv42 血の渇き(BLOOD_THIRST) / Lv45 バーサーク(BERSERK)
- Lv48 アックスストーム(AXE_STORM) / Lv50 デスレイジ(DEATH_RAGE) / Lv55 不死身(IMMORTAL)

## Tier 2: 大魔導士 / ARCHMAGE（19スキル）
メイジの全13スキルに加えて:
- Lv30 地殻揺動(EARTH_QUAKE) / Lv42 エレメントマスタリー(ELEMENT_MASTERY) / Lv45 タイムストップ(TIME_STOP)
- Lv48 マナバースト(MANA_BURST) / Lv50 メテオ(METEOR) / Lv52 リフレクション(REFLECTION)

## Tier 2: 召喚士 / SUMMONER（16スキル）
- Lv15 ファイアボルト・MP強化 / Lv17 ストーンランス / Lv18 テレポート
- Lv20 魔法マスタリー・魔法マスタリー(コンボ)・マナシールド / Lv22 ウィンドカッター / Lv25 マジックアーマー
  （アイスボルト・サンダーボルト・ファイアボール・スペルブーストは習得不可）
- Lv42 ゴーレム召喚(SUMMON_GOLEM) / Lv44 ファミリア(FAMILIAR) / Lv46 シンクロ(SYNCHRO) / Lv48 マスターボンド(MASTER_BOND)
- Lv50 召喚爆破(SUMMON_BURST) / Lv52 癒し獣召喚(SUMMON_HEALER) / Lv55 攻撃獣召喚(SUMMON_ATTACKER)

## Tier 2: スナイパー / SNIPER（17スキル）
アーチャーのスキル（アローレイン以外の11種）に加えて:
- Lv35 シャドウステップ(SHADOW_STEP) / Lv42 ダブルショット(DOUBLE_SHOT) / Lv44 ステルス(STEALTH)
- Lv45 ヘッドショット(HEAD_SHOT) / Lv46 デッドリーシュート(DEADLY_SHOOT) / Lv48 マークターゲット(MARK_TARGET)

## Tier 2: レンジャー / RANGER（17スキル）
アーチャーのスキル（ペネトレーション・鷹の目・スナイプ以外の9種）に加えて:
- Lv35 シャドウステップ(SHADOW_STEP) / Lv42 設置罠(PLACE_TRAP) / Lv44 けもの道(BEAST_RUN)・ステルス(STEALTH)
- Lv45 獣道感知(BEAST_TRACKING) / Lv46 毒霧(POISON_MIST) / Lv48 狩人の本能(HUNTERS_INSTINCT) / Lv50 ワイルドコンパニオン(WILD_COMPANION)

## Tier 2: 司祭 / HIGH_PRIEST（19スキル）
プリーストのスキル（スロウポイズン以外の11種）に加えて:
- Lv40 パーティブレス(PARTY_BLESS)・パーティキュア(PARTY_CURE) / Lv42 聖水(HOLY_WATER)
- Lv45 グレートヒール(GREAT_HEAL) / Lv48 ホーリーシールド(HOLY_SHIELD) / Lv50 リザレクション(RESURRECTION)
- Lv52 祈りの歌(PRAYER_SONG) / Lv55 天罰(DIVINE_PUNISHMENT)

## Tier 2: 賢者 / SAGE（17スキル）
プリーストのスキル（ホーリーライト・聖なる地・パーティヒール以外の9種）に加えて:
- Lv40 パーティブレス(PARTY_BLESS)・パーティキュア(PARTY_CURE) / Lv42 ヘイスト(HASTE)・聖水(HOLY_WATER)
- Lv44 エンチャント(ENCHANT_WEAPON) / Lv45 バリアフィールド(BARRIER_FIELD)
- Lv50 オーバードライブ(OVERDRIVE) / Lv55 リフレッシュ(REFRESH)

## Tier 2: 名人漁師 / MASTER_FISHER（6スキル）
釣り師の3スキルに加えて:
- Lv40 釣り極意(FISHING_MASTERY) / Lv42 コンボ極意(COMBO_MASTERY) / Lv50 名人の目利き(APPRAISERS_EYE)

## Tier 2: 深海探索者 / DEEP_SEA_EXPLORER（7スキル）
釣り師の3スキルに加えて:
- Lv40 深海本能(DEEP_SEA_INSTINCT) / Lv42 条件突破(CONDITION_BREAK) / Lv44 深海の呼び声(ABYSS_CALL)・宝探し師(TREASURE_HUNTER)

## Tier 2: 鉱山師 / MINER（7スキル）
採集家の4スキルに加えて:
- Lv40 採掘の達人(MINING_MASTERY)・力掘り(POWER_DIG) / Lv42 鉱脈探知(VEIN_SENSE)

## Tier 2: 博物家 / NATURALIST（6スキル）
採集家の4スキルに加えて:
- Lv40 博物学(BOTANICAL_LORE) / Lv48 考古学者の眼(ARCHAEOLOGISTS_EYE)

## Tier 3: 聖騎士 / PALADIN（23スキル）
騎士の20スキルをすべて引き継ぎ、さらに:
- Lv30 かばう(INTERVENTION) / Lv45 聖光のオーラ(HOLY_AURA) / Lv60 絶対防御(AEGIS)

## Tier 3: 破壊王 / DESTROYER（19スキル）
バーサーカーの16スキルをすべて引き継ぎ、さらに:
- Lv30 粉砕撃(CRUSHING_BLOW) / Lv45 血の狂宴(BLOOD_FRENZY) / Lv60 終末の一撃(RAGNAROK)

## Tier 3: 魔導王 / ARCANE_LORD（22スキル）
大魔導士の19スキルをすべて引き継ぎ、さらに:
- Lv30 属性収束(ELEMENTAL_CONVERGENCE) / Lv45 魔力奔流(MANA_OVERFLOW) / Lv60 アポカリプス(APOCALYPSE)

## Tier 3: 精霊王 / SPIRIT_LORD（19スキル）
召喚士の16スキルをすべて引き継ぎ、さらに:
- Lv30 召喚指示(COMMAND_SUMMON) / Lv45 双喚(TWIN_SUMMON) / Lv60 精霊王降臨(AVATAR_OF_SPIRITS)

## Tier 3: 神射手 / DEADEYE（20スキル）
スナイパーの17スキルをすべて引き継ぎ、さらに:
- Lv30 幻影矢(PHANTOM_SHOT) / Lv45 鷹瞳(EAGLE_EYE) / Lv60 零距離狙撃(POINT_BLANK)

## Tier 3: 獣王 / BEAST_MASTER（20スキル）
レンジャーの17スキルをすべて引き継ぎ、さらに:
- Lv30 群れの長(PACK_LEADER) / Lv45 野生の絆(PRIMAL_BOND) / Lv60 大狂奔(STAMPEDE)

## Tier 3: 聖者 / SAINT（22スキル）
司祭の19スキルをすべて引き継ぎ、さらに:
- Lv30 犠牲(SACRIFICE) / Lv45 殉教者の加護(MARTYRDOM) / Lv60 奇跡(MIRACLE)

## Tier 3: 大賢者 / ARCHSAGE（20スキル）
賢者の17スキルをすべて引き継ぎ、さらに:
- Lv30 時間加速(TIME_ACCEL) / Lv45 全知(OMNISCIENCE) / Lv60 魔法陣領域(ARCANE_FIELD)

## Tier 3: 海王 / SEA_KING（10スキル）
名人漁師の6スキルをすべて引き継ぎ、さらに:
- Lv30 大漁旗(TAIRYO_BANNER) / Lv45 海王の眼(SEA_KINGS_EYE) / Lv50 潮流の加護(TIDE_BLESSING) / Lv60 一本釣りの極意(MASTER_ANGLING)

## Tier 3: 深淵王 / ABYSS_LORD（11スキル）
深海探索者の7スキルをすべて引き継ぎ、さらに:
- Lv30 深淵の羅針盤(ABYSS_COMPASS) / Lv45 水底の宝図(SUNKEN_TREASURE_MAP) / Lv50 深海の護り(ABYSSAL_WARD) / Lv60 リヴァイアサンの咆哮(LEVIATHAN_CALL)

## Tier 3: 鉱王 / ORE_LORD（11スキル）
鉱山師の7スキルをすべて引き継ぎ、さらに:
- Lv30 鉱王の腕(ORE_LORDS_ARM) / Lv45 星脈感知(STAR_VEIN_SENSE) / Lv50 鉱王の号令(ORE_LORDS_CALL) / Lv60 大地の恵み(EARTHS_BOUNTY)

## Tier 3: 森羅王 / SYLVAN_LORD（10スキル）
博物家の6スキルをすべて引き継ぎ、さらに:
- Lv30 豊穣の祝福(HARVEST_BLESSING) / Lv45 森羅の目(EYES_OF_THE_GROVE) / Lv50 森の恵み(FOREST_GRACE) / Lv60 万象開花(BLOOM_OF_ALL)

## 共通事項
- HP強化はウォリアー系共通、MP強化はメイジ系・プリースト系共通
- 釣り師・採集家系のスキルも通常のスキルと同様に /skill learn で習得します
- 転職条件は職業の知識（jobs）を参照
`;

module.exports = { MATTARIMMO_JOB_SKILLS };
