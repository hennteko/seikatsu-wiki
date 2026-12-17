<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。プレイヤーが操作するものはありません。</div>

# MattariBackup ― OP・運営ガイド { .page-op #mattaribackup-op }

MattariBackup の導入・設定・バックアップの中身・管理メニュー・戻し方をまとめます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | MattariBackup |
| バージョン | 1.2.1（pom.xml） |
| メインコマンド | `/mbackup`（エイリアス `/自動バックアップ`） |
| api-version | 26.2（26.2 以降のサーバーで読み込まれる） |
| 設定ファイル | `plugins/MattariBackup/config.yml`・`messages.yml`（文言） |
| 権限ノード | `mattaribackup.admin`・`mattaribackup.notify`（どちらも既定OP） |

## バックアップの流れ

1. **バックアップ前の処理**（既定：LuckPerms の権限データを JSON に書き出す）→ 指定秒数（既定10秒）待つ
2. `save-off` → `save-all flush`（ワールドを書き出し、以後の自動保存を止める）
3. 対象を zip に固める（別スレッド。`.part` に書いてから名前を変えるので、途中のファイルが完成品に見えることはない）
4. `save-on`（自動保存を戻す）
5. 古い世代の削除・別の場所へのコピー

- zip には「最後まで読めたファイル」だけを入れます。
- 空き容量が `min-free-gb`（既定5GB）より少ないときはバックアップしません。
- 実行中に同じバックアップは重ねて動きません。
- 中断や停止で残った `.part` は、次の起動時に消します。

## 導入手順

1. `MattariBackup` の jar を `plugins/` に置いて起動する。
2. `config.yml` の **時刻・保存先・サーバーの再起動時刻** を確認する（下の表）。
3. `/mbackup reload` で読み直し、`/mbackup status` で次回の時刻・保存先・空き容量を確認する。
4. 一度 `/mbackup now` で手動バックアップを取り、保存先に zip ができることを確認する。

!!! tip "保存先はサーバーのフォルダの外に"
    既定の保存先は `../バックアップ_生活鯖`（サーバーのフォルダの1つ上）です。サーバーのフォルダの中に置くと、サーバーごとコピーしたときにバックアップまで複製されるため、起動時に警告が出ます。

## config.yml 設定項目

| キー | 既定値 | 説明 |
|---|---|---|
| `schedule.times` | `["05:00"]` | バックアップする時刻（24時間表記・複数可） |
| `schedule.timezone` | Asia/Tokyo | 時刻の基準 |
| `schedule.on-startup-delay-minutes` | 0 | サーバー起動の何分後かにも1回バックアップする（0＝しない） |
| `schedule.restart-time` | `"17:00"` | サーバーの自動再起動の時刻（`""`＝設定なし） |
| `schedule.restart-margin-minutes` | 30 | 再起動の何分前からは、定時・起動後のバックアップを見送る（手動は見送らず注意だけ） |
| `auto-restart.enabled` | false | 定時（`schedule.restart-time`）にサーバーを再起動する |
| `auto-restart.pc-days` | `["毎日"]` | サーバーが止まったあとに PC も再起動する曜日（`["月"]`＝月曜だけ、`[]`＝しない） |
| `auto-restart.warn-seconds` | `[300, 60, 10]` | 何秒前に予告を出すか |
| `auto-restart.min-uptime-minutes` | 5 | 起動してからこの分数がたつまでは、定時になっても再起動しない |
| `destination` | `../バックアップ_生活鯖` | 保存先（サーバーのフォルダからの相対パス、または `D:/MCバックアップ` のような絶対パス） |
| `file-prefix` | 生活鯖 | zip の名前の先頭（例：`生活鯖_20261118_050000.zip`） |
| `keep-count` | 7 | 残す数（古いものから削除。0＝削除しない） |
| `min-free-gb` | 5 | 空き容量がこれより少ないときはバックアップしない（GB） |
| `copy-to` | `[]` | 作った zip を別の場所（別ドライブ・NAS など）にもコピー |
| `copy-keep-count` | 0 | コピー先で残す数（0＝keep-count と同じ） |
| `before-backup.delete-files` | LuckPerms の前回の書き出し | 先に消しておくファイル（`plugins` の中だけ） |
| `before-backup.commands` | `lp export mattaribackup-luckperms` | バックアップ前にコンソールで実行するコマンド |
| `before-backup.wait-seconds` | 10 | コマンドを実行してから zip を作り始めるまで待つ秒数 |
| `targets` | world・plugins・config・直下の yml/json/properties/bat/jar・eula.txt | バックアップに入れるもの（`*` を含むものはサーバー直下のファイルだけ） |
| `excludes` | session.lock・ログ・.bak・.tmp・bStats・LuckPerms の DB とライブラリ・DragonRTA のゲーム用ワールド ほか | 入れないもの（`*`＝フォルダをまたがない、`**`＝またぐ） |
| `zip.level` | 3 | 圧縮の強さ（1＝速い 〜 9＝小さい） |
| `zip.store-extensions` | mca・mcc・jar・zip・gz・png・ogg・dat | 圧縮せずに入れる拡張子（もともと圧縮済みのもの） |
| `notify.broadcast-to-players` | false | true＝全員に通知／false＝`mattaribackup.notify` を持つ人（OP）だけ |

!!! note "設定の自動追記"
    プラグインを更新すると、新しい項目は `config.yml`・`messages.yml` に自動で追加されます（今の値はそのまま）。ただし **`excludes` に自分で足した行・同梱で増えた行は、自動では入りません**（必要な行は config-version を上げたときの移行処理で足します）。

!!! warning "zip の名前について"
    `file-prefix` と同じ名前で始まる zip は、世代管理（`keep-count`）で消される対象です。手動で作った zip を保存先に置くときは、別の名前にしてください。

## 定時の再起動

1.2.0 から、`schedule.restart-time` の時刻にサーバーを再起動できます。予告（5分前・1分前・10秒前）を出し、`stop` と同じ方法で止めるので、すべてのプラグインとワールドのデータが保存されます。

| `pc-days` の設定 | 動き |
|---|---|
| 入っていない曜日 | サーバーだけを止め、起動 bat が15秒後に起動し直す |
| 入っている曜日（既定は毎日） | 目印のファイル `pc-restart.flag` を置いて止める → 起動 bat が `PC再起動.ps1` を呼ぶ → 同じ PC のほかのサーバーも止まったのを確かめてから PC を再起動する |

- ほかのサーバーが5分待っても止まらないときは、PC の再起動を見送って、サーバーだけを起動し直します。結果はサーバーのフォルダの `PC再起動.log` に残ります。
- 同じ PC で動いているサーバーには、**すべて** MattariBackup 1.2.0 以降を入れ、時刻と `pc-days` をそろえます。

!!! danger "オンにする前に"
    1. 起動 bat を、`PC再起動.ps1` を呼ぶ行の入った新しいものに替える（`PC再起動.ps1` も同じフォルダに置く）。
    2. Windows のタスクスケジューラの、PC を再起動するタスクを **無効** にする。残っていると、保存の途中で PC が再起動されます。

```text title="定時の再起動をオンにする（off でオフ）"
/mbackup restart on
```

```text title="1分後にサーバーだけ再起動する"
/mbackup restart now
```

```text title="1分後にサーバーを止めて PC も再起動する（ほかのサーバーも止めるか、同じコマンドを実行しておく）"
/mbackup restart pc
```

```text title="手動の再起動を取り消す"
/mbackup restart cancel
```

## LuckPerms のデータ

LuckPerms のデータベース（`luckperms-h2-v2.mv.db`）は動いている間ロックされて読めないため、バックアップからは外しています。代わりに、バックアップの前に `lp export mattaribackup-luckperms` で書き出した JSON（`plugins/LuckPerms/mattaribackup-luckperms.json.gz`）を入れています。

```text title="バックアップから戻した後、LuckPerms の権限を読み込む"
/lp import mattaribackup-luckperms
```

## 管理メニュー・管理ツール

```text title="管理ツール（ブレイズロッド）を受け取る"
/mbackup wand
```

```text title="管理メニューを開く"
/mbackup menu
```

管理ツールを **右クリック（統合版はタップ）** すると管理メニューが開きます。捨てると消えます（`/mbackup wand` で取り直し）。ミニゲームに参加中は受け取れません。

| ボタン | 内容 |
|---|---|
| 時計 | 待機中・実行中の状態と次回の時刻 |
| 今すぐバックアップ | `/mbackup now` と同じ |
| 中断 | 実行中のバックアップを中断（5秒以内に2回押し） |
| 設定状況をチャットに表示 | `/mbackup status` と同じ |
| バックアップ一覧をチャットに表示 | `/mbackup list` と同じ |
| リロード | `/mbackup reload` と同じ |

## コマンド

```text title="今すぐバックアップ（再起動が近いときは注意が出るが、そのまま実行する）"
/mbackup now
```

```text title="実行中のバックアップを中断"
/mbackup stop
```

```text title="設定状況・稼働状況（次回の時刻・保存先・空き容量・前回の結果・保存済みの数）"
/mbackup status
```

```text title="バックアップ一覧（新しい順）"
/mbackup list
```

```text title="設定を読み直す（実行中は不可）"
/mbackup reload
```

## 戻し方（例）

1. サーバーを止める。
2. 今のサーバーのフォルダを、念のため別の名前でコピーしておく。
3. 戻したい zip を開き、中の `world`・`plugins` などをサーバーのフォルダに上書きする（一部だけ戻すときは、そのフォルダ・ファイルだけ）。
4. サーバーを起動し、権限を戻すときは `/lp import mattaribackup-luckperms` を実行する。

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `mattaribackup.admin` | OP | `/mbackup`・管理ツール・管理メニュー |
| `mattaribackup.notify` | OP | バックアップの開始・完了の通知を受け取る（`broadcast-to-players` が false のとき） |

## トラブルシューティング

??? failure "定時にバックアップされない"
    `/mbackup status` で時刻と次回を確認してください。再起動時刻の `restart-margin-minutes` 分前に入る時刻は見送られます。空き容量が `min-free-gb` より少ないときも中止されます。

??? failure "LuckPerms の書き出しが失敗する"
    同じ名前のファイルがあると `lp export` は失敗します。`before-backup.delete-files` に前回のファイルが入っているか確認してください。

---

[🏠 ホームへ戻る](../../index.md){ .md-button }
