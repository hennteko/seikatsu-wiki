<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# Zinro ― OP・運営ガイド { .page-op #zinro-op }

Zinro（Minecraft人狼プラグイン）の導入・初期設定・config・権限・管理コマンドをまとめます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | Zinro |
| バージョン | 1.4.0 |
| api-version | 26.1.2 |
| メインコマンド | `/zinro`（エイリアス `/zr`・`/人狼`） |
| 依存プラグイン | なし |
| 設定ファイル | `plugins/Zinro/config.yml` |

!!! note "対応環境"
    Paper 1.26.x（api-version `26.1.2`）で動作します。プラグインが赤色で読み込まれない場合は、サーバーのJavaバージョンを確認してください（Paper 26.1 系は Java 25 が必要です）。

## 導入手順

1. ビルドした `Zinro` のJARファイルをサーバーの `plugins/` フォルダに配置する。
2. サーバーを起動すると `plugins/Zinro/config.yml` が自動生成される。
3. 後述の初期設定（位置設定・占い看板・ゲート看板）を行う。
4. 各設定コマンドは実行時に自動保存されます。`config.yml` を直接編集した場合は `/zinro reload` で再読み込みします。

## 初期設定

### 1. 位置の設定

OP権限で、設定したい場所に **立った状態** で以下を実行します（実行位置が座標として保存されます）。

```text title="初期スポーン地点（途中抜け時などの戻り先）"
/zinro setstartspawn
```

```text title="ロビー（ゲーム開始前の待機場所）"
/zinro setlobby
```

```text title="ゲームフィールド（開始時のテレポート先）"
/zinro setspawn
```

### 2. フィールド範囲の設定（任意）

スケルトン（エメラルドの番人）をフィールド範囲内にランダム出現させたい場合に設定します。

```text title="フィールド範囲の角1"
/zinro setfield 1
```

```text title="フィールド範囲の角2"
/zinro setfield 2
```

!!! tip "スケルトン出現範囲について"
    `setfield` で `pos1`・`pos2` を設定すると、その範囲内にスケルトンがランダム出現します。未設定の場合は `config.yml` の `skeleton.spawn` 座標を中心に、`skeleton.spawn_radius` の半径内へ出現します。

### 3. 占い看板の設置

占いアイテムを使うための看板を、参加人数分（最大20個）設置します。設置したい看板を見ながら実行します。

```text title="占い看板を番号1で登録"
/zinro setboard 1
```

```text title="占い看板を番号2で登録"
/zinro setboard 2
```

（以下、3〜19も同様に実行）

```text title="占い看板を番号20で登録"
/zinro setboard 20
```

看板番号は1〜20まで。例えば10人プレイなら看板を10個設置します。ゲーム開始時に各看板へプレイヤー名が自動で割り当てられます。

### 4. ゲート看板の作成

プレイヤーが右クリックで参加・退出できる看板を設置します。看板を見ながら以下のコマンドで登録します（テキストはプラグインが自動書き込みします）。

```text title="参加看板として登録（テキストは自動書き込み）"
/zinro setsign join
```

```text title="退出看板として登録"
/zinro setsign leave
```

```text title="ショップ看板として登録（任意）"
/zinro setsign shop
```

```text title="開始看板として登録（クリックでゲーム開始）"
/zinro setsign start
```

登録するとプラグインが `[人狼]` / `▶クリックで参加`（参加看板）や `[人狼]` / `▶クリックで退出`（退出看板）などのテキストを自動で書き込みます。手書きによる自動登録は廃止されています。

```text title="看板の登録を解除（視線先の看板を自動判別）"
/zinro setsign delete
```

`setsign delete` は、視線先（5ブロック以内）の看板がゲート看板（参加／退出／ショップ／開始）か占い看板かを自動判別して登録を解除し、看板のテキストも消去します。

!!! success "ゲート看板は複数設置できます（v更新）"
    参加・退出・ショップ・開始の各ゲート看板を **複数拠点に設置** できるようになりました。`/zinro setsign <join|leave|shop|start>` は上書きではなく **追記** され、`/zinro setsign delete` は視線先の1枚だけ解除します。人数表示（4行目）も全枚数が同時に更新されます。**旧形式（`signs.<種別>.world/x/y/z` の単一座標）は起動時に自動で `signs.<種別>`（`"ワールド名,x,y,z"` のリスト）へ移行されます。設定のやり直しは不要**です（占い看板の `boards.board_1〜20` は従来どおり番号ごとの座標です）。

!!! tip "設定は自動保存されます"
    `setsign`・`setboard`・`setstartspawn`・`setlobby`・`setspawn`・`setfield` などの設定コマンドは実行時に自動保存されます。`/zinro save` コマンドはありません。`config.yml` を直接編集した場合のみ `/zinro reload` を実行してください。

## config.yml 主要項目

```yaml
time:
  day: 60
  night: 60

skeleton:
  health: 4.0
  spawn_radius: 50
  spawn:
    world: world
    x: 0.0
    y: 64.0
    z: 0.0

game:
  lobby_return_time: 10

role_distribution:
  # 人数ごとの配役
```

| キー | 既定値 | 説明 |
|---|---|---|
| `time.day` | 60 | 昼時間（秒） |
| `time.night` | 60 | 夜時間（秒） |
| `skeleton.health` | 4.0 | スケルトン（エメラルドの番人）の体力 |
| `skeleton.spawn_radius` | 50 | スケルトン出現半径（フィールド範囲未設定時に使用） |
| `skeleton.spawn` | world (0,64,0) | スケルトン出現の中心座標 |
| `game.lobby_return_time` | 10 | ゲーム終了後にロビーへ戻るまでの待ち時間（秒） |
| `locations.spawn / lobby / field` | （未設定） | 各位置座標。`/zinro setstartspawn`・`/zinro setlobby`・`/zinro setspawn` で自動保存 |
| `field_area.pos1 / pos2` | （未設定） | フィールド範囲。`/zinro setfield 1`・`/zinro setfield 2` で自動保存 |
| `boards.board_1 〜 board_20` | （未設定） | 占い看板の座標。`/zinro setboard` で自動保存 |
| `role_distribution.<人数>` | 2〜20人分を同梱 | 人数ごとの役職配分 |

### 配役設定（`role_distribution`）

プレイヤー人数（2〜20）ごとに各役職の人数を指定します。役職キーは `werewolf`（人狼）／`villager`（村人）／`vampire`（吸血鬼）／`lunatic`（狂人）／`affiliate`（狼付き）／`cupid`（キューピット）です。

```yaml
role_distribution:
  10:
    werewolf: 2
    villager: 5
    vampire: 1
    lunatic: 1
    affiliate: 1
```

!!! warning "配役の合計人数に注意"
    各役職の合計人数がプレイヤー人数と一致する必要があります。一致しない場合はゲーム開始時にエラーになります。人狼を増やしたいときは村人を減らすなど、合計が合うように調整してください。

!!! note "ショップ価格について"
    ショップアイテムの価格はプラグイン内部で固定されています（例: 人狼の斧 3E、占いの心 6E など）。同梱の `config.yml` には価格を変更する項目は含まれていません。

## 権限ノード

| 権限 | 既定 | 用途 |
|---|---|---|
| `zinro.admin` | OP | 管理・セットアップコマンドすべて |

!!! note "プレイヤー向けの権限"
    `/zinro join`・`/zinro leave`・`/zinro start`・`/zinro status`・`/zinro shop`・`/zinro vote` は **権限不要で全プレイヤーが使えます**（`join`・`leave`・`start` はゲート看板と同等、`shop` は看板・ショップの杖と同等、`vote` は投票用紙と同等）。それ以外の設定・管理コマンドは `zinro.admin`（OP）が必要です。

## 管理コマンド

設定・管理コマンドは `zinro.admin` 権限が必要です（`join` / `leave`（自己離脱）/ `start` / `status` は全員可）。

| コマンド | 権限 | 説明 |
|---|---|---|
| `/zinro join` / `leave` / `start` / `status` | 全員 | 参加 / 退出 / 開始（ゲート看板と同等）/ 設定状況の確認 |
| `/zinro shop` | 全員 | ショップを開く（試合中・生存中。看板・ショップの杖と同等） |
| `/zinro vote [player]` | 全員 | 投票画面を開く／直接投票（昼・生存中。投票用紙と同等） |
| `/zinro stop` | admin | ゲームを強制終了する |
| `/zinro wand` | admin | 管理ツールを受け取る（右クリックで管理メニュー。ロビー待機中も受け取れる。試合中は不可で、試合開始時に回収・ロビーから抜けると手元に戻る） |
| `/zinro menu` | admin | 管理メニューを開く |
| `/zinro setstartspawn` | admin | 初期スポーン地点を現在地に設定 |
| `/zinro setlobby` | admin | ロビー地点を現在地に設定 |
| `/zinro setspawn` | admin | ゲームスポーン地点を現在地に設定 |
| `/zinro setfield <1\|2>` | admin | フィールド範囲を現在地に設定 |
| `/zinro setboard <1-20>` | admin | 見ている看板を占い看板として登録 |
| `/zinro setsign <join\|leave\|shop\|start>` | admin | 視線先の看板をゲート／開始看板として登録 |
| `/zinro setsign delete` | admin | 視線先の看板（ゲート看板・占い看板）の登録を解除 |
| `/zinro leave <player>` | admin | 指定プレイヤーをロビーから強制離脱させる |
| `/zinro reload` | admin | 設定を再読み込みする |
| `/zinro lobbyfix <player> [force]` | admin | ロビー入室前の持ち物が戻らないときの復旧（`force` で退避データを破棄しロックのみ解除） |

!!! note "設定の保存・`/zinro setstart` について"
    各設定コマンドは実行時に自動保存されるため、`/zinro save` コマンドは存在しません。また旧 `/zinro setstart` は廃止され、開始看板の登録は `/zinro setsign start` に統一されています。

## 運営の流れ

1. プレイヤーがゲート看板からロビーに参加するのを待つ（最低2人）。
2. `/zinro start` でゲームを開始する。役職割り当て・看板へのプレイヤー名表示・フィールドへのテレポートが自動で行われます。
3. 昼夜サイクルが自動進行します。勝敗が決まるとゲームが終了し、約10秒後に全員がロビーへ戻ります。
4. 異常時は `/zinro stop` で強制終了できます。

## トラブルシューティング

??? failure "ゲームが開始できない"
    最低2人がロビーに参加しているか、`spawn`・`lobby`・`field` の位置が設定済みか、プレイヤー数分の占い看板が設置済みかを確認してください。`/zinro setboard <1-20>` で看板を追加できます。

??? failure "スケルトン（エメラルドの番人）が出現しない"
    `/zinro setfield` でフィールド範囲を設定するか、`config.yml` の `skeleton.spawn` 座標を設定してください。スケルトンは夜の時間にのみ、10秒ごとに出現します。

??? failure "占いアイテムが使えない"
    占い看板が `/zinro setboard` で人数分設置されているか確認してください。占いの心・騎士の加護・霊媒の遺灰は、設置済みの占い看板に向かって右クリックして使用します。

??? failure "プラグインが赤色（読み込み失敗）で表示される"
    サーバーのJavaバージョンが古い可能性があります。Zinroが要求するバージョンに合わせてJavaを更新してください。

??? failure "設定変更が反映されない"
    `config.yml` を直接編集した場合は `/zinro reload` を実行してください。`setsign`・`setboard`・各位置設定などのコマンドで変更した場合は実行時に自動保存されるため、保存操作は不要です。

## 実装・ドキュメントに関する注意

!!! warning "同梱ドキュメントとコマンド体系の差異"
    Zinroには複数の同梱ドキュメント（README.md・SETUP_GUIDE.md・QUICKSTART.md・各種PHASEレポートなど）が含まれていますが、内容が古く現行バージョンと食い違う箇所があります。**このWIKIは現行コード（v1.4.0）の実装を正としています。** 特に次の点に注意してください。

    - `/zinro config`・`/zinro setup ...`・`/zinro save`・`/zinro setstart` といったコマンドは、現行コードには **存在しません**。投票は投票用紙GUIまたは `/zinro vote`（全員可）で行います。参加・退出・開始は `/zinro join`・`/zinro leave`・`/zinro start`（全員可）またはゲート看板で行えます。位置設定は `/zinro setstartspawn`・`/zinro setlobby`・`/zinro setspawn`・`/zinro setfield` です。開始看板の登録は `/zinro setsign start`、看板の登録解除は `/zinro setsign delete` です。設定は実行時に自動保存されます。
    - `config.yml` の `role_distribution` 説明コメントに `SEER`・`MEDIUM`・`KNIGHT` という役職名が挙げられていますが、現行の役職定義（村人・狼付き・人狼・狂人・吸血鬼・キューピット）には含まれず、配役には登場しません。占い・霊媒・騎士の役割はショップアイテム（占いの心・霊媒の遺灰・騎士の加護）で再現されます。
    - 価格変更コマンドや `shop_prices` 設定は現行の同梱 `config.yml` には含まれません。ショップ価格は固定です。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }

## 管理ツールの範囲表示

管理ツールは `/zinro wand`（OP）で受け取れます。

!!! info "範囲の表示"
    管理ツールを **手に持っている間**、設定中のフィールドの範囲が粒子の枠で表示されます（持っている本人にだけ見えます）。黄緑の枠＝範囲、水色の線＝目の高さの境目、黄色の小さな枠＝片方の角だけ設定済みのとき。
    表示するフィールドは、管理メニューの1段目の「フィールド」ボタンで切り替わります。表示をやめたいときは `/mgmenu admin` の共通設定で切れます（全ゲーム共通）。
