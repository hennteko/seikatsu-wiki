<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# RogueWave ― OP・運営ガイド { .page-op #roguewave-op }

RogueWave の導入・アリーナ設定・看板・アリーナの複製・config・権限・管理コマンドをまとめます。ウェーブ制ローグライク・サバイバルで、複数アリーナに対応します。地点・看板・アリーナはコマンドや管理メニューで設定すると `arenas.yml` に自動保存されます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | RogueWave |
| バージョン | `${project.version}`（ビルド時に決定） |
| メインコマンド | `/roguewave`（別名 `/rw`・`/ローグウェーブ`） |
| api-version | 26.1.2 |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版対応） |
| 設定ファイル | `plugins/RogueWave/config.yml` ほか（下表） |
| 権限ノード | `roguewave.admin`（既定OP） |

## 導入手順

1. ビルドした `RogueWave` の jar を `plugins/` に配置してサーバーを起動します（設定ファイルが自動生成されます）。
2. 初期スポーン（離脱時の戻り先）とロビー地点を設定します。
3. アリーナを追加し（`/rw addarena <名前>`）、開始地点・範囲（2つの角）・敵の出現地点（4〜8か所）を設定します。
4. 参加・離脱・開始（ソロ／デイリー／週替わり／協力）・協力待機に入る／抜ける・ランキングの看板を登録します。
5. `/rw status` で「未設定」が残っていないか確認します。
6. 人が増えたら、アリーナを複製して増やします（`/rw clonearena`）。

!!! note "アリーナを作るときの注意"
    範囲は **高さも含めて** 囲むように2つの角を置いてください（床だけを囲むと、ジャンプしたときに範囲外扱いになります）。プレイヤーが範囲の外に出ると開始地点へ戻されます。推奨サイズは 30×30 前後。範囲の中ではプラグインが出した敵以外のモブは湧かず、爆発で地形は壊れません。時間（昼）と天気（晴れ）はプレイヤーごとに固定するので、ワールドの設定は変わりません。「足場が崩れる」は範囲内の上が空気の固体ブロックを実際に消し（元の状態は `data/crumble.yml` に保存）、10秒・ウェーブクリア・プレイ終了・強制停止・プラグイン停止で必ず戻します。

## セットアップ手順（コマンド）

地点は **実行した位置** を使い、看板系は看板を **見ながら**（5ブロック以内）実行します。`[アリーナ]` はアリーナが1つなら省略できます。すべて `roguewave.admin` 権限が必要です。

```text title="初期スポーン（離脱時の戻り先／その場に立って実行）"
/rw setstartspawn
```

```text title="ロビー地点（プレイ後の戻り先／その場に立って実行）"
/rw setlobby
```

```text title="アリーナを追加（名前に「.」と空白は使えない）"
/rw addarena arena1
```

```text title="アリーナの開始地点（その場に立って実行）"
/rw setspawn arena1
```

```text title="アリーナの範囲 角1（その場に立って実行）"
/rw setfield 1 arena1
```

```text title="アリーナの範囲 角2（その場に立って実行）"
/rw setfield 2 arena1
```

```text title="敵の出現地点を追加（その場に立って実行・4〜8か所）"
/rw addmobspawn arena1
```

```text title="参加看板を登録（看板を見て実行）"
/rw setsign join
```

```text title="離脱看板を登録（看板を見て実行）"
/rw setsign leave
```

```text title="ソロ開始看板を登録（看板を見て実行）"
/rw setsign start solo
```

```text title="デイリー開始看板を登録（看板を見て実行）"
/rw setsign start daily
```

```text title="週替わり開始看板を登録（看板を見て実行・2行目に今週のルール名）"
/rw setsign start weekly
```

```text title="協力開始看板を登録（看板を見て実行）"
/rw setsign start coop
```

```text title="協力待機に入る看板を登録（看板を見て実行）"
/rw setsign coopjoin
```

```text title="協力待機から抜ける看板を登録（看板を見て実行）"
/rw setsign coopleave
```

```text title="ランキング看板を登録（看板を見て実行）"
/rw setsign ranking
```

```text title="武器を選ぶ看板を登録（看板を見て実行。無くてもロビーに入ると画面が開く）"
/rw setsign job
```

```text title="視線先の看板の登録を解除"
/rw setsign delete
```

```text title="設定状況を確認"
/rw status
```

週替わりルールの指定（必要なときだけ。**来週** のルールが変わります）：

```text title="今週・来週のルールを表示"
/rw setweeklyrule
```

```text title="来週を「回復なし週」にする"
/rw setweeklyrule no-heal
```

```text title="来週を順番どおりに戻す"
/rw setweeklyrule auto
```

- 週替わりルールの id：`no-heal`（回復なし週）／`horde`（数の暴力週）／`cursed`（呪いだけ週）／`boss-rush`（ボスラッシュ週）。今週のルールは途中で変えられません（ランキングの条件が変わるため）。

## アリーナの複製

同じ形のアリーナを増やします。元のアリーナの範囲内のブロック（チェスト・看板の中身を含む）をコピーし、開始地点・範囲・敵の出現地点も同じずれで登録します。

1. 新しいアリーナを置きたい場所に立つ（足元が元の範囲の最小の角＝x・y・z が一番小さい角に当たる位置になります）。
2. `/rw clonearena <元> <新>` を実行 → 上書きするブロック数などの確認が出ます。
3. 30秒以内に `/rw clonearena <元> <新> confirm` を実行します。

- コピー先は **ほかのアリーナから100ブロック以上** 離してください（近いと実行しません）。コピー先のブロックは上書きされます。
- 大きいアリーナは少し時間がかかります（終わるまで新しいアリーナでは遊べません）。元のアリーナを建て直しても複製には反映されません。

## 設定ツール・設定メニュー（コマンドを打たない設定）

!!! info "範囲の表示"
    管理ツールを **手に持っている間**、設定中のフィールドの範囲が粒子の枠で表示されます（持っている本人にだけ見えます）。黄緑の枠＝範囲、水色の線＝目の高さの境目、黄色の小さな枠＝片方の角だけ設定済みのとき。
    表示するフィールドは、管理メニューの1段目の「フィールド」ボタンで切り替わります。表示をやめたいときは `/mgmenu admin` の共通設定で切れます（全ゲーム共通）。

`/rw wand` で管理ツール（ブレイズロッド）を受け取り、右クリック（統合版はタップ/長押し）で管理メニューを開きます。`/rw menu` でも開けます。

```text title="管理ツール（ブレイズロッド）を受け取る"
/rw wand
```

```text title="管理メニュー（GUI）を開く"
/rw menu
```

- **数値** … 開始カウントダウン・準備時間・強化選択の制限時間・クリア時の回復量／食料・同時に出せる敵の最大数・敵を出す間隔／数・ボスの間隔・詰まり判定・回復のかけら・放置判定・選び直しの回数、2ページ目で協力の最低／最大人数を ＋/− で変更（即保存）。
- **地点** … 立ち位置にロビー・初期スポーン、アリーナ管理（アリーナを選んで開始地点・範囲の角1／角2・敵の出現地点の追加／一番近い出現地点の削除）。
- **看板** … 看板を見ながら押すと各看板を登録、ハサミで登録解除。
- **運用** … ソロで開始・設定状況・リロード・強制停止（アリーナを選んで5秒以内に2回押し）・アリーナの削除（5秒以内に2回押し）。
- アリーナの追加・複製は名前の入力が必要なので、コマンドで行ってください。ロビー待機中（協力待機中を含む）は受け取れます（プレイ中・観戦中は不可）。統合版はチェストGUIで操作し、数値は ＋/− の別ボタンです。

## 看板

| 看板 | 登録 | 押したとき |
|---|---|---|
| 参加 | `setsign join` | ロビーに入る（持ち物を預かる） |
| 離脱 | `setsign leave` | ロビーを出る（持ち物を返す） |
| ソロ開始 | `setsign start solo` | ソロで開始 |
| デイリー開始 | `setsign start daily` | デイリーチャレンジで開始 |
| 週替わり開始 | `setsign start weekly` | 週替わりモードで開始（2行目に今週のルール） |
| 協力開始 | `setsign start coop` | 協力待機中のメンバーで開始 |
| 協力待機に入る | `setsign coopjoin` | 協力待機に入る |
| 協力待機から抜ける | `setsign coopleave` | 協力待機から抜ける |
| ランキング | `setsign ranking` | ランキング（種類切り替え・自分の順位） |
| やり込み | `setsign progress` | やり込みメニュー |
| 武器を選ぶ | `setsign job` | 武器を選ぶ画面 |

## config.yml 設定項目

体力・ダメージの値はすべて HP（ハート1個＝2HP）で書きます。`config-version` は手で変えないでください。地点・看板・アリーナは `arenas.yml` に保存されます（config.yml には書きません）。

### 進行（`game`）・ウェーブ（`wave`）

| キー | 既定値 | 説明 |
|---|---|---|
| `game.countdown-seconds` | 3 | 開始カウントダウン（秒） |
| `game.prepare-seconds` | 5 | 強化選択後、次のウェーブまでの準備時間（秒） |
| `game.perk-select-seconds` | 30 | 強化を選ぶ制限時間（秒。過ぎるとランダムで1つ） |
| `game.result-seconds` | 5 | 結果表示の秒数 |
| `game.rerolls` | 1 | 1回のプレイで使える選び直しの回数 |
| `game.clear-heal-percent` | 25 | ウェーブクリア時の回復量（最大HPに対する%） |
| `game.clear-food` | 2 | ウェーブクリア時に渡す食料の数 |
| `wave.budget-base` / `budget-per-wave` | 4 / 2 | 敵の予算（数）の基本（= base + ウェーブ × per-wave） |
| `wave.hp-step-waves` | 5 | 何ウェーブごとに敵のHPを上げるか |
| `wave.hp-per-step` | 0.50 | 1段ごとのHPの増え方（ウェーブ1〜5 は等倍、6〜10 は1.5倍…） |
| `wave.count-per-wave-in-step` | 0.15 | 同じ段の中で1ウェーブ進むごとに敵の数を増やす割合（次の段で元に戻る） |
| `wave.spawn-interval-seconds` / `spawn-per-interval` | 1 / 2 | 敵を出す間隔（秒）／1回に出す数 |
| `wave.max-alive` | 30 | 同時にいられる敵の最大数 |
| `wave.attack-per-wave` | 0.04 | 敵の攻撃力の増え方（1ウェーブごと） |
| `wave.boss-interval` | 5 | ボスウェーブの間隔 |
| `wave.stuck-seconds` | 20 | 敵がこの秒数近づけないと最寄りの出現地点へ移す |

### 回復のかけら（`shard`）・放置（`afk`）・ランキング（`ranking`）・協力（`coop`）

| キー | 既定値 | 説明 |
|---|---|---|
| `shard.drop-chance-percent` | 5 | 敵が回復のかけらを落とす確率（%） |
| `shard.heal` | 4 | 回復量（HP） |
| `shard.lifetime-seconds` | 15 | 消えるまでの秒数 |
| `shard.pickup-radius` | 1.5 | 拾える距離（「磁石」で加算） |
| `afk.warn-seconds` | 60 | 何もしないとこの秒数で警告 |
| `afk.end-after-warn-seconds` | 30 | 警告からこの秒数でプレイ終了（記録はする） |
| `ranking.show-count` | 10 | 表示する件数 |
| `ranking.broadcast-top` | 3 | この順位以内で自己ベスト更新時に全体通知（0で通知なし） |
| `ranking.weekly-reset-day` | MONDAY | ソロ週間ランキングのリセット曜日（日本時間 0:00） |
| `coop.min-players` / `max-players` | 2 / 16 | 協力の最低／最大人数（最大16） |
| `coop.budget-per-player` | 0.6 | 敵の予算の増え方（人数） |
| `coop.spawn-per-player` | 0.25 | 1人増えるごとに、1回に出す敵の数を増やす割合 |
| `coop.max-alive-per-player` | 3 | 1人増えるごとに、同時にいられる敵の最大数に足す数（合計120体まで） |
| `coop.boss-hp-per-extra-player` | 0.25 | 5人目から、1人増えるごとにボスのHPを増やす割合 |
| `lobby.weapon-menu-on-join` | true | ロビーに入ったとき武器を選ぶ画面を自動で開く |

!!! note "アイテムの並び（0.7.0〜）"
    `loadout.yml`・`weapons.yml` の `slot`・`skill-slot`・`perk-selector-slot` は **最初の並び** です。プレイヤーが並びを変えると、本人の並びが優先されます（`data/progress/<UUID>.yml` の `layouts`）。

!!! note "0.6.0 で変わった設定"
    `wave.hp-per-wave`（1ウェーブごとのHP）は無くなり、`wave.hp-per-step`（5ウェーブごと）に変わりました。更新時に自動で引き継ぎます（前の値 × 5）。`coop.max-players` は、前の既定値の 4 のままだったときだけ 16 に変わります。

### 環境変化（`environment`）・週替わりルール（`weekly-rule`）

| キー | 既定値 | 説明 |
|---|---|---|
| `environment.enabled` | true | 環境変化の有効化 |
| `environment.interval` | 10 | 切り替えの間隔（ウェーブ） |
| `environment.order` | night/fog/crumble | 順番（最後まで行ったら最初に戻る） |
| `environment.crumble.interval-seconds` | 4 | 床を崩す間隔（秒） |
| `environment.crumble.hole-seconds` | 10 | 穴が戻るまでの秒数 |
| `environment.crumble.max-holes` | 6 | 同時に開く穴の最大数 |
| `environment.crumble.min/max-distance` | 2 / 6 | プレイヤーから崩す床の距離 |
| `environment.crumble.safe-radius` | 2 | 開始地点・出現地点の周りで崩さない半径 |
| `weekly-rule.no-heal.enabled` | true | 回復なし週の有効化 |
| `weekly-rule.horde.budget-multiplier` / `health-multiplier` | 2.0 / 0.5 | 数の暴力週：敵の予算／HPの倍率 |
| `weekly-rule.cursed.enabled` | true | 呪いだけ週の有効化 |
| `weekly-rule.boss-rush.boss-interval` | 3 | ボスラッシュ週のボス間隔 |

- 無効にしたルールは順番から飛ばします。ルールは週の番号で決まるので再起動しても変わりません。

## 管理コマンド（OP専用）

| コマンド | 内容 |
|---|---|
| `/rw wand` / `/rw menu` | 管理ツールを受け取る／管理メニューを開く |
| `/rw setstartspawn` / `/rw setlobby` | 初期スポーン／ロビー地点を設定 |
| `/rw addarena <名前>` / `/rw delarena <名前> [confirm]` | アリーナを追加／削除 |
| `/rw arenalist` | アリーナ一覧 |
| `/rw setspawn [アリーナ]` | 開始地点を設定 |
| `/rw setfield <1\|2> [アリーナ]` | 範囲の角を設定 |
| `/rw addmobspawn [アリーナ]` / `/rw delmobspawn [アリーナ]` | 敵の出現地点を追加／最寄りを削除 |
| `/rw clonearena <元> <新> [confirm]` | アリーナを複製 |
| `/rw setsign <...>` | 看板を登録／解除（`join`/`leave`/`start solo\|daily\|weekly\|coop`/`coopjoin`/`coopleave`/`ranking`/`progress`/`job`/`delete`） |
| `/rw stop [アリーナ]` | 強制停止（記録しない。プレイヤーはロビーへ） |
| `/rw reload` | 設定ファイルを読み込み直す |
| `/rw lobbyfix <プレイヤー> [force]` | 持ち物を手動で戻す（force は最終手段） |
| `/rw resetranking <種類> [confirm]` | ランキングを種類ごとにすべて消す |
| `/rw removeranking <プレイヤー> [confirm]` | 1人分の記録を全ランキングから消す |
| `/rw setweeklyrule <ルール\|auto>` | **来週** の週替わりルールを指定（引数なしで今週・来週を表示） |

## プレイヤー用コマンド

| コマンド | 内容 |
|---|---|
| `/rw join` / `/rw leave` | ロビーに入る／抜ける |
| `/rw start [solo\|daily\|weekly\|coop]` | 開始（プレイヤーが自分で実行。コンソール・コマンドブロックからは開始しません） |
| `/rw coopjoin` / `/rw coopleave` | 協力待機に入る／抜ける |
| `/rw job [武器]` | 武器を選ぶ |
| `/rw layout [reset]` | アイテムの並びを変える（武器ごとに記録。`reset` で最初の並び） |
| `/rw top [solo\|weekly\|daily\|rule\|coop\|coopweekly]` | ランキング |
| `/rw stats` / `/rw status` | 自分の記録／設定状況 |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `roguewave.admin` | OP | セットアップ・看板設置・管理ツール・管理メニュー・アリーナ管理・`stop`・`reload`・`lobbyfix`・ランキング管理・`setweeklyrule` など管理系すべて |

!!! info "権限不要で全員が使えるコマンド"
    `/rw join`・`/rw leave`・`/rw start`・`/rw coopjoin`・`/rw coopleave`・`/rw status`・`/rw top`・`/rw stats`・`/rw job`・`/rw layout` は権限チェックがなく、全プレイヤーが使えます。`start` はプレイヤーが自分で遊ぶゲームのため、コンソール・コマンドブロックからは開始しません。

## 設定ファイル

| ファイル | 内容 |
|---|---|
| `config.yml` | 進行・ウェーブ・回復のかけら・放置・ランキング・協力・環境変化・週替わりルール・共通設定 |
| `messages.yml` | 文言 |
| `perks.yml` | 強化ごとの値・上限・有効／無効、レア度ごとの出やすさ、シナジー |
| `enemies.yml` | 敵のコスト・出始めるウェーブ・有効／無効、エリート、ボス4体の数値 |
| `loadout.yml` | 初期装備（「剣と弓」の持ち物。ほかの武器の共通部分にもなる）、「強化を選ぶ」の位置、クリア時の食料の種類 |
| `weapons.yml` | 武器ごとの有効／無効・持ち物・威力、発動スキルの待ち時間・ダメージ・範囲、スキルを置く位置 |
| `arenas.yml` | 地点・看板・アリーナ（コマンドで設定。手で書き換えない） |
| `data/players/<UUID>.yml` | ランキングの記録（ソロ系） |
| `data/coop.yml` | 協力ランキングの記録 |
| `data/weekly-rule.yml` | `/rw setweeklyrule` で指定した来週のルール |
| `data/crumble.yml` | 崩れた床の控え（戻すと消える。手で書き換えない） |

- プラグインを更新すると、足りない項目だけが自動で追加されます（書き換えた値はそのまま。更新前のファイルは `.bak` に残ります）。yml を書き換えたら `/rw reload` で反映されます。
- `perks.yml` のシナジーの **成立条件はプレイヤーには秘密なので、WIKI やゲーム内には書かないでください。**
- `enemies.yml`：`elites`（出始めるウェーブ・確率・HP倍率・特性）、`enemies.<敵>.score`・`bosses.<ボス>.score` などのスコア、`bosses`（HP・攻撃力倍率・大きさ・技。`enabled: false` で飛ばす）。ボスの順番はゾンビキング（5）→ 骸骨将軍（10）→ 荒ぶる獣（15）→ 炎の王（20）→ くり返し。

---

## 全ゲーム共通の改修

全ミニゲーム共通の改修が入り、本ゲームにも適用されています。config.yml に対応する項目があります。

- **名前表示** … 参加中は名前が「【ローグウェーブ】名前」になり、離脱で元に戻ります（`name-tag.display-name` / `name-tag.color`）。
- **参加/離脱の全体告知** … 参加時にサーバー全体へ通知します（`name-tag.announce-join`）。
- **退避データのファイル保存（LobbyInventory）** … ロビー入場時に退避した所持品をファイルに保存し、クラッシュ後の再ログインでも復元します（`lobby-inventory.*`）。異常時は `/rw lobbyfix <プレイヤー> [force]` で復旧できます。
- **config の自動追記（ConfigUpdater）** … 起動時に不足項目を既定値＋コメント付きで自動追記します（更新時は旧ファイルを `.bak` に退避）。
- **統合版対応（BedrockCompat）** … Floodgate / Geyser-Spigot 経由の統合版プレイヤーに対応します。

### ロビー・名前表示・統合版の config

| キー | 既定値 | 説明 |
|---|---|---|
| `lobby-inventory.enabled` | true | ロビー入退室時の持ち物退避／復元 |
| `lobby-inventory.gamemode` | ADVENTURE | ロビー滞在中のゲームモード |
| `lobby-inventory.clear-effects` | true | ロビー入場時にポーション効果を消す |
| `lobby-inventory.reset-health` | true | ロビー入場時に体力・満腹度を回復 |
| `lobby-inventory.reset-exp` | true | ロビー入場時に経験値を0に |
| `name-tag.enabled` | true | 参加中の名前表示を付ける |
| `name-tag.display-name` | ローグウェーブ | 「【】」に入れる正式名 |
| `name-tag.color` | RED | ゲーム名の色 |
| `name-tag.announce-join` | true | サーバー全体への参加通知 |
| `bedrock.swing-to-use` | true | 統合版は空中タップでもアイテムを使える |
| `bedrock.wax-signs` | true | 登録看板を蝋引き（統合版で編集画面を開かせない） |
| `bedrock.spectator-style` | AUTO | 協力の観戦方式（AUTO／GHOST／VANILLA） |

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[← RogueWave 概要へ](index.md){ .md-button }
