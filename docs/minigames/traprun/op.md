<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# TrapRun ― OP・運営ガイド { .page-op #traprun-op }

TrapRun の導入・ステージ設定・看板・config・アイテム・権限・管理コマンドをまとめます。地点・看板・ステージはコマンドや管理メニューで設定すると即 config に自動保存されます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | TrapRun |
| バージョン | `${project.version}`（ビルド時に決定） |
| メインコマンド | `/traprun`（短縮 `/tr`・別名 `/トラップラン`） |
| api-version | 26.1.2 |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版対応） |
| 設定ファイル | `plugins/TrapRun/config.yml`（ステージは `stages.yml`・アイテムは `items.yml`・文言は `messages.yml`） |
| 権限ノード | `traprun.admin`（既定OP） |

## 導入手順

1. ビルドした `TrapRun` の jar をサーバーの `plugins/` フォルダに配置する。
2. サーバーを起動すると `config.yml`・`items.yml`・`messages.yml` が自動生成される（得点・秒数などは初期値で動作）。
3. `/tr setstartspawn`・`/tr setlobby` で初期スポーン（途中抜けの戻り先）とロビーを設定する。
4. `/tr addstage <ステージ名>` でステージを作り、スタート地点・各範囲・奈落の高さを設定する。
5. 参加・離脱・開始の看板を設置する。
6. `/tr status` で設定状況（開始可能かどうか）を確認する。

!!! note "試合に必須のステージ設定"
    1つのステージを開始可能にするには、**スタート地点・スタート範囲・ゴール範囲・設置エリア（各 角1/角2）・奈落の高さ** がすべて必要です（スタート地点と設置エリアは同じワールド）。未設定の項目は `/tr status` に表示されます。有効なステージが1つでもあれば試合を開始できます。

## セットアップ手順（コマンド）

地点・範囲は **実行した位置** を使い、看板系は看板を **見ながら**（近く）実行します。すべて `traprun.admin` 権限が必要です。範囲系の設定は、ステージが複数あるときはステージ名を指定してください（1つだけなら省略できます）。

```text title="初期スポーン（途中抜け・離脱時の戻り先／その場に立って実行）"
/tr setstartspawn
```

```text title="受付ロビー（その場に立って実行）"
/tr setlobby
```

```text title="ステージを作る（以後このステージを編集）"
/tr addstage <ステージ名>
```

```text title="ステージを削除"
/tr delstage <ステージ名>
```

```text title="ステージの有効／無効を切り替え"
/tr togglestage [ステージ名]
```

```text title="スタート地点（走者の初期位置・その場に立って・向きも保存）"
/tr setstart [ステージ名]
```

```text title="スタート範囲 角1（その場に立って実行）"
/tr setstartarea [ステージ名] 1
```

```text title="スタート範囲 角2（その場に立って実行）"
/tr setstartarea [ステージ名] 2
```

```text title="ゴール範囲 角1（その場に立って実行）"
/tr setgoal [ステージ名] 1
```

```text title="ゴール範囲 角2（その場に立って実行）"
/tr setgoal [ステージ名] 2
```

```text title="設置エリア 角1（アイテムを置ける範囲・その場に立って実行）"
/tr setbuildarea [ステージ名] 1
```

```text title="設置エリア 角2（その場に立って実行）"
/tr setbuildarea [ステージ名] 2
```

```text title="奈落の高さ（この Y より下に落ちるとアウト・その場に立って実行）"
/tr setvoid [ステージ名]
```

```text title="参加看板を登録（看板を見て実行）"
/tr setsign join
```

```text title="離脱看板を登録（看板を見て実行）"
/tr setsign leave
```

```text title="開始看板を登録（看板を見て実行）"
/tr setsign start
```

```text title="視線先の看板の登録を解除"
/tr setsign delete
```

!!! note "範囲・ステージ一覧について"
    範囲は角1・角2の2点（対角）で直方体に指定します。ステージの設定状況は `/tr stages`（＝`/tr status`）で確認できます。設定の変更は **次の試合から** 反映されます（`/tr reload` で再読み込み・試合中は不可）。

## 設定ツール・管理メニュー（コマンドを打たない設定）

コマンドを打たずに、**設定ツール（管理ツール）** と **管理メニュー（GUI）** でも地点・範囲・看板・ステージを設定できます。どちらも `traprun.admin` 権限が必要です。

```text title="設定ツール（管理ツール）を受け取る"
/tr wand
```

```text title="管理メニュー（GUI）を開く"
/tr menu
```

- **管理メニュー** … 初期スポーン／ロビーの設定、ステージの作成・選択・有効切り替え、各範囲・スタート地点・奈落の設定、看板の登録・解除、強制停止・設定状況の表示などを GUI からまとめて操作できます。
- 設定ツールを持っている間は、編集中ステージの範囲・地点が **本人にだけパーティクル表示** されます。
- 設定ツールはOP専用で、受け取り時・使用時の両方で `traprun.admin` を確認します。試合が始まると回収されます。

## config.yml 設定項目

コマンドで登録する地点・看板（`default-spawn`・`lobby-spawn`・各 `*-signs`）、およびステージ（`stages.yml`）・アイテム（`items.yml`）は自動保存されます。先頭の `config-version` は設定ファイルの版で、**手で変えないでください**。以下は数値・経済などの設定項目です。

### 人数・フェーズ・得点

| キー | 既定値 | 説明 |
|---|---|---|
| `players.min` | 2 | 開始に必要な人数 |
| `players.max` | 16 | 参加できる人数の上限（最大16） |
| `phase.select-seconds` | 10 | アイテム選択の時間（秒）。時間切れで未選択者には残りから自動配布 |
| `phase.place-seconds` | 30 | 設置の時間（秒） |
| `phase.run-seconds` | 60 | 走行の時間（秒）。時間切れで未ゴールは全員アウト |
| `score.goal` | 10 | ゴール得点 |
| `score.first` | 3 | 一番乗り（最初にゴール）ボーナス |
| `score.solo` | 5 | ソロ（自分だけがゴール）ボーナス |
| `score.trap-kill` | 2 | ワナ点：自分の置いたアイテムで他の人がアウト（1人あたり） |
| `score.trap-kill-max-per-round` | 6 | ワナ点の1ラウンドの上限（0 = 無制限） |

### 試合・ボックス・設置・走行・環境

| キー | 既定値 | 説明 |
|---|---|---|
| `game.target-score` | 50 | 目標点（だれかがこの点数に届いたラウンドで試合終了） |
| `game.max-rounds` | 0 | 最大ラウンド数（0 = 無制限。万一終わらないとき用） |
| `box.extra-items` | 2 | 並べるアイテム数 = 参加人数 + この数（最大27） |
| `place.reach` | 8 | 設置プレビューの最大距離（ブロック） |
| `place.protect-radius` | 3 | スタート範囲・ゴール範囲の周りに置けない距離（ブロック） |
| `run.trap-credit-seconds` | 3 | 奈落に落ちたとき、直前この秒数以内に触れたワナの持ち主にワナ点 |
| `keep-food` | true | ロビー在籍中・試合中は満腹度を減らさない |
| `protect-lobby` | true | ロビー在籍中はダメージを受けない（奈落を除く） |

## アイテム（items.yml）

パーティーボックスに並ぶ足場・ワナ・ギミックは `items.yml` で定義します。各アイテムは「ブロックの組み合わせ」で、`blocks` に相対座標＋ブロックを並べます。主なキーは次のとおりです。

| キー | 説明 |
|---|---|
| `name` / `icon` | 表示名 / ボックスでの見た目（アイテム名） |
| `category` | `platform`（足場）/ `trap`（ワナ）/ `gimmick`（ギミック）/ `special`（特殊） |
| `weight` | 抽選の重み（0 = 出さない） |
| `max-per-round` | 1ラウンドに出る上限（0 = 無制限） |
| `flip` / `six-way` | 上下反転できるか / 6方向に向けられるか |
| `params` | 動き・秒数・強さなどの数値（アイテムごと） |

!!! note "既定で入っているアイテム"
    足場（小さな足場・長い足場・L字・階段・はしご・氷・スライム・ハチミツ・崩れる足場）、ワナ（マグマ・サボテン・つらら・矢の発射台・押し出しピストン・炎の柱・粉雪・モーニングスター）、ギミック（送風機・吸い込み口・バンパー・加速ブースター・点滅足場・エリトラ台・グラップル台）、特殊（爆弾）。`items` の中身はデータ扱いで、消したアイテムは更新で復活しません。新しい初期アイテムは `pack-version` を見て自動追加されます（`pack-version` は触らないでください）。

## 管理コマンド

| コマンド | 説明 |
|---|---|
| `/tr setstartspawn` | 初期スポーン（途中抜けの戻り先）を設定 |
| `/tr setlobby` | ロビー地点を設定 |
| `/tr addstage <ステージ名>` | ステージを作る |
| `/tr delstage <ステージ名>` | ステージを削除 |
| `/tr togglestage [ステージ名]` | ステージの有効／無効を切り替え |
| `/tr stages` | ステージ・設定状況を確認（＝`/tr status`） |
| `/tr setstart [ステージ名]` | スタート地点を設定 |
| `/tr setstartarea [ステージ名] <1\|2>` | スタート範囲の角を設定 |
| `/tr setgoal [ステージ名] <1\|2>` | ゴール範囲の角を設定 |
| `/tr setbuildarea [ステージ名] <1\|2>` | 設置エリアの角を設定 |
| `/tr setvoid [ステージ名]` | 奈落の高さを設定 |
| `/tr setsign <join\|leave\|start\|delete>` | 看板を登録／解除 |
| `/tr wand` | 設定ツール（管理ツール）を受け取る |
| `/tr menu` | 管理メニュー（GUI）を開く |
| `/tr stop` | 試合を強制停止 |
| `/tr reload` | 設定を再読み込み（試合中は不可） |
| `/tr lobbyfix <プレイヤー> [force]` | ロビー前の持ち物の手動復旧（`force` で退避データ破棄・ロック解除） |
| `/tr status` | 設定状況・現在の状況を確認（全員可） |

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/tr join` | ロビーに参加（参加看板と同等） |
| `/tr leave` | ロビーから離脱（離脱看板と同等。試合中は脱落扱い） |
| `/tr start` | 試合を開始（開始看板と同等・コンソール/コマンドブロックも可） |
| `/tr status` | 設定・状況を確認（読み取り専用） |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `traprun.admin` | OP | ステージ・地点・看板の各 set 系・`addstage`・`delstage`・`togglestage`・`wand`・`menu`・`stop`・`reload`・`lobbyfix` など管理系すべて |

!!! info "権限不要で全員が使えるコマンド"
    `/tr join`・`/tr leave`・`/tr start`・`/tr status` は権限チェックがなく、全プレイヤーが使えます。`start` はコンソール・コマンドブロックからも実行できます。

## トラブルシューティング

??? failure "ゲームが開始できない"
    `/tr status` を確認してください。有効なステージが1つ以上あり、そのステージの **スタート地点・各範囲・奈落の高さがすべて設定済み** で、ロビーに最低人数（既定2人）以上いる必要があります。不足項目はステージごとに表示されます。

??? failure "設定を変更しても反映されない"
    設定の変更は **次の試合から** 反映されます。試合中でなければ `/tr reload` で再読み込みできます（試合中は不可）。

??? failure "ロビーに入る前の持ち物が戻らない"
    `/tr lobbyfix <プレイヤー>` で復旧できます。退避データは `plugins/TrapRun/vault/<UUID>.yml`（1人1ファイル）に保存され、サーバー再起動・クラッシュをまたいでも復元されます。どうしても戻らない場合のみ `force` を付けると退避データを破棄してロックだけ解除します（最終手段）。

---

## 全ゲーム共通の改修

全ミニゲーム共通の改修が入り、本ゲームにも適用されています。

- **名前表示** … 参加中はチャット名・Tabリスト名・頭上の名札が「【トラップラン】名前」になり、離脱で元に戻ります（表示名・色は config の `name-tag.display-name` / `name-tag.color`）。
- **参加/離脱の全体告知** … 参加時にサーバー全体へ通知します（`name-tag.announce-join` で切替）。
- **同時参加は1ゲームまで** … 他ミニゲームに参加中は参加が拒否されます。サーバー共通のスコアボードタグで所有権を管理しています。
- **退避データのファイル保存（LobbyInventory）** … ロビー入場時に退避した所持品を `plugins/TrapRun/vault/<UUID>.yml`（1人1ファイル）に保存し、**サーバークラッシュ後の再ログインでも復元** します。異常で持ち物が戻らない・ロックが残った場合はOPが `/tr lobbyfix <プレイヤー> [force]` で復旧できます。
- **config の自動追記（ConfigUpdater）** … 起動時に `config.yml` へ不足している項目を既定値＋コメント付きで自動追記します（既存の値は変更しません）。地点・看板・ステージ・アイテムなどのデータ領域は補完対象外です。
- **統合版対応（BedrockCompat）** … Floodgate / Geyser-Spigot 経由の統合版プレイヤーに対応します。空中タップ（腕振り）でも設置の操作アイテム・管理ツールを使え、登録看板は蝋引きして編集画面が開かないようにします。
- **観戦（GhostSpectator）** … アウトになったプレイヤーは走っている人を観戦します（スニークで対象切り替え）。統合版は観戦モードが扱いづらいため、方式を自動で切り替えます（`bedrock.spectator-style`）。

### ロビー・名前表示・統合版の config

| キー | 既定値 | 説明 |
|---|---|---|
| `lobby-inventory.enabled` | true | ロビー入退室時の持ち物退避／復元（true 推奨） |
| `lobby-inventory.gamemode` | ADVENTURE | ロビー滞在中のゲームモード（ADVENTURE/SURVIVAL/CREATIVE/KEEP） |
| `lobby-inventory.clear-effects` | true | ロビー入場時にポーション効果を消す |
| `lobby-inventory.reset-health` | true | ロビー入場時に最大体力を既定へ戻し、体力・満腹度を全回復 |
| `lobby-inventory.reset-exp` | false | ロビー入場時に経験値・レベルを0に |
| `name-tag.enabled` | true | 参加中の名前表示を付ける |
| `name-tag.display-name` | トラップラン | 「【】」に入れる正式名 |
| `name-tag.color` | GOLD | ゲーム名の色 |
| `name-tag.announce-join` | true | サーバー全体への参加通知 |
| `bedrock.wax-signs` | true | 登録看板を蝋引き（統合版でタップ時に編集画面を開かせない） |
| `bedrock.swing-to-use` | true | 統合版は空中タップ（腕振り）でも設置の操作アイテム・管理ツールを使える |
| `bedrock.spectator-style` | AUTO | 観戦方式（AUTO＝統合版だけゴースト観戦／GHOST＝全員ゴースト／VANILLA＝全員観戦モード） |
| `bedrock.name-prefix` | `.` | Floodgate 未導入時に統合版と見なす名前の接頭辞 |

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[← TrapRun 概要へ](index.md){ .md-button }
