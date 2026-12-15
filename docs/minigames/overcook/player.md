<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# オーバークック ― 遊び方 { .page-player #overcook-player }

!!! success "このゲームでできること"
    - 食材を切る・焼く・盛り付けて、料理を出す
    - みんなで手分けして注文をさばく
    - 1人でソロモードに挑戦する

!!! tip "ここが魅力"
    - 注文が重なったときの大あわてが、いちばん楽しい
    - 声をかけ合って息が合うと、スコアが一気に伸びる

みんなで協力して注文をさばくオーバークック風の調理ゲームです。食材を切って・焼いて・盛り付けて、制限時間内にできるだけ多くの注文を提供しましょう。

<!-- 図:overcook_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fbf8ec" stroke="#3a3f4a" stroke-width="1.3"/><path d="M-7 -8H7M-7 -2H7M-7 4H3" fill="none" stroke="#8d95a3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>注文が入る</b><span>何を作るか確認</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M-15 -3H6V4H-6Q-13 4 -15 -3Z" fill="#d7dde5" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="-3" width="12" height="6" rx="1.5" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.2"/></g><g transform="translate(16 2) scale(1)"><circle cx="0" cy="0" r="10" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.3"/></g></svg><b>切る・焼く</b><span>まな板5回、コンロなど</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><ellipse cx="0" cy="5" rx="18" ry="9" fill="#fff" stroke="#3a3f4a" stroke-width="1.4"/><circle cx="-5" cy="0" r="5" fill="var(--f-g)"/><circle cx="3" cy="-2" r="5" fill="var(--f-g)"/><circle cx="0" cy="3" r="3.5" fill="var(--f-r)"/><circle cx="7" cy="2" r="3.5" fill="var(--f-r)"/></g></svg><b>盛り付ける</b><span>作業台で組み合わせる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><ellipse cx="0" cy="5" rx="18" ry="9" fill="#fff" stroke="#3a3f4a" stroke-width="1.4"/><circle cx="-5" cy="0" r="5" fill="var(--f-g)"/><circle cx="3" cy="-2" r="5" fill="var(--f-g)"/><circle cx="0" cy="3" r="3.5" fill="var(--f-r)"/><circle cx="7" cy="2" r="3.5" fill="var(--f-r)"/></g><g transform="translate(16 2) scale(1)"><g transform="translate(0 0) scale(0.8)"><path d="M0 -14L4 -5L14 -4L6 3L9 13L0 8L-9 13L-6 3L-14 -4L-4 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg><b>出す</b><span>注文どおりなら点が入る</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | 協力（全員で1つのキッチン） |
    | 人数 | 最大8人（サーバー設定により変更されることがあります） |
    | 勝利条件 | 制限時間内に目標スコアを達成（星1〜3の評価） |
    | 参加方法 | `[Overcook]` 参加看板、または `/overcook join` |
    | 1人で遊ぶ | ソロ看板、または `/overcook solo`（難易度を選んで挑戦） |

## どんなゲーム？

参加者全員で1つのキッチンを回します。時間ごとに **注文** が入るので、料理を作って **提供口** に出すとスコアが入ります。制限時間内の合計スコアで **星1〜3** の評価が決まり、パーティごとのハイスコアに記録されます。期限切れや間違った料理の提供は減点なので、手分けして手早くさばくのがコツです。

## 調理の流れ

<!-- 図:overcook_図1 -->
<figure class="fig"><svg viewBox="0 0 360 210" role="img" aria-label="料理ができるまで（ステーキ定食の例）"><rect x="8" y="8" width="62" height="52" rx="8" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><g transform="translate(39 30) scale(0.8)"><path d="M-12 2Q-12 -11 2 -10Q15 -8 12 3Q8 12 -2 9Q-12 10 -12 2Z" fill="#b5524a" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="3" cy="-2" r="3" fill="#f0d9c8"/></g><text x="39" y="55" font-size="11" fill="var(--f-ink)" text-anchor="middle">牛肉</text><rect x="8" y="72" width="62" height="52" rx="8" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><g transform="translate(39 94) scale(0.8)"><circle cx="0" cy="0" r="10" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.3"/></g><text x="39" y="119" font-size="11" fill="var(--f-ink)" text-anchor="middle">レタス</text><rect x="8" y="136" width="62" height="52" rx="8" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><g transform="translate(39 158) scale(0.8)"><circle cx="0" cy="0" r="9" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.3"/><path d="M0 -9V-13" fill="none" stroke="var(--f-g)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><text x="39" y="183" font-size="11" fill="var(--f-ink)" text-anchor="middle">トマト</text><path d="M74 34L100 34" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M93.0 30.2L100 34L93.0 37.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="106" y="8" width="66" height="52" rx="8" fill="var(--f-pan)" stroke="var(--f-r)" stroke-width="1.5"/><g transform="translate(139 30) scale(0.75)"><circle cx="-3" cy="0" r="13" fill="#3a3f4a"/><circle cx="-3" cy="0" r="10" fill="#5d6470"/><circle cx="-3" cy="0" r="6" fill="#8f4a2b"/><rect x="9" y="-2.5" width="17" height="5" rx="2" fill="#3a3f4a"/></g><text x="139" y="55" font-size="11" fill="var(--f-ink)" text-anchor="middle" font-weight="700">焼く</text><path d="M74 98L100 98" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M93.0 94.2L100 98L93.0 101.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="106" y="72" width="66" height="52" rx="8" fill="var(--f-pan)" stroke="var(--f-b)" stroke-width="1.5"/><g transform="translate(139 94) scale(0.75)"><path d="M-15 -3H6V4H-6Q-13 4 -15 -3Z" fill="#d7dde5" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="-3" width="12" height="6" rx="1.5" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.2"/></g><text x="139" y="119" font-size="11" fill="var(--f-ink)" text-anchor="middle" font-weight="700">切る</text><path d="M74 162L100 162" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M93.0 158.2L100 162L93.0 165.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="106" y="136" width="66" height="52" rx="8" fill="var(--f-pan)" stroke="var(--f-b)" stroke-width="1.5"/><g transform="translate(139 158) scale(0.75)"><path d="M-15 -3H6V4H-6Q-13 4 -15 -3Z" fill="#d7dde5" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="-3" width="12" height="6" rx="1.5" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.2"/></g><text x="139" y="183" font-size="11" fill="var(--f-ink)" text-anchor="middle" font-weight="700">切る</text><path d="M176 34L212 80" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M210.7 72.1L212 80L204.7 76.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M176 98L212 90" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M204.3 87.8L212 90L206.0 95.3" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M176 162L212 100" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M205.2 104.1L212 100L211.8 108.0" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(246 86) scale(1.2)"><ellipse cx="0" cy="5" rx="18" ry="9" fill="#fff" stroke="#3a3f4a" stroke-width="1.4"/><g transform="translate(-6 -1) scale(0.6)"><path d="M-12 2Q-12 -11 2 -10Q15 -8 12 3Q8 12 -2 9Q-12 10 -12 2Z" fill="#b5524a" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="3" cy="-2" r="3" fill="#f0d9c8"/></g><circle cx="6" cy="0" r="4" fill="var(--f-g)"/><circle cx="7" cy="6" r="3" fill="var(--f-r)"/></g><text x="256" y="122" font-size="11" fill="var(--f-ink)" text-anchor="middle" font-weight="700">作業台で合わせる</text><path d="M276 86L300 86" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M293.0 82.2L300 86L293.0 89.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(330 84) scale(1)"><rect x="-16.0" y="-12" width="32" height="21" rx="6" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5"/><path d="M-4 8L-7 16L4 9" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-5" y="6" width="10" height="3" rx="0" fill="var(--f-bg)"/><text x="0" y="3" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">250</text></g><text x="330" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">提供口</text><text x="290" y="180" font-size="11.5" fill="var(--f-r)" text-anchor="middle">焼きすぎると焦げて</text><text x="290" y="196" font-size="11.5" fill="var(--f-r)" text-anchor="middle">火事になることも</text></svg><figcaption>役割を分けると速く出せます</figcaption></figure>
<!-- /図 -->

1. **食材を取る** … 食材チェストを操作して食材を手に入れます。
2. **切る** … 切る必要がある食材は、まな板の上で **右クリックを数回**（既定5回）繰り返して切ります。
3. **加熱する** … 食材に応じて **コンロで焼く／鍋で煮る／フライヤーで揚げる／炊飯器で炊く** のいずれかで加熱します。
4. **盛り付ける** … 皿を用意し、作業台で必要な食材を組み合わせて料理を完成させます。
5. **提供する** … 完成した料理を提供口に出すと、注文と一致していればスコアになります。
6. **捨てる** … 失敗した食材はゴミ箱で捨てられます。

!!! warning "焦げと火事に注意"
    コンロ（焼く）とフライヤー（揚げる）は、**加熱し過ぎると焦げます**（鍋・炊飯器は焦げません）。焦げをさらに放置すると **発火** し、火は周囲へ **延焼** することがあります（ステージ設定で火事ONの場合）。火がついたら **消火器** を持って火元を右クリック連打で消火しましょう。

!!! tip "コンボと急ぎ注文"
    注文を連続で正しく提供すると **コンボ倍率** が上がり（2回ごとに+1・最大x3）、得点が増えます。ときどき **急ぎ注文**（得点倍）も入ります。期限が近い注文から優先し、誤納品と期限切れを避けましょう。

## ステーション（設備）

| ステーション | 役割 |
|---|---|
| 食材チェスト | 食材を取り出す |
| まな板 | 食材を切る（右クリックを数回） |
| コンロ | 食材を焼く（焼き過ぎると焦げる） |
| 鍋 | 食材を煮る（焦げない） |
| フライヤー | 食材を揚げる（揚げ過ぎると焦げる） |
| 炊飯器 | 米などを炊く（焦げない・1回で数人前） |
| 皿置き場 | 皿を取る／置く |
| 作業台 | 食材を組み合わせて料理を完成させる |
| 提供口 | 完成した料理を提供する（注文と一致で得点） |
| ゴミ箱 | いらない食材・失敗作を捨てる |
| 消火器置き場 | 消火器を取る（火事の消火に使う） |
| 開閉ブロック | 時間で開閉する通路（ステージのギミック） |

!!! note "ステージによって設備・ギミックが違います"
    ステージによって、火事・開閉ブロック・提供口の切り替え・ネズミ（作業台に放置した物を持ち去る）・急ぎ注文・ラッシュタイム（終盤に注文が増える）などのギミックのON/OFFや強さが変わります。運営の設定次第で難易度が上がります。

## 料理と食材（既定）

サーバーの `recipes.yml` で自由に変更・追加できます。既定では次のとおりです。

| 食材 | 下ごしらえ |
|---|---|
| 牛肉 | 切る／焼く |
| レタス | 切る |
| トマト | 切る |
| 魚 | 切ってから焼く |
| パン | そのまま |
| リンゴ | 切る |
| 米 | 炊く（炊飯器） |
| 卵 | 焼く |
| バジル | 切る |
| ジャガイモ | 切ってから 揚げる／煮る |
| 鶏肉 | 切ってから揚げる |
| ニンジン | 切ってから煮る |

| 料理 | 必要な食材 | 目安点 |
|---|---|---|
| サラダ | 切ったレタス＋切ったトマト | 100 |
| ステーキ | 焼いた牛肉 | 120 |
| 焼き魚 | 切って焼いた魚 | 150 |
| ステーキ定食 | 焼いた牛肉＋切ったレタス＋切ったトマト | 250 |
| ハンバーガー | パン＋焼いた牛肉＋切ったレタス | 180 |
| フィッシュサラダ | 切って焼いた魚＋切ったレタス | 200 |
| フルーツ盛り | 切ったリンゴ×2 | 120 |
| フライドポテト | 切って揚げたジャガイモ | 130 |
| 唐揚げ | 切って揚げた鶏肉 | 170 |
| 野菜スープ | 切って煮たニンジン＋切って煮たジャガイモ | 220 |
| ミックスグリル | 焼いた牛肉＋切って焼いた魚＋切ったトマト | 320 |
| ガパオライス | 炊いた米＋切って焼いた牛肉＋切ったバジル＋焼いた卵 | 400 |

## ソロモード（1人用）

1人でも遊べる **ソロモード** があります。**ソロ看板** をクリック、または `/overcook solo` でソロメニューが開きます。

1. ソロメニューで **ステージ** と **難易度**（既定は「かんたん／ふつう／むずかしい」）を選びます。
2. 難易度ボタンを押すと挑戦が始まります。難易度ごとに制限時間・注文の厳しさ・ギミック（火事など）が変わります。
3. **CPU アシスタント**（村人などの NPC）が **皿洗いや完成皿の運搬** を手伝ってくれます（手伝う内容と人数は難易度で変わります）。
4. 制限時間内に目標スコアを目指します。到達したスコアで星1〜3が決まり、**新記録** を出すとサーバー全体に告知されることがあります。

- `/overcook solo <難易度> [ステージ]` と直接指定して始めることもできます。
- 終了するとロビーに戻り、少し待つとソロメニューが開き直します。

## 参加方法

1. `[Overcook]` 参加看板をクリック、または `/overcook join` でロビーに入ります。
2. 開始看板のクリックまたは `/overcook start <ステージ>`（全員可）でゲーム開始。
3. カウントダウン後、キッチンで協力して注文をさばきます。
4. 制限時間が終わると結果（スコアと星評価）が表示され、ロビーへ戻ります。

離脱は `[Overcook]` 離脱看板か `/overcook leave` です。

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/overcook help` | コマンドの一覧を表示する（全員可） |
| `/overcook join` | ロビーに参加する（参加看板と同等・全員可） |
| `/overcook leave` | ロビーから離脱する（離脱看板と同等・全員可） |
| `/overcook start <ステージ>` | ゲームを開始する（開始看板と同等・全員可） |
| `/overcook status` | 現在の設定・状況を確認する（全員可） |
| `/overcook ranking <ステージ>` | ステージのハイスコア（パーティ別）を表示 |
| `/overcook solo [難易度] [ステージ]` | ソロモード（省略でソロメニュー・全員可） |

## よくある質問

??? question "食材が加熱できません"
    切るのはまな板の上で右クリックを数回（既定5回）。加熱は食材ごとに **コンロ（焼く）／鍋（煮る）／フライヤー（揚げる）／炊飯器（炊く）** が決まっています。多くの食材は「切ってから加熱」が必要です（例：魚は切ってから焼く、鶏肉は切ってから揚げる）。

??? question "料理が焦げた・火が出た"
    コンロ（焼く）とフライヤー（揚げる）は加熱し過ぎると焦げます（鍋・炊飯器は焦げません）。焦げをさらに放置すると発火し、周囲へ延焼することがあります。**消火器**を持って火元を右クリック連打で消火してください。焦げた食材はゴミ箱へ。

??? question "スコアが伸びません"
    期限が近い注文を優先し、誤納品（注文にない料理の提供）と期限切れを避けましょう。連続提供でコンボ倍率（最大x3）が上がり、残り時間ボーナスも入ります。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
