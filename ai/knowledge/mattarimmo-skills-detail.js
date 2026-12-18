/**
 * MattariMMO - 全175スキル詳細（skills.yml / Java実装と照合）
 */

const MATTARIMMO_SKILLS_DETAIL = `
## 全175スキル詳細一覧
形式: ID(表示名) [種別] Lv=必要Lv MaxLv MP CD 倍率（MP・CD・倍率はスキルLv1の値。Lvアップで倍率・効果が上がりCDが短縮）。
「職:」が無いものはその見出しの職すべてが習得可能。上位職では下位職由来スキルの必要Lvが50%（端数切上げ）に緩和。
「※実装予定」と付いた効果は、現在のサーバーではまだ反映されていません。

## 冒険者（NONE・16種）※すべて冒険者専用。転職すると全て使えなくなる
- BASIC_SLASH(初撃) [ACTIVE] Lv1 MaxLv5 MP5 CD4秒 倍率1.5 →基本的な攻撃技。力を込めた一撃
- VITALITY(体力強化) [PASSIVE] Lv3 MaxLv5 →最大HP上昇。ウォリアー系への第一歩
- BASIC_GUARD(防御姿勢) [BUFF] Lv5 MaxLv5 MP8 CD20秒 →Lv1:DEF+60%/10秒 → Lv5:80%/12.4秒/CD15.2秒
- ROUGH_SLASH(荒打ち) [ACTIVE] Lv6 MaxLv5 MP8 CD5秒 倍率1.4 →大振りの一撃。闘気スタック+1
- FOCUS(集中) [PASSIVE] Lv7 MaxLv5 →最大MP上昇。メイジ系への素質
- MAGIC_ARROW(魔法の矢) [ACTIVE] Lv9 MaxLv5 MP10 CD4秒 倍率1.2 →弱い魔法弾。魔力チャージ+1
- FIRST_AID(応急手当) [BUFF] Lv10 MaxLv5 MP12 CD12秒 →HP回復。回復魔法の原型
- THROWING_STONE(牽制射) [ACTIVE] Lv11 MaxLv5 MP8 CD5秒 倍率1.1 →遠距離に石投げ。集中スタック+1
- WILD_INSTINCT(野生の勘) [PASSIVE] Lv12 MaxLv3 →クリティカル率上昇。アーチャー系の素質
- CHEERING(鼓舞) [BUFF] Lv13 MaxLv5 MP15 CD22秒 →周囲8mの味方ATK+12%（12秒）。信仰スタック+1
- REBELS_SPIRIT(反骨心) [PASSIVE] Lv14 MaxLv3 →HP50%以下で攻撃力上昇。バーサーカーへの道
- HOLY_SPARK(清光) [ACTIVE] Lv16 MaxLv5 MP14 CD7秒 倍率1.3 →光属性ダメージ+毒解除。信仰スタック+1
- MANA_SENSE(魔力感知) [PASSIVE] Lv17 MaxLv3 →最大MP+3%/Lv。召喚士・賢者への素質
- FLASH_STEP(瞬歩) [ACTIVE] Lv18 MaxLv5 MP20 CD12秒 倍率1.4 →3m前方に瞬間移動して斬る
- SURVIVAL(生存本能) [PASSIVE] Lv20 MaxLv1 →HP10%以下でダメージ軽減40%
- JACK_OF_ALL(器用貧乏) [PASSIVE] Lv22 MaxLv1 →全ステータス+5%

## ウォリアー系共通（ウォリアー/騎士/バーサーカー/聖騎士/破壊王・14種）
- SLASH(強打) [ACTIVE] Lv15 MaxLv10 MP10 CD5秒 倍率1.5 →力強い一撃
- GUARD(ガード) [BUFF] Lv15 MaxLv10 MP15 CD13秒 職:ウォリアー/騎士/聖騎士 →被ダメ軽減（Lv10で68%/7.6秒）
- HP_BOOST(HP強化) [PASSIVE] Lv15 MaxLv10 →最大HP上昇
- WEAPON_THROW(武器投げ) [ACTIVE] Lv18 MaxLv10 MP15 CD8秒 倍率1.4 →武器を遠投してダメージ
- BATTLE_STANCE(戦闘態勢) [BUFF] Lv20 MaxLv10 MP18 CD30秒 →一定時間CT短縮+20%
- COMBO_SLASH(連続斬り) [ACTIVE] Lv20 MaxLv10 MP25 CD8秒 倍率0.8 →素早い連撃で3回攻撃
- SWORD_MASTERY(剣マスタリー) [PASSIVE] Lv20 MaxLv10 →剣装備時ATK+3%/Lv
- SWORD_MASTERY_COMBO(剣マスタリー（コンボ）) [PASSIVE] Lv20 MaxLv10 →闘気の上限がLv5で+1、Lv10で+2
- COUNTER_STANCE(カウンター) [BUFF] Lv22 MaxLv5 MP20 CD20秒 職:ウォリアー/騎士/聖騎士 →次の被ダメ無効化+反撃×1.5
- ADRENALINE(アドレナリン) [PASSIVE] Lv25 MaxLv5 →HP30%以下で攻撃力+20%
- TAUNT(挑発) [ACTIVE] Lv25 MaxLv5 MP20 CD20秒 職:ウォリアー/騎士/聖騎士 →周囲の敵のヘイト獲得
- FEAR_SHOUT(フィアー) [ACTIVE] Lv28 MaxLv5 MP22 CD25秒 職:ウォリアー/バーサーカー/破壊王 →周囲の敵を3秒逃走
- IRON_FOOTING(踏ん張り) [PASSIVE] Lv30 MaxLv10 →ノックバック軽減（Lv10で70%軽減、ボスにも有効）
- WAR_CRY(ウォークライ) [BUFF] Lv35 MaxLv5 MP40 CD60秒 職:騎士/バーサーカー/聖騎士/破壊王 →範囲味方の攻撃力上昇

## 騎士・聖騎士共通（KNIGHT/PALADIN・7種）
- PARTY_GUARD(パーティガード) [BUFF] Lv35 MaxLv5 MP45 CD50秒 →範囲味方DEF上昇（Lv5で32%/38秒）
- SHIELD_BASH(シールドバッシュ) [ACTIVE] Lv42 MaxLv10 MP20 CD12秒 倍率1.2 →盾殴り+スタン1秒（オフハンドに盾必須）
- IRON_WALL(アイアンウォール) [BUFF] Lv45 MaxLv5 MP30 CD35秒 →動けない代わりにDEF+80%（Lv5で10秒/CD29.4秒）
- PROVOKE_ALL(全体挑発) [ACTIVE] Lv45 MaxLv5 MP30 CD30秒 →周囲12mの敵全てのヘイトを強制獲得
- SACRED_AURA(セイクリッドオーラ) [PASSIVE] Lv48 MaxLv5 →周囲味方DEF常時+2%/Lv（Lv5で+10%）
- EXECUTION(処刑) [ACTIVE] Lv50 MaxLv10 MP35 CD20秒 倍率3.0 →HP20%以下の敵に特大ダメ（闘気3以上消費）
- UNDYING_WILL(不屈) [PASSIVE] Lv55 MaxLv1 →致死ダメージを1回だけ耐える（CD5分）

## 聖騎士専用（PALADIN・3種）
- INTERVENTION(かばう) [BUFF] Lv30 MaxLv5 MP25 CD30秒 →8秒間、半径6m内のパーティへの攻撃を肩代わり（自身は被ダメ-20%で受ける）
- HOLY_AURA(聖光のオーラ) [PASSIVE] Lv45 MaxLv5 →周囲8mのパーティを毎秒回復（2HP/Lv）+被ダメ5%軽減の常時オーラ
- AEGIS(絶対防御) [BUFF] Lv60 MaxLv5 MP40 CD120秒 →短時間完全無敵+周囲8mのヘイト維持（Lv1:3秒/CD120秒 → Lv5:3.8秒/CD96秒）

## バーサーカー・破壊王共通（BERSERKER/DESTROYER・5種）
- BLOOD_THIRST(血の渇き) [PASSIVE] Lv42 MaxLv10 →攻撃ヒットごとにHP小回復（吸血）
- BERSERK(バーサーク) [BUFF] Lv45 MaxLv5 MP30 CD60秒 →DEF-30%の代わりにATK+50%（15秒）
- AXE_STORM(アックスストーム) [ACTIVE] Lv48 MaxLv10 MP40 CD15秒 倍率1.2 →全方位斧連撃（闘気5消費でダメ倍増）
- DEATH_RAGE(デスレイジ) [ACTIVE] Lv50 MaxLv10 MP35 CD10秒 倍率1.5 →HPが低いほど倍率UP（HP10%で×2.5）
- IMMORTAL(不死身) [PASSIVE] Lv55 MaxLv1 →HP0になるとHP5%で復活（CD10分）

## 破壊王専用（DESTROYER・3種）
- CRUSHING_BLOW(粉砕撃) [ACTIVE] Lv30 MaxLv5 MP25 CD15秒 倍率4.0 →敵の防御を無視した渾身の一撃
- BLOOD_FRENZY(血の狂宴) [PASSIVE] Lv45 MaxLv5 →HPが低いほど攻撃力と吸血率UP（HP0%時 最大+8%/Lv・吸血+2%/Lv）
- RAGNAROK(終末の一撃) [ACTIVE] Lv60 MaxLv5 MP30 CD90秒 倍率10.0 →自身の最大HP30%を代償に放つ滅びの一撃

## メイジ系共通（メイジ/大魔導士/召喚士/魔導王/精霊王・13種）
- FIRE_BOLT(ファイアボルト) [ACTIVE] Lv15 MaxLv10 MP15 CD4秒 倍率1.6 →火の弾を放つ
- MP_BOOST(MP強化) [PASSIVE] Lv15 MaxLv10 →最大MP上昇（プリースト系とも共通）
- STONE_LANCE(ストーンランス) [ACTIVE] Lv17 MaxLv10 MP16 CD4.5秒 倍率1.5 →石槍を地中から突き上げて貫く
- ICE_BOLT(アイスボルト) [ACTIVE] Lv18 MaxLv10 MP18 CD5秒 倍率1.4 職:メイジ/大魔導士/魔導王 →氷の矢+減速
- TELEPORT(テレポート) [ACTIVE] Lv18 MaxLv5 MP25 CD15秒 →視点方向に10m瞬間移動
- MAGIC_MASTERY(魔法マスタリー) [PASSIVE] Lv20 MaxLv10 →MATK+3%/Lv
- MAGIC_MASTERY_COMBO(魔法マスタリー（コンボ）) [PASSIVE] Lv20 MaxLv10 →魔力チャージの上限がLv5で+1、Lv10で+2
- MANA_SHIELD(マナシールド) [BUFF] Lv20 MaxLv10 MP30 CD28秒 →MPでダメージ肩代わり（Lv10で43.5%/14.5秒）
- THUNDER_BOLT(サンダーボルト) [ACTIVE] Lv20 MaxLv10 MP22 CD6秒 倍率1.5 職:メイジ/大魔導士/魔導王 →雷魔法。3体まで連鎖
- WIND_CUTTER(ウィンドカッター) [ACTIVE] Lv22 MaxLv10 MP20 CD7秒 倍率1.2 →扇状の風刃。命中で魔力チャージ+1
- FIREBALL(ファイアボール) [ACTIVE] Lv25 MaxLv10 MP40 CD12秒 倍率2.0 職:メイジ/大魔導士/魔導王 →大火球の範囲攻撃
- MAGIC_ARMOR(マジックアーマー) [BUFF] Lv25 MaxLv10 MP25 CD30秒 →物理ダメージの一定割合をMP消費で軽減
- SPELL_BOOST(スペルブースト) [PASSIVE] Lv28 MaxLv5 職:メイジ/大魔導士/魔導王 →魔力チャージMAX時、次スキルCD-10%/Lv（Lv5で-50%）※実装予定

## 大魔導士・魔導王共通（ARCHMAGE/ARCANE_LORD・6種）
- EARTH_QUAKE(地殻揺動) [ACTIVE] Lv30 MaxLv10 MP60 CD18秒 倍率1.8 →広範囲攻撃+一定確率で短時間スタン
- ELEMENT_MASTERY(エレメントマスタリー) [PASSIVE] Lv42 MaxLv5 →属性スキルの弱点ダメージ+3%/Lv（Lv5で+15%）※実装予定
- TIME_STOP(タイムストップ) [ACTIVE] Lv45 MaxLv5 MP45 CD40秒 →範囲の敵を3秒スロー。その間スキルダメ+30%
- MANA_BURST(マナバースト) [ACTIVE] Lv48 MaxLv10 MP0 CD30秒 倍率1.0 →MPを全消費してダメージに変換
- METEOR(メテオ) [ACTIVE] Lv50 MaxLv10 MP80 CD60秒 倍率4.0 →魔力チャージMAX時のみ。大範囲隕石（詠唱3秒）
- REFLECTION(リフレクション) [BUFF] Lv52 MaxLv5 MP40 CD45秒 →被魔法ダメージを30%反射（10秒）

## 魔導王専用（ARCANE_LORD・3種）
- ELEMENTAL_CONVERGENCE(属性収束) [ACTIVE] Lv30 MaxLv5 MP30 CD12秒 倍率1.8×3 →火・氷・雷の三属性弾を連続で叩き込む
- MANA_OVERFLOW(魔力奔流) [PASSIVE] Lv45 MaxLv5 →魔法ダメージ+3%/Lv、ただしMP消費+10%
- APOCALYPSE(アポカリプス) [ACTIVE] Lv60 MaxLv5 MP60 CD60秒 倍率6.0 →自分中心・半径10mの超広域殲滅魔法

## 召喚士・精霊王共通（SUMMONER/SPIRIT_LORD・7種）
- SUMMON_GOLEM(ゴーレム召喚) [ACTIVE] Lv42 MaxLv5 MP50 CD70秒 →INTスケールの石ゴーレム（タンク型）。高Lvほど高HP・長寿命
- FAMILIAR(ファミリア) [ACTIVE] Lv44 MaxLv5 MP35 CD50秒 →INTスケールの魔法獣を最大2体召喚
- SYNCHRO(シンクロ) [PASSIVE] Lv46 MaxLv5 →召喚獣が攻撃するたび魔力チャージ+1
- MASTER_BOND(マスターボンド) [PASSIVE] Lv48 MaxLv5 →召喚獣生存中、自身のMATK+10%/Lv（最大+50%）
- SUMMON_BURST(召喚爆破) [ACTIVE] Lv50 MaxLv10 MP20 CD20秒 →召喚獣を全爆発。MATK×2.5か召喚獣HP×2の高い方を範囲5mに
- SUMMON_HEALER(癒し獣召喚) [ACTIVE] Lv52 MaxLv5 MP30 CD60秒 →4秒ごとにINT×0.4+Lv×8回復（最大1体）
- SUMMON_ATTACKER(攻撃獣召喚) [ACTIVE] Lv55 MaxLv5 MP40 CD45秒 →最大2体。3秒ごとにINT×1.5+Lv×15で攻撃

## 精霊王専用（SPIRIT_LORD・3種）
- COMMAND_SUMMON(召喚指示) [ACTIVE] Lv30 MaxLv5 MP10 CD5秒 →視線の先に敵がいれば全召喚獣に集中攻撃、いなければ帰還を指示
- TWIN_SUMMON(双喚) [PASSIVE] Lv45 MaxLv1 →各召喚獣の同時召喚上限+1（ゴーレム2体・攻撃獣3体など）
- AVATAR_OF_SPIRITS(精霊王降臨) [ACTIVE] Lv60 MaxLv5 MP60 CD120秒 →全召喚獣を全快・強化（攻撃/耐性/速度UP）し、光の精霊を追加召喚（30秒+2秒/Lv）

## アーチャー系共通（アーチャー/スナイパー/レンジャー/神射手/獣王・13種）
- CRITICAL_BOOST(クリティカル強化) [PASSIVE] Lv15 MaxLv10 →クリティカル率上昇
- POWER_SHOT(パワーショット) [ACTIVE] Lv15 MaxLv10 MP12 CD4秒 倍率1.9 →威力の高い矢
- POISON_ARROW(毒矢) [ACTIVE] Lv18 MaxLv10 MP15 CD8秒 倍率1.4 →毒付与の矢（5秒DoT）
- BACK_STEP(バックステップ) [ACTIVE] Lv20 MaxLv10 MP18 CD12秒 倍率1.3 →後方に飛びながら矢を放つ
- BOW_MASTERY(弓マスタリー) [PASSIVE] Lv20 MaxLv10 →弓装備時ATK+4%/Lv（Lv10で+40%）
- BOW_MASTERY_COMBO(弓マスタリー（コンボ）) [PASSIVE] Lv20 MaxLv10 →集中の上限がLv5で+1、Lv10で+2
- EVASION(回避) [BUFF] Lv20 MaxLv10 MP20 CD22秒 →回避率が大幅上昇（Lv10で68%/7.7秒）
- RAPID_FIRE(速射) [ACTIVE] Lv20 MaxLv10 MP25 CD7.5秒 倍率0.9 →素早く3本の矢を放つ
- PENETRATION(ペネトレーション) [ACTIVE] Lv22 MaxLv10 MP20 CD10秒 倍率1.6 職:アーチャー/スナイパー/神射手 →一直線上を貫通
- HAWKS_EYE(鷹の目) [BUFF] Lv25 MaxLv5 MP25 CD20秒 職:アーチャー/スナイパー/神射手 →一定時間クリ確定（Lv5で14秒）
- ARROW_RAIN(アローレイン) [ACTIVE] Lv28 MaxLv10 MP35 CD15秒 倍率0.8 職:アーチャー/レンジャー/獣王 →範囲に矢の雨。集中3以上で大幅UP
- SNIPE(スナイプ) [ACTIVE] Lv30 MaxLv10 MP35 CD15秒 倍率2.8 職:アーチャー/スナイパー/神射手 →精密射撃。クリ率大幅UP
- SHADOW_STEP(シャドウステップ) [BUFF] Lv35 MaxLv5 MP35 CD60秒 職:スナイパー/レンジャー/神射手/獣王 →範囲味方の回避率上昇

## スナイパー・神射手共通（SNIPER/DEADEYE・5種）
- DOUBLE_SHOT(ダブルショット) [ACTIVE] Lv42 MaxLv10 MP25 CD10秒 倍率1.4 →矢が命中後に分裂して2体を貫通
- STEALTH(ステルス) [BUFF] Lv44 MaxLv5 MP30 CD40秒 職:スナイパー/レンジャー/神射手/獣王 →5秒透明化。次の1撃が必ずクリ+バックアタック
- HEAD_SHOT(ヘッドショット) [ACTIVE] Lv45 MaxLv10 MP40 CD20秒 倍率3.5 →スタン付き超高倍率単発（集中MAX消費）
- DEADLY_SHOOT(デッドリーシュート) [PASSIVE] Lv46 MaxLv5 →クリティカル時に集中スタック+1 ※実装予定
- MARK_TARGET(マークターゲット) [ACTIVE] Lv48 MaxLv5 MP20 CD25秒 →マークした敵への全員のダメージ+15%

## 神射手専用（DEADEYE・3種）
- PHANTOM_SHOT(幻影矢) [ACTIVE] Lv30 MaxLv5 MP20 CD10秒 倍率3.0 →必中の魔力矢。命中後5秒間クリティカル率+20%
- EAGLE_EYE(鷹瞳) [PASSIVE] Lv45 MaxLv5 →クリティカルダメージ+6%/Lv（Lv5で+30%）
- POINT_BLANK(零距離狙撃) [ACTIVE] Lv60 MaxLv5 MP35 CD45秒 倍率5.0 →確定クリティカルの一撃。距離が近いほど威力UP（0mで+50%）

## レンジャー・獣王共通（RANGER/BEAST_MASTER・6種）
- PLACE_TRAP(設置罠) [ACTIVE] Lv42 MaxLv10 MP20 CD15秒 倍率1.0 →地面に罠を設置。踏んだ敵をスロー+毒
- BEAST_RUN(けもの道) [BUFF] Lv44 MaxLv5 MP15 CD30秒 →移動速度+30%（15秒）
- BEAST_TRACKING(獣道感知) [ACTIVE] Lv45 MaxLv5 MP15 CD30秒 →周囲の敵Mobの位置/距離/方角を探知し、一定時間発光で可視化
- POISON_MIST(毒霧) [ACTIVE] Lv46 MaxLv10 MP30 CD20秒 倍率0.5 →範囲に毒霧（5秒間の継続ダメージゾーン）
- HUNTERS_INSTINCT(狩人の本能) [PASSIVE] Lv48 MaxLv5 →毒状態の敵へのスキルダメージ+4%/Lv（Lv5で+20%）
- WILD_COMPANION(ワイルドコンパニオン) [ACTIVE] Lv50 MaxLv5 MP40 CD60秒 →狼を召喚して敵を攻撃（30秒）

## 獣王専用（BEAST_MASTER・3種）
- PACK_LEADER(群れの長) [PASSIVE] Lv30 MaxLv5 →ワイルドコンパニオンの狼が2体になり、持続時間+10%/Lv（Lv5で+50%）
- PRIMAL_BOND(野生の絆) [PASSIVE] Lv45 MaxLv5 →獣（召喚獣）生存中、自身の攻撃+3%/Lv。獣道感知の探知範囲+50%
- STAMPEDE(大狂奔) [ACTIVE] Lv60 MaxLv5 MP40 CD60秒 倍率4.5 →前方に獣の群れを突撃させる扇状範囲攻撃

## プリースト系共通（プリースト/司祭/賢者/聖者/大賢者・11種）
- HEAL(ヒール) [BUFF] Lv15 MaxLv10 MP20 CD5秒 →対象のHP回復
- REGEN_SKILL(リジェネ) [BUFF] Lv18 MaxLv10 MP20 CD12秒 →継続回復（10秒間、毎秒HP回復）
- CURE(キュア) [BUFF] Lv20 MaxLv5 MP15 CD10秒 →状態異常を回復
- HEAL_MASTERY(回復マスタリー) [PASSIVE] Lv20 MaxLv10 →回復効果+5%/Lv
- HEAL_MASTERY_COMBO(回復マスタリー（コンボ）) [PASSIVE] Lv20 MaxLv10 →信仰の上限がLv5で+1、Lv10で+2
- HOLY_LIGHT(ホーリーライト) [ACTIVE] Lv20 MaxLv10 MP25 CD8秒 倍率1.6 職:プリースト/司祭/聖者 →光魔法。アンデッド特攻
- PROTECTION(プロテクション) [BUFF] Lv22 MaxLv10 MP28 CD18秒 →ダメージ吸収バリアを付与
- BLESS(ブレス) [BUFF] Lv25 MaxLv10 MP30 CD60秒 →対象の攻撃力と防御力を上昇
- SLOW_POISON(スロウポイズン) [ACTIVE] Lv25 MaxLv5 MP22 CD15秒 職:プリースト/賢者/大賢者 →敵速度-30%+持続ダメージ（6秒）
- HOLY_GROUND(聖なる地) [BUFF] Lv30 MaxLv10 MP45 CD40秒 職:プリースト/司祭/聖者 →範囲聖域で毎秒回復（10秒）
- PARTY_HEAL(パーティヒール) [BUFF] Lv30 MaxLv10 MP50 CD15秒 職:プリースト/司祭/聖者 →パーティ全員のHP回復

## 司祭系（HIGH_PRIEST・8種。一部は賢者系とも共有）
- PARTY_BLESS(パーティブレス) [BUFF] Lv40 MaxLv5 MP60 CD90秒 職:司祭/賢者/聖者/大賢者 →範囲パーティ全員の全ステ上昇
- PARTY_CURE(パーティキュア) [BUFF] Lv40 MaxLv5 MP40 CD30秒 職:司祭/賢者/聖者/大賢者 →範囲パーティ全員の状態異常回復
- HOLY_WATER(聖水) [ACTIVE] Lv42 MaxLv10 MP30 CD12秒 倍率1.4 職:司祭/賢者/聖者/大賢者 →投擲して範囲聖属性+デバフ解除
- GREAT_HEAL(グレートヒール) [BUFF] Lv45 MaxLv10 MP40 CD8秒 職:司祭/聖者 →ヒール上位版。回復量×2.5、信仰消費で更に増幅
- HOLY_SHIELD(ホーリーシールド) [BUFF] Lv48 MaxLv5 MP60 CD60秒 職:司祭/聖者 →全パーティにバリア。次の一撃を完全無効
- RESURRECTION(リザレクション) [BUFF] Lv50 MaxLv5 MP100 CD300秒 職:司祭/聖者 →死亡プレイヤーをその場で復活
- PRAYER_SONG(祈りの歌) [BUFF] Lv52 MaxLv5 MP60 CD60秒 職:司祭/聖者 →詠唱中パーティ全員を回復し続ける（最大10秒）
- DIVINE_PUNISHMENT(天罰) [ACTIVE] Lv55 MaxLv10 MP50 CD25秒 倍率3.0 職:司祭/聖者 →信仰MAX消費。単体に聖属性大ダメージ

## 聖者専用（SAINT・3種）
- SACRIFICE(犠牲) [BUFF] Lv30 MaxLv5 MP20 CD30秒 →自身の最大HP30%を捧げ、半径10mの味方を消費HPの200%回復
- MARTYRDOM(殉教者の加護) [PASSIVE] Lv45 MaxLv5 →回復量+4%/Lv。致死ダメージを受けても一度だけ復活
- MIRACLE(奇跡) [BUFF] Lv60 MaxLv5 MP80 CD180秒 →半径10mのパーティ全員をHP全快+状態異常解除+バリア付与（10秒）

## 賢者・大賢者共通（SAGE/ARCHSAGE・5種）
- HASTE(ヘイスト) [BUFF] Lv42 MaxLv10 MP30 CD30秒 →対象のCT-30%（20秒）
- ENCHANT_WEAPON(エンチャント) [BUFF] Lv44 MaxLv5 MP35 CD45秒 →対象の武器に属性付与（30秒）※属性付与の効果は実装予定
- BARRIER_FIELD(バリアフィールド) [BUFF] Lv45 MaxLv5 MP55 CD60秒 →範囲内全員に継続バリア（15秒）
- OVERDRIVE(オーバードライブ) [BUFF] Lv50 MaxLv5 MP50 CD90秒 →対象の全ステ+20%（終了後に疲弊デバフ）
- REFRESH(リフレッシュ) [ACTIVE] Lv55 MaxLv1 MP80 CD300秒 →全スキルのCDを即時リセット（CD5分）

## 大賢者専用（ARCHSAGE・3種）
- TIME_ACCEL(時間加速) [BUFF] Lv30 MaxLv5 MP30 CD45秒 →パーティ全体の移動速度+20%・スキルCD-15%（15秒）
- OMNISCIENCE(全知) [PASSIVE] Lv45 MaxLv5 →自身のバフスキルの効果量+4%/Lv・持続時間+6%/Lv
- ARCANE_FIELD(魔法陣領域) [BUFF] Lv60 MaxLv5 MP50 CD90秒 →半径8mの魔法陣を展開。範囲内のパーティに与ダメ+15%・被ダメ-15%（20秒）

## 釣り師系（FISHER/名人漁師/深海探索者/海王/深淵王・10種）
- SENSE_FISH(感知) [ACTIVE] Lv15 MaxLv5 MP8 CD30秒 →今その場で釣れそうな魚を確率付きで表示。Lvで表示数増
- ANGLERS_HUNCH(釣り人の勘) [PASSIVE] Lv15 MaxLv5 →釣り経験値増加（Lv5で+20%）
- HEAVY_BITE(大物の手応え) [PASSIVE] Lv20 MaxLv5 →釣れる魚のサイズが大きくなりやすい（Lv5で+15%）
- FISHING_MASTERY(釣り極意) [PASSIVE] Lv40 MaxLv10 職:名人漁師/海王 →釣り経験値が大幅増加（Lv10で+50%）
- COMBO_MASTERY(コンボ極意) [PASSIVE] Lv42 MaxLv10 職:名人漁師/海王 →釣りコンボの持続時間延長（Lv10で+10秒）
- APPRAISERS_EYE(名人の目利き) [ACTIVE] Lv50 MaxLv1 MP15 CD20秒 職:名人漁師/海王 →所持釣果を一括査定（レアリティ別数量と合計売却額を表示）
- DEEP_SEA_INSTINCT(深海本能) [PASSIVE] Lv40 MaxLv10 職:深海探索者/深淵王 →LEGENDARY以上の魚の出現率上昇（Lv10で+15%）
- CONDITION_BREAK(条件突破) [PASSIVE] Lv42 MaxLv5 職:深海探索者/深淵王 →伝説魚の出現条件（深夜・天候など）の免除数増加（Lv5で5件）
- ABYSS_CALL(深海の呼び声) [ACTIVE] Lv44 MaxLv10 MP35 CD180秒 職:深海探索者/深淵王 →次のN回の釣りでEPIC以上確定（N=3+Lv/2、最大8）
- TREASURE_HUNTER(宝探し師) [ACTIVE] Lv44 MaxLv5 MP25 CD120秒 職:深海探索者/深淵王 →次の1キャストの宝箱出現率3倍

## 海王専用（SEA_KING・4種）
- TAIRYO_BANNER(大漁旗) [BUFF] Lv30 MaxLv5 MP40 CD180秒 →120秒間、周囲10mのパーティ全員の釣りEXP+30%（+5%/Lv、Lv5で+50%）・釣りコンボ持続+5秒（+1秒/Lv、Lv5で+9秒）
- SEA_KINGS_EYE(海王の眼) [PASSIVE] Lv45 MaxLv5 →釣れる魚のサイズ+3%/Lv（Lv5で+15%）・レア魚（LEGENDARY以上）出現率+1%/Lv（Lv5で+5%）
- TIDE_BLESSING(潮流の加護) [BUFF] Lv50 MaxLv5 MP35 CD120秒 →90秒間、周囲10mのパーティ全員のクリティカル率+2%/Lv（Lv5で+10%）
- MASTER_ANGLING(一本釣りの極意) [PASSIVE] Lv60 MaxLv5 →釣りタイミングゲームの成功帯+0.2秒/Lv（Lv5で+1秒）。さらに4%/Lv（Lv5で20%）の確率で1投で同じ魚が2匹釣れる（ダブルキャッチ）

## 深淵王専用（ABYSS_LORD・4種）
- ABYSS_COMPASS(深淵の羅針盤) [PASSIVE] Lv30 MaxLv5 →伝説魚の出現条件免除数+1。さらにLv1-2で夜間条件を常時満たし、Lv3-4で雨天条件も、Lv5で全時間帯条件を常時満たす
- SUNKEN_TREASURE_MAP(水底の宝図) [PASSIVE] Lv45 MaxLv5 →宝箱出現率+2%/Lv（Lv5で+10%）。ジャンクが釣れた時、4%/Lv（Lv5で20%）の確率で宝に変換
- ABYSSAL_WARD(深海の護り) [BUFF] Lv50 MaxLv5 MP40 CD120秒 →60秒間、周囲10mのパーティ全員に最大HP15%（+2.5%/Lv、Lv5で25%）のダメージ吸収バリア
- LEVIATHAN_CALL(リヴァイアサンの咆哮) [ACTIVE] Lv60 MaxLv5 MP60 CD600秒 →120秒間、伝説魚出現率+15%/Lv（Lv5で+75%）・伝説魚の時間/天候条件を全免除。深海の呼び声の完全上位

## 採集家系（GATHERER/鉱山師/博物家/鉱王/森羅王・9種）
- GATHERERS_KNACK(採集家の手際) [PASSIVE] Lv20 MaxLv5 →採集系（採集・農業・伐採・考古）経験値増加（Lv5で+20%）
- BOUNTIFUL_HANDS(豊穣の指先) [PASSIVE] Lv24 MaxLv5 →採集・農業・伐採のダブルドロップ率上昇（Lv5で+15%）
- STAMINA_CONTROL(体力配分) [PASSIVE] Lv28 MaxLv5 →疲労の経験値ペナルティ軽減（Lv5で-30%）
- EARTH_SENSE(大地の感知) [ACTIVE] Lv20 MaxLv5 MP10 CD30秒 →周囲の採集・農業・伐採の対象（登録ノード＋自然ブロック）の位置/距離/方角を表示
- MINING_MASTERY(採掘の達人) [PASSIVE] Lv40 MaxLv10 職:鉱山師/鉱王 →採掘・発掘経験値増加（Lv10で+30%）
- POWER_DIG(力掘り) [PASSIVE] Lv40 MaxLv10 職:鉱山師/鉱王 →採掘速度上昇（Lv10で+40%）
- VEIN_SENSE(鉱脈探知) [ACTIVE] Lv42 MaxLv5 MP10 CD25秒 職:鉱山師/鉱王 →周囲の鉱石（登録ノード＋鉱石ブロック）を壁越しに探知
- BOTANICAL_LORE(博物学) [PASSIVE] Lv40 MaxLv10 職:博物家/森羅王 →採集・農業・考古経験値増加（Lv10で+40%）
- ARCHAEOLOGISTS_EYE(考古学者の眼) [ACTIVE] Lv48 MaxLv5 MP15 CD30秒 職:博物家/森羅王 →周囲の発掘・考古の対象（登録ノード＋自然ブロック）の位置/距離/方角を表示

## 鉱王専用（ORE_LORD・4種）
- ORE_LORDS_ARM(鉱王の腕) [PASSIVE] Lv30 MaxLv5 →採掘速度+4%/Lv（Lv5で+20%）・疲労蓄積軽減+6%/Lv（Lv5で+30%）。2次職パッシブと合算
- STAR_VEIN_SENSE(星脈感知) [ACTIVE] Lv45 MaxLv5 MP15 CD25秒 →鉱脈探知の上位互換。範囲2倍で鉱石・発掘・考古の対象（登録ノード＋自然ブロック）を一括探知し、高レア鉱石（EPIC以上）を強調表示
- ORE_LORDS_CALL(鉱王の号令) [BUFF] Lv50 MaxLv5 MP40 CD180秒 →120秒間、周囲10mのパーティ全員に採掘・発掘速度+8%（+2%/Lv、Lv5で+16%）・疲労軽減+10%（+2.5%/Lv、Lv5で+20%）
- EARTHS_BOUNTY(大地の恵み) [PASSIVE] Lv60 MaxLv5 →採掘・発掘のダブルドロップ率+3%/Lv（Lv5で+15%）・採掘ボーナスドロップ率+2%/Lv（Lv5で+10%）

## 森羅王専用（SYLVAN_LORD・4種）
- HARVEST_BLESSING(豊穣の祝福) [PASSIVE] Lv30 MaxLv5 →採集EXP+4%/Lv（Lv5で+20%）・採集系ダブルドロップ率+3%/Lv（Lv5で+15%）
- EYES_OF_THE_GROVE(森羅の目) [ACTIVE] Lv45 MaxLv5 MP20 CD30秒 →大地の感知＋考古学者の眼の統合版。範囲1.5倍で採集・農業・伐採・発掘・考古の対象（登録ノード＋自然ブロック）を一括探知
- FOREST_GRACE(森の恵み) [BUFF] Lv50 MaxLv5 MP35 CD120秒 →90秒間、周囲10mのパーティ全員にHP継続回復4/秒（+1/Lv、Lv5で8/秒）。戦闘中でも有効
- BLOOM_OF_ALL(万象開花) [BUFF] Lv60 MaxLv5 MP50 CD180秒 →90秒間、周囲10mのパーティ全員に採集EXP+20%（+2.5%/Lv、Lv5で+30%）・採集コンボ段数上限+1（Lv3以上で+2。拡張分は倍率×1.65/×1.80段階が出現）

## 補足
- MP消費・CDは装備特性（速効性/スキルマスター等）でも軽減できます
- CD(Lv) = 基本CD ×（1 − 減少率 ×（Lv − 1））
`;

module.exports = { MATTARIMMO_SKILLS_DETAIL };
