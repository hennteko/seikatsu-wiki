<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# DanmakuRaid ― OP・運営ガイド { .page-op #danmakuraid-op }

DanmakuRaid の導入・アリーナ設定・看板・弾幕パターン・ボス・config・権限・管理コマンドをまとめます。協力弾幕シューティング（ボスレイド＋耐久サバイバル）で、**アリーナは1つ**、試合はサーバー全体で同時に1つだけです。地点・看板・現在の難易度はコマンドや管理メニューで設定すると即 config に自動保存されます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | DanmakuRaid |
| バージョン | `${project.version}`（ビルド時に決定） |
| メインコマンド | `/danmaku`（別名 `/dmk`・`/弾幕レイド`・`/弾幕`） |
| api-version | 26.1.2 |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版対応） |
| 設定ファイル | `plugins/DanmakuRaid/config.yml` ほか（下表） |
| 権限ノード | `danmakuraid.admin`（既定OP） |

## 導入手順

1. ビルドした `DanmakuRaid` の jar をサーバーの `plugins/` フォルダに配置してサーバーを起動します（`config.yml` ほかが自動生成されます）。
2. ロビー・初期スポーンを設定します。
3. 平らな円形のアリーナを用意し、**中心に立って** `/danmaku setarena` を実行します（床の高さは立った位置の高さ）。
4. 参加・離脱・開始（ボスレイド／耐久）・難易度（4種）・ランキングの看板を登録します。
5. `/danmaku status` で設定状況を確認します。

!!! note "開始地点について"
    開始地点を登録しない場合は、アリーナの中心から南側（半径の半分の位置）に2ブロック間隔で並び、北（ボスの方）を向きます。開始地点を決めたいときは立ち位置で `/danmaku addspawn` を人数分実行します（足りない場合は順に使い回します）。

## セットアップ手順（コマンド）

地点は **実行した位置** を使い、看板系は看板を **見ながら**（5ブロック以内）実行します。すべて `danmakuraid.admin` 権限が必要です。

```text title="ロビー地点（その場に立って実行）"
/danmaku setlobby
```

```text title="初期スポーン（ロビーを出たときの戻り先／その場に立って実行）"
/danmaku setstartspawn
```

```text title="アリーナの中心（中心に立って実行・試合中は不可）"
/danmaku setarena
```

```text title="開始地点を追加（立ち位置／人数分）"
/danmaku addspawn
```

```text title="開始地点を全消去"
/danmaku clearspawn
```

```text title="耐久の発射地点を追加（立ち位置／endurance.yml の origin: point 用）"
/danmaku addemitter
```

```text title="耐久の発射地点を全消去"
/danmaku clearemitter
```

```text title="参加看板を登録（看板を見て実行）"
/danmaku setsign join
```

```text title="離脱看板を登録（看板を見て実行）"
/danmaku setsign leave
```

```text title="ボスレイド開始看板を登録（看板を見て実行）"
/danmaku setsign start raid
```

```text title="耐久サバイバル開始看板を登録（看板を見て実行）"
/danmaku setsign start endurance
```

```text title="難易度看板 Easy を登録（看板を見て実行）"
/danmaku setsign difficulty easy
```

```text title="難易度看板 Normal を登録（看板を見て実行）"
/danmaku setsign difficulty normal
```

```text title="難易度看板 Hard を登録（看板を見て実行）"
/danmaku setsign difficulty hard
```

```text title="難易度看板 Lunatic を登録（看板を見て実行）"
/danmaku setsign difficulty lunatic
```

```text title="ランキング看板を登録（看板を見て実行）"
/danmaku setsign ranking
```

```text title="視線先の看板の登録を解除"
/danmaku setsign delete
```

```text title="設定状況を確認"
/danmaku status
```

## 設定ツール・設定メニュー（コマンドを打たない設定）

`/danmaku wand` で管理ツール（ブレイズロッド）を受け取り、右クリック（統合版はタップ/長押し）で管理メニューを開きます。`/danmaku menu` でも開けます。

```text title="管理ツール（ブレイズロッド）を受け取る"
/danmaku wand
```

```text title="管理メニュー（GUI）を開く"
/danmaku menu
```

- **数値** … 最大参加人数（1〜8）・開始カウントダウン（5〜60秒）・アリーナの半径（10〜40）・ボスの高さ（2〜10）・耐久の初期残機（1〜9）・被弾後の無敵時間（1〜5秒）・初期ボム数（0〜最大）を ＋/− で変更（即保存）。
- **切り替え** … フェーズ突破時の復活（オン／オフ）。
- **地点** … 立ち位置にロビー／初期スポーン／アリーナの中心／開始地点の追加／発射地点の追加（全消去は5秒以内に2回押し）。
- **看板** … 看板を見ながら押すと各看板を登録、ハサミで登録解除。
- **運用** … 開始（モードを選ぶ）・設定状況・リロード・強制停止（強制停止は5秒以内に2回押し）。
- ロビー待機中は受け取れます（試合中・観戦中は不可）。試合が始まると回収され、ロビー待機中に受け取った場合はロビーから抜けたときに手元へ戻ります。統合版はチェストGUIで操作し、数値は ＋/− の別ボタンです。

## 看板

| 看板 | 登録 | 押したとき |
|---|---|---|
| 参加 | `setsign join` | ロビーに入る（持ち物を預かる） |
| 離脱 | `setsign leave` | ロビーを出る（持ち物を返す） |
| ボスレイド開始 | `setsign start raid` | 10秒カウントダウン後にボスレイド開始 |
| 耐久開始 | `setsign start endurance` | 10秒カウントダウン後に耐久サバイバル開始 |
| 難易度 | `setsign difficulty <easy/normal/hard/lunatic>` | 押すとその難易度を選択（最後に押したものが有効） |
| ランキング | `setsign ranking` | ランキングを表示 |

## config.yml 設定項目

地点・看板・現在の難易度（`lobby-spawn`・`default-spawn`・`arena.center`・`arena.start-points`・`endurance.emitter-points`・各 `*-sign`・`raid.current-difficulty`）は自動保存されます。`config-version` は手で変えないでください。

### 進行・アリーナ

| キー | 既定値 | 説明 |
|---|---|---|
| `display-name` | `&d【DANMAKU RAID】` | 参加中の名前表示 |
| `game.max-players` | 8 | 最大参加人数（1〜8） |
| `game.countdown-seconds` | 10 | 開始カウントダウン（5〜60秒） |
| `arena.radius` | 20 | アリーナの半径（10〜40。中心は `setarena`） |
| `arena.boss-height` | 4 | ボスの高さ（床から・2〜10） |

### プレイヤー（`player`）・ボム（`bomb`）・グレイズ（`graze`）・射撃（`shot`）

| キー | 既定値 | 説明 |
|---|---|---|
| `player.invincible-seconds` | 2 | 被弾後の無敵時間（秒・1〜5） |
| `player.hit-radius` | 0.25 | 当たり判定の半径（統合版の遅延で理不尽なら下げる） |
| `player.walk-speed-multiplier` | 1.0 | 歩く速さの倍率 |
| `player.clear-radius-on-hit` | 3 | 被弾時に周りの弾を消す範囲 |
| `bomb.initial` / `max` | 2 / 5 | 初期ボム数（被弾で残機減少時はこの数まで戻る）／最大数 |
| `bomb.clear-radius` | 8 | ボムで消す範囲（ブロック） |
| `bomb.invincible-seconds` | 3 | ボム使用後の無敵時間（秒） |
| `bomb.boss-damage` | 20 | ボスレイドでボスに与えるダメージ |
| `graze.distance` | 1.0 | グレイズ判定の距離 |
| `graze.bomb-every` | 100 | グレイズ何回ごとにボム＋1（0で無し） |
| `shot.interval` | 4 | 自動射撃の間隔（tick） |
| `shot.damage` | 1 | 1発のダメージ |
| `shot.near-distance` / `near-multiplier` | 6 / 1.5 | ボスから近距離のダメージ倍率 |

### モード（`endurance`・`raid`）・弾（`bullet`）・観戦（`spectator`）・難易度（`difficulty`）

| キー | 既定値 | 説明 |
|---|---|---|
| `endurance.lives` | 3 | 耐久の初期残機（1〜9） |
| `endurance.bombs` | true | 耐久でボムを使えるか |
| `raid.revive-on-phase` | true | フェーズ突破時に脱落者を残機1で復活 |
| `raid.boss` | guardian | 使うボス（`bosses/<ここ>.yml`） |
| `raid.hp-per-player` | 0.6 | 人数によるボスHPの増え方（基本HP × (1 + 値 × (人数−1))） |
| `bullet.max` | 400 | 同時に存在できる弾の上限 |
| `bullet.render-interval` | 1 | 描画の間隔（tick。統合版で弾が消えて見えるなら 2） |
| `bullet.height` | 1.0 | 弾が飛ぶ高さ（床から） |
| `bullet.particles` | DUST | 種類×色ごとのパーティクル（統合版で色が出ないなら差し替え） |
| `spectator.bedrock-mode` | target | 統合版の観戦（target=視点固定／follow=一定間隔で移動） |
| `difficulty.<難易度>` | — | 弾の数・速さ・発射間隔・ボスHPの倍率と初期残機 |

難易度の既定：`easy`（弾0.6・速0.8・間隔1.3・HP0.8・残機5）／`normal`（1.0・1.0・1.0・1.0・3）／`hard`（1.3・1.15・0.85・1.2・3）／`lunatic`（1.6・1.3・0.7・1.4・2）。

## 弾幕パターン（patterns.yml）

- `builtin-patterns`：標準パターン。更新時に足りないパターン・項目が自動追加されます。
- `patterns`：**自分で作るパターンはここに書きます**（プラグインは触りません。同名が両方にあるとこちらを優先）。

| emitter | 内容 |
|---|---|
| `ring` | 全方位に等間隔で発射 |
| `spiral` | 角度を回しながら連続で発射（渦巻き） |
| `aimed` | プレイヤーを狙って n 方向に発射 |
| `random` | ランダムな方向にばらまく |
| `wall` | アリーナの縁から一列に押し寄せる（すき間・予告あり） |
| `pillar` | 床から柱（足元またはランダム・予告あり） |
| `laser` | レーザー（本数・回転・予告・長さ） |

- 弾の動き（`motion`）：加速・曲がる・追尾・止まって向き直す・縁で跳ね返る・分裂。
- 背後・横から来る弾は必ず予告が出ます（wall・pillar・縁からの発射は1秒、laser は0.8秒より短くできません）。
- 書いたら `/danmaku reload` で読み込み、`/danmaku test <パターン名>` で確認します（自分の前方8ブロックから10秒・弾は自分にしか見えず被弾しても何も起きません）。

## ボス（bosses/<ボスID>.yml）

- 標準は `bosses/guardian.yml`（弾幕の番人）。別のボスは guardian.yml をコピーして `bosses/<ボスID>.yml` を作り、`raid.boss` をそのIDにします。
- フェーズごとに `type`（normal／spell）・`name`（スペルカード名）・`hp`（基本HP）・`time`（制限時間・秒）・`patterns`（同時に撃つパターンと発射元）を書きます。
- 発射元 `origin`：`boss`（ボスの位置）／`center`（アリーナの中心）／`edge`（縁のランダム・予告あり）。
- ボスのHP＝基本HP × `difficulty.<難易度>.boss-hp` ×（1 ＋ `raid.hp-per-player` ×（人数 − 1））。

## 耐久サバイバル（endurance.yml）

- `level-seconds` 秒ごと（既定30秒）にレベルが1上がります。`levels` に上から順にレベル1,2,3…を書き、各レベルで同時に撃つパターンと発射元を並べます。
- 発射元 `origin`：`center`／`edge`／`point`（`addemitter` で登録した地点・予告あり。未登録なら縁）。`count`・`speed`・`interval` はそのレベルの倍率。
- 最後のレベルを超えたら、最後のレベルのまま `after-last` の分だけ倍率が上がり続けます（間隔は `interval-min` まで）。
- 背後から来る弾には予告が必要なので、縁から撃つパターンは `edge` か `point` にします。書き換えたら次の試合から反映されます（`reload` 不要）。

## ランキング（ranking.yml）

- プラグインが書き込むデータです（自動更新の対象外）。手で直すときはサーバーを止めてから編集してください。
- ボスレイド：`raid.<ボスID>.<難易度>` にクリアタイム順の上位10件。耐久：`endurance` にスコア順の上位10件（1人1件）。

## 管理コマンド（OP専用）

| コマンド | 内容 |
|---|---|
| `/danmaku wand` | 管理ツールを受け取る |
| `/danmaku menu` | 管理メニューを開く |
| `/danmaku setlobby` | ロビー地点を設定 |
| `/danmaku setstartspawn` | 初期スポーンを設定 |
| `/danmaku setarena` | アリーナの中心を設定（試合中は不可） |
| `/danmaku addspawn` ／ `/danmaku clearspawn` | 開始地点を追加／全消去 |
| `/danmaku addemitter` ／ `/danmaku clearemitter` | 耐久の発射地点を追加／全消去 |
| `/danmaku setsign <join\|leave\|ranking>` | 看板を登録 |
| `/danmaku setsign start <raid\|endurance>` | 開始看板を登録 |
| `/danmaku setsign difficulty <easy\|normal\|hard\|lunatic>` | 難易度看板を登録 |
| `/danmaku setsign delete` | 看板の登録を解除 |
| `/danmaku stop` | 試合を強制停止（勝敗・記録なし。カウントダウン中なら中止） |
| `/danmaku reload` | 設定ファイル・弾幕パターンの再読み込み |
| `/danmaku lobbyfix <プレイヤー> [force]` | 預かった持ち物の手動復元（force は最終手段） |
| `/danmaku test <パターン名>` | 弾幕パターンの試し撃ち（10秒） |

## プレイヤー用コマンド

| コマンド | 内容 |
|---|---|
| `/danmaku join` / `/danmaku leave` | ロビーに入る／出る |
| `/danmaku start <raid\|endurance> [難易度]` | 試合を開始（コマンドブロック・コンソールも可） |
| `/danmaku status` | 設定状況 |
| `/danmaku top [raid\|endurance]` | ランキング |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `danmakuraid.admin` | OP | セットアップ・看板設置・管理ツール・管理メニュー・`stop`・`reload`・`lobbyfix`・`test` など管理系すべて |

!!! info "権限不要で全員が使えるコマンド"
    `/danmaku join`・`/danmaku leave`・`/danmaku start`・`/danmaku status`・`/danmaku top` は権限チェックがなく、全プレイヤーが使えます。`start` はコマンドブロック・コンソールからも実行できます（モードを省略するとモードの指定を求めます）。

## 設定ファイル

| ファイル | 内容 |
|---|---|
| `config.yml` | 進行・アリーナ・プレイヤー・ボム・グレイズ・射撃・弾・観戦・難易度などの数値、地点・看板のデータ |
| `messages.yml` | 文言 |
| `patterns.yml` | 弾幕パターン（`builtin-patterns` と自作の `patterns`） |
| `bosses/<ボスID>.yml` | ボスの定義（標準は `guardian.yml`） |
| `endurance.yml` | 耐久サバイバルのレベル定義 |
| `ranking.yml` | ランキング（プラグインが書き込む） |

- プラグインを更新すると、足りない項目だけが自動で追加されます（既存の値は変わらず、更新前のファイルは `.bak` に保存）。地点・看板などのデータ領域は補完対象外です。

---

## 全ゲーム共通の改修

全ミニゲーム共通の改修が入り、本ゲームにも適用されています（共通クラス `MinigameCommon`）。

- **名前表示** … 参加中は名前が「【弾幕レイド】名前」になり、離脱で元に戻ります（`display-name`）。
- **参加/離脱の全体告知** … 参加時にサーバー全体へ通知します（`messages.join-broadcast` / `leave-broadcast`）。
- **同時参加は1ゲームまで** … 他ミニゲームに参加中は参加が拒否されます（`messages.already-in-other-game`）。
- **退避データのファイル保存（PlayerVault）** … ロビー入場時に退避した所持品をファイルに保存し、クラッシュ後の再ログインでも復元します。異常時は `/danmaku lobbyfix <プレイヤー> [force]` で復旧できます。
- **config の自動追記（ConfigUpdater）** … 起動時に不足項目を既定値＋コメント付きで自動追記します（更新時は旧ファイルを `.bak` に退避）。
- **統合版対応（BedrockSupport）** … Floodgate / Geyser-Spigot 経由の統合版プレイヤーに対応します。弾の色（DUST）・ジャンプ／ダッシュ禁止・観戦の視点固定・ボム・ボスバー・スコアボードは統合版でも同じように動きます。問題が出たときは `bullet.particles`・`bullet.render-interval`・`spectator.bedrock-mode: follow` で切り替えられます。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[← DanmakuRaid 概要へ](index.md){ .md-button }
