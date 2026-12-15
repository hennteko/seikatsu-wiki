<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# RogueDepths ― OP・運営ガイド { .page-op #roguedepths-op }

RogueDepths の導入・ロビー設定・看板・専用ワールド・config・権限・管理コマンドをまとめます。ソロ専用・ターン制のダンジョン探索ゲームで、プレイヤー1人に1つの **区画** を割り当て、ダンジョン専用ワールドに階を自動で作ります。地点・看板はコマンドで登録すると即 config に自動保存されます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | RogueDepths |
| バージョン | `${project.version}`（ビルド時に決定） |
| メインコマンド | `/roguedepths`（別名 `/rd`・`/ローグデプス`） |
| api-version | 26.1.2 |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版・Geyserカメラ機能） |
| 設定ファイル | `plugins/RogueDepths/config.yml` ほか（下表） |
| 権限ノード | `roguedepths.admin`（既定OP） |

## 導入手順

1. ビルドした `RogueDepths` の jar をサーバーの `plugins/` フォルダに配置してサーバーを起動します（`config.yml` ほかが自動生成されます）。
2. ダンジョン専用ワールド（既定 `roguedepths_world`、何もない空のワールド）は、起動時に無ければ自動で作られます。
3. ロビー・初期スポーンを設定し、参加・離脱・冒険に出る看板を登録します。
4. 倉庫・図鑑・ランキング・牧場・鍛冶屋・買い物・金庫・灯台の看板を必要に応じて登録します。
5. `/rd status` で設定状況を確認します。

!!! note "区画について"
    区画は x 方向に `slots.spacing`（既定 256）ブロックおきに並びます（区画0 が x=0、区画1 が x=256 …）。床は y=`world.base-y`（既定 64）です。区画の数（`slots.count`、既定 8）が同時に遊べる人数です。`slots.count`・`slots.spacing`・`world.name`・`world.base-y`・`floor.width`・`floor.height` の変更は **再起動後に反映** されます。

## セットアップ手順（コマンド）

地点は **実行した位置** を使い、看板系は看板を **見ながら**（5ブロック以内）実行します。すべて `roguedepths.admin` 権限が必要です。

```text title="ロビー地点（その場に立って実行）"
/rd setlobby
```

```text title="初期スポーン（ロビーを出たときの戻り先／その場に立って実行）"
/rd setstartspawn
```

```text title="参加看板を登録（看板を見て実行）"
/rd setsign join
```

```text title="離脱看板を登録（看板を見て実行）"
/rd setsign leave
```

```text title="冒険に出る（ダンジョン選択）看板を登録（看板を見て実行）"
/rd setsign select
```

```text title="倉庫看板を登録（看板を見て実行）"
/rd setsign storage
```

```text title="図鑑・記録看板を登録（看板を見て実行）"
/rd setsign record
```

```text title="ランキング看板を登録（看板を見て実行）"
/rd setsign ranking
```

```text title="牧場看板を登録（看板を見て実行）"
/rd setsign ranch
```

```text title="鍛冶屋看板を登録（看板を見て実行）"
/rd setsign smith
```

```text title="買い物看板を登録（看板を見て実行）"
/rd setsign shop
```

```text title="金庫看板を登録（看板を見て実行）"
/rd setsign bank
```

```text title="灯台看板（物語の目的）を登録（看板を見て実行）"
/rd setsign lighthouse
```

```text title="視線先の看板の登録を解除"
/rd setsign delete
```

```text title="設定状況を確認"
/rd status
```

## 設定ツール・設定メニュー（コマンドを打たない設定）

`/rd wand` で管理ツール（ブレイズロッド）を受け取り、右クリック（統合版はタップ/長押し）で管理メニューを開きます。`/rd menu` でも開けます。

```text title="管理ツール（ブレイズロッド）を受け取る"
/rd wand
```

```text title="管理メニュー（GUI）を開く"
/rd menu
```

- **数値** … 区画の数・道具袋の容量・敵の演出時間・1マス進む間隔を ＋/− で変更（即保存。区画の数は再起動後に反映）。
- **地点** … ボタンで立ち位置にロビー／初期スポーンを設定。
- **看板** … 看板を見ながら（5ブロック以内）押すと各看板を登録、ハサミで登録解除。
- **運用** … 設定状況・リロード・強制停止・ランキングのリセット（強制停止とリセットは5秒以内に2回押し）。
- ロビー待機中は受け取れます（冒険中は不可）。冒険に出ると回収され、ロビー待機中に受け取った場合はロビーから抜けたときに手元へ戻ります。捨てると消えるので再度 `/rd wand`。統合版はチェストGUIで操作し、数値は ＋/− の別ボタンです。

## 看板

| 看板 | 登録 | 押したとき |
|---|---|---|
| 参加 | `setsign join` | ロビーに入る（持ち物を預かる） |
| 離脱 | `setsign leave` | ロビーを出る（持ち物を返す・初期地点へ） |
| 冒険に出る | `setsign select` | ダンジョン選択画面。中断データがあれば「続きから」「捨てる」 |
| 図鑑・記録 | `setsign record` | 自分の記録・アイテム図鑑・モンスター図鑑 |
| ランキング | `setsign ranking` | ダンジョンを選んで上位10人（日替わりは今日の分） |
| 倉庫 | `setsign storage` | 自分の倉庫（捨てる・倉庫を広げる）。冒険中は不可 |
| 牧場 | `setsign ranch` | 仲間の一覧・連れて行く・名前・配合・逃がす。冒険中は不可 |
| 鍛冶屋 | `setsign smith` | 倉庫の武器・盾の強化（＋3まで）と合成。冒険中は不可 |
| 買い物 | `setsign shop` | `shop.yml` の `lobby-items` を買う・倉庫の物を売る。冒険中は不可 |
| 金庫 | `setsign bank` | 所持金を預ける・引き出す。冒険中は不可 |
| 灯台 | `setsign lighthouse` | 物語の今の目的・灯台の明るさ（クリアした章の数） |

- 倉庫・図鑑・ランキング・牧場・鍛冶屋・買い物・金庫は、`story.yml` の `facilities` で決めた章をクリアするまで閉まっています。
- 看板の文字はプラグインが書き込みます（参加看板は冒険中・待機の人数を表示）。登録した看板は OP 以外は壊せません。

## 冒険の終わり方と扱い

| 起きたこと | 冒険中 | ロビー待機中・待機列 |
|---|---|---|
| クリア・倒れた・あきらめた | 結果を5秒表示 → ロビーへ（在籍維持）。記録・ランキングに残す | — |
| 脱出の巻物 | 結果を5秒表示 → ロビーへ。到達階を記録（クリアにはしない） | — |
| `/rd suspend`・道具袋の「中断」 | 中断セーブ → ロビーへ（在籍維持） | — |
| 切断 | **自動で中断セーブ** → 在籍解除・持ち物を返す。再ログインで初期地点へ | 在籍解除・持ち物を返す |
| `/rd leave` | あきらめた扱い → 在籍解除・持ち物を返す → 初期地点へ | 同左 |
| `/rd stop` | **中断セーブ** → ロビーへ（在籍維持・持ち物は失わない） | 対象外 |
| プラグイン停止 | **中断セーブ** → 区画を片付け → 初期地点へ → 名前表示を外す → 持ち物を返す | 同左 |

- 中断データは1人1つ（`data/suspend/<UUID>.yml`）。再開すると消えます。
- 結果のサーバー全体通知は、クリア（`broadcast.clear`）とランキング1位更新（`broadcast.record`、`broadcast.record-min-floor` 階より深く行ったときかクリア時）だけです。ソロのため観戦はありません。

## config.yml 設定項目

地点・看板のデータ（`lobby-spawn`・`default-spawn`・`signs`）は自動保存されます。手書き不要です。`config-version` は **手で変えないでください**。

### 基本・区画・ワールド

| キー | 既定値 | 説明 |
|---|---|---|
| `display-name` | `&5【ROGUE DEPTHS】` | 参加中の名前表示 |
| `world.name` | roguedepths_world | ダンジョン専用ワールド名（再起動後に反映） |
| `world.base-y` | 64 | 階を作る高さ（床のY座標・再起動後に反映） |
| `slots.count` | 8 | 区画の数＝同時に遊べる人数（再起動後に反映） |
| `slots.spacing` | 256 | 区画どうしの間隔（ブロック・200以上・再起動後に反映） |

### ゲームの数値（`game`）

| キー | 既定値 | 説明 |
|---|---|---|
| `game.bag-capacity` | 24 | 道具袋に入る数（9〜27） |
| `game.enemy-anim-ticks` | 3 | 敵の行動の演出時間（tick。この間は次の行動不可） |
| `game.attack-lunge` | 0.45 | 殴るときに相手の方へ踏み込む距離（0〜0.9） |
| `game.attack-windup` | 0.25 | 殴る前に身を引く距離（0〜0.5） |
| `game.sneak-wait-ticks` | 6 | スニーク押し続けの足踏みの間隔（tick） |
| `game.result-seconds` | 5 | 結果表示からロビーへ戻すまで（秒） |
| `game.start-hp` / `start-strength` / `start-satiety` | 15 / 8 / 100 | 初期 HP・ちから・満腹度 |
| `game.hunger-turns` | 10 | 満腹度が1減るターン数 |
| `game.hunger-warnings` | `[50,30,20,10,5]` | 満腹度の警告を出す割合（%） |
| `game.hunger-title-below` | 20 | この割合以下の警告は画面中央にも出す |
| `game.regen-base-turns` | 12 | HP が1回復するターン数の基準 |
| `game.hit-chance-player` | 0.95 | 命中率 |
| `game.hp-per-level` | 3 | レベルアップで増える最大HP |
| `game.throw-range` | 10 | 投げる・杖の魔法弾が届くマス数 |
| `game.trap-find-chance` | 0.125 | 足踏みで隣の罠を見つける確率 |
| `game.revealed-trap-chance` | 0.5 | 見えている罠をもう一度踏んだときに作動する確率 |
| `game.enemy-throw-turns` | 10 | 状態異常のターン数 |
| `game.exp-table` | `[10,30,…]` | 各レベルに必要な累計経験値 |

### 階（`floor`）・視点（`view`）・ダッシュ（`dash`）

| キー | 既定値 | 説明 |
|---|---|---|
| `floor.width` / `height` | 56 / 32 | 1階の大きさ（マス・再起動後に反映） |
| `floor.items-min/max` | 3 / 8 | 1階のアイテム数 |
| `floor.enemies-min/max` | 3 / 6 | 1階の敵の数 |
| `floor.traps-min/max` | 2 / 6 | 1階の罠の数（見えない） |
| `floor.sleep-chance` | 0.25 | 敵が寝た状態で出る確率 |
| `floor.respawn-turns` | 30 | 何ターンごとに1体湧くか（0=湧かない） |
| `floor.respawn-max-enemies` | 10 | 階の敵がこの数以上なら湧かない |
| `view.camera-height` | 12 | カメラの高さ（床からのブロック数・6〜30） |
| `view.map-hand` | right | 地図を持つ手（right=右手／left=左手） |
| `view.step-ticks` | 4 | 押し続けたときに1マス進む間隔（tick・2〜20） |
| `dash.step-ticks` | 2 | ダッシュで1マス進む間隔（tick） |
| `dash.pickup` | false | ダッシュ中にアイテムに乗ったとき拾うか |

### 倉庫（`storage`）・仲間（`companion`）・鍛冶屋（`smith`）

| キー | 既定値 | 説明 |
|---|---|---|
| `storage.capacity` | 45 | 倉庫に入る最初の数（1〜45） |
| `storage.expand-slots` | 9 | 倉庫を1回で広げる数 |
| `storage.expand-max` | 10 | 広げられる回数 |
| `storage.expand-cost` | `[1000,2000,…]` | 広げる費用（1回目・2回目…） |
| `companion.max-party` | 2 | 冒険に連れて行ける仲間の数 |
| `companion.ranch-capacity` | 30 | 牧場に預けられる数 |
| `companion.level-cap` / `level-cap-per-generation` | 30 / 5 | レベル上限と1世代ごとの増分 |
| `companion.hp/attack/defense-per-level` | 3 / 1 / 1 | 1レベルで増える能力値 |
| `companion.inherit-rate` | 0.25 | 配合で受け継ぐ割合 |
| `companion.regen-turns` | 8 | 仲間の HP が1回復するターン数 |
| `companion.kill-exp-to-player` | 0.5 | 仲間が倒したとき主人公も受け取る経験値の割合 |
| `companion.breed-cost-base` / `breed-cost-per-ability` | 300 / 400 | 配合の費用（基本＋能力1つにつき） |
| `smith.max-seal-slots` | 7 | 印の枠の上限（最初3つ・合成で1つ増える） |
| `smith.synth-cost-base/per-plus/per-seal` | 200 / 100 / 150 | 合成の費用 |
| `smith.upgrade-max` | 3 | 鍛冶屋で強化できる＋値の上限 |
| `smith.upgrade-cost` | `[300,600,1000]` | 強化の費用 |

### 全体通知（`broadcast`）・ランキング（`ranking`）

| キー | 既定値 | 説明 |
|---|---|---|
| `broadcast.clear` | true | クリア時にサーバー全体へ流す |
| `broadcast.record` | true | ランキング1位更新時に流す |
| `broadcast.record-min-floor` | 5 | 1位更新を流す最小到達階（クリア時は無関係に流す） |
| `ranking.daily-keep-days` | 7 | 日替わりランキングを残す日数 |

## 管理コマンド（OP専用）

| コマンド | 内容 |
|---|---|
| `/rd wand` | 管理ツールを受け取る |
| `/rd menu` | 管理メニューを開く |
| `/rd setlobby` | ロビー地点を立ち位置に設定 |
| `/rd setstartspawn` | 初期スポーンを立ち位置に設定 |
| `/rd setsign <種類>` | 看板を登録（`join`/`leave`/`select`/`storage`/`record`/`ranking`/`ranch`/`smith`/`shop`/`bank`/`lighthouse`/`delete`） |
| `/rd setworld <ワールド名>` | 専用ワールドを変える（再起動後に反映） |
| `/rd stop [プレイヤー\|all]` | 冒険を強制停止してロビーへ（在籍維持・持ち物は失わない。冒険中が1人なら省略可） |
| `/rd reload` | 設定ファイルの再読み込み |
| `/rd lobbyfix <プレイヤー> [force]` | 預かった持ち物の手動復元（force は退避データ破棄・最終手段） |
| `/rd unlock <プレイヤー> <ダンジョン>` | ダンジョンを解放（オフラインも可） |
| `/rd resetranking <ダンジョン>` | ランキングを消す（元に戻せません） |
| `/rd story <プレイヤー> [set <章ID\|数>\|reset]` | 物語の進み具合を見る・変える・最初からにする |

## プレイヤー用コマンド

| コマンド | 内容 |
|---|---|
| `/rd join` / `/rd leave` | ロビーに入る／出る |
| `/rd start [ダンジョン]` | 冒険に出る（省略すると選択画面・プレイヤーのみ） |
| `/rd suspend` / `/rd giveup` | 中断する／あきらめる |
| `/rd top [ダンジョン]` | ランキング |
| `/rd record` / `/rd status` | 冒険の記録・図鑑／設定状況 |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `roguedepths.admin` | OP | セットアップ・看板設置・管理ツール・管理メニュー・`setworld`・`stop`・`reload`・`lobbyfix`・`unlock`・`resetranking`・`story` など管理系すべて |

!!! info "権限不要で全員が使えるコマンド"
    `/rd join`・`/rd leave`・`/rd start`・`/rd status`・`/rd suspend`・`/rd giveup`・`/rd top`・`/rd record` は権限チェックがなく、全プレイヤーが使えます（`/rd start` はプレイヤーのみ）。

## 設定ファイル

| ファイル | 内容 |
|---|---|
| `config.yml` | ワールド・区画・能力値・階・視点・倉庫・仲間・鍛冶屋などの数値、地点と看板のデータ |
| `messages.yml` | 文言 |
| `dungeons.yml` | ダンジョンとテーマの定義（`bring-in`・`daily`・`enemy-scale-per-floor`・`rules`・`bring-home`・`keep-on-death`・`fire-reading`） |
| `items.yml` | アイテムの定義 |
| `enemies.yml` | 敵の定義（特殊能力 shoot/throw/steal/explode/phase/breath・`recruit-chance`。`shopkeeper`・`guard` は店用の特別な敵） |
| `traps.yml` | 罠の定義（部屋の中だけに置く） |
| `breeding.yml` | 配合の組み合わせ表 |
| `story.yml` | 物語「灯の消えた底」：章・場面・`facilities`・`recruit-after`・`fire-reading`・`lock-other-dungeons`・`scene.*`。`enabled: false` で物語を使わない |
| `shop.yml` | 店（確率・階・商品数・売値・番人）とお金、値段、`lobby-items` |
| `data/players/<UUID>.yml` | 記録・解放済み・倉庫・図鑑・所持金と金庫・物語の進捗など |
| `data/ranking.yml` | ランキング |
| `data/suspend/<UUID>.yml` | 中断データ |
| `data/slots.yml`・`data/maps.yml` | 使用中の区画・地図番号（自動） |

- プラグインを更新すると、足りない項目だけが自動で追加されます（既存の値は変わらず、更新前のファイルは `.bak` に保存）。地点・看板などのデータ領域は補完対象外です。
- `items.yml`・`enemies.yml`・`dungeons.yml`・`traps.yml` の定義は、新しい版で増えたものだけが `config-version` 管理で自動追加されます。
- `dungeons.yml` のダンジョンID（キー）に「.」は使えません。配合でしか生まれない種類はダンジョンの `enemies` に入れないでください。

## 上からの視点・統合版について

- ダンジョンは常に真上から見下ろす固定視点・WASD で8方向に1マスずつの操作です。透明な体を真上の見えない席（ItemDisplay）に乗せて真下を向かせ、1マス進むたびに席を動かします。分身（マネキン）がマスの上に立ちます。
- Java版は視線を動かせてしまうため、真下から3度以上ずれたら毎tick 向きだけ戻します。統合版は Geyser のカメラ機能で真上に固定します（効かないときも席には乗りますが視線は固定できません）。
- 冒険中は本人だけ時刻を夜・天気を晴れにします（ワールドの時刻・天気は変えません）。ダンジョン用ワールドでは雪・氷ができないようにしています。
- 統合版では、空振り（何もない所を殴る）は届かないことがあります（敵を直接殴れば攻撃できます）。床のアイテム・店の値札は「拾えない落ちたアイテム」で表示します。Geyser はゲームサーバー（Paper）側に入れてください。

---

## 全ゲーム共通の改修

全ミニゲーム共通の改修が入り、本ゲームにも適用されています（共通クラス `MinigameCommon`）。

- **名前表示** … 参加中はチャット名・Tabリスト名・頭上の名札が「【ローグデプス】名前」になり、離脱で元に戻ります（`display-name`）。
- **参加/離脱の全体告知** … 参加時にサーバー全体へ通知します（`messages.join-broadcast` / `leave-broadcast`）。
- **同時参加は1ゲームまで** … 他ミニゲームに参加中は参加が拒否されます（`messages.already-in-other-game`）。
- **退避データのファイル保存（PlayerVault）** … ロビー入場時に退避した所持品をファイルに保存し、サーバークラッシュ後の再ログインでも復元します。異常時は OP が `/rd lobbyfix <プレイヤー> [force]` で復旧できます。
- **config の自動追記（ConfigUpdater）** … 起動時に不足項目を既定値＋コメント付きで自動追記します（既存の値は変更せず、更新時は旧ファイルを `.bak` に退避）。
- **統合版対応（BedrockSupport）** … Floodgate / Geyser-Spigot 経由の統合版プレイヤーに対応します（Geyser のカメラ機能・チェストGUI操作）。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[← RogueDepths 概要へ](index.md){ .md-button }
