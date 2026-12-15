<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# カジノと銀行（CasinoPlugin） ― OP・運営ガイド { .page-op #casino-plugin-op }

CasinoPlugin の導入・共通設定・**銀行**・モジュール構成・権限・コマンドをまとめます。以前は別だった「銀行（EmeraldBank）」のページも、ここに統合しました。各ゲームの個別設定は、それぞれの個別ページを参照してください。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | CasinoPlugin |
| api-version | 26.1.2 |
| メインクラス | `jp.casinoplugin.CasinoPlugin` |
| softdepend（任意連携） | WorldGuard（競馬・育成馬の領域用）・Multiverse-Core・MiniGameMenu |
| 共通設定 | `plugins/CasinoPlugin/config.yml`（全体設定とモジュール有効フラグ） |
| 口座の残高 | `plugins/CasinoPlugin/accounts.yml`（`accounts.<UUID>`）。**定期的にバックアップする** |
| その他のデータ | 各モジュール用ファイル |

!!! info "CasinoPlugin の構成"
    CasinoPlugin は **銀行（bank）＋10ゲーム＋ランキングの計12モジュール**を1つのjarに統合したプラグインです。加えて、カジノ共通の **イベント機能**（`/casino event`）を備えます。`ModuleRegistry` が `config.yml` の `modules.<id>.enabled` を見て、有効なモジュールだけを起動します。あるモジュールが起動に失敗しても他のモジュールは動き続ける設計です。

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
| 銀行 | `/emerald menu` | ATM 看板・所持金ランキング看板の登録・空のウォレット／通帳・口座一覧（下の「[銀行の管理](#bank)」） |
| 各ゲーム | `/blackjack menu`・`/poker menu` など | ロビー・フィールド・看板・地点。数値は設定値ページ（`modules/〇〇.yml`） |

- 各モジュールの管理メニューの最下段左端から、カジノ共通の管理メニューへ戻れます。MiniGameMenu の管理メニュー（`/mgmenu admin`）の「ゲーム一覧」にもカジノ共通・銀行が並びます。
- 看板は **看板を見ながら（5ブロック以内）** 管理メニューの看板ボタンを押して登録します（登録数が表示されます）。
- 開始ボタンは置いていません（開始は開始看板で）。初期スポーンは MiniGameMenu の共通の初期スポーンを使います。
- 各モジュール共通のサブコマンド：`/〇〇 wand`・`/〇〇 menu`・`/〇〇 lobbyfix <プレイヤー> [force]`（そのモジュールの管理権限が必要）。

## 銀行の管理 { #bank }

プレイヤーは看板と、ウォレット・通帳だけで銀行を使います。**`/emerald`（`/eb`・`/銀行`）・`/ed`・`/ew` はすべて OP 専用**（`emerald.admin`）で、コマンドブロックからは実行できません。

### 銀行の管理メニュー

```text title="銀行の管理ツール（ブレイズロッド）を受け取る"
/emerald wand
```

```text title="銀行の管理メニューを開く"
/emerald menu
```

| ボタン | 内容 |
|---|---|
| ウォレット発行看板・通帳発行看板・銀行を開く看板・残高表示看板 | 見ている看板（5ブロック以内）を ATM 看板にする |
| 所持金ランキング看板 | 見ている看板をランキング看板にする（登録数を表示） |
| 看板の登録を解除 | 見ている ATM 看板・ランキング看板を解除して文字を消す |
| 空のウォレット／空の通帳を受け取る | `/eb blankwallet`・`/eb blankbook` と同じ |
| 口座一覧をチャットに表示 | `/eb list` と同じ |
| 設定状況 | 口座数・ランキング看板の数 |
| 設定値 | `config.yml` の項目 |

### 看板を手書きで作る

管理メニューを使わずに、看板の1行目に `[EmeraldBank]`、2行目に次の文字を書いても作れます。

| 2行目 | 右クリックすると |
|---|---|
| `gui` | 銀行の画面を開く |
| `money` | 自分の残高をチャットに表示 |
| `wallet` | エメラルドウォレットを発行（持っていても、押すたびに発行される） |
| `book` | エメラルド通帳を発行（同上） |

ランキング看板は手書きではなく、管理メニューのボタンか `/eb ranking create`（看板を見ながら5ブロック以内）で作ります。壊せるのは `emerald.admin` を持つ人だけです。

!!! warning "看板の文字は変えない"
    銀行の看板は、1〜2行目の文字で見分けています。文字を変えると動かなくなります。

### 銀行のコマンド（すべて OP 専用）

| コマンド | 説明 |
|---|---|
| `/eb gui` | 銀行の画面を開く |
| `/eb money` | 自分の残高を表示 |
| `/eb deposit <数>`（`/ed <数>`） | 預ける |
| `/eb withdraw <数>`（`/ew <数>`） | 引き出す |
| `/eb send <数> <プレイヤー>` | **自分の残高から** 送金する。相手がオフラインでもよい（一度も参加していない人には送れない） |
| `/eb wallet`・`/eb book` | 自分用のウォレット・通帳を受け取る |
| `/eb blankwallet`・`/eb blankbook` | 持ち主が決まっていないウォレット・通帳を受け取る。最初に右クリックした人のものになるので、配布や村人取引での販売に使える |
| `/eb list` | 全員の残高を順位付きで表示 |
| `/eb ranking` | トップ10を表示 |
| `/eb ranking create` | 見ている看板をランキング看板にする |
| `/eb lobbyfix <プレイヤー> [force]` | 持ち物の手動復旧 |

!!! warning "残高を直接書き換えるコマンドはありません"
    調整が必要なときは、サーバーを止めてから `accounts.yml` の `accounts.<UUID>` を直します。先にバックアップを取ってください。

!!! note "ほかのプラグインとの連携"
    残高は `jp.casinoplugin.api.EmeraldAPI`（`isReady`・`getBalance`・`setBalance`・`deposit`・`withdraw`・`transact`）で読み書きします。自作プラグインからは、共通部品 `EmeraldBridge` を使えば CasinoPlugin の jar に依存せずに呼べます。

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
| `ranking` | ランキング（採掘・釣りなどの統計と報酬）。**既定は無効**。ミニゲーム鯖だけ有効にする（[ランキングのページ](../../economy/ranking/op.md)） | `modules/ranking.yml` |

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
    不要なゲームを `modules.<id>.enabled: false` にすると、そのコマンドとリスナーは登録されません。`bank` は他のモジュールが使うので、必ず `true` のままにします。

!!! info "設定ファイルの自動更新"
    起動時に `config.yml` と `modules/*.yml`（サーバー上にあるもの）を jar 内の最新版と突き合わせ、**足りない項目だけ** を既定値＋コメント付きで追記します（設定済みの値は変えません）。追記したときは更新前のファイルを `config.yml.bak` ・ `modules/lottery.yml.bak` のように同じ場所へ保存し、コンソールに追記した項目を出します。一度追記した項目を運営が消した場合は、次回から復活させません（記録: `.config-update-state.yml`）。宝くじの景品表（`prizes`）・ソロの卓一覧（`solo.tables`）は、既にあれば中身を足しません。`config-auto-update: false` で止められます。以前の版が作っていた `config-backups/` フォルダはもう使いません（消して構いません）。

## 権限ノード

管理用の権限は、モジュールごとに1つです。

| 権限 | 既定 | 用途 |
|---|---|---|
| `casino.admin` | OP | イベントの開始・停止、カジノ共通の管理ツール・管理メニュー |
| `emerald.admin` | OP | 銀行の全コマンド・看板の設置 |
| `poker.admin`・`blackjack.admin`・`tintiro.admin`・`yacht.admin`・`roulette.admin` | OP | 各ゲームの看板・地点・強制停止・管理メニュー・`lobbyfix` など |
| `slot.admin` | OP | スロットの看板・管理 |
| `slot.remote` | OP | スロット起動ロッドを受け取る |
| `kuzi.admin` | OP | 宝くじの購入コマンド・看板・管理 |
| `horseracing.admin`・`emhorse.admin` | OP | 競馬・育成馬の管理 |
| `quiz.admin` | OP | クイズの管理 |
| `quiz.use`（`quiz.daily`・`quiz.tower`・`quiz.ranking`） | 全員 | クイズを遊ぶ。遊ばせたくない人だけ `false` にする |

ランキングの権限（`ranking.*`）は[ランキングのページ](../../economy/ranking/op.md)を見てください。

!!! note "廃止した権限"
    `poker.admin.setup`・`poker.admin.control`・`poker.admin.debug`・`kuzi.reload`・`emerald.list` などの細かい権限は、上の権限にまとめました。

## コマンド一覧

### カジノ共通（イベント）

| コマンド | 説明 |
|---|---|
| `/casino event status` | イベントの状況を見る（全員可） |
| `/casino event start <種別> [分]` | イベントを始める（`casino.admin`） |
| `/casino event stop <種別>` | イベントを終える（`casino.admin`） |
| `/casino wand`・`/casino menu` | 管理ツールを受け取る・管理メニューを開く（`casino.admin`） |
| `/casino reload` | `config.yml` を読み直す（`casino.admin`） |

`/カジノ` でも同じです。イベントの種別と、不定期に始まる確率は `config.yml` の `events:` で決めます。

| 種別 | 内容 | 不定期開催の既定 |
|---|---|---|
| `slot-fever` | スロットの当たり確率アップ | ON（30分ごとに25%で抽選、10分間） |
| `horse-odds-up` | 競馬の的中配当 +50% | OFF |
| `poker-no-rake` | ソロポーカーの手数料なし | OFF |

### 各ゲーム

詳しいサブコマンドは、ゲームごとのページにあります。

| ゲーム | コマンド（別名） | プレイヤーが使えるもの |
|---|---|---|
| [ポーカー](../poker/op.md) | `/poker`（`/pk`・`/ポーカー`） | join・leave・start・status・action・doubleup・solo |
| [ブラックジャック](../blackjack/op.md) | `/blackjack`（`/ブラックジャック`） | join・leave・bet・start・status・action・doubleup・solo |
| [ルーレット](../roulette/op.md) | `/roulette`（`/rl`・`/ルーレット`） | solo・play・join・leave・start・status |
| [チンチロ](../tintiro/op.md) | `/tintiro`（`/ti`・`/チンチロ`） | join・leave・start・status・action・bet・solo |
| [ヨット](../yacht/op.md) | `/yacht`（`/ヨット`） | solo・quick・join・leave・start・status・action・jackpot |
| [スロット](../slot/op.md) | `/slot`（`/スロット`） | solo・status |
| [宝くじ](../lottery/op.md) | `/kuzi`（`/lottery`・`/宝くじ`） | solo・status |
| [競馬](../horseracing/op.md) | `/horseracing`（`/競馬`） | join・leave・start・status |
| [育成競馬](../emhorse/op.md) | `/emhorse`（`/育成馬`） | solo・status |
| [クイズ](../quiz/op.md) | `/quiz`（`/q`・`/クイズ`）・`/qd`・`/qt` | solo・join・leave・daily・tower・ranking・status |

## ほかのミニゲーム・ミニゲーム案内・あだ名 との連携

2026-11-07 から、カジノもミニゲーム共通の **参加中フラグ**（プレイヤーの PDC `mattari:active_game`）を使います。

| 内容 | 動き |
|---|---|
| 二重参加の防止 | ほかのミニゲーム（ベッドウォーズ・スプラ・オセロなど）に参加中の人は、カジノのゲーム（ブラックジャック・ポーカー・チンチロ・ヨット・ルーレットと各ソロ版）に入れません。カジノ参加中にほかのミニゲームへ入ることもできません |
| フラグの値 | `CasinoPlugin#<ゲーム>|【ゲーム名】`（ソロ版は通常版と同じ。例: `CasinoPlugin#blackjack|【ブラックジャック】`）。退出・切断で外れ、ログイン時に残っていれば自動で外します |
| ミニゲーム案内（Tutorial） | ロビーを使うゲームは参加中フラグの時間で、スロット・競馬・育成競馬・くじ・クイズタワーは遊んだとき（ベット・購入・出走登録・挑戦）に `tutorial record` で「遊んだ」に数えます。Tutorial が入っていないサーバーでは何もしません |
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
    `quiz.use` は最初から全員に許可されています。権限プラグインで `false` にしていないか確かめてください。

??? failure "賭け金の処理が動かない / 残高が反映されない"
    `bank` モジュールが有効になっているか確認してください。`bank` は共通通貨の基盤で、`modules.bank.enabled` が false だと他ゲームの賭け金・配当処理が機能しません。

??? failure "銀行の看板が反応しない"
    1行目が `[EmeraldBank]`、2行目が `gui`・`money`・`wallet`・`book`・`ランキング` のどれかになっているか確かめてください。文字を変えた看板は、管理メニューから登録し直します。

??? failure "プレイヤーがエメラルドを預けられない"
    名前・説明文・エンチャント・カスタムモデルが付いたエメラルドは預けられません。銀行の画面では数に入らず、`/eb deposit` では持っているだけで中止になります。

??? failure "残高がマイナスになっている"
    マイナスの残高を許す作りです。多発するときは、残高を書き換えている連携プラグインの設定を確かめてください（例：エフェクト祭壇の `ALLOW_NEGATIVE_BALANCE`）。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
