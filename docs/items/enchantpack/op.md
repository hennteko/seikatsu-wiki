<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# エンチャントプラス ― OP・運営ガイド { .page-op #enchantpack-op }

## 概要

| 項目 | 値 |
|---|---|
| 正式名称 | エンチャントプラス（2.0.0 で「エンチャントパック」から変更） |
| バージョン | 2.2.0 |
| プラグイン名・データフォルダ | `EnchantPack`（前のまま。設定とアイテムを引き継ぐため） |
| メインコマンド | `/enchantplus`（エイリアス `/エンチャントプラス`・`/エンチャントパック`・`/enchantpack`・`/ep`・`/eanvil`・`/customenchants`・`/cenchants`） |
| そのほかのコマンド | `/enchant`（エイリアス `/customenchant`）・`/enchantvillager`（エイリアス `/evillager`・`/enchantmerchant`） |
| 設定ファイル | `plugins/EnchantPack/config.yml` |
| 入れているサーバー | ミニゲーム鯖・サバイバル鯖（設定ファイルと商人は、サーバーごとに別） |
| 前提プラグイン | なし（LuckPerms・Floodgate・Geyser があれば使う） |

!!! info "2.2.0 で変わったこと"
    管理ツールと管理メニューを追加しました。`config.yml` を開かなくても、ON・OFF や数値をゲームの中で変えられます。

!!! info "2.1.0 で変わったこと"
    - 統合版でも、通常の金床で独自エンチャントを付けられるようにしました。金床から専用の画面は開きません（`anvil.bedrock-click` が前の既定値 `custom` のときは、起動時に `normal` に変わります）。
    - ポータブル金床で、専用の画面ではなく通常の金床が開くようにしました。
    - 通常の金床で独自エンチャントを付けるときに、名前の変更も一緒にできるようにしました。

!!! info "2.0.1 で変わったこと"
    経験値取得倍率が、敵を倒したとき・ブロックを掘ったとき・釣りのときに二重にかかっていた不具合を直しました。経験値を受け取るときに1回だけ、設定どおりの割合で増えます（端数は、その割合の確率で1増えます）。

!!! info "2.0.0 で変わったこと"
    - **EnchantPlus（19種）と CustomEnchants（6種）の2つのモジュールを1つにまとめました。** CustomEnchants の6種は EnchantPlus と同じ名前・同じ ID の弱い版だったため、EnchantPlus の方に統一しています。
    - 通常の金床でも付与・強化できるようにしました。
    - エンチャントのレベルの上限をなくしました（バニラのエンチャントも上限を超えられます）。
    - ノックバック耐性を、名前どおりノックバックを減らす効果に直しました（前は受けるダメージを減らす効果で、合計レベル9以上でほとんどのダメージを受けなくなっていました）。
    - アイテムを拾うと、飲んだポーションやビーコンの効果が消える不具合を直しました。
    - エンチャントの効果は、権限を設定しなくても全員に出ます。
    - 普通の村人に取引を足すのをやめ、本を売るのはエンチャント商人だけにしました。

## コマンド

| コマンド | 権限 | 説明 |
|---|---|---|
| `/enchantplus help` | 全員 | コマンドの一覧 |
| `/enchantplus list` | 全員 | エンチャントの一覧（OP には ID も表示） |
| `/enchantplus status` | 全員 | 設定状況 |
| `/enchantplus wand` | `enchantplus.command.admin` | 管理ツールを受け取る |
| `/enchantplus menu` | `enchantplus.command.admin` | 管理メニューを開く |
| `/enchantplus gui` | `enchantplus.command.gui` | 専用の画面を開く（`/eanvil` でも開く） |
| `/enchantplus give <プレイヤー> <エンチャント> <レベル>` | `enchantplus.command.give` | 本を渡す（エンチャントは ID でも日本語名でもよい） |
| `/enchantplus portableanvil [プレイヤー]` | `enchantplus.command.give` | ポータブル金床を渡す |
| `/enchantplus villager` | `enchantplus.villager.summon` | 立っている場所にエンチャント商人を置く（`/enchantvillager` でも置ける） |
| `/enchantplus reload` | `enchantplus.command.reload` | `config.yml` の再読み込み |

ほかの人に渡すときは `enchantplus.command.give.others` も必要です。前の打ち方（`/enchant give …`・`/customenchants give …` など）もそのまま使えます。

## 管理ツール（OP専用）

`/enchantplus wand` で管理ツール（ブレイズロッド）を受け取り、右クリック（統合版はタップ）で管理メニューを開きます。`/enchantplus menu` でも開けます。管理ツールには管理メニューを開く以外の操作はありません。MiniGameMenu の無いサーバー（サバイバル鯖）でも使えます。

- **基本設定**：バニラのエンチャントの上限超え・「コストが高すぎます」にしない・ポータブル金床・商人の取引などの ON／OFF、金床の画面の切り替え、商人の値段・費用などの数値、商人を置く、ポータブル金床を受け取る
- **エンチャントのON・OFF**：19種類を1つずつ切り替え
- **効果の調整**：レベル1ごとの効果・1段階に必要なレベル・段階の上限（2ページ）
- 最下段：設定状況・リロード・増減の幅（1／10）・閉じる
- 押すとすぐ保存・反映します。設定はサーバーごとに別です
- ミニゲームに参加している間は使えません。捨てると消えるので、`/enchantplus wand` で取り直してください
- 専用の画面の題名と、高速装填以外のバニラの個別の上限は、`config.yml` で変えます

## config.yml

| キー | 既定値 | 説明 |
|---|---|---|
| `gui-title` | `§5エンチャントプラス` | 専用の画面の題名 |
| `anvil.java-click` | `normal` | Java版の金床の右クリック（`normal` 通常の金床／`custom` 専用の画面）。ポータブル金床も同じ画面になる |
| `anvil.bedrock-click` | `normal` | 統合版の金床のタップ（同上）。アプリや Geyser の更新でできあがりを取れなくなったときは `custom` にする |
| `anvil.cost-per-level` | 2 | 合わせる費用（2つのアイテムのエンチャントのレベルの合計 × この数） |
| `anvil.max-cost` | 39 | 費用の上限。40以上にすると、Java版の金床に「コストが高すぎます」と出る |
| `anvil.no-too-expensive` | true | 通常の金床で「コストが高すぎます」にしない（全部のアイテムが対象） |
| `anvil.vanilla-over-limit` | true | バニラのエンチャントも上限を超えて強くできる |
| `anvil.vanilla-level-caps.<ID>` | `quick_charge: 5` | バニラのエンチャントの個別の上限（書いていないものは255） |
| `portable-anvil.enabled` | true | ポータブル金床を使えるようにする |
| `merchant.enabled` | true | エンチャント商人の取引 |
| `merchant.emerald-cost` | 64 | 本1冊の値段（64まで） |
| `merchant.enchant-level` | 1 | 売る本のレベル |
| `enchantments.<ID>.enabled` | true | そのエンチャントを使う（false にすると効果が出ず、商人も売らない） |
| `enchantments.<ID>.per-level` | 種類ごと | レベル1ごとの効果（段差・範囲・経験値・ノックバック・防御力・棘） |
| `enchantments.<ID>.levels-per-tier` | 種類ごと | 効果が1段階上がるのに必要なレベル（ポーション型の効果） |
| `enchantments.<ID>.max-tier` | 種類ごと | 効果の段階の上限。レベルはこれより上げられる |
| `enchantments.absorption.recharge-seconds` | 15 | 黄色いハートが戻るまでの秒数（ダメージを受けなくなってから） |
| `enchantments.thorns.chance-per-level` | 5.0 | レベル1ごとの、跳ね返す確率（%） |
| `enchantments.item_repair.levels-per-point` | 5 | 20秒ごとに直る量が1増えるのに必要なレベル |
| `debug` | false | 調査用 |

ID：`movement_speed`・`jump_boost`・`slow_falling`・`step_height`・`night_vision`・`water_breathing`・`mining_speed`・`block_range`・`luck`・`experience_multiplier`・`knockback_resistance`・`fire_resistance`・`regeneration`・`absorption`・`armor_toughness`・`thorns`・`item_repair`・`invisibility`・`saturation`

!!! warning "max-tier を上げすぎないでください"
    移動速度は速くしすぎると、サーバーに引き戻されてガタガタ動きます。再生能力は6段階より上げても速さは変わりません。

!!! info "設定ファイルの自動更新"
    起動時に、足りない項目だけを既定値とコメント付きで `config.yml` に追加します（今の値は変えません。更新前は `config.yml.bak` に保存し、追加した項目をコンソールに出します）。

    1.0.0 から上げたときは、`modules/enchantplus.yml` で既定値から変えていた設定（エンチャントの有効・無効、商人の値段、段差・範囲・経験値の効果量など）を `config.yml` に引き継ぎます。前の `max_level` は、上限がなくなったので引き継ぎません。`modules/` の2つのファイルはもう使いませんが、前の版に戻すときのために残しています。

## エンチャント商人

- 置きたい場所に立って `/enchantplus villager` を実行します。商人は動かず、消えません。
- 前に置いたエンチャント商人は、話しかけると品ぞろえと値段が今の設定に変わります。
- 前の CustomEnchants の取引は、話しかけたときに片付けます。**名前の付いた村人** は運営が置いたお店とみなして本だけを新しい本に替え、**名前の無い村人** からは取引を消します。

## 前の版のアイテム

- CustomEnchants の本・防具は、同じレベルのエンチャントプラスとして読みます。持ち物に入っているものは、ログインしたときや画面を閉じたときに新しい形へ書き直します。チェストの中のものは、取り出したときに書き直します。
- 両方のエンチャントが付いていた防具は、高い方のレベルになります。
- 1.0.0 に戻しても、書き直したアイテムは EnchantPlus のエンチャントとして使えます。

## 権限

| 権限 | 既定 | 説明 |
|---|---|---|
| `enchantplus.gui.use` | 全員 | `custom` のとき、金床の右クリックで専用の画面を開く |
| `enchantplus.gui.unlimited` | なし | 専用の画面で合わせる費用が0になる |
| `enchantplus.command.*` | OP | 運営コマンド |
| `enchantplus.command.admin` | OP | 管理ツール・管理メニュー |
| `enchantplus.command.use` | OP | `/enchant` を使う |
| `enchantplus.villager.summon` | OP | エンチャント商人を置く |
| `enchantplus.enchant.<ID>` | 全員 | そのエンチャントの効果（LuckPerms で false にした人には出ない） |
| `enchantplus.player`・`enchantplus.moderator`・`enchantplus.admin` | なし | まとめて付ける用（前の設定がそのまま使える） |

`enchantpack.admin`・`customenchants.admin`・`customenchants.trade` は使わなくなりました。

## 統合版で見え方が変わること

- 通常の金床は、統合版のアプリが自分で結果を計算するため、そのままでは独自エンチャントや上限を超えたレベルを取り出せません。そこで、統合版の人の画面にだけ、右の本をバニラで合わせられる本（耐久力など）に見せています。できあがりにも仮のエンチャントが表示されますが、取り出すと正しいアイテムになります（サーバー側のアイテムは変えていません）。
- 左に本・右に装備の逆の置き方は、Java版だけで使えます。オオカミの鎧へのアイテム修理も、統合版では付けられません。
- 段差上限解除・ブロック探索範囲は、統合版では効かない、または見え方が変わることがあります。
- 上限を超えたバニラのエンチャントは、レベルの表示がおかしくなることがあります（効果は出ます）。

## 困ったとき

??? failure "効果が出ない"
    `/enchantplus list` で、そのエンチャントが無効になっていないか確認してください。LuckPerms で `enchantplus.enchant.<ID>` を false にしていると効きません。

??? failure "金床で結果が出ない"
    右に置いた本のレベルが、付いているレベルより低いと結果は出ません。道具や武器に付けられるのはアイテム修理だけです。

??? failure "商人が「今は取引を休んでいます」と言う"
    `merchant.enabled` が false になっています。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
