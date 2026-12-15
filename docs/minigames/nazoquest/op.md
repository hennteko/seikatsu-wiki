<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# NazoQuest（謎解き館） ― OP・運営ガイド { .page-op #nazoquest-op }

NazoQuest（謎解き館）の導入・地点設定・看板・章（chapter.yml）・config・権限・管理コマンドをまとめます。地点・看板はコマンドや管理メニューで設定すると即 config に自動保存されます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | NazoQuest |
| バージョン | `${project.version}`（ビルド時に決定） |
| メインコマンド | `/nazo`（別名 `/謎解き館`・`/謎解き`） |
| api-version | 26.1.2 |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版対応） |
| 設定ファイル | `plugins/NazoQuest/config.yml`（章は `chapters/<章ID>/chapter.yml`・文言は `messages.yml`） |
| 権限ノード | `nazoquest.admin`（既定OP） |

## 導入手順

1. ビルドした `NazoQuest` の jar をサーバーの `plugins/` フォルダに配置する。
2. サーバーを起動すると `config.yml`・`messages.yml` とサンプル章（`chapters/ch1/chapter.yml`）が自動生成される。
3. 謎解き専用ワールド（既定 `nazo`）を用意し、館（ロビー）と各章の部屋を建築する。
4. `/nazo setstartspawn`・`/nazo setlobby` で初期スポーン（途中抜けの戻り先）と館（ロビー）を設定する。
5. 章ごとに `chapter.yml` を建築に合わせて編集し、`/nazo setspawn <章ID>` でスタート地点を登録する。
6. 入館・退館・章・記録の間の看板を設置し、`/nazo status` で設定状況を確認する。

!!! note "章が遊べる条件"
    章が有効（`enabled: true`）で、`chapter.yml` にエラーがなく、スタート地点が登録され、章のワールドが読み込まれていると遊べます。エラーがある章は無効になり、理由がコンソールに出ます。設定状況は `/nazo status`（＝`/nazo chapters`）で確認できます。

## セットアップ手順（コマンド）

地点は **実行した位置** を使い、看板系は看板を **見ながら** 実行します。すべて `nazoquest.admin` 権限が必要です。

```text title="初期スポーン（途中抜け・離脱時の戻り先／その場に立って実行）"
/nazo setstartspawn
```

```text title="謎解き館（ロビー）の地点（その場に立って実行）"
/nazo setlobby
```

```text title="章のスタート地点（立ち位置と向きを chapter.yml に書き込む）"
/nazo setspawn <章ID>
```

```text title="入館看板を登録（看板を見て実行）"
/nazo setsign join
```

```text title="退館看板を登録（看板を見て実行）"
/nazo setsign leave
```

```text title="章の看板を登録（章を指定・看板を見て実行）"
/nazo setsign start <章ID>
```

```text title="記録の間（ランキング）の看板を登録（看板を見て実行）"
/nazo setsign ranking
```

```text title="視線先の看板の登録を解除"
/nazo setsign delete
```

```text title="章の有効／無効を切り替え"
/nazo togglechapter <章ID>
```

```text title="設定を再読み込み（遊んでいる人がいる章は読み直さない）"
/nazo reload
```

!!! note "ランキング（記録の間）について"
    記録の間（ランキング）の看板は登録できますが、ランキング表示自体は次の更新で開きます（現状はプレースホルダー表示）。クリアタイムの記録自体は保存されています。

## 設定ツール・管理メニュー（コマンドを打たない設定）

コマンドを打たずに、**設定ツール（管理ツール）** と **管理メニュー（GUI）** でも地点・看板・章の有効切り替えを設定できます。どちらも `nazoquest.admin` 権限が必要です。

```text title="設定ツール（管理ツール）を受け取る"
/nazo wand
```

```text title="管理メニュー（GUI）を開く"
/nazo menu
```

- **管理メニュー** … 初期スポーン／館（ロビー）の設定、章のスタート地点・有効切り替え、看板の登録・解除、設定状況の表示などを GUI からまとめて操作できます。
- 設定ツールはOP専用で、受け取り時・使用時の両方で `nazoquest.admin` を確認します。

## 章（chapter.yml）の仕組み

各章は `plugins/NazoQuest/chapters/<章ID>/chapter.yml` に書きます。建築した部屋の座標に合わせて、謎・扉・手がかり・ルールを定義します。主な要素は次のとおりです。

| 要素 | 説明 |
|---|---|
| `id` / `name` / `enabled` | 章ID / 表示名 / 有効フラグ |
| `monthly` | 「今月の謎」扱いにするか |
| `world` | 章のワールド（省略時は `world.name` の既定ワールド） |
| `start` | スタート地点（`/nazo setspawn <章ID>` で自動記入） |
| `require-clear` | 入場に必要なクリア済みの章（リスト） |
| `on-start` | 開始時（最初から）に実行するアクション（本を渡す・メッセージなど） |
| `puzzles` | 謎の一覧（名前・ヒント・答え） |
| `doors` | 扉（実体は空気。未開放の人には `wall` のブロックが見え、通ろうとすると押し戻される） |
| `block-sets` | その人にだけ見せる／消すブロックの組（`show_blocks` / `hide_blocks` で使う） |
| `items` / `books` | 謎用アイテム（ホットバー3〜8枠・最大6個）／本（手紙など） |
| `rules` | きっかけ（`trigger`）→ 条件（`conditions`）→ 結果（`actions`） |

!!! note "ルール（rules）の例"
    `trigger` には `answer`（指定地点で答えを入力）・`click_block`（ブロックをクリック）・`enter_region`（範囲に入る）などがあり、`actions` には `set_flag`・`give_item`・`solve_puzzle`・`show_blocks`・`open_door`・`book`・`title`・`sound`・`finish` などがあります。サンプル章 `ch1`「消えた館長」を雛形に、建築した館へ座標を合わせて書き換えてください。書き換えたら `/nazo reload`（エラーがあるとコンソールに理由が出て、その章は無効になります）。

## config.yml 設定項目

コマンドで登録する地点・看板（`default-spawn`・`lobby-spawn`・各 `*-signs`）は自動保存されます。先頭の `config-version` は設定ファイルの版で、**手で変えないでください**。以下は数値・動作などの設定項目です。

| キー | 既定値 | 説明 |
|---|---|---|
| `world.name` | nazo | 謎解き専用ワールド（`chapter.yml` に `world` が無い章はこのワールドを使う） |
| `world.hide-other-players` | true | 章のプレイ中、パーティ以外のプレイヤーを非表示にする（ネタバレ防止） |
| `fake-block.resend-seconds` | 5 | 近くの偽ブロックを送り直す間隔（統合版で消えることがあるため） |
| `fake-block.resend-radius` | 32 | 偽ブロックを送り直す範囲（ブロック） |
| `answer.chat-timeout-seconds` | 60 | チャット入力（フォーム・ダイアログが使えないとき）の受付時間（秒） |

## 管理コマンド

| コマンド | 説明 |
|---|---|
| `/nazo setstartspawn` | 初期スポーン（途中抜けの戻り先）を設定 |
| `/nazo setlobby` | 謎解き館（ロビー）の地点を設定 |
| `/nazo setspawn <章ID>` | 章のスタート地点を設定（chapter.yml に書き込む） |
| `/nazo setsign <join\|leave\|start <章ID>\|ranking\|delete>` | 看板を登録／解除 |
| `/nazo chapters` | 章・設定状況を確認（＝`/nazo status`） |
| `/nazo togglechapter <章ID>` | 章の有効／無効を切り替え |
| `/nazo resetprogress <プレイヤー> [章ID]` | 進行（と記録）のリセット（章IDを省くと全章） |
| `/nazo wand` | 設定ツール（管理ツール）を受け取る |
| `/nazo menu` | 管理メニュー（GUI）を開く |
| `/nazo stop [章ID]` | 章を強制停止（章IDを省くと全部。進み具合は保存） |
| `/nazo reload` | 設定を再読み込み（遊んでいる人がいる章は読み直さない） |
| `/nazo start <章ID> <プレイヤー>` | 指定した人に章を開始させる（OP・コンソール・コマンドブロック可） |
| `/nazo lobbyfix <プレイヤー> [force]` | 入館前の持ち物の手動復旧（`force` で退避データ破棄・ロック解除） |
| `/nazo status` | 設定状況・現在の状況を確認（全員可） |

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/nazo join` | 謎解き館に入る（参加看板と同等） |
| `/nazo leave` | 館を出る（持ち物が戻ります） |
| `/nazo start [章ID]` | 章を始める（章の看板と同等。章が1つなら省略可） |
| `/nazo status` | 設定・状況を確認（読み取り専用） |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `nazoquest.admin` | OP | 地点・看板・章の設定、`togglechapter`・`resetprogress`・`wand`・`menu`・`stop`・`reload`・`lobbyfix`・他人の `start` など管理系すべて |

!!! info "権限不要で全員が使えるコマンド"
    `/nazo join`・`/nazo leave`・`/nazo start [章ID]`（自分）・`/nazo status` は権限チェックがなく、全プレイヤーが使えます。`/nazo start <章ID> <プレイヤー>` のように他人を指定して開始できるのは OP・コンソール・コマンドブロックだけです。

## トラブルシューティング

??? failure "章が遊べない・看板を押しても始まらない"
    `/nazo status` を確認してください。章が有効で、`chapter.yml` にエラーがなく、スタート地点（`/nazo setspawn <章ID>`）が登録され、章のワールドが読み込まれている必要があります。エラー件数が表示される章は、コンソールの理由を見て `chapter.yml` を直し `/nazo reload` してください。

??? failure "統合版で扉の壁などのブロックが消える"
    偽ブロックは定期的に送り直されます（`fake-block.resend-seconds` / `resend-radius`）。頻度・範囲を調整できます。

??? failure "入館前の持ち物が戻らない"
    `/nazo lobbyfix <プレイヤー>` で復旧できます。退避データは `plugins/NazoQuest/vault/<UUID>.yml`（1人1ファイル）に保存され、サーバー再起動・クラッシュをまたいでも復元されます。どうしても戻らない場合のみ `force` を付けると退避データを破棄してロックだけ解除します（最終手段）。

---

## 全ゲーム共通の改修

全ミニゲーム共通の改修が入り、本ゲームにも適用されています。

- **名前表示** … 入館中はチャット名・Tabリスト名・頭上の名札が「【謎解き館】名前」になり、館を出ると元に戻ります（表示名・色は config の `name-tag.display-name` / `name-tag.color`）。
- **参加/離脱の全体告知** … 入館時にサーバー全体へ通知します（`name-tag.announce-join` で切替）。
- **同時参加は1ゲームまで** … 他ミニゲームに参加中は入館が拒否されます。サーバー共通のスコアボードタグで所有権を管理しています。
- **退避データのファイル保存（LobbyInventory）** … 入館時に退避した所持品を `plugins/NazoQuest/vault/<UUID>.yml`（1人1ファイル）に保存し、**サーバークラッシュ後の再ログインでも復元** します。異常で持ち物が戻らない・ロックが残った場合はOPが `/nazo lobbyfix <プレイヤー> [force]` で復旧できます。
- **config の自動追記（ConfigUpdater）** … 起動時に `config.yml`・`messages.yml` へ不足している項目を既定値＋コメント付きで自動追記します（既存の値は変更しません）。地点・看板などのデータ領域は補完対象外です。
- **統合版対応（BedrockCompat）** … Floodgate / Geyser-Spigot 経由の統合版プレイヤーに対応します。答えの入力は統合版フォームで受け付け、空中タップ（腕振り）でも管理ツールを使え、登録看板は蝋引きして編集画面が開かないようにします。

### 館（ロビー）・名前表示・統合版の config

| キー | 既定値 | 説明 |
|---|---|---|
| `lobby-inventory.enabled` | true | 入退館時の持ち物退避／復元（true 推奨） |
| `lobby-inventory.gamemode` | ADVENTURE | 館にいる間のゲームモード（ADVENTURE/SURVIVAL/CREATIVE/KEEP） |
| `lobby-inventory.clear-effects` | true | 入館時にポーション効果を消す |
| `lobby-inventory.reset-health` | true | 入館時に最大体力を既定へ戻し、体力・満腹度を全回復 |
| `lobby-inventory.reset-exp` | false | 入館時に経験値・レベルを0に |
| `name-tag.enabled` | true | 入館中の名前表示を付ける |
| `name-tag.display-name` | 謎解き館 | 「【】」に入れる正式名 |
| `name-tag.color` | LIGHT_PURPLE | ゲーム名の色 |
| `name-tag.announce-join` | true | サーバー全体への入館通知 |
| `bedrock.wax-signs` | true | 登録看板を蝋引き（統合版でタップ時に編集画面を開かせない） |
| `bedrock.swing-to-use` | true | 統合版は空中タップ（腕振り）でも管理ツールを使える |
| `bedrock.name-prefix` | `.` | Floodgate 未導入時に統合版と見なす名前の接頭辞 |

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[← NazoQuest（謎解き館） 概要へ](index.md){ .md-button }
