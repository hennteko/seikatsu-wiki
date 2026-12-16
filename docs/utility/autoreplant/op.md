<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# 自動植えなおし ― OP・運営ガイド { .page-op #autoreplant-op }

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | AutoReplant |
| バージョン | 1.0.0 |
| メインコマンド | `/autoreplant`（エイリアス `/自動植えなおし`） |
| 依存プラグイン | なし（あれば連携: TerrainTools） |
| 設定ファイル | `plugins/AutoReplant/config.yml`（新しい項目は起動時に自動で追加） |

入れるだけで全員が使えます。最初の設定は要りません。

## コマンド

| コマンド | 権限 | 内容 |
|---|---|---|
| `/autoreplant help` | 全員 | 使い方 |
| `/autoreplant status` | OP | 設定状況 |
| `/autoreplant reload` | OP | 設定の読み直し |

## 権限

| 権限 | 既定 | 内容 |
|---|---|---|
| `autoreplant.use` | 全員 | 右クリックでの収穫と植えなおし |
| `autoreplant.admin` | OP | `status`・`reload` |

## 設定（config.yml）

| 設定 | 既定値 | 内容 |
|---|---|---|
| `crops.作物名` | すべて `true` | `false` にすると、その作物では働かない |
| `hoe-range.enabled` | `true` | クワの範囲収穫を使うか |
| `hoe-range.radius.クワ名` | 鉄・金 1、ダイヤ・ネザライト 2、ほか 0 | 広がるマス数。0=1マス、1=3×3、2=5×5（最大4） |
| `to-inventory` | `false` | `true` にすると、収穫した物を直接持ち物に入れる（入りきらない分は落ちる） |
| `protect-farmland.players` / `mobs` | `true` / `true` | プレイヤー／動物・敵に畑を踏み荒らされないようにする |
| `sound` | `true` | 収穫の音 |
| `disabled-worlds` | `mmo`・`mattari_guild_atelier` | 働かないワールド（畑の保護も働かない） |

## 仕組みと、ほかのプラグインとの関係

- 収穫の前に「ブロックを壊すイベント」を出し、ほかのプラグインに止められた場所では収穫しません。
- ドロップの数はバニラと同じ計算です（手に持った道具の「幸運」も効く）。
- エフェクト祭壇の「ドロップ率2倍」が効きます。`to-inventory` を使っていても、増えた分は地面に落ちます。
- 整地ツールの専用ピッケルなどを持って収穫しても、まわりのブロックは壊れません。
- ミニゲームに参加している人（ロビーも含む）と、アドベンチャーモードでは働きません。クリエイティブでは植えなおすだけで、物は出ません。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
