<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。使い方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# 個人ストレージ ― OP・運営ガイド { .page-op #personalstorage-op }

PersonalStorage の導入・コマンド・config・データ保存・権限をまとめます。

## 基本情報

!!! success "グローバルストレージ（GlobalStorage2）に統合しました（2026-12-15）"
    個人ストレージは単独のプラグインではなくなり、**GlobalStorage2 の中の機能** として動きます。`PersonalStorage.jar` は不要です（入れたままだと、二重に動くのを防ぐため統合版の個人ストレージは起動しません）。配布済みの本・コマンド・権限はそのまま使えます。

| 項目 | 値 |
|---|---|
| 入っているプラグイン | **GlobalStorage2**（グローバルストレージ） |
| メインコマンド | `/ps`（エイリアス `/personalstorage`・`/個人ストレージ`、OP / `ps.admin`） |
| プレイヤー操作 | 「個人ストレージ」の本を右クリック（権限不要） |
| 設定 | `plugins/GlobalStorage2/config.yml` の `personal:` |
| データ保存 | `plugins/GlobalStorage2/personal/playerdata/<UUID>.json`（プレイヤーごと） |

!!! info "仕組み"
    プレイヤーごとに独立した無限スタック倉庫を提供します。アクセスは **配布した本の右クリック** で行い、コマンドは原則OP用です。データは UUID ごとの JSON にシリアライズ保存され、外部DBは不要です。

## 導入・移行手順

1. GlobalStorage2 を新しい jar に入れ替える。
2. `plugins/` から **`PersonalStorage.jar` を外す**（データフォルダ `plugins/PersonalStorage/` は消さない）。
3. サーバーを起動すると、`plugins/PersonalStorage/playerdata/` が `plugins/GlobalStorage2/personal/playerdata/` へ自動でコピーされ、禁止ワールド・統合版の開き方の設定も `personal:` へ引き継がれる（コンソールに「旧 PersonalStorage から個人ストレージのデータを N 人分引き継ぎました」と出る）。
4. 動作を確認できたら、`plugins/PersonalStorage/` は消してかまわない。
5. まだ本を持っていないプレイヤーには `/ps give <プレイヤー>` で配る。

## コマンド

すべて `ps.admin`（既定OP）が必要です（本の右クリックは権限不要）。

| コマンド | 説明 |
|---|---|
| `/ps give` | 自分に「個人ストレージ」の本を取得する（プレイヤー実行時） |
| `/ps give <プレイヤー>` | 指定プレイヤーに本を配布する（オンラインのみ） |
| `/ps open` | 自分の倉庫GUIを開く（プレイヤー専用） |
| `/ps save` | ログイン中プレイヤーのデータを手動でバックアップ保存する |
| `/ps ngworld <ワールド名>` | 本を使用禁止にするワールドを追加する（config保存） |
| `/ps okworld <ワールド名>` | 使用禁止ワールドから解除する（config保存） |

!!! note "usage 表記との差異"
    `plugin.yml` の usage 表記は `/ps <give|open>` のみですが、実際には上記6サブコマンド（`save` / `ngworld` / `okworld` を含む）が実装されています。タブ補完にも対応しています。

## config.yml（GlobalStorage2 の `personal:`）

```yaml
personal:
  # 個人ストレージの本を使えないワールドのリスト
  ng-worlds:
    - "example_world_disable"
  bedrock:
    # 本を手に持ってしゃがむと開く（統合版）
    open-by-sneak: true
    # 本を手に持って叩く（左クリック）と開く（統合版）
    open-by-left-click: true
```

| キー | 既定値 | 説明 |
|---|---|---|
| `personal.ng-worlds` | `["example_world_disable"]` | この一覧のワールドでは本を右クリックしても倉庫を開けない（「このワールドでは使用できません。」と表示） |
| `personal.bedrock.open-by-sneak` | `true` | 統合版で、本を持ってしゃがむと開く |
| `personal.bedrock.open-by-left-click` | `true` | 統合版で、本を持って叩くと開く |

- 既定値の `example_world_disable` はダミーのワールド名です。実在ワールドを禁止したい場合は `/ps ngworld <ワールド名>` で追加してください（`/ps okworld` で解除）。
- ワールド名は **大文字・小文字を区別** します。コマンド引数は正確に一致させてください。

!!! info "設定ファイルの自動更新"
    起動時に、サーバー上の `config.yml` を jar 内の最新版と突き合わせ、**足りない項目だけ** を既定値＋コメント付きで自動追記します（設定済みの値は変えません。追記したときは更新前を同じ場所の `.bak` に保存し、コンソールに追記した項目を出します）。一度追記した項目を運営が消した場合は、次回から復活させません（記録: `.config-update-state.yml`）。プラグインを更新しても設定ファイルを消して作り直す必要はありません（2026-11-07 から）。`personal.ng-worlds` は `/ps ngworld` / `okworld` コマンドでも追記・保存されます。

## データ保存

- 保存先: `plugins/GlobalStorage2/personal/playerdata/<UUID>.json`。各アイテムは Bukkit シリアライズ → Base64 文字列＋数量（`long`）で保持し、エンチャント等のメタ情報も保存されます。
- 保存タイミング: **5分ごとの自動保存**（非同期）／`/ps save`（手動）／**プレイヤー退出時**（保存してメモリ解放）／サーバー停止時。
- ログイン中プレイヤーのデータのみメモリに保持する設計です。

## 権限ノード

| 権限 | 既定 | 用途 |
|---|---|---|
| `ps.admin` | OP | `/ps` の全コマンド（give / open / save / ngworld / okworld）とタブ補完 |

!!! note "本の使用に権限は不要"
    「個人ストレージ」の本の右クリックには権限チェックがありません。本を配布されたプレイヤーは誰でも自分の倉庫を開けます（NGワールドでのみブロック）。

## 注意・既知の制限

!!! warning "サーバー種別・バージョン表記"
    GUI判定や表示に Adventure API を使用するため **Paper 系サーバーが前提** です（素の Spigot では動作しない可能性があります）。また `plugin.yml` の `api-version` がこのプロジェクト独自の表記（`26.1.2`）になっており、環境によっては読み込みに注意が必要です。

!!! note "運用上の留意点"
    - 1種類あたり実質無制限に保管できるため、サーバー経済への影響を考慮して配布範囲を決めてください。
    - 機能は収納・取り出しのみで、カテゴリ分け・検索・自動収納などはありません（高度な共有倉庫が必要な場合は GlobalStorage を併用）。
    - 持ち物に少ししか空きが無いときに取り出すと、入った分が倉庫から減らず増えてしまう不具合がありました。GlobalStorage2 1.3.0（2026-12-16）で直しています。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
