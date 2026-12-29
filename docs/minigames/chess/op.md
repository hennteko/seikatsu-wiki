<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# マイクラチェス（Chess） ― OP・運営ガイド { .page-op #chess-op }

マイクラチェスの盤（会場）・看板・管理ツール・設定・管理コマンドをまとめます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | Chess |
| メインコマンド | `/chess`（エイリアス `/チェス`・`/マイクラチェス`） |
| 前提プラグイン | MiniGameMenu |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版対応） |
| 設定ファイル | `plugins/Chess/config.yml`（設定・地点・看板）・`pieces.yml`（駒のモブと大きさ） |
| 記録ファイル | `ranking.yml`（ランキング）・`records.yml`（CPU戦の段階と成績） |
| 権限ノード | `chess.admin`（既定OP） |

!!! info "設定ファイルの自動更新"
    プラグインを更新すると、起動時に `config.yml`・`pieces.yml` の **新しい項目だけ** が追加されます（設定済みの値は上書きせず、更新前は `.bak` に保存）。

## 始める前の準備

**1会場に 30×40 ブロック・高さ15以上** の空きが必要です。盤は 24×24 で、南側が白、北側が黒です。

1. ロビーに立って、ロビーを設定する
2. 盤を置きたい床の **真ん中に立って**、盤の位置を設定する（黄色の枠が10秒出る）
3. 盤の床と席を作る（白・黒・観戦の席が、盤の外の高さ10に自動でできる）
4. 看板を設置する
5. `/chess status` で確認する

```text title="管理ツールを受け取る（下の操作は、全部メニューからもできます）"
/chess wand
```

```text title="ロビー（その場に立って実行）"
/chess setlobby
```

```text title="盤の位置（盤の真ん中に立って実行）"
/chess setboard
```

```text title="盤の床と席を作る"
/chess buildboard
```

```text title="参加看板（看板を見ながら実行。以下同じ）"
/chess setsign join
```

```text title="離脱看板"
/chess setsign leave
```

```text title="開始看板（対人戦）"
/chess setsign start classic
```

```text title="開始看板（トーナメント）"
/chess setsign start tournament
```

```text title="ルールを選ぶ看板"
/chess setsign mode
```

```text title="盤の大きさを選ぶ看板"
/chess setsign map
```

```text title="ソロ看板（CPU戦）"
/chess setsign solo
```

```text title="観戦看板"
/chess setsign look
```

```text title="ランキング看板"
/chess setsign ranking
```

```text title="看板の登録を解除"
/chess setsign delete
```

!!! warning "盤を置くワールドの難易度"
    難易度が **ピースフル** だと、モンスターの駒を出せないため開始できません。イージー以上にしてください。

### 会場を増やす

別の場所の真ん中に立って、番号を付けて実行します（3つ目は `3`）。番号の小さい順に、空いている会場が使われます。

```text title="会場2の盤の位置"
/chess setboard 2
```

```text title="会場2の床と席"
/chess buildboard 2
```

### 席の位置を変える

自動の席が合わないときだけ、立ちたい場所で実行します（向きも保存）。種類は `white`・`black`・`look`（観戦）です。低い位置にすると、奥の駒が手前の駒に隠れて選べなくなります。

```text title="例：会場1の白の席"
/chess setspawn white 1
```

## 管理ツール（OP専用）

`/chess wand` で管理ツール（ブレイズロッド）を受け取り、右クリック（統合版はタップ）で管理メニューを開きます。`/chess menu` でも開けます。管理ツールには管理メニューを開く以外の操作はありません。

- マルチ設定：ロビー・会場1〜（盤の中心・床と席を作る・削除）・看板・席（白・黒・観戦）・盤の枠の表示
- 設定値：config.yml の全項目（＋/−・ON/OFF・文字など。即保存）
- 看板：看板を見ながら（5ブロック以内）ボタンを押すと登録、ハサミで登録解除
- 最下段：MiniGameMenu へ・設定状況・リロード・強制停止（5秒以内に2回押し）
- 管理ツールを持っている間、設定中の会場の範囲が粒子で表示されます
- 初期スポーン・ロビーの持ち物・統合版・名札の設定は MiniGameMenu の管理メニュー（/mgmenu admin）の共通設定で変えます
- ロビーで待機している間も受け取れます。試合中・観戦中・ソロ中は受け取れません
- 試合が始まると回収されます。ロビー待機中に受け取った場合は、ロビーから抜けたときに自動で手元に戻ります
- 捨てると消えるので再度 /chess wand で取得してください

## 管理コマンド

| コマンド | 説明 |
|---|---|
| `/chess stop [会場]` | 強制停止（勝ち負けなし。在籍者はロビーへ）。番号なしで全部とトーナメント |
| `/chess reload` | 設定ファイルの読み直し |
| `/chess lobbyfix <プレイヤー> [force]` | 持ち物の手動復元（`force` は最終手段） |
| `/chess ranking reset <プレイヤー\|all>` | ランキングの記録を消す |

## config.yml の設定

| キー | 既定値 | 説明 |
|---|---|---|
| `countdown-seconds` / `result-seconds` | 5 / 8 | 開始前のカウントダウン・終了後に盤を残す秒数 |
| `restart-notice` | true | 16時30分以降に始めたとき、17時の再起動を知らせる |
| `default-mode` / `default-board` | easy / 8 | 最初に選ばれているルールと盤 |
| `winner-stays` | false | 対人戦の勝ち残り |
| `clock.board-8` / `board-6` | 10分＋5秒 / 5分＋3秒 | 持ち時間と、1手ごとに増える秒数 |
| `clock.tournament` / `replay` | 5分＋3秒 / 3分＋2秒 | トーナメントと、引き分け後のもう1局 |
| `clock.move-limit-seconds` | 120 | 1手の上限（放置よけ） |
| `board.floor-light` / `floor-dark` | 白 / 灰色のコンクリート | 床の色（変えたら `/chess buildboard`） |
| `board.click-range` | 48 | 盤を押せる距離 |
| `board.allow-flight` | true | 対局中の2人が飛べる |
| `board.piece-names` | king | 駒の名前（king・all・none） |
| `board.colors.*` | — | マスの色 |
| `skill.unlock-move` | 5 | 必殺技を使えるようになる手数 |
| `tournament.min-players` / `board` | 3 / 6 | 最低人数・盤の大きさ |
| `cpu.max-think-ms` | 3000 | CPUの1手の思考時間の上限 |
| `cpu.max-threads` | 2 | 同時に考えるCPUの数（変えたら再起動） |
| `cpu.idle-minutes` | 5 | 操作がないとき終わるまでの時間 |
| `ranking-min-plies` | 10 | これより短い対人戦は勝利数に数えない |

### pieces.yml（駒のモブ）

駒ごとに、モブの種類（`mob`）と大きさ（`scale`）を変えられます。直したら `/chess reload`、次の対局から変わります。1マスは3ブロックなので、大きくしすぎると、となりの駒と重なります。

## しくみの補足

- 駒は自分では動かないモブです。無敵で、取引・騎乗・捕獲はできません。取られた駒は「死亡」ではなく消えるので、ドロップや討伐数は出ません。
- 駒はワールドに保存されません。サーバーが急に止まっても、次の起動で残りません。
- マスの色は見た目だけで、ワールドのブロックは変えません。
- CPUの計算は、サーバーの本体とは別に動きます。

## 統合版について

- 冠の表示は Java版だけです。キングは名前と金色の床で見分けます。
- 統合版ではモブを光らせる表示が出ないため、案内はすべて床の色と文字で出しています。

## トラブルシューティング

??? failure "対局を始められない"
    `/chess status` で盤が設定済みか確かめてください。対人戦は2人、トーナメントは3人以上が、ロビーで待っている必要があります。

??? failure "駒が埋まる・見えない"
    盤の上（高さ4まで）にブロックがあると駒が埋まります。`/chess buildboard` を実行すると、じゃまなブロックの数が出ます。

??? failure "ロビーに入る前の持ち物が戻らない"
    本人がオンラインで、参加していないときに `/chess lobbyfix <プレイヤー>` を実行します。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
