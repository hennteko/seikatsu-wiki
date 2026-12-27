# まったりMMO ― 装備・アイテム { .page-player #mmo-equipment }

<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。</div>

キャラクターの強さは、ステータスとスキルに加えて **装備** で大きく変わります。武器・防具・盾・アクセサリを揃え、レア度の高い品を手に入れ、強化して育てていきましょう。装備以外にも、素材・消耗品など多彩なアイテムがあります。

<div class="quick-grid">
  <div class="quick-card"><span class="label">装備</span><span class="value">235種</span></div>
  <div class="quick-card"><span class="label">全アイテム</span><span class="value">358種</span></div>
  <div class="quick-card"><span class="label">レア度</span><span class="value">6段階（コモン〜ミシック）</span></div>
  <div class="quick-card"><span class="label">関連コマンド</span><span class="value">/equip・/enhance・/mmoshop・/market・/bag</span></div>
</div>

## 装備スロット

<!-- 図:equipment_図1 -->
<figure class="fig"><svg viewBox="0 0 360 180" role="img" aria-label="装備する場所"><g transform="translate(180 86) scale(2.6)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><path d="M118 42H158" fill="none" stroke="var(--f-sub)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 78H150" fill="none" stroke="var(--f-sub)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 118H158" fill="none" stroke="var(--f-sub)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M242 60H212" fill="none" stroke="var(--f-sub)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M242 90H212" fill="none" stroke="var(--f-sub)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M242 136H202" fill="none" stroke="var(--f-sub)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="112" y="46" font-size="12.5" fill="var(--f-ink)" text-anchor="end" font-weight="700">頭</text><text x="112" y="82" font-size="12.5" fill="var(--f-ink)" text-anchor="end" font-weight="700">胴</text><text x="112" y="122" font-size="12.5" fill="var(--f-ink)" text-anchor="end" font-weight="700">脚</text><text x="248" y="64" font-size="12.5" fill="var(--f-ink)" text-anchor="start" font-weight="700">武器</text><text x="248" y="94" font-size="12.5" fill="var(--f-ink)" text-anchor="start" font-weight="700">盾（反対の手）</text><text x="248" y="140" font-size="12.5" fill="var(--f-ink)" text-anchor="start" font-weight="700">足</text><text x="180" y="172" font-size="12" fill="var(--f-ink)" text-anchor="middle">ほかに、アクセサリ（お守り・指輪・首かざり）</text></svg><figcaption>装備には、必要なレベルや職業があります</figcaption></figure>
<!-- /図 -->

キャラクターには部位ごとの装備スロットがあります。各スロットに1つずつ装備して、攻撃力・防御力・ステータス補正を得ます。

!!! abstract "クイック情報：装備スロット"
    | スロット | 部位 | 主な装備 |
    |---|---|---|
    | **MAIN_HAND** | メインハンド（武器） | 剣・大剣・弓・杖・ワンド・釣竿・ツール等 |
    | **OFF_HAND** | オフハンド | 盾（SHIELD）など |
    | **HEAD** | 頭 | 兜・帽子・ローブのフード |
    | **CHEST** | 胴 | 鎧・ローブ |
    | **LEGS** | 脚 | レギンス |
    | **FEET** | 足 | ブーツ |
    | **ACCESSORY** | アクセサリ | お守り・指輪・ネックレス等 |

!!! tip "装備には条件がある"
    MMO装備に **レベルの制限はありません**。ものによっては **装備できる職業** が決まっています。例えば「魔導士の帽子」はメイジ・大魔導士・召喚士専用です。自分の職業に合った装備を選びましょう。装備した合計ステータスは `/equip stats` で確認できます。

## レア度

<!-- 図:equipment_図2 -->
<figure class="fig"><svg viewBox="0 0 360 84" role="img" aria-label="レア度"><rect x="6" y="18" width="54" height="34" rx="6" fill="#b9c0ca"/><text x="33" y="40" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">コモン</text><rect x="65" y="18" width="54" height="34" rx="6" fill="#5dbd7d"/><text x="92" y="40" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">アンコモン</text><rect x="124" y="18" width="54" height="34" rx="6" fill="#5b94e0"/><text x="151" y="40" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">レア</text><rect x="183" y="18" width="54" height="34" rx="6" fill="#a273d3"/><text x="210" y="40" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">エピック</text><rect x="242" y="18" width="54" height="34" rx="6" fill="#f0b43c"/><text x="269" y="40" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">レジェンド</text><rect x="301" y="18" width="54" height="34" rx="6" fill="#e8706a"/><text x="328" y="40" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">ミシック</text><path d="M20 68L340 68" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M333.0 64.2L340 68L333.0 71.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption>右へいくほど強く、手に入りにくくなります</figcaption></figure>
<!-- /図 -->

アイテムには6段階のレア度があり、高レアほど性能も入手難度も上がります。

!!! abstract "クイック情報：レア度（低→高）"
    | レア度 | 位置づけ | 入手の目安 |
    |---|---|---|
    | **COMMON（コモン）** | 最も基本的 | 序盤ショップ・雑魚ドロップ |
    | **UNCOMMON（アンコモン）** | 少し良い | ショップ・一般ドロップ |
    | **RARE（レア）** | 中堅の良装備 | 中〜高レベル敵ドロップ |
    | **EPIC（エピック）** | 高性能 | 強敵・ダンジョンドロップ |
    | **LEGENDARY（レジェンダリー）** | 最高峰クラス | ボス・高難度ダンジョン |
    | **MYTHIC（ミシック）** | 極めて希少 | 最難関コンテンツ |

!!! note "特殊効果を持つ装備"
    高レア装備の一部は、通常のステータスに加えて **特殊効果** を持ちます。例えば「盗賊王の冠（レジェンダリー）」はエメラルドドロップ+20%の効果を備えています。説明文に特殊効果が書かれている装備は要注目です。

## 武器の種類

職業によって装備できる武器が異なります。自分の職に合った武器を使いましょう。

!!! abstract "クイック情報：主な武器タイプ"
    | 武器 | 向いている職 | 性質 |
    |---|---|---|
    | 剣・大剣・斧 | ウォリアー・騎士・バーサーカー | 近接物理（STR依存） |
    | 弓・クロスボウ | アーチャー・スナイパー・レンジャー | 遠距離物理（STR/AGI） |
    | 杖・ワンド | メイジ・大魔導士・召喚士・賢者 | 魔法攻撃（INT依存） |
    | メイス | プリースト・司祭 | 回復職向け近接 |
    | 短剣 | レンジャー等 | 素早い近接 |
    | 盾 | 騎士・ウォリアー | 防御（OFF_HAND） |
    | 釣竿・ツール類 | 生産職 | 生産作業用 |

## 装備の強化（エンハンス）

同じ装備や強化素材を使って、装備を段階的に強くできます。`/enhance` 系のコマンドで行います。

!!! abstract "クイック情報：強化のポイント"
    | 項目 | 内容 |
    |---|---|
    | **コマンド** | `/enhance info`（情報）・`/enhance combine`（合成・強化） |
    | **効果** | 攻撃力・防御力などの基礎性能が上昇 |
    | **素材** | 強化には対応する素材や同種装備が必要 |

!!! tip "どこで装備を手に入れる？"
    - **ドロップ** … 敵・ボスを倒すと一定確率で入手（例：冒険者の兜は洞窟の主から6%）
    - **ショップ（`/mmoshop`）** … NPCショップでエメラルド購入。序盤装備の基本入手源
    - **マーケット（`/market`）** … プレイヤー間取引で売買
    - **クエスト報酬** … クエスト達成の報酬として入手

## 錬金（クラフト）

装備や薬は **錬金** で作ります。アトリエシリーズの錬金術をもとにした仕組みです。

!!! abstract "クイック情報：錬金のしかた"
    | 項目 | 内容 |
    |---|---|
    | **開き方** | メニュー本のクラフト・`/craft`（**自分の錬金釜**。最初は見習いの釜）、メイン街の公共の錬金釜、ギルドアトリエに置いた大釜の右クリック（しゃがみ右クリックは普通の大釜） |
    | **武器** | **環の調合**で作る（下で説明） |
    | **カテゴリ枠** | レシピの「（金属）×5」のような枠には、そのカテゴリの素材ならどれでも入れられる |
    | **素材を選ぶ** | カテゴリ枠のあるレシピは、まず手持ちの素材から使うものを1種類選ぶ → 次に素材の品質を選ぶ |
    | **レベルなし** | クラフトレベルはない。素材と費用がそろえば、だれでもどのレシピでも作れる |
    | **一覧の並び** | 武器は攻撃力（杖は魔法攻撃）の低い順、防具はシリーズごとに防御力の低い順。後ろのページほど強い |
    | **失敗なし** | 調合は必ず成功する。ときどき **大成功**（品質が上がる） |
    | **釜のランク** | 見習い・職人・名匠・伝説。ランクが高い釜ほど、環に素材を入れられる回数と品質の上限が増える |

!!! tip "カテゴリの例"
    （金属）＝鉄・銅・金の延べ棒など、（木材）＝原木、（魚介類）＝切り身・骨、（宝石）＝ラピスラズリ・ダイヤ、（糸素材）＝繊維・糸、（動物素材）＝毛皮・牙・骨。選んだ素材の **品質と特性** がそのまま完成品に効くので、良い素材を入れるほど良い物ができます。

### 自分の錬金釜を強化する

メニュー本から開くクラフトは、**自分の錬金釜** を使います。最初は全員「見習いの釜」です。クラフト画面の右下の大釜から **錬金釜の強化** を開き、試練を全部達成して費用を払うと、次のランクになります。

| 釜 | 投入回数（武器） | 品質の上限 |
|---|---|---|
| 見習いの釜 | 6回 | 300 |
| 職人の釜 | 8回 | 500 |
| 名匠の釜 | 10回 | 750 |
| 伝説の釜 | 12回 | 999 |

| 試練 | 内容 | 費用 |
|---|---|---|
| **職人の試練**（見習い→職人） | クラフト10回／環を合計20段階光らせる／城砦の守護者を倒す／守護者の核を1個納める／鉄の延べ棒を32個納める | 3,000 E |
| **名匠の試練**（職人→名匠） | 品質450以上の物を5回作る／1回の調合で8段階以上を3回／深淵のヒュドラを倒す／ヒュドラの鱗を3枚納める／ダイヤモンドを20個納める | 30,000 E |
| **伝説の試練**（名匠→伝説） | 品質700以上の物を5回作る／全部の環を1回光らせる／世界樹の守護者を倒す／ダンジョンを3回クリア／世界樹の雫を10個納める | 200,000 E |

- ボスは、一緒に戦った人全員に「倒した」が付きます。
- 納品は、強化の画面で試練のアイコンを押すと、持っている分だけ納められます（少しずつでも大丈夫です）。
- 公共の錬金釜やギルドの錬金釜を使うときは、その釜と自分の釜の **ランクが高いほう** になります。

### 武器の作り方：環の調合

武器は、並んだ **環** に素材を入れて光らせる調合で作ります。環が光るほど、威力・クリティカル率・クリティカルダメージ・品質・特性の枠が増えます。

1. クラフト → 武器 → 作りたい武器を選ぶ
2. 中央の2つの環を押し、素材を選んで入れる（最初の1回だけ、表示された数を使います）
3. つながった環が開くので、続けて素材を入れる（1回に1個）
4. **完成** を押す

| ことば | 意味 |
|---|---|
| **属性** | 環は 火・氷・雷・風 のどれか。同じ属性の素材を入れると、属性値の分だけたまって光る |
| **投入回数** | 素材を入れられる回数。釜のランクで増える |
| **属性値** | 素材ごとに決まっている強さ。品質500以上で+1、800以上でさらに+1 |
| **鍵のかかった環** | 手前の環の属性値・品質・釜のランクの条件を満たすと開く |
| **全環点灯** | 全部の環を最後まで光らせると、威力がさらに上がる |
| **下ごしらえの素材** | 環に入れない残りの材料。完成のときに自動で使う |

- 完成を押すまで、素材は減りません。「1つ戻す」「最初から」で何度でもやり直せます。
- **おまかせ** は、持っている素材から自動で入れます。**前と同じ入れ方** は、同じ武器を前回と同じ順番で入れます。
- 引き継げる特性の数は、光らせた特性の環で決まります（1〜3個）。
- 強い武器ほど環が多くなります。環の調合が始まる前に作った武器は、今までの性能のまま使えます。
- 統合版（スマホなど）でも、画面のボタンをタップするだけで同じように作れます。

!!! info "ギルドの錬金釜"
    ギルドアトリエの中に置いた大釜は、そのギルドのメンバー専用の錬金釜になります。アトリエのティアが上がるほど釜のランクも上がり、より高品質な物が作れます。

## アイテムの種別

装備以外にも、冒険を支えるさまざまなアイテムがあります。

!!! abstract "クイック情報：主なアイテム種別"
    | 種別 | 内容 | 例 |
    |---|---|---|
    | **武器・防具** | 装備品 | 冒険者の剣・古樹熊の重鎧 |
    | **アクセサリ** | 補助装備 | 冒険者のお守り |
    | **素材（MATERIAL）** | 強化・クラフト用の原料 | 厚い熊の毛皮・古代の残響片 |
    | **消耗品** | 回復薬など使い切りアイテム | 各種ポーション類 |
    | **クエストアイテム** | クエスト用の特殊品 | 預かり証 など |

!!! note "持ち物・倉庫"
    - **冒険者のバッグ** … `/bag` で専用の収納バッグを開けます。
    - **倉庫（ストレージ）** … `/storage` でアイテムを預けられ、拡張（`/storage expand`）も可能です。

??? question "素材アイテムは何に使う？"
    素材は主に **装備の強化・クラフト・調理** に使います。敵のドロップや採掘・釣りなどの生産で集め、`/craft`・`/cook`・`/enhance` などで加工・活用します。生産の詳細は **生産・採集ページ（今後追加予定）** を参照してください。

---

[← まったりMMO 概要へ](index.md){ .md-button }
[👤 職業・スキルへ](jobs.md){ .md-button }
[👤 戦闘・ダンジョンへ](combat.md){ .md-button }
