<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# 弓人狼（Yajinro） ― OP・運営ガイド { .page-op #yajinro-op }

弓人狼の導入・ステージ設定・看板・config・Discord連携・権限・管理コマンドをまとめます。地点・スポーン・看板はコマンドで登録すると自動保存されます（手動編集は基本不要）。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | Yajinro |
| メインコマンド | `/yajinro`（エイリアス `/yj`・`/弓人狼`） |
| バージョン | 1.0.0 |
| api-version | 26.1.2 |
| 作者 | henry |
| 依存プラグイン | なし（`softdepend`: floodgate / Geyser-Spigot＝統合版対応） |
| Discord 連携 | **内蔵 BOT**（`net.dv8tion:JDA:5.2.1` を起動時に Maven Central から自動DL。人狼RPG と同じ仕組み・連携共有可） |
| 設定ファイル | `plugins/Yajinro/config.yml` |
| 権限ノード | `yajinro.admin`（既定OP） |

## 導入手順

1. ビルドした `Yajinro-1.0.0.jar` をサーバーの `plugins/` フォルダに配置する。
2. サーバーを起動すると `plugins/Yajinro/config.yml` が自動生成される。
3. `/yj setstartspawn`・`/yj setlobby` で初期スポーンとロビーを設定する。
4. ステージのフィールド範囲・スポーンを登録し、フィールド内に **ボタン** を設置する。
5. 参加・離脱・開始の看板を設置する。
6. `/yj status` で設定状況を確認する。

!!! tip "ボタンは個別登録不要"
    特殊アイテムの起点となるボタンは **個別登録しません**。`setfield` で設定したフィールド範囲内に置かれた **すべてのボタンブロック** が対象になり、プレイヤーが押した「別々の座標」を数えて判定します。マップにボタンを置くだけで機能します。

## セットアップ手順（コマンド）

地点系は **実行した位置** が保存され、看板系は対象の看板を **見ながら（6ブロック以内）** 実行します。すべて `yajinro.admin` 権限が必要です。

!!! tip "GUIでも設定できます（統合版推奨）"
    コマンドの代わりに、`/yj wand` で設定ツール（ブレイズロッド）を受け取り、ブロックを見ながら直接セットアップできます。しゃがみ右クリックで設定メニューが開きます。`/yj menu` で同じ設定メニューを直接開くこともできます（チャット入力がしづらい統合版はこちらが便利です）。

    - ロビーで待機している間も受け取れます。試合中・観戦中は受け取れません
    - 試合が始まると回収されます。ロビー待機中に受け取った場合は、ロビーから抜けたときに自動で手元に戻ります

```text title="初期スポーン（離脱・切断時の戻り先／その場に立って実行）"
/yj setstartspawn
```

```text title="受付ロビー（その場に立って実行）"
/yj setlobby
```

```text title="ステージのフィールド角1（その場に立って実行・ステージ自動作成）"
/yj setfield stage1 1
```

```text title="ステージのフィールド角2（その場に立って実行）"
/yj setfield stage1 2
```

```text title="ゲームスポーン地点を追加（その場に立って実行・複数可）"
/yj setspawn stage1
```

```text title="ゲームスポーン地点を全消去"
/yj clearspawn stage1
```

```text title="ステージ一覧を表示"
/yj stagelist
```

```text title="指定ステージを削除（開始看板の登録も解除）"
/yj delstage stage1
```

!!! note "ステージ名は任意・スポーンは使い回し可"
    `stage1` は例です。`/yj setfield <好きな名前> 1` で任意名のステージが自動作成されます。ゲームスポーンが人数分に足りない場合は使い回し（±2ブロックのランダム）で配置されます。スポーン未設定のときはフィールド範囲内のランダム地点にフォールバックします（警告表示）。

## 看板の設置

参加・離脱・開始の看板を、看板を見ながら登録します。テキストはプラグインが自動で書き込み・更新します。

```text title="参加看板を登録"
/yj setsign join
```

```text title="離脱看板を登録"
/yj setsign leave
```

```text title="開始看板を登録（ステージ指定・クリックでそのステージを開始）"
/yj setsign start stage1
```

```text title="視線先の看板の登録を解除（種別を自動判別・テキストもクリア）"
/yj setsign delete
```

!!! success "看板は複数設置できます"
    参加・離脱・開始の各看板を **複数拠点に設置** できます（開始看板はステージ識別子ごと）。登録は上書きではなく **追記** され、`/yj setsign delete` は視線先の1枚だけ解除します。人数・状態表示は全枚数が同時に更新されます。保存形式は `signs.join` / `signs.leave`（`"ワールド名,x,y,z"` のリスト）・`signs.start.<ステージ>`（リスト）です。

## config.yml 設定項目

地点・スポーン・ステージ・看板はコマンドで自動保存されます。主な調整項目は次のとおりです。

### 人数・時間

| キー | 既定値 | 説明 |
|---|---|---|
| `min-players` | 4 | 最低人数（0人は必ず拒否。1にすると1人でも開始可） |
| `max-players` | 15 | 最大参加人数 |
| `countdown-seconds` | 10 | 開始カウントダウン（移動固定） |
| `grace-seconds` | 10 | 開始直後の撃破無効時間（散開時間）。0=なし |
| `time-limit` | 0 | 制限時間（秒）。0=無制限 |
| `timeout-winner` | DRAW | 時間切れの勝者（`DRAW` / `VILLAGE` / `WOLF`） |
| `result-seconds` | 15 | 結果発表の表示秒数 |

### 矢・クォーツ・クラフト

| キー | 既定値 | 説明 |
|---|---|---|
| `ammo.initial` | 3 | 開始時の矢の本数 |
| `ammo.refill-count` | 3 | 補充本数 |
| `ammo.refill-ticks` | 40 | 撃ち切りから補充までのtick（20tick=1秒） |
| `quartz.initial` | 1 | 開始時のクォーツ所持数 |
| `craft.required` | 4 | クラフトに必要なクォーツ数（2×2に並べる） |
| `craft.accomplice-can-craft-axe` | false | trueにすると共犯者も人狼の斧を作れる |

### 役職の能力

| キー | 既定値 | 説明 |
|---|---|---|
| `ability.initial-charges` | 1 | 占い師・霊媒師・騎士の初期能力回数 |
| `knight.can-guard-self` | false | 騎士が自分自身を守れるか |
| `knight.notify-target` | false | 守られた側に通知するか |
| `knight.notify-attacker` | true | 守りで防がれたとき攻撃側に通知するか |
| `death.announce` | false | trueで「&lt;name&gt; が倒れた」を全員に流す（falseは観戦者にだけ通知。離脱は常に通知） |
| `death.show-killer` | false | `announce: true` のとき、trueで「AはBに倒された」、falseで「Bが倒れた」 |
| `death.reveal-role` | false | 死亡時に役職を公開するか（終了時は必ず全公開） |

### ボタン・特殊アイテム

| キー | 既定値 | 説明 |
|---|---|---|
| `buttons.required` | 5 | 別々のボタンを何個押すと報酬か |
| `buttons.reset-pressed-after-reward` | false | trueで報酬後に同じボタンを再利用可 |
| `special-items.enabled` | 13種すべて | 抽選対象（早い者勝ち・被りなし）。外したいものは行削除 |
| `special-items.tp-trident.uses` | 5 | 瞬間移動トライデントの使用回数 |
| `special-items.hero-sword.speed-multiplier` | 1.5 | かけだし勇者の剣の移動速度倍率 |
| `special-items.hero-sword.jump-bonus` | 0.5 | 同・跳躍力の加算 |
| `special-items.rod.power` | 1.6 | 伝説のつりざおの上昇の強さ |
| `special-items.rod.cooldown-ticks` | 40 | 同・連続使用の間隔 |
| `special-items.lightning.count` | 5 | 雷トラップをボタン報酬で1回にもらえる個数（1〜64） |
| `special-items.cobweb.count` | 3 | 蜘蛛の巣トラップを1回にもらえる個数（1〜64） |
| `special-items.cobweb.radius` | 1 | 蜘蛛の巣トラップの半径（1=3×3） |
| `special-items.cobweb.duration` | 6 | 同・消えるまでの秒数 |
| `special-items.swap.notify-target` | true | 入れ替えられた側に通知するか |
| `special-items.custom-teleporter.uses` | 3 | カスタムテレポーターのワープ回数（使い切ると壊れる） |
| `special-items.custom-teleporter.pickup-radius` | 1.5 | ワープポイントを回収できる距離（ブロック） |
| `special-items.hide-ball.invisible-seconds` | 20 | 隠れ玉で透明になる秒数 |
| `special-items.hide-ball.glow-seconds` | 5 | 透明が切れた後に発光する秒数（0=発光しない） |
| `special-items.dictator-switch.reveal-target` | true | 独裁スイッチを押した人に、誰が消されたかを教えるか |
| `special-items.speed-potion.seconds` | 30 | 千里馬の薬で速くなる秒数 |
| `special-items.speed-potion.level` | 5 | 移動速度のレベル（5＝移動速度V） |
| `special-items.barrier.seconds` | 5 | バリアアーマーの無敵の秒数 |
| `special-items.barrier.uses` | 1 | 同・使用回数（使い切ると消える） |
| `special-items.barrier.show-effect` | true | 無敵中に体のまわりに光の輪を出す |
| `special-items.barrier.notify-attacker` | true | 防いだとき攻撃側に「バリアに弾かれた」と知らせる |
| `special-items.smoke.count` | 2 | 煙幕をボタン報酬で1回にもらえる個数（1〜64） |
| `special-items.smoke.radius` | 4 | 煙の半径（ブロック） |
| `special-items.smoke.duration` | 10 | 煙が消えるまでの秒数 |
| `special-items.smoke.density` | 40 | 煙の濃さ（0.2秒ごとのパーティクル数） |
| `special-items.smoke.hide-players` | true | 煙の中の人を外の生存者から見えなくする |
| `special-items.smoke.blind-inside` | false | trueで煙の中の人に盲目を付ける |

`special-items.enabled` の初期値は `[SPREAD_CROSSBOW, TP_TRIDENT, HERO_SWORD, LEGEND_ROD, LIGHTNING_TRAP, COBWEB_TRAP, SWAP, CUSTOM_TELEPORTER, HIDE_BALL, DICTATOR_SWITCH, SPEED_POTION, BARRIER_ARMOR, SMOKE_BOMB]` の13種です。トラップ（雷・蜘蛛の巣・煙幕）は普通に捨てると1個設置（投げた人にしか見えない）、スニークしながら捨てると仕掛けずに他の人へ渡せます。

### 妖狐（第三陣営・`fox`）

村人陣営・人狼陣営のどちらかが全滅した瞬間に生きていれば単独勝利します（村人・人狼の勝利より優先）。既定では **10人以上** のとき配役に1人加わります（`role-distribution`）。占うと「妖狐」と出ます。

| キー | 既定値 | 説明 |
|---|---|---|
| `fox.hits-to-kill` | 2 | 倒れるまでの被弾数（矢・クロスボウ・斧・雷トラップがそれぞれ1回に数える） |
| `fox.wins-on-timeout` | true | 時間切れ（`time-limit`）の時点で妖狐が生きていれば妖狐の勝利にする |
| `fox.charm-seconds` | 15 | クォーツ4個のクラフトで手に入る「狐の護り」を使ったときの無敵の秒数 |

### チャット・Discord・環境

| キー | 既定値 | 説明 |
|---|---|---|
| `chat.alive-mode` | DISTANCE | 生存者チャット（`DISTANCE`＝近くの生存者のみ／`ALL`／`OFF`） |
| `chat.distance` | 15 | `DISTANCE` のときの到達範囲（ブロック） |
| `chat.notify-no-listener` | true | `DISTANCE` で近くに生存者がいなかったとき本人のアクションバーで知らせる |
| `chat.dead-isolate` | true | 死亡者チャットを死亡者・観戦者間のみにする |
| `chat.free-after-end` | true | 結果発表中（終了〜ロビー復帰まで）は全員が自由にチャットできる |
| `chat.wolf-chat` | true | `/yj w` 人狼・共犯者専用チャットの有効化 |
| `discord.log-events` | true | 開始/死亡/終了をコンソールへ出力（外部Bot連携用。内蔵BOTを使わなくても残せる） |
| `keep-food` | true | 試合中は満腹度を減らさない |
| `messages.prefix` | `[弓人狼]` | メッセージの接頭辞 |

### ロビー共通インベントリ（`lobby-inventory`）

ロビー入場時に所持品を退避し、退室・試合終了で復元する共通システムです。

| キー | 既定値 | 説明 |
|---|---|---|
| `lobby-inventory.enabled` | true | 機能の有効化 |
| `lobby-inventory.gamemode` | ADVENTURE | ロビー滞在中のゲームモード（`ADVENTURE`/`SURVIVAL`/`CREATIVE`/`KEEP`） |
| `lobby-inventory.clear-effects` | true | ロビーでポーション効果を消す |
| `lobby-inventory.reset-health` | true | ロビーで体力をリセット |
| `lobby-inventory.reset-exp` | true | ロビーで経験値をリセット |
| `lobby-inventory.expire-days` | 30 | （使われません。2026-11-08 から、未復元の退避データは期限切れで捨てず、次のログインで必ず返します） |

### 名前表示（`name-tag`）

参加すると頭上ネームタグ・Tabリスト・チャットの名前が「【ゲーム名】名前」になり、離脱・ログアウト・プラグイン停止で元に戻ります。参加時にはサーバー全体へ参加通知を出します。

| キー | 既定値 | 説明 |
|---|---|---|
| `name-tag.enabled` | true | false にすると名前表示を付けない |
| `name-tag.display-name` | 弓人狼 | 「【】」に入れる正式名 |
| `name-tag.color` | GOLD | ゲーム名の色（`GOLD`/`AQUA`/`GREEN`/`RED`/`YELLOW` など） |
| `name-tag.announce-join` | true | false でサーバー全体への参加通知を出さない |

### 統合版対応（`bedrock`）

Floodgate / Geyser-Spigot 経由の統合版プレイヤーに対応します。

| キー | 既定値 | 説明 |
|---|---|---|
| `bedrock.wax-signs` | true | 登録看板を蝋引きする（統合版でタップ時に編集画面を開かせない） |
| `bedrock.swing-to-use` | true | 統合版は空中タップ（腕振り）でも特殊アイテム・能力を使える |
| `bedrock.spectator-style` | AUTO | 観戦方式（`AUTO`＝統合版だけゴースト観戦／`GHOST`＝全員ゴースト／`VANILLA`＝全員観戦モード） |
| `bedrock.name-prefix` | `.` | Floodgate 未導入時に統合版と見なす名前の接頭辞 |

### 配役（`role-distribution`）

人数ごとの役職配分です。役職キーは `villager` / `seer`（占い師）/ `medium`（霊媒師）/ `knight`（騎士）/ `werewolf`（人狼）/ `accomplice`（共犯者）/ `fox`（妖狐。既定では10人以上で1人）。config で人数ごとに自由に上書きできます。人数が表にない場合は最も近い下の行を使い、余りは村人になります。

| 人数 | 村人 | 占い師 | 霊媒師 | 騎士 | 人狼 | 共犯者 | 妖狐 |
|---|---|---|---|---|---|---|---|
| 4 | 2 | 1 | 0 | 0 | 1 | 0 | 0 |
| 5 | 3 | 1 | 0 | 0 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 | 0 | 1 | 1 | 0 |
| 7 | 2 | 1 | 1 | 0 | 2 | 1 | 0 |
| 8 | 2 | 1 | 1 | 1 | 2 | 1 | 0 |
| 9 | 3 | 1 | 1 | 1 | 2 | 1 | 0 |
| 10 | 3 | 1 | 1 | 1 | 2 | 1 | 1 |
| 11 | 4 | 1 | 1 | 1 | 2 | 1 | 1 |
| 12 | 5 | 1 | 1 | 1 | 2 | 1 | 1 |
| 13 | 5 | 1 | 1 | 1 | 3 | 1 | 1 |
| 14 | 6 | 1 | 1 | 1 | 3 | 1 | 1 |
| 15 | 7 | 1 | 1 | 1 | 3 | 1 | 1 |

!!! note "自動生成される領域（手動編集不要）"
    `default-spawn` / `lobby-spawn` / `stages`（フィールド・スポーン）/ `signs`（看板）はコマンドで自動生成・自動保存されます。手動編集は不要です。

## Discord 連携（会話・ミュート）

会話は **Discord VC（全員1チャンネル）** で行い、**プラグイン内蔵の BOT が倒れたプレイヤーを自動でサーバーミュート** します（人狼RPG と同じ仕組み）。BOT ライブラリ（JDA）は起動時に Maven Central から自動ダウンロードされます。

### BOT のセットアップ

1. Discord Developer Portal で BOT を作成し、トークンを取得。必要な権限は **チャンネルを表示・メッセージを送る・メンバーをミュート**。
2. `config.yml` の `discord.enabled: true`、`discord.bot-token`、`discord.guild-id` を設定し、**サーバーを再起動**（トークン変更は再起動で反映）。
3. `/yj setlinkchannel <テキストチャンネルID>` で連携メッセージの投稿先を設定。
4. `/yj setvc add <ボイスチャンネルID>` でミュート対象の VC を登録（複数可）。
5. プレイヤーは `/yj link` で連携コードを発行し、Discord の連携メッセージから入力して紐付けます。

| キー | 既定値 | 説明 |
|---|---|---|
| `discord.enabled` | false | trueで内蔵BOTを起動（トークン設定後に再起動） |
| `discord.bot-token` | "" | Bot トークン（絶対に公開しない） |
| `discord.guild-id` | "" | Discord サーバーのID |
| `discord.link-channel-id` | "" | 連携メッセージを投稿するテキストチャンネルID（`/yj setlinkchannel`） |
| `discord.voice-channels` | [] | ミュート対象の VC のID（`/yj setvc add`。複数可） |
| `discord.mute-dead` | true | 倒れたプレイヤーをサーバーミュート（結果発表の開始で解除） |
| `discord.share-wajinro-links` | true | 人狼RPG で連携済みの人はそのまま使う（人狼RPG の `links.yml` を読むだけ） |
| `discord.log-events` | true | START/DEAD/END をコンソールへ出力（外部Bot連携用にも使える） |

```text title="連携メッセージの投稿先を設定"
/yj setlinkchannel <テキストチャンネルID>
```

```text title="ミュート対象の VC を登録／削除／一覧"
/yj setvc add <ボイスチャンネルID>
/yj setvc remove <ボイスチャンネルID>
/yj setvc list
```

```text title="Discord に連携案内を投稿（ロビー参加者の名前ボタン／code でコード入力式）"
/yj linkpost
/yj linkpost code
```

```text title="登録VCの全員のサーバーミュートを解除（復旧用）"
/yj unmuteall
```

!!! note "連携は任意・人狼RPGと共有"
    `discord.share-wajinro-links: true` なら、人狼RPG で既に連携済みのプレイヤーは弓人狼で連携し直す必要はありません。連携や BOT を使わない運用も可能で、その場合は `discord.log-events` のコンソールログ（`[Yajinro] START/DEAD/END`）を外部Botや運営が利用して手動でミュートできます。

## 管理コマンド

| コマンド | 説明 |
|---|---|
| `/yj wand` | 設定ツール（ブレイズロッド）を受け取る（しゃがみ右クリックでGUI） |
| `/yj menu` | 設定メニューGUIを直接開く（統合版向け） |
| `/yj setstartspawn` | 初期スポーン地点を設定 |
| `/yj setlobby` | 受付ロビー地点を設定 |
| `/yj setspawn <ステージ>` | ゲームスポーン地点を追加（複数可） |
| `/yj clearspawn <ステージ>` | ゲームスポーン地点を全消去 |
| `/yj setfield <ステージ> <1\|2>` | フィールドの角1／角2を設定（ステージ自動作成） |
| `/yj setsign <join\|leave\|start <ステージ>\|delete>` | 参加／離脱／開始／解除看板を設定 |
| `/yj stagelist` | ステージ一覧を表示 |
| `/yj delstage <ステージ>` | 指定ステージを削除（開始看板の登録も解除） |
| `/yj leave <プレイヤー>` | 指定プレイヤーを強制離脱させる |
| `/yj lobbyfix <プレイヤー> [force]` | ロビー退避データを手動で復旧する |
| `/yj stop` | ゲームを強制終了（全員復元してロビーへ） |
| `/yj reset` | 緊急リセット（トラップ・蜘蛛の巣・矢・スコアボードを完全消去） |
| `/yj reload` | config を再読み込み（Discord の bot-token 変更は再起動で反映） |
| `/yj setlinkchannel <ID>` | Discord 連携メッセージの投稿先チャンネルを設定 |
| `/yj setvc <add\|remove\|list> [ID]` | ミュート対象の VC を登録／削除／一覧 |
| `/yj linkpost [code]` | Discord に連携案内を投稿（`code` でコード入力式） |
| `/yj unlink <プレイヤー>` | 指定プレイヤーの Discord 連携を解除 |
| `/yj unmuteall` | 登録VCの全員のサーバーミュートを解除（復旧用） |
| `/yj status` | 設定状況・現在の状況を確認（全員可） |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `yajinro.admin` | OP | セットアップ・看板設置・強制停止・強制離脱・lobbyfix など管理系すべて |

!!! info "権限不要で全員が使えるコマンド"
    `/yj join`・`/yj leave`（自分）・`/yj start <ステージ>`・`/yj status`・`/yj role`・`/yj w`・`/yj link`・`/yj unlink`（自分）・役職コマンド（`/yj divine`・`/yj seance`・`/yj guard`）は権限チェックがなく、全プレイヤーが使えます（役職コマンドは該当役職の生存者のみ有効）。`/yj start` は看板クリックと同じく誰でも開始できます。`/yj leave <プレイヤー>` の他人指定、`/yj unlink <プレイヤー>` の他人指定、Discord 設定系（`setlinkchannel`・`setvc`・`linkpost`・`unmuteall`）は `yajinro.admin` が必要です。

## トラブルシューティング

??? failure "ゲームが開始できない"
    `/yj status` と `/yj stagelist` を確認してください。対象ステージにフィールド範囲（`setfield 1`/`2`）が必要です。また、ロビーに最低人数（既定4人）以上いる必要があります。

??? failure "特殊アイテムが手に入らない"
    ボタンは `setfield` の範囲内にあるものだけが対象です。フィールド内にボタンブロックが設置されているか確認してください。プレイヤーは **別々のボタンを5つ** 押す必要があります。プールが空（全部取られた）の場合も出ません。

??? failure "試合が正常に終わらない・残留物がある"
    `/yj reset` を実行してください。トラップ実体・蜘蛛の巣・飛翔中の矢・スコアボードを完全に消去し、状態をリセットします。

??? failure "看板をクリックしても反応しない"
    `/yj status` で看板が登録済みか確認してください。看板の位置を変更・破壊した場合は再登録が必要です。

??? failure "config を編集したのに反映されない"
    `/yj reload` で再読み込みしてください（人数・時間・矢・役職・特殊アイテムなどの数値に反映されます）。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }

## 管理ツールの範囲表示

管理ツールは `/yajinro wand`（OP）で受け取れます。

!!! info "範囲の表示"
    管理ツールを **手に持っている間**、設定中のフィールドの範囲が粒子の枠で表示されます（持っている本人にだけ見えます）。黄緑の枠＝範囲、水色の線＝目の高さの境目、黄色の小さな枠＝片方の角だけ設定済みのとき。
    表示するフィールドは、管理メニューの1段目の「フィールド」ボタンで切り替わります。表示をやめたいときは `/mgmenu admin` の共通設定で切れます（全ゲーム共通）。
