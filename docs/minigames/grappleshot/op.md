<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# GrappleShot ― OP・運営ガイド { .page-op #grappleshot-op }

GrappleShot の導入・ロビー／各モードのスポーン・アイテム出現地点・安全エリア・看板・config・権限・管理コマンドをまとめます。地点・看板はコマンドや管理メニューで登録すると即保存されます（地点・看板データは `arena.yml`）。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | GrappleShot |
| バージョン | `${project.version}`（ビルド時に決定） |
| メインコマンド | `/grapple`（別名 `/グラップルショット`） |
| api-version | 26.1.2 |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版対応） |
| 設定ファイル | `plugins/GrappleShot/config.yml`・`items.yml`・`messages.yml`（地点・看板は `arena.yml`） |
| 権限ノード | `grappleshot.admin`（既定OP） |

## 導入手順

1. ビルドした `GrappleShot` の jar をサーバーの `plugins/` フォルダに配置する。
2. サーバーを起動すると各設定ファイルが自動生成される（数値は初期値で動作）。
3. `/grapple setstartspawn`・`/grapple setlobby` で初期スポーン（途中抜けの戻り先）とロビーを設定する。
4. 遊ぶモードに応じてスポーン地点・アイテム出現地点・（バトロワなら）安全エリア・奈落ラインを設定する。
5. 参加・離脱・開始・（チーム／増え鬼なら）チーム・鬼の看板を設置する。
6. `/grapple status` で設定状況を確認する。

!!! note "モードごとに必要なスポーン"
    スポーン地点は種類ごとに登録します：**ffa**（個人FFA）・**red** / **blue**（チームFFA）・**br**（バトロワの初期配置）・**oni**（増え鬼の鬼）・**runner**（増え鬼の逃走者）。各モードを遊ぶには対応する種類のスポーンと **アイテム出現地点**（`additemspawn`）が必要です。バトロワは加えて **安全エリアの中心**（`setzonecenter`）と **奈落ライン**（`setvoid`）を設定します。

## セットアップ手順（コマンド）

地点・範囲は **実行した位置** を使い、看板系は看板を **見ながら**（5ブロック以内）実行します。すべて `grappleshot.admin` 権限が必要です。

```text title="初期スポーン（途中抜け・離脱時の戻り先／その場に立って実行）"
/grapple setstartspawn
```

```text title="受付ロビー（その場に立って実行）"
/grapple setlobby
```

```text title="スポーン地点を追加（種類＝ffa|red|blue|br|oni|runner／その場に立って実行）"
/grapple setspawn <種類>
```

```text title="近くのスポーン地点を削除（3ブロック以内）"
/grapple delspawn <種類>
```

```text title="アイテム出現地点を追加（その場に立って実行）"
/grapple additemspawn
```

```text title="近くのアイテム出現地点を削除（3ブロック以内）"
/grapple delitemspawn
```

```text title="奈落・場外と判定する高さ（Y座標）を設定"
/grapple setvoid <Y>
```

```text title="バトロワの安全エリアの中心を設定（その場に立って実行）"
/grapple setzonecenter
```

```text title="安全エリアの大きさ（最初→最後。正方形の1辺・ブロック）"
/grapple setzonesize <最初> <最後>
```

```text title="参加看板を登録（看板を見て実行）"
/grapple setsign join
```

```text title="離脱看板を登録（看板を見て実行）"
/grapple setsign leave
```

```text title="開始看板を登録（モード指定・看板を見て実行）"
/grapple setsign start <ffa|team|br|oni>
```

```text title="チーム看板を登録（赤／青・看板を見て実行）"
/grapple setsign team <red|blue>
```

```text title="鬼立候補看板を登録（看板を見て実行）"
/grapple setsign oni
```

```text title="視線先の看板の登録を解除"
/grapple setsign delete
```

## 設定ツール・管理メニュー

```text title="管理ツールを受け取る（右クリック／タップで管理メニュー）"
/grapple wand
```

```text title="管理メニュー（GUI）を開く"
/grapple menu
```

!!! note "管理ツールの注意"
    管理ツールはOP専用で、受け取り・使用の両方で `grappleshot.admin` を確認します。試合中・観戦中は受け取れません。

## config.yml 設定項目

地点・看板・アイテム出現地点は `arena.yml` に自動保存されます（手書き不要）。先頭の `config-version` は設定ファイルの版で、**手で変えないでください**。数値はすべて HP（ハート1個＝2HP）で書きます。

### ロビー・全モード共通

| キー | 既定値 | 説明 |
|---|---|---|
| `lobby.min-players` | 2 | 開始できる最低人数 |
| `game.max-health` | 10 | 最大体力（HP。10＝ハート5個） |
| `game.respawn-seconds` | 3 | 死亡からリスポーンまで（秒） |
| `game.respawn-invulnerable-seconds` | 2 | リスポーン後の無敵時間（秒。自分から攻撃すると解除） |

### グラップリングフック（`hook`）・出血（`bleed`）・アイテム出現（`item-spawn`）

| キー | 既定値 | 説明 |
|---|---|---|
| `hook.range` | 50 | フックの射程（ブロック） |
| `hook.cooldown-seconds` | 5 | 壁・プレイヤーに刺さったときのクールタイム（秒） |
| `hook.miss-cooldown-seconds` | 3 | 何にも刺さらなかったときのクールタイム（秒） |
| `hook.no-stick-blocks` | `[BLACK_CONCRETE]` | フックが刺さらないブロック |
| `hook.speed` | 1.5 | 引き寄せの速さ（ブロック/tick） |
| `bleed.chance` | 0.15 | 攻撃を受けたときに出血する確率（0.15＝15%） |
| `bleed.seconds` | 30 | 出血（移動速度低下）の持続秒数 |
| `item-spawn.interval-seconds` | 30 | アイテムが次に湧く／入れ替わるまでの秒数 |

### モード別（`modes`）

| キー | 既定値 | 説明 |
|---|---|---|
| `modes.ffa.target-kills` | 20 | 個人FFA：先取キル数 |
| `modes.ffa.time-limit-seconds` | 600 | 個人FFA：制限時間（秒） |
| `modes.team.target-kills` | 20 | チームFFA：チーム合計の目標キル数 |
| `modes.team.assign` | MANUAL | チーム分け（MANUAL＝チーム看板で選択／AUTO＝開始時に自動ランダム） |
| `modes.br.stages` | 5 | バトロワ：安全エリアの縮小回数 |
| `modes.br.interval-seconds` | 90 | 次の縮小までの秒数 |
| `modes.br.shrink-seconds` | 20 | 1回の縮小にかける秒数 |
| `modes.br.initial-size` / `final-size` | 150 / 20 | 安全エリアの最初／最後の大きさ（正方形の1辺） |
| `modes.oni.time-limit-seconds` | 600 | 増え鬼：制限時間（秒。時間切れで逃走者全員の勝ち） |
| `modes.oni.last-runner-seconds` | 120 | 逃走者が残り1人になったときの残り時間（秒） |
| `modes.oni.head-start-seconds` | 15 | 逃走者の先行時間（この間、鬼は動けない） |
| `modes.oni.oni-speed` / `runner-speed` | 1.3 / 1.0 | 鬼／逃走者の移動速度倍率 |
| `modes.oni.oni-hook-cooldown-seconds` / `runner-hook-cooldown-seconds` | 5 / 5 | 鬼／逃走者のフックのクールタイム（秒） |
| `modes.oni.oni-jump-height` / `oni-jump-cooldown-seconds` | 20 / 5 | 鬼の大ジャンプの高さ（ブロック）／クールタイム（秒） |

### 武器・アイテムの数値（`items.yml`）

武器のダメージ・連射間隔・弾数・耐久、回復量、特殊アイテムの効果、**アイテム出現の抽選テーブル**（モードごとに重みを設定・0で出さない）は `items.yml` にあります。主な武器は 剣・斧・忠誠/激流トライデント・弓・ピストル・スナイパー・ロケット・手榴弾・ブーメラン、回復は小/中/大ポーション、特殊は スピード・オーバーチャージ・シールド・スモークです。増え鬼では武器・弾薬とスピードのみ（鬼だけが拾えます）。

!!! tip "出やすさの調整"
    `items.yml` の `spawn-table.<mode>` で各アイテムの重みを変えられます。`0` にするとそのモードでは出現しません。`spawn-amounts`（矢・ピストル弾・スナイパー弾の1回の数）や `stacks`（1枠に入る最大数）もここで調整します。

## 管理コマンド

| コマンド | 説明 |
|---|---|
| `/grapple setstartspawn` | 初期スポーン（途中抜けの戻り先）を設定 |
| `/grapple setlobby` | ロビー地点を設定 |
| `/grapple setspawn <種類>` | スポーン地点を追加（ffa / red / blue / br / oni / runner） |
| `/grapple delspawn <種類>` | 近くのスポーン地点を削除 |
| `/grapple additemspawn` | アイテム出現地点を追加 |
| `/grapple delitemspawn` | 近くのアイテム出現地点を削除 |
| `/grapple setvoid <Y>` | 奈落・場外と判定する高さを設定 |
| `/grapple setzonecenter` | バトロワの安全エリアの中心を設定 |
| `/grapple setzonesize <最初> <最後>` | 安全エリアの大きさを設定 |
| `/grapple setsign <join\|leave\|start <モード>\|team <red\|blue>\|oni\|delete>` | 看板を登録／解除 |
| `/grapple wand` | 管理ツールを受け取る |
| `/grapple menu` | 管理メニュー（GUI）を開く |
| `/grapple stop` | 試合を強制停止 |
| `/grapple reload` | 設定ファイルを読み込み直す |
| `/grapple lobbyfix <プレイヤー> [force]` | ロビー前の持ち物の手動復旧（`force` で退避データ破棄・ロック解除） |

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/grapple join` | ロビーに参加（参加看板と同等） |
| `/grapple leave` | ロビーから離脱（離脱看板と同等・試合中は脱落） |
| `/grapple start <モード>` | 試合を開始（ffa / team / br / oni） |
| `/grapple status` | 設定・状況を確認（読み取り専用） |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `grappleshot.admin` | OP | セットアップ・看板設置（`set*`・`setsign`）・管理ツール（`wand`・`menu`）・強制停止（`stop`）・リロード（`reload`）・持ち物復旧（`lobbyfix`）など管理系すべて |

!!! info "権限不要で全員が使えるコマンド"
    `/grapple join`・`/grapple leave`・`/grapple start`・`/grapple status` は権限チェックがなく、全プレイヤーが使えます。

## トラブルシューティング

??? failure "ゲームが開始できない"
    `/grapple status` を確認してください。遊ぶモードに対応する **スポーン地点**（ffa / red・blue / br / oni・runner）と **アイテム出現地点** が必要です。バトロワはさらに **安全エリアの中心**・**奈落ライン** を設定してください。ロビーの人数が `lobby.min-players`（既定2人）に満たないと開始できません。

??? failure "ロビーに入る前の持ち物が戻らない"
    `/grapple lobbyfix <プレイヤー>` で復旧できます。どうしても戻らない場合のみ `force` を付けると退避データを破棄してロックだけ解除します（最終手段）。

---

## 全ゲーム共通の改修

全ミニゲーム共通の改修が入り、本ゲームにも適用されています。

- **名前表示** … 参加中はチャット名・Tabリスト名・頭上の名札が「【グラップルショット】名前」になり、離脱で元に戻ります（`name-tag.display-name` / `name-tag.color`）。
- **参加/離脱の全体告知** … 参加時にサーバー全体へ通知します（`name-tag.announce-join` で切替）。
- **同時参加は1ゲームまで** … 他ミニゲームに参加中は参加が拒否されます。サーバー共通のスコアボードタグで所有権を管理しています。
- **退避データのファイル保存（LobbyInventory）** … ロビー入場時に退避した所持品をファイルに保存し、**サーバークラッシュ後の再ログインでも復元** します。異常時はOPが `/grapple lobbyfix <プレイヤー> [force]` で復旧できます。
- **config の自動追記** … 起動時に各設定ファイルへ不足している項目を既定値＋コメント付きで自動追記します（既存の値は変更しません）。地点・看板などのデータ領域は補完対象外です。
- **統合版対応** … Floodgate / Geyser-Spigot 経由の統合版プレイヤーに対応します（登録看板の蝋引きなど）。
- **観戦（GhostSpectator）** … バトロワ・増え鬼で脱落・捕獲されたプレイヤーは生存者を観戦します（しゃがむと対象切り替え）。統合版は観戦方式を自動で切り替えます（`bedrock.spectator-style`）。

### ロビー・名前表示・統合版の config

| キー | 既定値 | 説明 |
|---|---|---|
| `lobby-inventory.enabled` | true | ロビー入退室時の持ち物退避／復元 |
| `lobby-inventory.gamemode` | ADVENTURE | ロビー滞在中のゲームモード |
| `lobby-inventory.clear-effects` | true | ロビー入場時にポーション効果を消す |
| `lobby-inventory.reset-health` | true | ロビー入場時に体力・満腹度を回復 |
| `lobby-inventory.reset-exp` | true | ロビー入場時に経験値・レベルを0に |
| `name-tag.enabled` | true | 参加中の名前表示を付ける |
| `name-tag.display-name` | グラップルショット | 「【】」に入れる正式名 |
| `name-tag.color` | GOLD | ゲーム名の色 |
| `name-tag.announce-join` | true | サーバー全体への参加通知 |
| `bedrock.wax-signs` | true | 登録看板を蝋引き（統合版でタップ時に編集画面を開かせない） |
| `bedrock.spectator-style` | AUTO | 観戦方式（AUTO＝統合版だけゴースト観戦／GHOST＝全員ゴースト／VANILLA＝全員スペクテイター） |
| `bedrock.name-prefix` | `.` | Floodgate 未導入時に統合版と見なす名前の接頭辞 |

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[← GrappleShot 概要へ](index.md){ .md-button }
