<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。読み方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# SurvivalTutorial ― OP・運営ガイド { .page-op #survivaltutorial-op }

SurvivalTutorial の導入・本文の変え方・管理メニュー・config・管理コマンド・権限をまとめます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | SurvivalTutorial |
| バージョン | 1.0.0（pom.xml） |
| メインコマンド | `/stutorial`（別名 `/stut`・`/サバイバル案内`）。OP専用 |
| api-version | 26.1.2 |
| 設定ファイル | `config.yml`・`messages.yml`（本文と文言） |
| データ | `data.yml`（完了した人・一時的に預かったアイテム） |
| 権限ノード | `survivaltutorial.admin`（既定OP）・`survivaltutorial.use`（既定 全員） |

## 導入手順

1. `SurvivalTutorial` の jar を `plugins/` に置いて起動する。
2. `config.yml` の `worlds` がサバイバルワールドの名前と合っているか確認する（既定：`world`・`world_nether`・`world_the_end`）。
3. 本文は `messages.yml` の `tutorial.lines` で変える。
4. `/stut status` で設定状況を確認し、管理メニューの「自分で試す（報酬なし）」で表示を確かめる。

## 本文の変え方

`messages.yml` の `tutorial.lines` に、上から順に1行ずつ表示する文章を並べます。**最後の行を表示した時点で完了** です。行の追加・削除・並べ替えは自由で、`&` のカラーコードが使えます。変更後は `/stut reload` で反映します。

## チュートリアルの動き

- **自動開始**：まだ完了していない人が対象ワールドに入ったとき（ログイン時・ワールド移動時・リスポーン時に判定）、少し待ってから始まります。スペクテイターには始まりません。
- **中断**：ログアウト・ワールドの移動・死亡・ゲームモードの変更で中断し、次は最初から表示されます。
- **本**：読み進め用の本は、捨てる・移動・持ち替え・コンテナへの収納ができません。本を持たせるときにインベントリが満杯なら手に持っていた物を預かり（`data.yml` にすぐ保存）、終わったら返します。クラッシュしても次回ログイン時に返します。
- **報酬**：最後まで読んだ人に、初回だけ渡します（2回目以降は「報酬は初回のみ」と表示）。

## 管理メニュー・管理ツール

```text title="管理ツール（ブレイズロッド）を受け取る"
/stut wand
```

```text title="管理メニューを開く"
/stut menu
```

管理ツールを右クリック（統合版はタップ）すると管理メニューが開きます。捨てると消えます（`/stut wand` で取り直し）。

| ボタン | 内容 |
|---|---|
| 設定状況 | `/stut status` と同じ |
| リロード | 設定ファイルを読み直す |
| 自動開始：ON/OFF | 自動開始の切り替え（`auto-start.enabled`） |
| 自分で試す（報酬なし） | 自分でチュートリアルを読んで表示を確認する |

## config.yml 設定項目

| キー | 既定値 | 説明 |
|---|---|---|
| `worlds` | world, world_nether, world_the_end | チュートリアルの対象ワールド |
| `auto-start.enabled` | true | 未完了の人が対象ワールドに入ったとき自動で開始する |
| `auto-start.delay-ticks` | 40 | 開始までの待ち時間（tick。参加メッセージに埋もれないように） |
| `chat.clear-lines` | 20 | 開始時にチャットへ入れる空行の数 |
| `click.cooldown-ms` | 500 | 次の行へ進むクリックの間隔（二重判定を防ぐ） |
| `click.left-click` | true | 左クリック（統合版スマホのタップ）でも次へ進める |
| `book.material` | BOOK | 読み進めるときに持たせるアイテム |
| `reward.material` / `amount` / `display-name` | BREAD / 64 / パン | 最後まで読んだときの報酬（初回のみ） |

`config.yml`・`messages.yml` に新しい項目が増えたときは、起動時に自動で追記されます（今の値はそのまま）。

## 管理コマンド

```text title="指定したプレイヤーにチュートリアルを始めさせる"
/stut start <プレイヤー>
```

```text title="完了記録を消す（10秒以内にもう一度実行で確定。次に対象ワールドへ入ると再び始まり、報酬も再度もらえる）"
/stut reset <プレイヤー>
```

```text title="設定状況（対象ワールド・行数・報酬・自動開始・読んでいる人・完了者数・返却待ち）"
/stut status
```

```text title="設定ファイルを読み直す"
/stut reload
```

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `survivaltutorial.admin` | OP | 管理コマンド・管理ツール・管理メニュー |
| `survivaltutorial.use` | 全員 | チュートリアルの自動開始と読み進め（外すとその人には始まらない） |

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[← SurvivalTutorial 概要へ](index.md){ .md-button }
