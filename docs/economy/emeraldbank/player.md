<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# 銀行 ― 使い方 { .page-player #emeraldbank-player }

!!! success "このプラグインでできること"
    - エメラルドを口座に預ける・引き出す
    - ほかのプレイヤーに送金する
    - 残高ランキングを見る

!!! tip "ここが魅力"
    - 持ち物を圧迫せず、なくす心配もない
    - カジノなど、ほかの遊びでもそのまま使える

エメラルドを銀行口座に **預け入れ・引き出し・送金** できる経済プラグインです。手元のエメラルドを口座に預けておけば、インベントリを圧迫せず安全に管理できます。

<!-- 図:emeraldbank_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><rect x="-2.5" y="2" width="5" height="18" rx="1" fill="#a9743f"/><rect x="-20" y="-17" width="40" height="22" rx="2" fill="#c9964f" stroke="#3a3f4a" stroke-width="1.4"/><text x="0" y="-1.5" font-size="11.5" fill="#3a3f4a" text-anchor="middle" font-weight="700">銀行</text></g></svg><b>看板を押す</b><span>銀行の画面が開く</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>預ける</b><span>緑のボタン</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>安心</b><span>持ち物がスッキリ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M0 -14V12M-8 4L0 13L8 4" fill="none" stroke="var(--f-r)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(22 0) scale(0.9)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>引き出す</b><span>赤のボタン</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 通貨 | エメラルド（1個 = 1 E） |
    | できること | 預け入れ・引き出し・送金・残高確認・ランキング |
    | 便利アイテム | エメラルドウォレット / エメラルド通帳 |
    | メインコマンド | `/emerald`（エイリアス `/eb`、**`list` / `ranking` 以外はOP専用**） |
    | 一般プレイヤーの利用方法 | **`[EmeraldBank]` 看板の右クリック**、または所持しているウォレット／通帳の右クリック |

!!! warning "`/emerald` 系コマンドは原則OP専用です"
    `/emerald`（`/eb`）の `book` / `wallet` / `gui` / `money` / `deposit` / `withdraw` / `send` / `blankbook` / `blankwallet` は **すべて OP（または `emerald.admin` 権限）でないと拒否** されます。プレイヤーは下記の **ATM 看板** または **ウォレット／通帳アイテム** を経由して機能を利用してください（例外的に `list` と `ranking` だけは誰でも実行可能です）。

## 銀行のしくみ

<!-- 図:emeraldbank_図1 -->
<figure class="fig"><svg viewBox="0 0 360 112" role="img" aria-label="エメラルドの動き"><g transform="translate(40 44) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><text x="40" y="84" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">自分の持ち物</text><rect x="136" y="16" width="88" height="56" rx="10" fill="var(--f-pan)" stroke="var(--f-g)" stroke-width="2.5"/><g transform="translate(180 40) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><text x="180" y="90" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">銀行の残高</text><path d="M66 34L130 34" fill="none" stroke="var(--f-g)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M123.0 30.2L130 34L123.0 37.8" fill="none" stroke="var(--f-g)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M130 56L66 56" fill="none" stroke="var(--f-r)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M73.0 59.8L66 56L73.0 52.2" fill="none" stroke="var(--f-r)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="98" y="26" font-size="11.5" fill="var(--f-g)" text-anchor="middle" font-weight="700">預ける</text><text x="98" y="72" font-size="11.5" fill="var(--f-r)" text-anchor="middle" font-weight="700">引き出す</text><path d="M230 34L292 24" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M284.5 21.3L292 24L285.7 28.9" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M230 54L276 62" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M269.7 57.0L276 62L268.4 64.6" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="326" y="26" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">カジノ</text><text x="322" y="74" font-size="10.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ほかの人へ送る</text></svg><figcaption>1E は、エメラルド1個と同じです</figcaption></figure>
<!-- /図 -->

あなたの口座残高はサーバー側に保存されます。インベントリにあるエメラルドを **預け入れ** ると残高が増え、**引き出す** とエメラルドアイテムが手元に戻ります。残高はアイテムとして失う心配がなく、`/eb send` で他のプレイヤーへ送ることもできます。

!!! note "1 E = エメラルド1個"
    残高の単位「E」は通常のエメラルドアイテム1個に対応します。預け入れ・引き出し・送金はすべて **1以上の整数** で指定します。

## エメラルドを預け入れる

インベントリにあるエメラルドを口座に預けます。

| 方法 | 利用可否 | 説明 |
|---|---|---|
| **バンクGUI（緑ボタン）** | 全員可 | 看板 `gui` / ウォレット右クリックで開き、緑ボタンを押す（推奨） |
| `/eb deposit <数字>` | **OPのみ**（`/ed` も同様） | 指定した数のエメラルドを預け入れる |

- 例：OP は `/eb deposit 64` または `/ed 64` で64個を預け入れ。プレイヤーはバンクGUIから操作します。
- インベントリ内のエメラルドが足りない場合は、預けられる最大数が表示されます。

!!! warning "細工されたエメラルドは預けられません"
    名前・説明文（Lore）・エンチャント・カスタムモデルが付いた **細工済みエメラルド** は預け入れできません。預け入れたいときはインベントリから取り除いてください。通常のエメラルドのみが対象です。

## エメラルドを引き出す

口座残高からエメラルドアイテムを取り出します。

| 方法 | 利用可否 | 説明 |
|---|---|---|
| **バンクGUI（赤ボタン）** | 全員可 | 看板 `gui` / ウォレット右クリックで開き、赤ボタンを押す（推奨） |
| `/eb withdraw <数字>` | **OPのみ**（`/ew` も同様） | 指定した数のエメラルドを引き出す |

!!! tip "インベントリが満杯でも安心"
    引き出した分がインベントリに入りきらない場合、あふれた分は **足元に自動でドロップ** され、その旨がチャットに表示されます。アイテムが消失することはありません。

## 残高を確認する

| 方法 | 利用可否 | 説明 |
|---|---|---|
| 通帳を右クリック / ウォレットを持ち替え | 全員可 | 残高がチャット表示／lore に反映（推奨） |
| `[EmeraldBank]` 看板（`money`）を右クリック | 全員可 | 残高をチャットに表示 |
| `/eb money` | **OPのみ** | 自分のエメラルド残高をチャットに表示 |

## エメラルドを送金する

他のプレイヤーへエメラルドを送れます。相手がオフラインでも送金可能です。

| コマンド | 利用可否 | 説明 |
|---|---|---|
| `/eb send <数字> <プレイヤー名>` | **OPのみ** | 指定プレイヤーへエメラルドを送金 |

!!! note "一般プレイヤーは運営にご相談ください"
    `/eb send` は OP 専用のため、一般プレイヤー間の自由送金は現バージョンでは行えません。送金が必要な場合は運営にご相談ください（運営が代行送金を行う想定です）。

- 例：`/eb send 100 Steve` で Steve に100 E を送金します。
- 自分の残高が足りない場合は送金できません。
- 自分自身への送金はできません。
- 相手がオンラインのときは、受け取った旨が相手にも通知されます。

## 残高ランキング

サーバー内の残高ランキングを確認できます。

| コマンド | 説明 |
|---|---|
| `/eb list` | 全プレイヤーの残高一覧をチャットに表示 |
| `/eb ranking` | エメラルドバンク残高ランキング（トップ10）を表示 |

- `/eb ranking` は **トップ10** を、1位🥇・2位🥈・3位🥉のメダル付きで表示します。
- `/eb list` は登録されている全プレイヤーの残高を順位付きで表示します。

## エメラルドウォレット

OP が `/eb wallet` で発行する（または `[EmeraldBank]` 看板の `wallet` を右クリックして発行する）、**残高がリアルタイムに表示されるアイテム**（金インゴット）です。

- 持ち替える（手に持つ）たびに、表示されている残高が最新の値に更新されます。
- ウォレットを **右クリック** すると、そのままバンクGUIが開きます。
- ウォレットには所有者が記録されており、他人のウォレットは使用できません。

## エメラルド通帳

OP が `/eb book` で発行する（または `[EmeraldBank]` 看板の `book` を右クリックして発行する）、残高を確認できるアイテム（紙）です。

- 通帳を **右クリック** すると、そのときの残高がチャットに表示されます。
- 持ち替えたときや、預け入れ・引き出し・送金をしたときに表示が自動更新されます。

## バンクGUI

ボタンを押すだけでエメラルドを出し入れできる画面です。

- 開き方：`/eb gui` コマンド、または **ウォレットを右クリック**、もしくは **ATM看板（`gui` タイプ）の右クリック**。
- **緑のボタン**（預け入れ）… 1個 / 10個 / 64個 / 全額。
- **赤のボタン**（引き出し）… 1個 / 10個 / 64個 / 全額。
- 中央のダイヤモンドに現在の残高が表示されます。
- バリア（閉じる）ボタンでGUIを閉じられます。

## ATM看板

街中や拠点に設置された `[EmeraldBank]` 看板を右クリックすると、コマンドを打たずに銀行機能を呼び出せます。

| 看板タイプ（2行目） | 効果 |
|---|---|
| `wallet` | エメラルドウォレットを発行 |
| `book` | エメラルド通帳を発行 |
| `gui` | バンクGUIを開く |
| `money` | 自分の残高をチャットに表示 |

ATM看板の設置は OP のみが可能です。

## コマンド一覧（OP / プレイヤー区分つき）

| コマンド | エイリアス | 公開範囲 | 説明 |
|---|---|---|---|
| `/eb book` | `/emerald book` | OPのみ | エメラルド通帳を入手 |
| `/eb wallet` | `/emerald wallet` | OPのみ | エメラルドウォレットを入手 |
| `/eb gui` | `/emerald gui` | OPのみ | バンクGUIを開く |
| `/eb money` | `/emerald money` | OPのみ | 残高をチャットで確認 |
| `/eb deposit <数字>` | `/ed <数字>` | OPのみ | エメラルドを預け入れ |
| `/eb withdraw <数字>` | `/ew <数字>` | OPのみ | エメラルドを引き出し |
| `/eb send <数字> <プレイヤー>` | `/emerald send ...` | OPのみ | エメラルドを送金 |
| `/eb list` | `/emerald list` | **全員** | 全プレイヤーの残高一覧を表示 |
| `/eb ranking` | `/emerald ranking` | **全員** | 残高ランキング（トップ10）を表示 |

!!! note "`/eb` と `/emerald` は同じコマンド"
    `/eb` は `/emerald` のエイリアスです。どちらで実行しても動作は同じです。`/ed` と `/ew` はそれぞれ `/eb deposit` と `/eb withdraw` の専用ショートカット（コマンド自体に `permission: emerald.admin` が設定されており、OPまたは `emerald.admin` 権限が必要です）。

## よくある質問

??? question "預け入れようとしても「細工されたエメラルド」と言われます"
    名前・説明文・エンチャント・カスタムモデルなどが付いた特殊なエメラルドはインベントリにあると預け入れがブロックされます。それらを別の場所に移してから、通常のエメラルドだけで預け入れてください。

??? question "全額引き出したらアイテムが地面に落ちました"
    インベントリに入りきらなかった分は消えずに足元へドロップされます。拾い直せば問題ありません。チャットにもドロップ個数が表示されます。

??? question "オフラインのプレイヤーに送金できますか？"
    できます。`/eb send` はオフラインのプレイヤーにも送金可能です。相手は次回ログイン時に残高が増えています。

??? question "残高がマイナスになっています"
    EmeraldBank はマイナス残高（借金）に対応した設計です。送金や他プラグインの処理によって残高がマイナスになる場合があります。詳細は運営にご確認ください。

??? question "他人のウォレットを右クリックしたら使えませんでした"
    ウォレットと通帳には所有者が登録されています。自分名義のもの以外は使用できません。`/eb wallet` で自分用のウォレットを発行してください。

---

このプラグインの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
