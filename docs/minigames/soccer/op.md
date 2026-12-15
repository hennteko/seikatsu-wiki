<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# スライムサッカー ― OP・運営ガイド { .page-op #soccer-op }

スライムサッカー（Soccer）の導入・ロビー／フィールド・ゴール・看板の設定・config・権限・管理コマンドをまとめます。地点・看板はコマンドや管理メニューで登録すると即 config に自動保存されます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | Soccer |
| バージョン | `${project.version}`（ビルド時に決定） |
| メインコマンド | `/soccer`（別名 `/スライムサッカー`・`/サッカー`） |
| api-version | 26.1.2 |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版対応） |
| 設定ファイル | `plugins/Soccer/config.yml`・`chaos.yml`・`messages.yml` |
| 権限ノード | `soccer.admin`（既定OP） |

## 導入手順

1. ビルドした `Soccer` の jar をサーバーの `plugins/` フォルダに配置する。
2. サーバーを起動すると `config.yml`・`chaos.yml` が自動生成される（数値は初期値で動作）。
3. `/soccer setstartspawn`・`/soccer setlobby` で初期スポーン（途中抜けの戻り先）とロビーを設定する。
4. `/soccer setspawn red|blue`（キックオフ地点）・`/soccer setfield 1|2`（フィールド範囲）・`/soccer setcenter`（ボール出現位置）・`/soccer setgoal red|blue 1|2`（ゴールの箱）を設定する。
5. 参加・離脱・開始（ノーマル／カオス）・チームの看板を設置する。
6. `/soccer status` で設定状況を確認する。

!!! note "試合に必須の設定"
    1試合を成立させるには、**赤/青のキックオフ地点・フィールド範囲・センター・赤/青のゴール** が必要です。ゴールは2点（対角）で箱として範囲指定します。カオスのフィールドアイテムを使うなら **アイテム出現地点**（`additemspawn`）も登録します。ゴール前の人数制限を使う場合は **ゴール前エリア**（`setgoalarea`）も設定します。

## セットアップ手順（コマンド）

地点・範囲は **実行した位置** を使い、看板系は看板を **見ながら**（5ブロック以内）実行します。すべて `soccer.admin` 権限が必要です。

```text title="初期スポーン（途中抜け・離脱時の戻り先／その場に立って実行）"
/soccer setstartspawn
```

```text title="受付ロビー（その場に立って実行）"
/soccer setlobby
```

```text title="赤チームのキックオフ地点（その場に立って実行）"
/soccer setspawn red
```

```text title="青チームのキックオフ地点（その場に立って実行）"
/soccer setspawn blue
```

```text title="フィールド範囲 角1（その場に立って実行）"
/soccer setfield 1
```

```text title="フィールド範囲 角2（その場に立って実行）"
/soccer setfield 2
```

```text title="ボール出現位置（センター・その場に立って実行）"
/soccer setcenter
```

```text title="赤ゴールの箱 角1／角2（その場に立って実行）"
/soccer setgoal red 1
/soccer setgoal red 2
```

```text title="青ゴールの箱 角1／角2（その場に立って実行）"
/soccer setgoal blue 1
/soccer setgoal blue 2
```

```text title="ゴール前エリアの角（人数制限用・赤/青 ×2点）"
/soccer setgoalarea <red|blue> <1|2>
```

```text title="カオスのアイテム出現地点を立ち位置に追加"
/soccer additemspawn
```

```text title="カオスのアイテム出現地点を全消去（5秒以内に2回）"
/soccer clearitemspawn
```

```text title="参加／離脱看板を登録（看板を見て実行）"
/soccer setsign join
/soccer setsign leave
```

```text title="開始看板を登録（ノーマル／カオスを指定・看板を見て実行）"
/soccer setsign start <normal|chaos>
```

```text title="チーム看板を登録（赤／青・看板を見て実行）"
/soccer setsign team <red|blue>
```

```text title="視線先の看板の登録を解除"
/soccer setsign delete
```

## 設定ツール・管理メニュー

!!! info "範囲の表示"
    管理ツールを **手に持っている間**、設定中のフィールドの範囲が粒子の枠で表示されます（持っている本人にだけ見えます）。黄緑の枠＝範囲、水色の線＝目の高さの境目、黄色の小さな枠＝片方の角だけ設定済みのとき。
    表示するフィールドは、管理メニューの1段目の「フィールド」ボタンで切り替わります。表示をやめたいときは `/mgmenu admin` の共通設定で切れます（全ゲーム共通）。

```text title="管理ツールを受け取る（右クリック／タップで管理メニュー）"
/soccer wand
```

```text title="管理メニュー（GUI）を開く"
/soccer menu
```

## config.yml 設定項目

地点・看板（`lobby-spawn`・`default-spawn`・`arena`・`sign` など）は自動保存されます（手書き不要）。先頭の `config-version` は設定ファイルの版で、**手で変えないでください**。

### 試合（`match`）

| キー | 既定値 | 説明 |
|---|---|---|
| `match.min-players` | 2 | 開始に必要な最低人数（2〜12） |
| `match.max-players` | 12 | 最大参加人数（ロビー在籍の上限。2〜24） |
| `match.time-seconds` | 300 | 試合時間（秒） |
| `match.sudden-death` | true | 同点のときサドンデス（次の1点で決着）にするか |
| `match.sudden-death-max-seconds` | 120 | サドンデスの最大時間（秒。過ぎたら引き分け） |
| `match.kickoff-freeze-seconds` | 3 | キックオフ後、ボールに触れるまでの秒数 |
| `match.goal-celebration-seconds` | 3 | ゴール演出の秒数 |
| `lobby-gamemode` | ADVENTURE | ロビー待機中のゲームモード（ADVENTURE / SURVIVAL） |

### ゴール前エリア・ハンデ

| キー | 既定値 | 説明 |
|---|---|---|
| `goal-area.enabled` | false | ゴール前エリアの人数制限を使うか |
| `goal-area.max-per-team` | 2 | 同じチームがゴール前エリアに入れる人数（1〜6） |
| `handicap.enabled` | false | 奇数人数のハンデ（少ないチームのキック力を上げる）を使うか |
| `handicap.kick-bonus` | 0.15 | ハンデのキック力アップ（0.15＝+15%） |

### ボール（`ball`）

| キー | 既定値 | 説明 |
|---|---|---|
| `ball.size` | 2 | スライムの大きさ（1〜4。2で約1ブロック） |
| `ball.friction` / `air-drag` | 0.92 / 0.98 | 地面を転がるとき／空中の減速 |
| `ball.wall-bounce` / `floor-bounce` | 0.6 / 0.5 | 壁／床での跳ね返り（0〜1） |
| `ball.floor-bounce-min-speed` | 0.25 | この落下速度より速いときだけ床で跳ねる |
| `ball.kick-power` / `kick-lift` | 1.1 / 0.25 | キックの強さ／基本の浮き |
| `ball.kick-cooldown-ticks` | 6 | キックの連打防止（tick。20＝1秒） |
| `ball.kick-assist-reach` | 3.0 | 直接叩かなくても蹴れる距離（ブロック） |
| `ball.charge-max-seconds` / `charge-max-multiplier` | 1.5 / 2.2 | 溜めシュートの最大溜め秒数／最大倍率 |
| `ball.dribble-push` | 0.35 | ドリブルで押し出す強さ |
| `ball.idle-reset-seconds` | 30 | 誰も触らないとセンターに戻すまでの秒数 |
| `ball.stuck-reset-seconds` | 2 | 壁にはまったままセンターに戻すまでの秒数 |
| `ball.particles` | true | 最後に触れたチーム色のパーティクルを出すか |

### 操作（`controls.sliding`）

| キー | 既定値 | 説明 |
|---|---|---|
| `controls.sliding.enabled` | true | スライディング用アイテムを配るか（false で無効） |
| `controls.sliding.cooldown-seconds` | 5 | スライディングのクールダウン（秒） |
| `controls.sliding.speed` | 1.1 | 滑る速さ |
| `controls.sliding.knockback` | 0.8 | 当たった相手を吹き飛ばす強さ |

## chaos.yml 設定項目（カオスモード）

カオスの **ランダムイベント** と **フィールドアイテム** は `chaos.yml` で調整します。各項目は `enabled`（出すか）と `weight`（出やすさ・0で出ない）を持ち、イベントごとに持続秒数や効果量を設定できます。

| 区分 | キー | 既定値 | 説明 |
|---|---|---|---|
| イベント | `events.interval-seconds` | 45 | イベントが起きる間隔（秒） |
| イベント | `events.roulette-seconds` | 3 | ルーレット演出の秒数 |
| イベント | `events.list.<名前>` | — | multiball / bomb / giant / mini / low-gravity / golden / super-kick / ice / flee / warp / magnet / reverse-goal / slow |
| アイテム | `items.enabled` | true | フィールドアイテムを出すか |
| アイテム | `items.interval-seconds` | 10 | 出現の間隔（秒） |
| アイテム | `items.spawn-per-wave` | 2 | 1回に出す数（空いている出現地点の数まで） |
| アイテム | `items.pickup-radius` | 1.3 | 拾う距離（ブロック） |
| アイテム | `items.list.<名前>` | — | speed / power-kick / gust / jump / freeze / pull / invisibility |

!!! tip "イベント・アイテムの調整"
    `weight` を大きくすると出やすく、`0` にすると出なくなります（`enabled: false` でも出ません）。各イベント・アイテムには持続秒数や効果量（爆発半径・倍率など）の個別キーがあり、サーバーに合わせて調整できます。

## 管理コマンド

| コマンド | 説明 |
|---|---|
| `/soccer setstartspawn` | 初期スポーン（途中抜けの戻り先）を設定 |
| `/soccer setlobby` | ロビー地点を設定 |
| `/soccer setspawn <red\|blue>` | チームのキックオフ地点を設定 |
| `/soccer setfield <1\|2>` | フィールド範囲の角を設定（2点） |
| `/soccer setcenter` | ボール出現位置（センター）を設定 |
| `/soccer setgoal <red\|blue> <1\|2>` | ゴールの箱の角を設定（2点） |
| `/soccer setgoalarea <red\|blue> <1\|2>` | ゴール前エリアの角を設定（人数制限用） |
| `/soccer setsign <join\|leave\|start <normal\|chaos>\|team <red\|blue>\|delete>` | 看板を登録／解除 |
| `/soccer additemspawn` | カオスのアイテム出現地点を立ち位置に追加 |
| `/soccer clearitemspawn` | カオスのアイテム出現地点を全消去（5秒以内に2回） |
| `/soccer wand` | 管理ツールを受け取る |
| `/soccer menu` | 管理メニュー（GUI）を開く |
| `/soccer stop` | 試合を強制停止（勝敗なし→ロビーへ） |
| `/soccer reload` | 設定の再読み込み |
| `/soccer lobbyfix <プレイヤー> [force]` | ロビー前の持ち物の手動復旧（`force` で退避データ破棄・ロック解除） |

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/soccer join` | ロビーに参加（参加看板と同等） |
| `/soccer leave` | ロビーから離脱（離脱看板と同等） |
| `/soccer start <normal\|chaos>` | 試合を開始（開始看板と同等） |
| `/soccer team <red\|blue>` | チームを選ぶ（ロビー待機中） |
| `/soccer status` | 設定・状況を確認（読み取り専用） |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `soccer.admin` | OP | セットアップ・看板設置（`set*`・`setsign`）・アイテム出現地点（`additemspawn`・`clearitemspawn`）・管理ツール（`wand`・`menu`）・強制停止（`stop`）・リロード（`reload`）・持ち物復旧（`lobbyfix`）など管理系すべて |

!!! info "権限不要で全員が使えるコマンド"
    `/soccer join`・`/soccer leave`・`/soccer start`・`/soccer team`・`/soccer status` は権限チェックがなく、全プレイヤーが使えます。

## トラブルシューティング

??? failure "ゲームが開始できない"
    `/soccer status` を確認してください。**赤/青のキックオフ地点・フィールド範囲・センター・赤/青のゴール** がそろい、ロビーの人数が `match.min-players`（既定2人）以上である必要があります。

??? failure "ロビーに入る前の持ち物が戻らない"
    `/soccer lobbyfix <プレイヤー>` で復旧できます。どうしても戻らない場合のみ `force` を付けると退避データを破棄してロックだけ解除します（最終手段）。

---

## 全ゲーム共通の改修

全ミニゲーム共通の部品（`MinigameCommon`）が入り、本ゲームにも適用されています。

- **名前表示** … 参加中はチャット名・Tabリスト名・頭上の名札が「【スライムサッカー】名前」になり、離脱で元に戻ります（表示名は config の `display-name`）。
- **参加/離脱の全体告知** … 参加・離脱時にサーバー全体へ通知します（文言は config の `messages.join-broadcast` / `leave-broadcast`）。
- **同時参加は1ゲームまで** … 他ミニゲームに参加中は参加が拒否されます（「○○ に参加中です」）。サーバー共通のスコアボードタグで所有権を管理しています。
- **退避データのファイル保存** … ロビー入場時に退避した所持品をファイルに保存し、**サーバークラッシュ後の再ログインでも復元** します。異常時はOPが `/soccer lobbyfix <プレイヤー> [force]` で復旧できます。
- **config の自動追記** … 起動時に `config.yml`・`chaos.yml` へ不足している項目を既定値＋コメント付きで自動追記します（既存の値は変更しません／更新時は旧ファイルを `*.bak` に退避）。地点・看板などのデータ領域は補完対象外です。
- **統合版対応** … Floodgate / Geyser-Spigot 経由の統合版プレイヤーに対応します（スライディングやキックのタップ操作、登録看板の蝋引きなど）。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
