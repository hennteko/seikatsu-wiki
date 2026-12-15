<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# HayHunt ― OP・運営ガイド { .page-op #hayhunt-op }

HayHunt（干し草の針さがし）の導入・ロビー／山の設定・看板・config・権限・管理コマンドをまとめます。地点・看板・山の範囲はコマンドや管理メニューで登録すると即 config に自動保存されます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | HayHunt |
| バージョン | `${project.version}`（ビルド時に決定） |
| メインコマンド | `/hayhunt`（短縮 `/hh`・別名 `/干し草の針さがし`・`/干し草`） |
| api-version | 26.1.2 |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版対応） |
| 設定ファイル | `plugins/HayHunt/config.yml`（ほか `messages.yml`・`upgrades.yml`・`treasures.yml`・`peddler.yml`） |
| 権限ノード | `hayhunt.admin`（既定OP） |

## 導入手順

1. ビルドした `HayHunt` の jar をサーバーの `plugins/` フォルダに配置する。
2. サーバーを起動すると `config.yml` ほかの設定ファイルが自動生成される（山の大きさ・コインなどは初期値で動作）。
3. `/hh setstartspawn`・`/hh setlobby` で初期スポーン（途中抜けの戻り先）とロビーを設定する。
4. `/hh setspawn <normal|bare>` で各モードのスタート地点を、`/hh setfield <normal|bare> 1|2` で山の範囲を設定する。
5. 参加・離脱・開始（通常／素手）・強化ショップの看板を設置する。
6. `/hh status` で設定状況（開始可能かどうか）を確認する。

!!! note "山の範囲は『山の大きさ以上』に"
    山の範囲（`setfield`）は、config の `haystack.<mode>`（width×depth×height）**以上** の大きさが必要です。小さいと開始できません（`/hh status` に表示されます）。既定のピラミッドは、通常 312×312×156、素手 38×38×19 です。範囲内は（片付け後に）すべて空気に戻るので、**空気だけの場所** に設定してください。通常と素手の範囲は **重ねられません**。

## セットアップ手順（コマンド）

地点・範囲は **実行した位置** を使い、看板系は看板を **見ながら**（5ブロック以内）実行します。すべて `hayhunt.admin` 権限が必要です。

```text title="初期スポーン（途中抜け・離脱時の戻り先／その場に立って実行）"
/hh setstartspawn
```

```text title="受付ロビー（その場に立って実行）"
/hh setlobby
```

```text title="通常モードのスタート地点（その場に立って実行）"
/hh setspawn normal
```

```text title="素手チャレンジのスタート地点（その場に立って実行）"
/hh setspawn bare
```

```text title="通常モードの山の範囲 角1（その場に立って実行）"
/hh setfield normal 1
```

```text title="通常モードの山の範囲 角2（その場に立って実行）"
/hh setfield normal 2
```

```text title="素手チャレンジの山の範囲 角1（その場に立って実行）"
/hh setfield bare 1
```

```text title="素手チャレンジの山の範囲 角2（その場に立って実行）"
/hh setfield bare 2
```

```text title="参加看板を登録（看板を見て実行）"
/hh setsign join
```

```text title="離脱看板を登録（看板を見て実行）"
/hh setsign leave
```

```text title="開始看板を登録（通常／素手を指定・看板を見て実行）"
/hh setsign start <normal|bare>
```

```text title="強化ショップ看板を登録（看板を見て実行）"
/hh setsign shop
```

```text title="視線先の看板の登録を解除"
/hh setsign delete
```

## 設定ツール・管理メニュー（コマンドを打たない設定）

!!! info "範囲の表示"
    管理ツールを **手に持っている間**、設定中のフィールドの範囲が粒子の枠で表示されます（持っている本人にだけ見えます）。黄緑の枠＝範囲、水色の線＝目の高さの境目、黄色の小さな枠＝片方の角だけ設定済みのとき。
    表示するフィールドは、管理メニューの1段目の「フィールド」ボタンで切り替わります。表示をやめたいときは `/mgmenu admin` の共通設定で切れます（全ゲーム共通）。

コマンドを打たずに、**管理ツール** と **管理メニュー（GUI）** でも地点・範囲・看板を設定できます。どちらも `hayhunt.admin` 権限が必要です。

```text title="管理ツールを受け取る（右クリックで管理メニューが開く）"
/hh wand
```

```text title="管理メニュー（GUI）を開く"
/hh menu
```

!!! note "管理ツールの注意"
    管理ツールはOP専用で、受け取り・使用の両方で `hayhunt.admin` を確認します。試合中・観戦中は受け取れません。

## config.yml 設定項目

コマンドで登録する地点・看板・山の範囲（`lobby-spawn`・`default-spawn`・`arena`・`signs`）は自動保存されます。手書き不要です。先頭の `config-version` は設定ファイルの版で、**手で変えないでください**。以下は数値などの設定項目です。

### 人数・山・針

| キー | 既定値 | 説明 |
|---|---|---|
| `players.max` | 10 | 同時の最大人数（ロビー待機＋両方の山の合計） |
| `haystack.shape` | pyramid | 山の形（pyramid＝階段状のピラミッド／box＝直方体） |
| `haystack.slope` | 1 | ピラミッドが1段上がるごとに外周を内側へ縮めるブロック数（1＝45度で登れる） |
| `haystack.normal.width/depth/height` | 312 / 312 / 156 | 通常モードの山の大きさ（横×奥×高さ） |
| `haystack.bare.width/depth/height` | 38 / 38 / 19 | 素手チャレンジの山の大きさ |
| `haystack.blocks-per-tick` | 5000 | 1tick に置く・消す・数えるブロック数（大きいほど速いが重い） |
| `needles.normal` | 10 | 通常モードの針の本数 |
| `needles.bare` | 1 | 素手チャレンジの針の本数 |

### 時間・お宝・コイン・リセット

| キー | 既定値 | 説明 |
|---|---|---|
| `time.countdown-seconds` | 3 | 山ができてから始まるまでのカウントダウン（秒） |
| `time.result-seconds` | 5 | クリアからロビーへ戻すまでの秒数 |
| `treasure.chance` | 1.5 | お宝の出る確率（%） |
| `coin.per-hay` | 1 | 干し草1個のコイン（通常は目利き・リセットの倍率がかかる） |
| `reward.clear.normal` | 100000 | 通常モードのクリアボーナス（クリア時に山にいる全員・倍率なし） |
| `reward.clear.bare` | 1000 | 素手チャレンジのクリアボーナス |
| `reset.bonus-per-reset` | 5 | リセット1回あたりのコイン倍率（%） |
| `reset.bonus-max` | 50 | リセット倍率の上限（%） |
| `save.interval-seconds` | 30 | 試合状態・プレイヤーデータの書き込み間隔（秒） |

### 表示・目印・称号

| キー | 既定値 | 説明 |
|---|---|---|
| `display.dowsing` | particle | ダウジング棒の表示（particle＝光の筋／arrow＝アクションバーの矢印・文字） |
| `display.dowsing-particle` | END_ROD | 光の筋に使うパーティクル |
| `display.dowsing-seconds` | 3 | 光の筋が出ている秒数 |
| `display.arrows` | true | arrow 表示のとき方角を矢印記号で出す（統合版で出なければ false で文字表示） |
| `marker.max-per-player` | 16 | 目印の羊毛を置ける数（1人あたり） |
| `collection.title` | 干し草マスター | お宝図鑑コンプリートの称号 |

### データ領域（自動保存／手書き不要）

| キー | 説明 |
|---|---|
| `display-name` | 名前表示の正式名（既定 `&6【干し草の針さがし】`） |
| `messages.*` | 参加・離脱通知などの共通文言 |
| `arena` / `signs` | スタート地点・山の範囲・看板（コマンド・管理メニューで書き込み） |

### 強化・お宝・行商人の袋（別ファイル）

| ファイル | 内容 |
|---|---|
| `upgrades.yml` | クワ・金属探知機・ダウジング棒・聴診器・ピッチフォーク・突風玉・目利き・幸運の **段階ごとの性能と値段**。段階（Lv）を増減でき、運営が変えた値は更新で上書きされません。 |
| `treasures.yml` | お宝の **種類・表示名・アイコン・重み・基本コイン**。節を消すとそのお宝は出ません。 |
| `peddler.yml` | 行商人の袋（通常モードの試合中ショップ）の **ヒント・道具の名前・アイコン・値段・性能**。 |

!!! tip "値段・性能の調整"
    `upgrades.yml`・`treasures.yml`・`peddler.yml` はデータ扱いで、プラグインを更新しても運営が変えた値は上書きされません（新しい節が増えたときだけ丸ごと追加されます）。試合中に重みを変えて reload すると、まだ崩していないブロックのお宝も変わります。

## 管理コマンド

| コマンド | 説明 |
|---|---|
| `/hh setstartspawn` | 初期スポーン（途中抜けの戻り先）を設定 |
| `/hh setlobby` | ロビー地点を設定 |
| `/hh setspawn <normal\|bare>` | 各モードのスタート地点を設定 |
| `/hh setfield <normal\|bare> <1\|2>` | 山の範囲の角を設定（2点） |
| `/hh setsign <join\|leave\|start <normal\|bare>\|shop\|delete>` | 看板を登録／解除 |
| `/hh wand` | 管理ツールを受け取る |
| `/hh menu` | 管理メニュー（GUI）を開く |
| `/hh stop [normal\|bare]` | 試合を強制停止（モード省略時、1つだけ進行中ならそれ・2つなら指定） |
| `/hh reload` | 設定ファイルを読み直す（試合中は messages.yml・upgrades.yml のみ） |
| `/hh lobbyfix <プレイヤー> [force]` | ロビー前の持ち物の手動復旧（`force` で退避データ破棄・ロック解除） |
| `/hh resetplayer <プレイヤー>` | 指定プレイヤーのコイン・強化をリセット（リセット回数は変えない） |
| `/hh setcoins <プレイヤー> <数>` | 指定プレイヤーのコインを設定 |

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/hh join` | ロビーに参加（参加看板と同等） |
| `/hh leave` | ロビーから離脱（離脱看板と同等） |
| `/hh start <normal\|bare>` | 山を開始／進行中なら途中参加（コンソール・コマンドブロックはロビー待機の全員を山へ） |
| `/hh status` | 設定・状況を確認（読み取り専用） |
| `/hh stats` | 自分の記録を見る |
| `/hh reset` | リセット（周回）する |
| `/hh share <on\|off>` | 探知結果の座標共有を切り替える |
| `/hh book` | お宝図鑑を開く |
| `/hh top [normal\|bare]` | クリアタイムのランキング |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `hayhunt.admin` | OP | セットアップ・看板設置（`set*`・`setsign`）・管理ツール（`wand`・`menu`）・強制停止（`stop`）・リロード（`reload`）・持ち物復旧（`lobbyfix`）・`resetplayer`・`setcoins` など管理系すべて |

!!! info "権限不要で全員が使えるコマンド"
    `/hh join`・`/hh leave`・`/hh start`・`/hh status`・`/hh stats`・`/hh reset`・`/hh share`・`/hh book`・`/hh top` は権限チェックがなく、全プレイヤーが使えます。`start` はコンソール・コマンドブロックからも実行できます。

## トラブルシューティング

??? failure "ゲームが開始できない"
    `/hh status` を確認してください。各モードは **スタート地点**（`setspawn`）と、**山の大きさ以上の範囲**（`setfield`）がそろって初めて開始できます。範囲が小さい・未設定だと開始できません。

??? failure "山の範囲を設定できない／狭いと言われる"
    範囲は config の `haystack.<mode>` の大きさ以上にしてください。通常と素手の範囲は重ねられません。試合中のモードは変更できないので、`/hh stop` してから設定してください。

??? failure "ロビーに入る前の持ち物が戻らない"
    `/hh lobbyfix <プレイヤー>` で復旧できます。退避データは `plugins/HayHunt/vault/<gameId>/` に保存され、サーバー再起動・クラッシュをまたいでも復元されます。どうしても戻らない場合のみ `force` を付けると退避データを破棄してロックだけ解除します（最終手段）。

---

## 全ゲーム共通の改修

全ミニゲーム共通の部品（`MinigameCommon`）が入り、本ゲームにも適用されています。

- **名前表示（NameDisplay）** … 参加中はチャット名・Tabリスト名・頭上の名札が「【干し草の針さがし】名前」になり、離脱で元に戻ります（表示名は config の `display-name`）。
- **参加/離脱の全体告知** … 参加・離脱時にサーバー全体へ通知します（文言は config の `messages.join-broadcast` / `leave-broadcast`）。
- **同時参加は1ゲームまで（GameLock）** … 他ミニゲームに参加中は参加が拒否されます（「○○ に参加中です」）。サーバー共通のスコアボードタグで所有権を管理しています。
- **退避データのファイル保存（PlayerVault）** … ロビー入場時に退避した所持品を `plugins/HayHunt/vault/<gameId>/` に保存し、**サーバークラッシュ後の再ログインでも復元** します。異常で持ち物が戻らない・ロックが残った場合はOPが `/hh lobbyfix <プレイヤー> [force]` で復旧できます。
- **config の自動追記（ConfigUpdater）** … 起動時に各設定ファイルへ不足している項目を既定値＋コメント付きで自動追記します（既存の値は変更しません／更新時は旧ファイルを `*.bak` に退避）。地点・看板・山の範囲などのデータ領域は補完対象外です。
- **統合版対応（BedrockSupport）** … Floodgate / Geyser-Spigot 経由の統合版プレイヤーに対応します（タップ操作・登録看板の蝋引きなど）。ダウジング棒の矢印が出ない場合は `display.arrows: false` で文字表示に切り替えられます。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
