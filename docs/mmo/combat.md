# まったりMMO ― 戦闘・ダンジョン { .page-player #mmo-combat }

<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。</div>

敵を倒して経験値を稼ぎ、レベルを上げ、やがて強力なボスや **ダンジョン** に挑むのがまったりMMOの醍醐味です。フィールドの雑魚からレイド級のフィールドボス、そして16種のダンジョンまで、段階的に歯ごたえが増していきます。

<!-- 図:combat_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><g transform="translate(0 0) scale(1)"><g transform="rotate(45)"><rect x="-2.5" y="-17" width="5" height="22" rx="1" fill="#b9c3d0" stroke="#3a3f4a" stroke-width="1"/><rect x="-7" y="5" width="14" height="3.5" rx="1" fill="#3a3f4a"/><rect x="-2" y="8" width="4" height="8" rx="1" fill="#a9743f"/></g></g></g><g transform="translate(16 2) scale(1)"><path d="M-14 14V-3Q-14 -16 0 -16Q14 -16 14 -3V14L7 8L0 14L-7 8Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-7" y="-6" width="4" height="5" rx="0" fill="#ffffff"/><rect x="3" y="-6" width="4" height="5" rx="0" fill="#ffffff"/></g></svg><b>敵を倒す</b><span>レベルの近い敵から</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><text x="0" y="5.949999999999999" font-size="17" fill="var(--f-g)" text-anchor="middle" font-weight="700">Lv UP</text></svg><b>レベルアップ</b><span>ポイントがもらえる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><g transform="translate(0 0) scale(1)"><path d="M0 -14L4 -5L14 -4L6 3L9 13L0 8L-9 13L-6 3L-14 -4L-4 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(16 2) scale(1)"><path d="M0 -16L13 -11V1Q12 12 0 17Q-12 12 -13 1V-11Z" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -11V11M-8 -2H8" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>強くする</b><span>能力・スキル・装備</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 2) scale(0.8)"><rect x="-11" y="-18" width="22" height="36" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><rect x="-7" y="-14" width="14" height="12" rx="1" fill="#c99a63"/><circle cx="6" cy="4" r="2" fill="#e8b22e"/></g><g transform="translate(12 2) scale(0.8)"><path d="M-25 5L-12 -13L0 -4L12 -13L25 5L11 2L0 14L-11 2Z" fill="#4b3b63" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><rect x="-6" y="-4" width="4" height="3" rx="0" fill="#d57bea"/><rect x="2" y="-4" width="4" height="3" rx="0" fill="#d57bea"/></g></svg><b>ダンジョンへ</b><span>高レベルになったら</span></li></ol>
<!-- /図 -->

<div class="quick-grid">
  <div class="quick-card"><span class="label">敵モブ</span><span class="value">70体以上（通常〜ボス）</span></div>
  <div class="quick-card"><span class="label">ダンジョン</span><span class="value">16種（推奨Lv70〜120）</span></div>
  <div class="quick-card"><span class="label">難易度</span><span class="value">HARD / NIGHTMARE ほか</span></div>
  <div class="quick-card"><span class="label">推奨人数</span><span class="value">ソロ可・パーティ最大6人</span></div>
</div>

## レベリング（経験値稼ぎ）

!!! abstract "クイック情報：成長の流れ"
    | ステップ | 内容 |
    |---|---|
    | **1. 敵を倒す** | フィールドやダンジョンの敵を倒すとEXP獲得。自分のレベルに近い敵が効率的 |
    | **2. レベルアップ** | EXPが貯まるとレベルアップし、ステータスポイントを獲得 |
    | **3. ステータス強化** | `/statpoint` でSTR/VIT/INT等を振り、`/skill` でスキルを習得・強化 |
    | **4. 装備更新** | ドロップ・ショップ・強化でより強い装備へ |
    | **5. ダンジョン挑戦** | 準備が整ったら高難度ダンジョンやボスへ |

!!! tip "まずは身の丈に合った敵から"
    敵には **推奨レベル** が設定されています。レベル差が大きい格上の敵はダメージが通りにくく、逆に大ダメージを受けます。最初は始まりの村周辺の低レベル敵（スライム・ゴブリンなど）で安全に経験を積みましょう。訓練用の「カカシ／標的」で攻撃やスキルの練習もできます。

## 敵の種類

<!-- 図:combat_図1 -->
<figure class="fig"><svg viewBox="0 0 360 140" role="img" aria-label="敵の強さ"><g transform="translate(36 80) scale(0.7)"><path d="M-14 14V-3Q-14 -16 0 -16Q14 -16 14 -3V14L7 8L0 14L-7 8Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-7" y="-6" width="4" height="5" rx="0" fill="#ffffff"/><rect x="3" y="-6" width="4" height="5" rx="0" fill="#ffffff"/></g><text x="36" y="116" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ふつう</text><text x="36" y="131" font-size="10" fill="var(--f-sub)" text-anchor="middle">スライム</text><g transform="translate(108 78) scale(0.85)"><path d="M-14 14V-3Q-14 -16 0 -16Q14 -16 14 -3V14L7 8L0 14L-7 8Z" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-7" y="-6" width="4" height="5" rx="0" fill="#ffffff"/><rect x="3" y="-6" width="4" height="5" rx="0" fill="#ffffff"/></g><text x="108" y="116" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">エリート</text><text x="108" y="131" font-size="10" fill="var(--f-sub)" text-anchor="middle">大グモ</text><g transform="translate(180 76) scale(1.05)"><path d="M-14 14V-3Q-14 -16 0 -16Q14 -16 14 -3V14L7 8L0 14L-7 8Z" fill="var(--f-y)" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-7" y="-6" width="4" height="5" rx="0" fill="#ffffff"/><rect x="3" y="-6" width="4" height="5" rx="0" fill="#ffffff"/></g><text x="180" y="116" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">中ボス</text><text x="180" y="131" font-size="10" fill="var(--f-sub)" text-anchor="middle">洞窟の主</text><g transform="translate(252 74) scale(1.35)"><path d="M-14 14V-3Q-14 -16 0 -16Q14 -16 14 -3V14L7 8L0 14L-7 8Z" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-7" y="-6" width="4" height="5" rx="0" fill="#ffffff"/><rect x="3" y="-6" width="4" height="5" rx="0" fill="#ffffff"/></g><text x="252" y="116" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ボス</text><text x="252" y="131" font-size="10" fill="var(--f-sub)" text-anchor="middle">ゴブリンキング</text><g transform="translate(324 72) scale(1.75)"><path d="M-14 14V-3Q-14 -16 0 -16Q14 -16 14 -3V14L7 8L0 14L-7 8Z" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-7" y="-6" width="4" height="5" rx="0" fill="#ffffff"/><rect x="3" y="-6" width="4" height="5" rx="0" fill="#ffffff"/></g><text x="324" y="116" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">大型ボス</text><text x="324" y="131" font-size="10" fill="var(--f-sub)" text-anchor="middle">古代竜</text></svg><figcaption>名前の色で、強さがひと目で分かります</figcaption></figure>
<!-- /図 -->

敵は強さと役割で区分されています。色付きの名前や称号で格の違いがひと目で分かります。

!!! abstract "クイック情報：敵の種別"
    | 種別 | 位置づけ | 代表例（Lv / HP） |
    |---|---|---|
    | **NORMAL** | 通常の雑魚敵 | スライム（Lv2 / 65）・ゴブリン（Lv6 / 140） |
    | **ELITE** | 強化された手強い個体 | エリートゴブリン（Lv11 / 350）・大グモ（Lv13 / 150） |
    | **MINI_BOSS** | 小ボス | 洞窟の主（Lv15 / 600） |
    | **BOSS** | ダンジョン・エリアの主役級 | ゴブリンキング（Lv20 / 15000）・蜘蛛の女王（Lv30 / 25000） |
    | **FIELD_BOSS** | フィールドに現れる超大型レイド | 世界樹の守護者（Lv70 / 22万）・古代竜（Lv80 / 35万） |

## ボスとフィールドボス

HPも攻撃力も桁違いの強敵。多くはパーティでの挑戦が前提です。フィールドボスは広い場所に出現し、複数人で貢献度を競いながら討伐します。

!!! abstract "クイック情報：代表的なボス"
    | ボス | 種別 | Lv | HP | 特徴 |
    |---|---|---|---|---|
    | ゴブリンキング | BOSS | 20 | 15,000 | 序盤の関門 |
    | 蜘蛛の女王 | BOSS | 30 | 25,000 | 洞窟系ボス |
    | 闇の巨人 | BOSS | 50 | 40,000 | 中盤の壁 |
    | 影の支配者 | BOSS | 60 | 55,000 | 牢獄エリアの頂点 |
    | 世界樹の守護者 | FIELD_BOSS | 70 | 220,000 | 高レベル帯レイド |
    | 古代竜 | FIELD_BOSS | 80 | 350,000 | エンダードラゴン型の大ボス |
    | 森の暴君フェンリスヴァルド | FIELD_BOSS | 85 | 480,000 | 月狼系レイド |

!!! note "ボス貢献度"
    ボス戦では与えたダメージなどに応じた **貢献度** が記録され、報酬の分配に影響します。`/boss contribution` などで確認できます(表示コマンドは変更される場合があります)。

## パーティ

パーティを組むと、経験値を分け合い、ドロップも決まったルールで分配されます。`/party` でパーティ画面を開き、ボタンで操作できます。

!!! abstract "クイック情報：パーティの組み方"
    | やりたいこと | 方法 |
    |---|---|
    | パーティを作る | `/party create` |
    | 人を誘う（リーダー） | パーティ画面の「招待する」→ 誘いたい人を選ぶ（`/party invite <名前>` でも可） |
    | 誘いを受ける | 届いたメッセージの［参加する］を押す／パーティ画面の「届いた招待」（`/party accept`） |
    | 募集中のパーティに参加申請 | `/party list` で探して `/party join <パーティ名>` |
    | 参加申請を承認（リーダー） | パーティ画面の「参加申請」→ 承認／拒否（`/party requests`） |
    | 抜ける | `/party leave` |

!!! abstract "クイック情報：ドロップの分配ルール（`/party settings loot <ルール>`）"
    | ルール | 分け方 |
    |---|---|
    | **ランダム**（`random`） | 近くのメンバーの誰か1人にランダムで渡す |
    | **順番制**（`round_robin`） | 近くのメンバーに1個ずつ順番に渡す |
    | **ダイス制**（`dice`・既定） | レア以上は近くのメンバーで自動ダイス、高い目の人が獲得。それ以外はランダム |
    | **リーダー分配**（`leader`） | アンコモン以上はリーダーが `/party give <名前>` で渡す相手を決める（60秒で決めなければリーダーが獲得） |

!!! tip "アイテムは地面に落ちません"
    - ドロップは地面に落ちず、獲得した人の **バッグ → インベントリ → メール** の順に直接届きます。
    - 分配の対象は、倒した敵の **近く（64ブロック以内）にいるメンバー** だけです。離れていると受け取れません。

!!! note "スキルはほかのプレイヤーに当たりません"
    攻撃スキルや魔法は、PvPアリーナの中を除いてほかのプレイヤーには当たりません。味方を巻き込む心配なく範囲攻撃を使えます。

## ダンジョン

メイン街の **ダンジョン案内人** から入場する高難度コンテンツ。1人でも、パーティ（最大6人）でも挑戦できます。推奨レベル・制限時間・クールダウン（再挑戦までの待ち時間）・前提ダンジョンが設定されています。

!!! abstract "クイック情報：ダンジョンの仕組み"
    | 項目 | 内容 |
    |---|---|
    | **難易度** | HARD / NIGHTMARE など。NIGHTMAREは最高難度帯 |
    | **推奨Lv** | 70〜120（奥に進むほど高い） |
    | **人数** | 1〜6人。パーティのリーダーが入場すると、近くの仲間も一緒に入る |
    | **敵のHP** | 仲間が1人増えるごとに +60%（1人のときは等倍） |
    | **制限時間** | 20〜30分程度 |
    | **クールダウン** | 数時間〜約1日。クリア報酬を受け取った人だけに付く |
    | **前提** | 一部ダンジョンは前のダンジョン攻略が入場条件 |
    | **属性** | 各ダンジョンに主属性と弱点属性（火・水・風・雷・地・光・闇） |

!!! abstract "クイック情報：代表的なダンジョン"
    | ダンジョン | 難易度 | 推奨Lv | 属性 / 弱点 | 報酬EXP / G |
    |---|---|---|---|---|
    | 世界樹の奥殿 | HARD | 70 | 🌑闇 / ☀️光 | 5,000 / 3,000 |
    | 封印の聖域 | NIGHTMARE | 72 | ☀️光 / 🌑闇 | 8,000 / 5,000 |
    | 虚空の裂け目 | NIGHTMARE | 75 | 🌑闇 / ☀️光 | 12,000 / 8,000 |
    | 古竜の聖殿 | NIGHTMARE | 80 | ☀️光 / 🌑闇 | 18,000 / 12,000 |
    | 灼炎の溶岩窟 | HARD | 88 | 🔥火 / 💧水 | 15,000 / 10,000 |
    | 雷霆の尖塔 | HARD | 96 | ⚡雷 / 🪨地 | 25,000 / 18,000 |
    | 太陽の聖堂 | HARD | 105 | ☀️光 / 🌑闇 | 40,000 / 30,000 |
    | 無の玉座 | NIGHTMARE | 118 | ― | 60,000 / 46,000 |
    | 世界喰らいの腑 | NIGHTMARE | 120 | ― | 80,000 / 60,000 |

    ※ 全16ダンジョン。上記は代表例です。

!!! tip "属性の相性を突く"
    ダンジョンやボスには属性があり、**弱点属性** で攻撃すると効果的です。例えば闇属性のダンジョンには光属性の攻撃が通りやすくなっています。攻める前に、自分の武器・スキルの属性と相手の弱点を確認しましょう。

!!! tip "ダンジョンの流れ"
    1. パーティを組む（`/party` 系コマンド。最大6人） — ソロでも挑戦可
    2. メイン街の **ダンジョン案内人** に話しかけ、「ダンジョン選択」画面を開く（`/dungeon list` でも一覧を確認できます）
    3. 画面で挑むダンジョンを選んで入場（`/dungeon <ダンジョンID>` でも入場できます）。**パーティで入るときはリーダーが選びます**
    4. 制限時間内に敵を倒し、最奥のボスを討伐
    5. クリア報酬（EXP・エメラルド・レア装備ドロップ）を獲得
    6. クールダウンが明けるまで待って再挑戦

!!! info "パーティで一緒に入る"
    - リーダーがダンジョンを選ぶと、**64ブロック以内の仲間** に5秒のカウントダウンが出て、一緒に移動します
    - 入りたくないときは **スニーク** で辞退できます（もう一度スニークで参加に戻ります）。リーダーがスニークすると全員の入場を中止します
    - 離れている人・再挑戦の待ち時間中の人・前提ダンジョンをクリアしていない人は一緒に入れません（理由がリーダーに表示されます）
    - リーダー以外が選ぶと、その人だけが1人で入ります
    - クリア報酬は **ダンジョンの中にいる全員** が受け取れます。クリアしたときに離れていた人は受け取れません
    - 途中でやめるときは `/dungeon leave`。残った仲間はそのまま続けられます
    - 別のパーティが同じダンジョンに入っていると、同じ場所で戦うことがあります

??? question "死んでしまったら？"
    ダンジョンの **スタート地点** で復活し、そのまま続けられます（やめるときは `/dungeon leave`）。高難度ダンジョンに挑む前は、回復アイテムを持ち込み、回復役のいるパーティを組むと安定します。無理せず、推奨レベルに達してから挑むのがおすすめです。

!!! info "PvPアリーナ"
    対人で腕を競うための **PvPアリーナ**（`/arena`）も用意されています。参加・ランキングなどの詳細はサーバー内コマンドで確認できます。

---

[← まったりMMO 概要へ](index.md){ .md-button }
[👤 職業・スキルへ](jobs.md){ .md-button }
[👤 装備・アイテムへ](equipment.md){ .md-button .md-button--primary }
