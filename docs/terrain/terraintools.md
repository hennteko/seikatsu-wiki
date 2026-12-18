<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの設定情報です。使い方は <a href="terraintools-player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# 整地ツール ― OP・運営ガイド { .page-op }

<span class="badge done">公開中 / 統合プラグイン</span>

岩盤の置き換え・整地アシスト・水中洞窟の埋め立て・`/spawn`・モブボールを1つにまとめたプラグイン（TerrainTools）です。5つの機能は **モジュール** に分かれていて、別々に ON/OFF できます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | TerrainTools（1.4.1） |
| メインコマンド | `/terraintools`（エイリアス `/tt`・`/整地ツール`） |
| 機能のコマンド | `/br`（岩盤）・`/sa`（整地。`/整地`）・`/ce`（洞窟）・`/spawn`（全員）・`/mobball`（モブボール。`/mb`・`/モブボール`） |
| 前提プラグイン | なし |
| 設定ファイル | `plugins/TerrainTools/config.yml`・`messages.yml`・`modules/*.yml` |
| 管理権限 | `terraintools.admin`（既定 OP） |

| モジュール | 内容 | 設定 |
|---|---|---|
| 岩盤（`bedrock`） | 最下層以外の岩盤を深層岩に置き換える | `modules/bedrock.yml` |
| 整地（`seiti`） | 範囲消去の杖・範囲採掘ツルハシ・連鎖破壊・ゴミ箱・スポナー回収・流体凝固 | `modules/seiti.yml` |
| 洞窟（`cave`） | 水中洞窟を探して埋める・チャンク単位で埋める | `modules/cave.yml` |
| スポーン（`spawn`） | `/spawn`・個人ワープ地点 | `modules/spawn.yml` |
| モブボール（`mobball`） | 捕獲ボール・スポーンブロック連携 | `modules/mobball.yml` |

!!! info "モブボール（MobBall）は 1.3.0 で統合しました"
    前は別のプラグイン（MobBall）でした。配布済みの捕獲ボールはそのまま使えます。設定は、最初の起動で `plugins/MobBall/modules/capture.yml` から `modules/mobball.yml` に自動で引き継ぎます（元のファイルは残します）。
    MobBall の jar は外してください。残っている間は二重に反応しないよう、モブボールは旧プラグインに任せます（スポーンブロック連携は使えません）。

設定ファイルは、プラグインの更新時に足りない項目だけが自動で追加されます（書き換えた値はそのまま。更新前は `.bak` に保存）。

## 管理ツール（OP専用）

`/tt wand` で管理ツール（ブレイズロッド）を受け取り、右クリック（統合版はタップ）で管理メニューを開きます。`/tt menu` でも開けます。ミニゲームの参加中は受け取れません。捨てると消えるので、`/tt wand` で取り直してください。

- **岩盤／整地／洞窟／モブボール／スポーン・全体** の5つのタブで、操作と設定値の変更ができます（すぐに保存）。
- 整地タブでは、機能の ON/OFF、道具の配布、連鎖破壊で壊せるブロックの編集ができます。
- モブボールタブでは、捕獲ボールの受け取りと、スポーンブロック連携・捕獲成功率などの設定ができます。
- 最下段：リロード・強制停止（5秒以内に2回押し）・閉じる。
- 設定状況と、モジュール自体の ON/OFF は「スポーン・全体」タブにあります。モジュールの ON/OFF は、**サーバーの再起動後** に反映されます。

## コマンド

### 全体（`/tt`）

| コマンド | 内容 |
|---|---|
| `/tt wand` | 管理ツールを受け取る |
| `/tt menu` | 管理メニューを開く |
| `/tt status` | 設定状況をチャットに表示 |
| `/tt reload` | 設定ファイルをすべて読み直す |
| `/tt stop` | 動いている処理（岩盤の置き換え・洞窟の埋め立て・範囲消去）を止める |
| `/tt version` | バージョンを表示（全員可） |

### 岩盤（`/br`）

| コマンド | 内容 |
|---|---|
| `/br chunk` | 今いるチャンクを処理 |
| `/br radius <半径>` | 半径（チャンク）を指定して処理（1〜20） |
| `/br cancel` | 処理を中止 |
| `/br progress` | 進み具合を表示 |

### 整地（`/sa`）

| コマンド | 内容 |
|---|---|
| `/sa wand [プレイヤー]` | 範囲消去の杖を渡す |
| `/sa pickaxe [プレイヤー]` | 範囲採掘ツルハシを渡す |
| `/sa megapickaxe [プレイヤー]` | メガツルハシを渡す（イベント報酬） |
| `/sa clean` | 自分が選んだ範囲を消去（杖のメニューと同じ） |
| `/sa trash` | 自分のゴミ箱設定を開く |
| `/sa settings` | 自分の連鎖破壊の設定を開く |
| `/sa veintarget <add\|remove\|list> [pickaxe\|axe\|shovel\|hoe] [名前]` | 連鎖破壊の候補を追加・削除・一覧（名前を省くと手に持ったブロック） |
| `/sa reload` | `seiti.yml` を読み直す |

### 洞窟（`/ce`）

| コマンド | 内容 |
|---|---|
| `/ce scan [半径]` | 水中洞窟を探す |
| `/ce list` ／ `/ce info <番号>` | 見つけた洞窟の一覧／詳細 |
| `/ce fill <番号> [素材]` | 洞窟を埋める |
| `/ce auto [半径] [素材]` | 探して全部埋める |
| `/ce chunkfill [半径] [素材]` | チャンク単位で、足元より下の水・溶岩・空気を全部埋める |
| `/ce reload` | `cave.yml` を読み直す |

!!! danger "埋め立ては元に戻せません"
    `/ce chunkfill` は、地下の拠点や通路の空気も埋めます。実行する前に場所を確かめてください。

### スポーン（`/spawn`・全員）

使い方は [プレイヤー向けページ](terraintools-player.md) を見てください。

### モブボール（`/mb`）

| コマンド | 内容 |
|---|---|
| `/mb help` | 使い方を表示（全員） |
| `/mb give [プレイヤー] [個数]` | 空の捕獲ボールを渡す（1〜64個） |
| `/mb reload` | `mobball.yml` を読み直す |

空のスポーンブロックは、次のコマンドで出せます（バニラのコマンド）。

```
/give @s minecraft:spawner
```

## 主な設定

### `config.yml`

| キー | 既定 | 内容 |
|---|---|---|
| `modules.<bedrock\|seiti\|cave\|mobball\|spawn>.enabled` | `true` | モジュールを使う（再起動後に反映） |

### `modules/seiti.yml`

| キー | 既定 | 内容 |
|---|---|---|
| `check-protection` | `true` | 保護プラグインの判定を1ブロックずつ確認し、保護された場所は残す |
| `pickup.drop-at-feet` | `true` | 壊したもののドロップを足元に集める |
| `wand.blocks-per-diamond` | 64 | ダイヤ1個で消せるブロック数（0で無料） |
| `wand.max-blocks` ／ `wand.max-length` | 32768 ／ 64 | 1回に消せる数 ／ 1辺の長さの上限 |
| `wand.keep-containers` ／ `wand.protected-blocks` | `true` ／ 岩盤・看板・スポナーなど | 消さないブロック |
| `pickaxe.sizes` ／ `mega-pickaxe.sizes` | 1〜7 ／ 9〜21 | 切り替えられる範囲（奇数） |
| `pickaxe.durability-cost` ／ `mega-pickaxe.durability-cost` | 1 ／ 3 | 範囲採掘のたびに追加で減る耐久 |
| `trash.exp-per-item` | 1 | ゴミ1個でもらえる経験値 |
| `fluid.enabled` | `false` | 流体凝固（ブロックを壊すと周りの溶岩が黒曜石になる。全員に効く） |
| `fluid.water` | `false` | 水も丸石に変える（川や水路も固まるので注意） |
| `fluid.exp-cost` ／ `fluid.radius` | 2 ／ 2 | 1ブロックに使う経験値 ／ 効果の範囲 |
| `vein-miner.max-blocks` | 64 | 連鎖破壊で一度に壊す最大数 |
| `vein-miner.blacklist` | 岩盤 | 連鎖させないブロック。候補に **ブロック名で** 入れたもの（例: `STONE`）は、ここにあっても連鎖します（1.4.1 から。重なっていたものは更新時に自動で外します） |
| `vein-miner.connect-diagonals` | `false` | 斜めにつながったブロックも含める |
| `vein-miner.tools.<道具>.enabled` ／ `.candidates` | `true` ／ 道具ごと | 道具ごとの ON/OFF と、壊せるブロックの候補 |
| `spawner.require-silk-touch` | `true` | スポナーの回収にシルクタッチが必要 |
| `spawner.preserve-mob-type` | `true` | 湧くモブの種類を残す |

範囲消去の杖・ツルハシ・ゴミ箱・連鎖破壊・スポナー回収は、それぞれ `enabled` で止められます。

### `modules/cave.yml`

| キー | 既定 | 内容 |
|---|---|---|
| `settings.default-scan-radius` ／ `max-scan-radius` | 50 ／ 200 | 探す半径の既定 ／ 上限 |
| `settings.default-fill-material` | STONE | 埋めるブロック（`materials.allowed-fills` の中から） |
| `settings.blocks-per-tick` | 1000 | 1tick に埋める数（小さいほど軽い） |
| `settings.min-cave-volume` ／ `max-cave-volume` | 10 ／ 100000 | 洞窟とみなす大きさ |
| `chunk-fill.max-radius` | 5 | `/ce chunkfill` の半径の上限（チャンク） |
| `chunk-fill.protected-blocks` | チェスト・看板など | 埋めないブロック |

### `modules/mobball.yml`

| キー | 既定 | 内容 |
|---|---|---|
| `spawner.enabled` | `true` | 中身入りボールをスポーンブロックに使えるようにする |
| `spawner.allow-overwrite` | `false` | もうモブが入っているスポーンブロックも上書きできる |
| `spawner.allow-take-out` | `true` | 空ボールで、スポーンブロックの中身を取り出して空にできる（ダンジョンのものも含む） |
| `spawner.return-empty-ball` | `true` | 使ったあとに空ボールを返す |
| `spawner.blocked-mobs` | なし | スポーンブロックに入れられないモブ（例: `[IRON_GOLEM, VILLAGER]`） |
| `gameplay.capture-success-rate` | 1.0 | 捕獲成功率（1.0 で必ず成功） |
| `gameplay.allow-capture-while-trading` | `false` | 取引中の村人も捕獲できる |
| `gameplay.exclude-bosses` | `true` | ボスを捕獲できないようにする |
| `gameplay.cooldown.*` | 使わない | 捕獲・解放のクールダウン（秒） |
| `item.*` ／ `messages.*` | — | ボールの見た目 ／ 文言（`%name%` はモブ名） |

!!! warning "増えすぎに注意"
    鉄ゴーレムや村人も、スポーンブロックから湧かせられます。鉄やエメラルドが増えすぎるときは、`spawner.blocked-mobs` に足してください。

### `modules/bedrock.yml`・`modules/spawn.yml`

| キー | 既定 | 内容 |
|---|---|---|
| `max-radius` ／ `default-radius`（bedrock） | 20 ／ 3 | `/br radius` の上限 ／ メニューのボタンの半径 |
| `max-points`（spawn） | 5 | 1人が登録できるワープ地点の数 |
| `world-redirects`（spawn） | `mmo: c1` など | そのワールドで `/spawn` を打ったときに、別のワールドのスポーンへ送る |

## 権限

`/tt`・`/br`・`/sa`・`/ce`・管理ツールは `terraintools.admin`（既定 OP）で使えます。旧プラグインの権限（`bedrockreplacer.use`・`seitiassist.…`・`caveeraser.use`）を持っている人も、今までどおり該当のコマンドを使えます。

次の権限は既定で全員にあります。外すと、その機能だけ使えなくなります。

| 権限 | 機能 |
|---|---|
| `terraintools.spawn.use` | `/spawn` |
| `terraintools.seiti.veinminer` | 連鎖破壊 |
| `terraintools.seiti.settings` | `[整地設定]` 看板 |
| `terraintools.seiti.trash` | `[ゴミ箱]` 看板・スマートゴミ箱 |
| `terraintools.seiti.spawner` | スポナーの回収 |
| `terraintools.seiti.wand` | 範囲消去の杖 |
| `terraintools.seiti.pickaxe` | 範囲採掘ツルハシ・メガツルハシ |
| `terraintools.seiti.fluid` | 流体凝固 |
| `mobball.capture` ／ `mobball.release` | 捕獲ボールの捕獲 ／ 解放 |
| `mobball.spawner` | 捕獲ボールをスポーンブロックに使う（入れる・取り出す） |

`/mb give`・`/mb reload` は `terraintools.admin` のほか、旧 MobBall の権限（`mobball.give`・`mobball.admin`。既定 OP）でも使えます。

## データの場所

| データ | ファイル |
|---|---|
| 個人ワープ地点 | `plugins/TerrainTools/data/spawn-points.yml` |
| ゴミ箱の登録 | `plugins/TerrainTools/modules/seiti/trash_data.yml` |

## 困ったとき

??? question "連鎖破壊が動かない"
    しゃがんでいるか、道具とブロックが合っているか、`[整地設定]` 看板で自分の設定が OFF になっていないかを確かめてください。管理メニューで候補を ON にしても、プレイヤーが自分で OFF にしていれば、その人は連鎖しません。ミニゲームの参加中・クリエイティブでは動きません。

??? question "`/tt reload` をしてもモジュールの ON/OFF が変わらない"
    モジュールの ON/OFF は、サーバーの再起動後に反映されます。

??? question "スポーンブロックに「変えられません」と出る"
    保護プラグインが、その場所でブロックを壊すことを止めています。壊せる人だけが使えます。

??? question "ツルハシの名前を変えたのに、配ったものに反映されない"
    名前は渡したときに付きます。`/sa pickaxe` などで配り直してください。

[👤 プレイヤー向けページへ](terraintools-player.md){ .md-button }
