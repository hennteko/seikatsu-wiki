<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# ペアくずし（PairCrush） ― OP・運営ガイド { .page-op #paircrush-op }

ペアくずしの導入・ロビーと盤（ステージ）・看板の設定・管理メニュー・config・牌と盤の形の yml・権限・管理コマンドをまとめます。地点・盤・看板は管理メニューかコマンドで登録するとすぐ保存されます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | PairCrush |
| バージョン | 1.0.0（pom.xml） |
| メインコマンド | `/paircrush`（別名 `/ペアくずし`） |
| api-version | 26.1.2 |
| depend | `MiniGameMenu`（管理メニュー・管理ツール・告知・共通の初期スポーン） |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版対応） |
| 設定ファイル | `config.yml`・`tiles.yml`（牌の種類）・`layouts.yml`（盤の形）・`messages.yml`（文言） |
| データ | `stages.yml`（盤）・`records.yml`（記録）・`daily-history/`（過去の今日の一局）・`boards-in-use.yml`（使用中の盤。落ちたあとの片付け用） |
| 権限ノード | `paircrush.admin`（既定OP） |

## 導入手順

1. MiniGameMenu（前提プラグイン）が入っていることを確認する。
2. `PairCrush` の jar を `plugins/` に置く（動いているサーバーでは `plugins/update/` に置いて次の再起動で入れ替え）。
3. 牌を並べる **壁** を用意する（盤の範囲は空けておく）。
4. `/paircrush wand` で管理ツールを受け取り、右クリックで管理メニューを開いて、ロビー・盤・看板を設定する。
5. `/paircrush status` で設定状況を確認し、`/paircrush test <盤の形>` で試し遊びする。

!!! note "盤（ステージ）について"
    **盤は1人1つ** 使います。ソロ・今日の一局・対戦は同じロビー・同じ盤を使い、空いている盤が割り当てられます。**対戦は人数分の空き盤が必要**（最低2つ）なので、対戦をするなら盤を4つ作るのがおすすめです。盤の大きさ（横・高さ・段）に収まる形だけがその盤に割り当てられます。

## セットアップ

### ロビー

```text title="ロビー（参加したときの移動先）を立ち位置に設定"
/paircrush setlobby
```

初期スポーン（抜けたときの戻り先）は **MiniGameMenu の共通の初期スポーン** が優先されます（未設定のときだけ `/paircrush setstartspawn` の地点）。

### 盤（ステージ）

盤の **基準点** は、プレイヤーから見て **1段目の左下** です。牌は壁の手前に、段ごとに1ブロックずつプレイヤー側へ出っ張って並びます。

```text title="盤を作る・基準点を変える（盤の左下にしたい壁のブロックを見ながら・5ブロック以内）"
/paircrush setboard <盤ID>
```

```text title="盤のTP先（遊ぶ人が立つ位置）を立ち位置に設定"
/paircrush setboardtp <盤ID>
```

```text title="盤の大きさを変える（既定 横20・高さ10・段6）"
/paircrush setboardsize <盤ID> <横> <高さ> <段>
```

```text title="盤に残った牌ブロックを片付ける"
/paircrush clearboard <盤ID>
```

```text title="盤を削除"
/paircrush delboard <盤ID>
```

- 盤の範囲に空気でないブロックがあると警告が出ます（牌を置くと消えてしまうので、範囲を空けてください）。
- TP先が未設定の間は、盤の正面に自動で立たせます。
- 試合中にサーバーが落ちても、次の起動時に残った牌ブロックを片付けます。

### 看板

看板を見ながら（5ブロック以内）実行するか、管理メニューの看板ボタンを押します。

```text title="参加看板"
/paircrush setsign join
```

```text title="離脱看板"
/paircrush setsign leave
```

```text title="開始看板（ソロ：盤の形を選ぶ画面が開く）"
/paircrush setsign start solo
```

```text title="開始看板（今日の一局）"
/paircrush setsign start daily
```

```text title="開始看板（対戦。盤の形ごと：versus-small / versus-castle / versus-mountain）"
/paircrush setsign start versus-castle
```

```text title="ランキング看板（種類：small / castle / mountain / daily / wins）"
/paircrush setsign rank small
```

```text title="見ている看板の登録を解除"
/paircrush setsign delete
```

## 管理メニュー・管理ツール

```text title="管理ツール（ブレイズロッド）を受け取る"
/paircrush wand
```

```text title="管理メニューを開く"
/paircrush menu
```

管理ツールを **右クリック（統合版はタップ）** すると管理メニューが開きます。ツールの効果はこれだけです。捨てると消えるので `/paircrush wand` で取り直してください。試合中・観戦中は使えません。

| 場所 | 内容 |
|---|---|
| マルチ 1段目 | ロビー・フィールド＝盤（上限なし。空きを押すと見ている壁を左下にして作る）・⑦基準点（見ている壁の左下）・⑧TP先・⑨盤を削除 |
| マルチ 2段目 | 看板：参加・離脱・開始（種類を選ぶ）・ランキング（種類を選ぶ）・解除、対戦の受付を開始 |
| マルチ 3段目 | 設定中の盤の大きさ（横・高さ・段 ±1）・牌ブロックを片付ける |
| 設定値 | `config.yml` の全項目（地点・看板のデータは除く） |
| 最下段 | 設定状況・リロード・強制停止・MiniGameMenu へ |

## config.yml 設定項目

変更は **次のゲームから** 反映されます（`/paircrush reload`）。

| キー | 既定値 | 説明 |
|---|---|---|
| `game.reach` | 12 | ゲーム中のブロックに届く距離（通常4.5） |
| `game.wand-distance` | 24 | 選択の杖で牌を選べる最大距離 |
| `game.result-seconds` | 5 | クリア・終了後、盤を残しておく秒数 |
| `game.click-cooldown-ms` | 150 | 同じ人の操作を1回と数える間隔（ミリ秒） |
| `game.show-pairs` | true | サイドバーに「取れるペアの数」を出す |
| `game.select-color` / `hint-color` | FFD700 / FFFFFF | 選択中の牌・ヒントの光の色（16進） |
| `game.hint-seconds` | 5 | ヒントで光らせる秒数 |
| `game.keep-food` / `protect-lobby` | true / true | 在籍中は満腹度を減らさない／ダメージを受けない |
| `penalty.hint` / `undo` / `shuffle` | 15 / 10 / 30 | 救済のペナルティ（秒）。ソロ・今日の一局はタイムに加算、対戦はその秒数だけ選べない |
| `versus.countdown` | 30 | 対戦の受付時間（秒） |
| `versus.full-countdown` | 10 | 満員になったら残りをこの秒数に短縮 |
| `versus.max-players` | 4 | 対戦の最大人数（2〜4） |
| `versus.time-limit` | 1200 | 対戦の制限時間（秒） |
| `daily.layouts` | small, castle, mountain | 今日の一局で日替わりに使う盤の形（順番） |
| `daily.timezone` | Asia/Tokyo | 日付が変わる時間帯 |
| `daily.announce-global` | true | 日が変わったら前日の1位をサーバー全体に告知（false で在籍者だけ） |
| `daily.history-days` | 7 | 過去の今日の一局のランキングを残す日数 |
| `lobby.max-players` | 30 | ロビーに入れる人数 |
| `stage.default-width` / `default-height` / `default-depth` | 20 / 10 / 6 | 盤を作ったときの大きさの既定値 |

`lobby-inventory.*`・`name-tag.*`・`bedrock.*` は全ミニゲーム共通の項目です。MiniGameMenu の共通設定がある項目は、共通設定が優先されます。

## 牌（tiles.yml）と盤の形（layouts.yml）

- **tiles.yml** … 牌の「組」を並べます。既定は鉱石・羊毛・彩釉・特別（1種類4枚）と、季節・花（`any-pair: true`＝組の中ならどれとでもペア・1種類1枚）で合計144枚。ブロックは「完全な立方体」「重力で落ちない」「時間で見た目が変わらない」ものを選んでください。盤の形が144枚より少ないときは、4枚1組の単位でランダムに減らします。
- **layouts.yml** … 段ごとに文字で形を描きます（`#`＝牌、`.`＝なし）。1段目が壁にいちばん近い段です。牌の数は **4の倍数** かつ tiles.yml の合計以下にしてください（だめな形は起動時に無効になります）。既定は small（小さな山・72枚）・castle（お城・108枚）・mountain（大きな山・144枚）。
- どちらも、同梱の既定の組・形が増えたときだけ自動で追加され、運営が変えた中身は書き換えません。変更後は `/paircrush reload`。

## 管理コマンド

| コマンド | 説明 |
|---|---|
| `/paircrush wand` | 管理ツールを受け取る |
| `/paircrush menu` | 管理メニューを開く |
| `/paircrush setlobby` | ロビーを立ち位置に設定 |
| `/paircrush setstartspawn` | 初期スポーン（MiniGameMenu の共通設定が未設定のときだけ使う） |
| `/paircrush setsign <join\|leave\|start <識別子>\|rank <種類>\|delete>` | 看板の登録／解除 |
| `/paircrush setboard <盤ID>` | 盤を作る・基準点を設定（見ている壁のブロック） |
| `/paircrush setboardtp <盤ID>` | 盤のTP先を立ち位置に設定 |
| `/paircrush setboardsize <盤ID> <横> <高さ> <段>` | 盤の大きさを変更 |
| `/paircrush delboard <盤ID>` | 盤を削除 |
| `/paircrush clearboard <盤ID>` | 盤の牌ブロックを片付ける |
| `/paircrush test <盤の形> [シード]` | 試し遊び（記録なし） |
| `/paircrush dailyreset <プレイヤー>` | そのプレイヤーの今日の一局をやり直せるようにする |
| `/paircrush stop [盤ID]` | 強制停止（使用中の盤が1つなら省略可。複数あるときは盤IDが必要） |
| `/paircrush reload` | 設定ファイルを読み直す |
| `/paircrush lobbyfix <プレイヤー> [force]` | ロビー前の持ち物の手動復旧 |
| `/paircrush ranking reset <プレイヤー\|all>` | 共通ランキングを消す |

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/paircrush join` / `leave` | 参加／抜ける |
| `/paircrush solo` | ソロ（盤の形を選ぶ画面） |
| `/paircrush start <solo\|daily\|versus-<盤の形>>` | 開始看板と同じ（開始看板が1種類だけなら識別子は省略可） |
| `/paircrush daily` | 今日の一局の情報 |
| `/paircrush stats` | 自分の記録 |
| `/paircrush ranking` | ランキング画面 |
| `/paircrush top <種類>` | ランキングをチャットに表示 |
| `/paircrush status` | 設定状況 |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `paircrush.admin` | OP | 看板・地点・盤の設定、管理ツール・管理メニュー、試し遊び、今日の一局のやり直し、リロード、強制停止、持ち物復旧 |

## トラブルシューティング

??? failure "「盤が空くまでお待ちください」と出る"
    空いている盤が無いか、選んだ盤の形が収まる大きさの盤がありません。盤を増やすか、`/paircrush setboardsize` で大きさを見直してください。

??? failure "対戦が始まらない"
    対戦は、その盤の形が収まる **空き盤が2つ以上** と、参加者2人以上が必要です。

??? failure "牌ブロックが残ってしまった"
    `/paircrush clearboard <盤ID>` で片付けられます。サーバーが落ちたときは、次の起動時に自動で片付けます。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
