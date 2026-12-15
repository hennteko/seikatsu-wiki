<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# CasinoPlugin ― OP・運営ガイド { .page-op #casino-plugin-op }

CasinoPlugin の導入・共通設定・モジュール構成・権限・コマンドの全体像をまとめます。各ゲームの個別設定は、それぞれの個別ページを参照してください。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | CasinoPlugin |
| api-version | 26.1.2 |
| メインクラス | `jp.casinoplugin.CasinoPlugin` |
| softdepend（任意連携） | WorldGuard（競馬・育成馬の領域用） |
| 共通設定 | `plugins/CasinoPlugin/config.yml`（全体設定とモジュール有効フラグ） |
| データ | `plugins/CasinoPlugin/accounts.yml`、各モジュール用ファイル |

!!! info "CasinoPlugin の構成"
    CasinoPlugin は **銀行（bank）＋10ゲームの計11モジュール**（ポーカー／スロット／宝くじ／チンチロ／ブラックジャック／競馬／育成馬／クイズ／ルーレット／ヨット）を1つのjarに統合したプラグインです。加えて、カジノ共通の **イベント機能**（`/casino event`）を備えます。`ModuleRegistry` が `config.yml` の `modules.<id>.enabled` を見て、有効なモジュールだけを起動します。あるモジュールが起動に失敗しても他のモジュールは動き続ける設計です。

## 導入手順

1. ビルドした `CasinoPlugin-*.jar` をサーバーの `plugins/` フォルダに配置する。
2. 必要に応じて `WorldGuard` を導入する（softdepend。無くても本体は起動しますが、競馬・育成馬の領域機能が使えません）。
3. サーバーを起動すると `plugins/CasinoPlugin/config.yml` ほか、各モジュールが必要とするデータファイル（`accounts.yml` などモジュールごとに異なる）が自動生成される。
4. `config.yml` の `modules:` ブロックで、使いたいモジュールだけを `enabled: true` にする。
5. 各ゲームの個別設定（座標・配当・確率など）は、それぞれのモジュールが管理する yml ファイルで編集する（詳細は各ゲームの個別ページ参照）。

!!! warning "bank モジュールは必須"
    `bank` モジュールはエメラルドの口座機能（共通通貨）を提供し、他のすべてのゲームがこれに依存します。`modules.bank.enabled` は **通常 true 固定** で運用してください。false にすると他ゲームの賭け金処理が動きません。

## 管理メニュー・管理ツール（2026-11-27〜）

カジノの管理は、**モジュールごとの【〇〇】管理ツール（ブレイズロッド）** と、MiniGameMenu と同じ並びの **管理メニュー** で行います。管理ツールを **右クリック（統合版はタップ）** すると、そのモジュールの管理メニューが開きます。ツールの効果はこれだけで、捨てると消えます（`/〇〇 wand` で取り直し）。

```text title="カジノ共通の管理ツールを受け取る"
/casino wand
```

```text title="カジノ共通の管理メニューを開く"
/casino menu
```

| 管理メニュー | 開き方 | 中身 |
|---|---|---|
| カジノ共通 | `/casino menu` | 各モジュールの管理ツールを受け取るボタン・イベントの開始／停止（種類ごと）・設定状況（`/casino event status`）・リロード・設定値（`config.yml`） |
| 銀行 | `/emerald menu` | ATM 看板・所持金ランキング看板の登録・空のウォレット／通帳・口座一覧（[銀行のページ](../../economy/emeraldbank/op.md) 参照） |
| 各ゲーム | `/blackjack menu`・`/poker menu` など | ロビー・フィールド・看板・地点。数値は設定値ページ（`modules/〇〇.yml`） |

- 各モジュールの管理メニューの最下段左端から、カジノ共通の管理メニューへ戻れます。MiniGameMenu の管理メニュー（`/mgmenu admin`）の「ゲーム一覧」にもカジノ共通・銀行が並びます。
- 看板は **看板を見ながら（5ブロック以内）** 管理メニューの看板ボタンを押して登録します（登録数が表示されます）。
- 開始ボタンは置いていません（開始は開始看板で）。初期スポーンは MiniGameMenu の共通の初期スポーンを使います。
- 各モジュール共通のサブコマンド：`/〇〇 wand`・`/〇〇 menu`・`/〇〇 lobbyfix <プレイヤー> [force]`（そのモジュールの管理権限が必要）。

## 含まれるモジュール一覧

| モジュール ID | 内容 | 主なデータ／設定ファイル |
|---|---|---|
| `bank` | エメラルド銀行（経済基盤・共通通貨） | `accounts.yml`（残高） |
| `poker` | ポーカー（テキサスホールデム） | `poker/` 配下 |
| `slot` | スロットマシン | `slot/` 配下 |
| `lottery` | 宝くじ | `lottery/` 配下 |
| `tintiro` | チンチロ（サイコロ賭博） | `tintiro/` 配下 |
| `blackjack` | ブラックジャック | `blackjack/` 配下 |
| `horse` | 競馬（7種類の馬券） | `horse/` 配下 |
| `emhorse` | 育成馬（EmeraldHorse・馬を育てて競馬に出走） | `emhorse_data.yml` / `modules/emhorse.yml` |
| `quiz` | クイズ（デイリー＋タワー） | `quiz/` 配下 |
| `roulette` | ルーレット（ヨーロピアン盤・ソロGUI＋マルチ卓） | `modules/roulette.yml` |
| `yacht` | ヨット（ヤッツィー・クイックヨット＋ジャックポット） | `modules/yacht.yml` |

!!! note "未記載モジュールは既定で有効"
    `config.yml` の `modules:` ブロックには全11モジュール（`bank` / `poker` / `slot` / `lottery` / `tintiro` / `blackjack` / `horse` / `quiz` / `emhorse` / `roulette` / `yacht`）が記載されています。仮に何らかのモジュールの項目が未記載でも、未記載のモジュールは **既定で有効（true）** として起動します。無効化したい場合のみ `modules.<id>.enabled: false` を手動で追記してください。

!!! note "各ゲームの詳細は個別ページへ"
    上記モジュールの個別設定（座標設定・配当率・確率調整など）は、このページでは深掘りしません。各ゲームの個別ページにまとめられています。

## config.yml 主要項目

`config.yml` は **全体設定とモジュール有効フラグのみ** を扱います。各ゲームの個別設定は `modules/<name>.yml` に分離されています。

| キー | 既定値 | 説明 |
|---|---|---|
| `locale` | `ja` | 言語ロケール（現状 `ja` のみ） |
| `server-account-uuid` | `00000000-0000-0000-0000-000000000000` | ハウス（ディーラー側）として使う固定 UUID。ベット金額の一時保管口座。通常は既定のままで問題なし |
| `modules.<id>.enabled` | `true` | 各モジュールの有効化フラグ。`false` にすると onEnable が呼ばれず、コマンド・リスナーも登録されない |
| `debug.verbose` | `false` | true で各モジュールの詳細ログを出力（本番では false 推奨） |

!!! tip "モジュールの ON / OFF"
    `modules:` ブロックには `bank` / `poker` / `slot` / `lottery` / `tintiro` / `blackjack` / `horse` / `quiz` / `emhorse` / `roulette` / `yacht` の11項目があります。不要なゲームを `enabled: false` にすると、そのコマンドとリスナーは一切登録されず、サーバーが軽くなります。`bank` だけは前述の通り true 固定が前提です。

!!! info "設定ファイルの自動更新"
    起動時に `config.yml` と `modules/*.yml`（サーバー上にあるもの）を jar 内の最新版と突き合わせ、**足りない項目だけ** を既定値＋コメント付きで追記します（設定済みの値は変えません）。追記したときは更新前のファイルを `config.yml.bak` ・ `modules/lottery.yml.bak` のように同じ場所へ保存し、コンソールに追記した項目を出します。一度追記した項目を運営が消した場合は、次回から復活させません（記録: `.config-update-state.yml`）。宝くじの景品表（`prizes`）・ソロの卓一覧（`solo.tables`）は、既にあれば中身を足しません。`config-auto-update: false` で止められます。以前の版が作っていた `config-backups/` フォルダはもう使いません（消して構いません）。

## 権限ノード

ゲーム別に整理します。各モジュールごとに個別の権限ノードがあります。

### カジノ共通（イベント）

| 権限 | 既定 | 用途 |
|---|---|---|
| `casino.admin` | OP | カジノ共通イベントの手動開始/停止・設定編集ツール（`/casino event start\|stop`・`/casino wand`・`/casino menu`）。イベント状況の確認（`/casino event status`）は全員可 |

### 銀行（bank）

| 権限 | 既定 | 用途 |
|---|---|---|
| `emerald.list` | 全員 | 全プレイヤーの残高リストを表示 |
| `emerald.admin` | OP | 管理者用コマンド（ATM 看板設置など） |

### ポーカー（poker）

| 権限 | 既定 | 用途 |
|---|---|---|
| `poker.admin` | OP | ポーカー管理コマンドの全権限（下記3つを含む） |
| `poker.admin.setup` | OP | セットアップ系コマンド |
| `poker.admin.control` | OP | ゲーム制御系コマンド |
| `poker.admin.debug` | OP | デバッグ系コマンド |

### スロット（slot）

| 権限 | 既定 | 用途 |
|---|---|---|
| `slot.admin` | OP | スロットの管理（設置・設定） |
| `slot.remote` | OP | リモートスロットアイテムを取得できる |

!!! note "スロットの利用権限について"
    `slot.use` という権限は存在しません。プレイヤーは `[スロット]` 看板からスロットを利用します（看板操作に専用権限は不要）。

### 宝くじ（lottery）

| 権限 | 既定 | 用途 |
|---|---|---|
| `kuzi.admin` | OP | 宝くじの管理（看板設置など） |
| `kuzi.reload` | OP | 宝くじ機能のリロード権限 |

### ブラックジャック（blackjack）

| 権限 | 既定 | 用途 |
|---|---|---|
| `blackjack.start` | OP | ブラックジャックを開始する |
| `blackjack.stop` | OP | ブラックジャックを強制終了する |
| `blackjack.setup` | OP | 看板・地点の設定 |

!!! note "プレイヤーは看板から参加"
    `/blackjack` コマンドは原則 OP 専用です。プレイヤーは `[BlackJack]` 看板を経由して参加します。

### チンチロ（tintiro）

| 権限 | 既定 | 用途 |
|---|---|---|
| `tintiro.admin` | OP | チンチロの管理コマンド全権限 |

!!! note "プレイヤーは看板から参加"
    `/tintiro` コマンドは原則 OP 専用です。プレイヤーは `[チンチロ]` 看板（lobby/leave/金額/open）から参加します。

### 競馬（horse）

| 権限 | 既定 | 用途 |
|---|---|---|
| `horseracing.admin` | OP | 競馬の管理コマンド全権限 |
| `horseracing.bet` | OP | `/horseracing bet` の実行権限（プレイヤーは getitem 看板で取得した馬券アイテムからベット） |
| `horseracing.sign.create` | OP | 馬券販売所/結果掲示看板の設置 |

### 育成馬（emhorse）

| 権限 | 既定 | 用途 |
|---|---|---|
| `emhorse.admin` | OP | 育成馬の管理コマンド（`/emhorse ...`）全権限・看板設置 |

!!! note "プレイヤーは看板・アイテムから操作"
    `/emhorse` コマンドは OP 専用です。プレイヤーは `[馬ショップ]` / `[厩舎]` / `[出走受付]` 看板と、子馬券・呼び笛・エサのアイテムで育成・出走します。

### クイズ（quiz）

| 権限 | 既定 | 用途 |
|---|---|---|
| `quiz.use` | false | クイズ機能（デイリー / タワー / ランキング）を利用できる |
| `quiz.daily` | false | デイリークイズを利用できる |
| `quiz.tower` | false | クイズタワーを利用できる |
| `quiz.ranking` | false | クイズランキングを利用できる |
| `quiz.admin` | false | クイズ管理コマンド全権限 |
| `quiz.admin.reload` | false | クイズの reload |
| `quiz.admin.sign` | false | ランキング看板の管理 |

!!! warning "クイズの権限は既定 false"
    `quiz.*` 系の権限は **既定値が false** です。プレイヤーにクイズを遊ばせたい場合は、権限プラグイン（LuckPerms 等）で `quiz.use` を付与してください。

### ヨット（yacht）

| 権限 | 既定 | 用途 |
|---|---|---|
| `yacht.admin` | OP | 看板設置・reload・ジャックポット額の設定（`jackpot set`）。`/yacht`・`/yacht quick` はプレイヤー全員可 |

## コマンド一覧

ゲーム別に整理します。

### カジノ共通（イベント）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/casino event <status\|start <種別> [分]\|stop <種別>>` | `/カジノ`（`/casino` 全体の別名） | カジノイベントの確認（status は全員可）／開始・停止（`casino.admin`） |
| `/casino wand` | ― | カジノ共通の管理ツールを受け取る（`casino.admin`。`/casino admin item` も同じ） |
| `/casino menu` | ― | カジノ共通の管理メニューを開く（`casino.admin`。`/casino admin open` も同じ） |
| `/casino reload` | ― | `config.yml` を読み直す（`casino.admin`） |

### 銀行（bank）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/emerald` | `/eb`・`/銀行` | Emerald Bank メインコマンド（book / money / deposit / withdraw / send / list / wallet / gui / ranking / blankbook / blankwallet） |
| `/ed <金額>` | ― | `/emerald deposit` のエイリアス（預け入れ） |
| `/ew <金額>` | ― | `/emerald withdraw` のエイリアス（引き出し） |

### ポーカー（poker）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/poker <join\|leave\|setlobby\|setstartspawn\|setfield\|setsign\|bet\|raisemoney\|start\|stop\|status>` | `/pk` | テキサスホールデムポーカー（join/leave は全員可、その他は OP） |

### スロット（slot）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/slot [remote\|setsign]` | ― | スロットマシン GUI / 起動ロッド取得 / 看板登録（OP専用、権限 `slot.admin`） |

### 宝くじ（lottery）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/kuzi <種類> <枚数>` | `/lottery` | 宝くじ機能 |

### チンチロ（tintiro）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/tintiro [subcommand]` | `/ti` | チンチロゲームコマンド |

### ブラックジャック（blackjack）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/blackjack <join\|leave\|bet\|start\|stop\|setup>` | ― | ブラックジャックゲーム |

### 競馬（horse）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/horseracing <subcommand>` | ― | 競馬プラグインコマンド |

### 育成馬（emhorse）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/emhorse <subcommand>` | ― | 育成馬の管理（OP専用。看板設置・子馬券/エサ付与・調整など。詳細は育成馬ページ） |

### クイズ（quiz）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/quiz [daily\|tower\|ranking\|admin]` | `/q` | クイズメインコマンド（権限 `quiz.use`） |
| `/qd` | ― | デイリークイズの直接起動（権限 `quiz.use`） |
| `/qt` | ― | クイズタワーの直接起動（権限 `quiz.use`） |
| `/quizsign [create\|remove\|update\|list]` | ― | ランキング看板の管理（権限 `quiz.admin`） |

### ルーレット（roulette）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/roulette [play\|join\|leave\|status\|start\|setwheel\|setsign\|reload]` | `/rl` | ルーレット（play/join/leave/status は全員可、start/setwheel/setsign/reload は OP）。詳細は[ルーレットの個別ページ](../roulette/op.md) |

### ヨット（yacht）

| コマンド | エイリアス | 説明 |
|---|---|---|
| `/yacht [quick [金額]\|jackpot [set <額>]\|setsign [delete]\|reload]` | ― | ヨット（ヤッツィー。quick は全員可、setsign/reload/jackpot set は OP）。詳細は[ヨットの個別ページ](../yacht/op.md) |

!!! note "各ゲームのサブコマンドの詳細"
    上記の各コマンドのサブコマンドの細かい使い方（座標設定・運営フローなど）は、それぞれのゲームの個別ページにまとめられています。

## ほかのミニゲーム・Tutorial・Nickname との連携

2026-11-07 から、カジノもミニゲーム共通の **参加中フラグ**（プレイヤーの PDC `mattari:active_game`）を使います。

| 内容 | 動き |
|---|---|
| 二重参加の防止 | ほかのミニゲーム（ベッドウォーズ・スプラ・オセロなど）に参加中の人は、カジノのゲーム（ブラックジャック・ポーカー・チンチロ・ヨット・ルーレットと各ソロ版）に入れません。カジノ参加中にほかのミニゲームへ入ることもできません |
| フラグの値 | `CasinoPlugin#<ゲーム>|【ゲーム名】`（ソロ版は通常版と同じ。例: `CasinoPlugin#blackjack|【ブラックジャック】`）。退出・切断で外れ、ログイン時に残っていれば自動で外します |
| Tutorial | ロビーを使うゲームは参加中フラグの時間で、スロット・競馬・育成競馬・くじ・クイズタワーは遊んだとき（ベット・購入・出走登録・挑戦）に `tutorial record` で「遊んだ」に数えます。Tutorial が入っていないサーバーでは何もしません |
| Nickname | 参加・退出の告知と、ポーカー・チンチロ・ブラックジャックの実況をあだ名で表示します（管理コマンドの返事・ランキング・記録は ID のまま） |

!!! note "統合版"
    PDC とチャットの表示だけなので、統合版でも同じように動きます。

!!! info "持ち物の預かり（2026-11-08 から）"
    カジノのロビーで預かった持ち物は、1人1ファイル `plugins/CasinoPlugin/vault/<UUID>.yml` に保存します（全ミニゲームと同じ形式）。以前の `lobby_inventories.yml` に残っていた分は起動時に自動で引き継ぎ、元のファイルは `lobby_inventories.yml.migrated-日時` に改名して残します。復元されずに残った預かり品は期限切れで捨てず、次のログインで返します（`lobby-inventory.expire-days` は使われません）。`lobbyfix ... force` で破棄した場合も、ファイルは `.discarded-日時` に改名して残ります。

## トラブルシューティング

??? failure "あるゲームのコマンドが「不明なコマンド」になる"
    そのモジュールが `config.yml` の `modules.<id>.enabled: false` で無効化されている可能性があります。無効モジュールはコマンド・リスナーが一切登録されません。起動ログに「module [<id>] は config で無効化されています」が出ていないか確認してください。

??? failure "起動ログに「module [<id>] の有効化に失敗しました」と出る"
    そのモジュールの onEnable で例外が発生しています。`ModuleRegistry` は例外を捕捉してログに残すため、他モジュールは動き続けますが、該当モジュールは停止状態です。スタックトレースを確認し、`modules/<name>.yml` の設定不備などを疑ってください。

??? failure "プレイヤーがクイズを遊べない"
    `quiz.use` 系の権限は **既定 false** です。権限プラグインで `quiz.use` を付与してください。

??? failure "賭け金の処理が動かない / 残高が反映されない"
    `bank` モジュールが有効になっているか確認してください。`bank` は共通通貨の基盤で、`modules.bank.enabled` が false だと他ゲームの賭け金・配当処理が機能しません。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[← CasinoPlugin 概要へ](index.md){ .md-button }
