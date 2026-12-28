<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。</div>

# まったりMMO ― OP・運営ガイド { .page-op #mmo-op }

まったりMMO（MattariMMO）は、採集・戦闘・クエスト・ギルド・ダンジョンを束ねた大型プラグインです。コマンドは **メイン58種／サブ337種**、権限定義67件に及びます。このページは「見るだけで運営できる」ことを目標に、主要コマンド・設定ファイル構成・ノード/ダンジョン/スポーン設営・イベント運営・コンテンツ更新の考え方を要点でまとめます。

!!! warning "このページは運営スタッフ向けです"
    管理コマンドはOP権限（`/op <player>`）が前提です。個別権限（`mmo.admin` など）で細かく制御することもできます。破壊的コマンド（`/boss spawn`、`/mmoadmin reset` など）は本番投入前に別ワールドや自分で動作確認してください。

## 運営の基本ルール

1. **権限の前提** — 管理コマンドはOP権限が前提（`mmo.admin` / `mattarimmo.admin` など個別権限あり）。
2. **設定変更は「編集 → reload → 確認」の3点セット** — ymlを編集したら対応reloadを実行し、必ずゲーム内で反映を確認。迷ったら `/mmo reload` が全体を再読み込み。
3. **プレイヤーデータには直接触れない** — `03_プレイヤー/` 配下は自動更新データ。手編集はロールバック事故の原因。
4. **破壊的コマンドはテストしてから** — 本番前に別ワールドや自分で確認。
5. **変更したらWIKIも更新** — `.\scripts\update.ps1 "変更内容"` で構文チェック→バックアップ→push→サイト自動更新まで完了。

## 設定フォルダ構成（3分類）

`plugins/MattariMMO/` 内のファイルは「何がきっかけで変化するか」で3つに分けられています。

| フォルダ | 区分 | 変化のきっかけ | OPの扱い |
|---|---|---|---|
| `01_定義/` | 定義・設定 | 開発者が手編集したときだけ | 設定変更はここを編集 → reload |
| `02_OP管理/` | OP操作データ | OPがゲーム内コマンドを使うと変化 | 原則コマンド経由。直接編集は非推奨 |
| `03_プレイヤー/` | プレイヤーデータ | プレイヤーの行動で自動変化 | **絶対に触らない** |

- `01_定義/`: `items.yml` `enemies.yml` `drops.yml` `skills.yml` `jobs.yml` `quests.yml` `quests_chapter1_v2.yml` `shops.yml` `fishing.yml` `mining.yml` `farming.yml` `archaeology.yml` `collecting.yml` `excavation.yml` `logging.yml` `guild_atelier.yml` `guild_furniture.yml` `titles.yml` `enhance.yml` ほか
- `02_OP管理/`: `field_spawns.yml` `field_boss_spawns.yml` `npc_data.yml` `*_nodes.yml`（各採集ノード）`warps.yml` `menu-warps.yml`
- `03_プレイヤー/`: `playerdata/` `bags/` `storage/` `guilds.yml` `market_data.yml` `museum_data.yml` `ranking_data.yml` ほか

!!! tip "旧構成からの自動移行"
    プラグイン更新後の初回起動時、旧フラット構成のファイルは自動的に上記フォルダへ移動されます（`LayoutMigration`）。同名ファイルが無いときだけ移動するため既存データは上書きされません。完了すると `.layout-v2` マーカーが作られ、次回以降はスキップされます。ルート直下の `config.yml`（プラグイン全体設定）だけはここに残ります。

## 主要コマンド早見

!!! abstract "カテゴリ別のメインコマンド（抜粋）"
    | カテゴリ | 代表コマンド |
    |---|---|
    | コア / 管理 | `/mmo reload`、`/mmoadmin`、`/item`、`/level`、`/exp` |
    | 戦闘 | `/boss`、`/bossspawn`、`/enemy`、`/arena` |
    | 生産・採集 | `/farming`、`/mining`、`/logging`、`/archaeo`、`/fishing`、`/mmotool` |
    | 装備・強化 | `/equip`、`/enhance`、`/craft` |
    | クエスト | `/quest` |
    | 経済 | `/money`、`/mmoshop`、`/daily` |
    | コミュニティ | `/guild`、`/gatelier`、`/party`、`/pwarp` |
    | ワープ / ダンジョン | `/setwarp`、`/warps`、`/npc`、`/dungeon`、`/fieldspawn` |

よく使う管理コマンドを1つずつ挙げます。

```text title="プレイヤー対応"
/mmoadmin setlevel <player> <Lv>
```

```text title="所持金の付与"
/money give <player> <金額>
```

```text title="MMOアイテムの交付"
/item give <player> <id> [個数]
```

```text title="装備の交付"
/equip give <player> <id>
```

```text title="クエストの詰み解消（管理）"
/quest admin debug <player>
```

```text title="全体の再読み込み"
/mmo reload
```

## 管理ツール（OP専用）

MMO は試合のあるミニゲームと違うため、管理ツール（ブレイズロッド）を **5本** に分けています。`/mmoadmin wand <種類>` で受け取り、右クリック（統合版はタップ）でその種類の管理メニューを開きます。`/mmoadmin menu <種類>` でもツールなしで開けます。権限は `mmo.admin`。

```text title="管理ツールを受け取る（5本まとめて）"
/mmoadmin wand all
```

| ツール | コマンド | できること |
|---|---|---|
| 敵の湧き地点 | `/mmoadmin wand spawn` | 敵（enemies.yml の敵）を選んで立ち位置に湧き地点を追加。近くの湧き地点の最大数・湧く範囲・探す距離・再湧き秒数（＋/−）、ON/OFF、削除 |
| ボスの湧き地点 | `/mmoadmin wand boss` | ボス・フィールドボス・中ボスを選んで立ち位置に設定（1体1か所・設定するとその場で湧く）。近くのボスの湧き地点を削除 |
| NPC | `/mmoadmin wand npc` | NPC を選んで立ち位置に置く（同じNPCを何か所にも置ける）。近く（5マス以内）のNPCを削除 |
| ワープ・ダンジョン | `/mmoadmin wand warp` | メニュー本のワープ1〜5の設定・削除、/warp の地点の追加（チャットで「ID 表示名」）・削除、ダンジョン16のスタート地点 |
| 採集ノード | `/mmoadmin wand node` | 見ているブロックを農業・考古学・採掘・伐採のノードにする（素材ごとのボタン）。追加するノードの復活秒・早い者勝ち、見ているノードの削除 |

- 敵・ボス・NPC・素材は ID を打たずにボタンで選びます（レベル順・ページ送り）。地点やノードのIDは自動で付きます。
- 最下段（全ツール共通）：45 MiniGameMenu へ／46 設定状況（登録数をチャットに出す）／47 リロード／48 近くの設定地点を光らせる（32マス以内を30秒、もう一度押すと消える）／52 ページ送り（左クリックで次・右クリックで前）／53 閉じる。
- 光らせたときの色：炎＝敵の湧き地点、青い炎＝ボス、緑＝NPC、白い光＝ワープ・ダンジョン、きらめき＝ノード。
- 削除は5秒以内に2回押し（1回目でTNTに変わる）。地点を置く操作は MMO のワールドの中だけ。
- ＋/− はクリックで ±1（湧く範囲は ±0.5、復活秒は ±5）、シフト+クリックで ±10（±5・±60）。統合版はシフトが使えないので、クリックをくり返します。
- 中の処理は今までのコマンド（`/fieldspawn create`・`/mmobossspawn create`・`/npc spawn`・`/mmoadmin warp set`・`/setwarp`・`/dungeon setspawn` など）と同じです。コマンドもそのまま使えます。

## 採集ノードの設営

農業（クワ）・考古（ブラシ）・採掘（ツルハシ）・伐採（斧）のノードは同じ操作体系です。**ノードはバイオーム判定を完全にバイパス** し、`node-only` の高レア素材はノードでしか採れません。考古は完全なノード専用システムで、ノードが無いと誰も遊べません。

```text title="見ているブロックをノード登録（農業の例）"
/farming add <ノードID> <素材ID> [秒] [shared/exclusive]
```

```text title="登録例（COMMON〜MYTHIC）"
/farming add farm1_wild_seed_1 wild_seed 30 shared
/farming add farm1_mythic_1 mythic_herb 600 shared
```

- 一覧 `/farming nodes`、削除 `/farming remove <ID>`、再読込 `/farming reload`。考古・採掘・伐採も `/archaeo` `/mining` `/logging` で同構文。
- 権限は `mmo.farming.admin` / `mmo.archaeology.admin` / `mmo.mining.admin` / `mmo.logging.admin`（default: op）。伐採は互換のため `mmo.admin` でも使えます。
- 採取（ハサミ）・発掘（シャベル）はノードを使いません。同じブロックの素材のうち、道具のティア・レベル・条件を満たす一番レアなものが採れます（yml の `node-only` は無視されます）。

!!! warning "shared と exclusive の違い"
    - `shared`（既定）… プレイヤーごとに独立したクールダウン。取り合いにならない。**農園にはこちらを推奨**。
    - `exclusive` … ノード共通のクールダウン。1人が採ると全員が待つ「早い者勝ち」。

!!! danger "ノードymlを手編集するならサーバー停止中に"
    サーバー終了時に `saveNodes()` がメモリ上のノードでymlを上書きします。稼働中に `farming_nodes.yml` 等を直接編集すると、シャットダウン時に変更が消えます。稼働中は必ず `/farming add` コマンドで操作してください。ノードブロックは `BlockBreakEvent` をキャンセルしており一般プレイヤーは壊せません（OPは設営・撤去のため破壊可能）。

MMOツールの配布はOPが直接付与できます。

```text title="MMOツールの配布"
/mmotool give <player> <種別> <ティア>
```

種別と対応ティア: `pickaxe`/`axe`/`hoe` は wood〜netherite、`shears` は iron〜netherite、`brush` は basic/expert/master。レベル条件のテストは `/farming setlevel <名前> <Lv>`、時刻・天候条件は `/time set midnight` `/weather thunder` で揃えられます。

## ダンジョンの設置

ダンジョンは **16件**（Lv70「世界樹の奥殿」〜Lv120「世界喰らいの腑」）。プレイヤーは **ダンジョン案内人（`dungeon_guide`）** に話しかけ、ダンジョン選択画面（16件）から入場します。運営が決めるのは、入場後にTPする **スタート地点**（現在地が登録される方式）です。

```text title="案内人NPCの配置（入場の窓口）"
/npc spawn dungeon_guide
```

```text title="スタート地点の登録（現在地）"
/dungeon setspawn <id>
```

```text title="スタート地点の確認（IDを省くと全件・未設定は ✖）"
/dungeon spawninfo
```

```text title="入場テスト"
/dungeon enter <id>
```

手順は、スタート地点に立つ → `/dungeon setspawn <id>` → `/dungeon spawninfo` で確認 → 案内人から入場してテスト。問題があれば再度 setspawn で上書きできます。

パーティでの入場は `config.yml` の `dungeon.party` で変えられます（既存の config.yml には起動時に自動で追加されます）。

| 項目 | 既定値 | 内容 |
|---|---|---|
| `dungeon.party.enabled` | `true` | リーダーが選ぶと近くの仲間も一緒に入る。`false` で1人ずつの入場だけにする |
| `dungeon.party.range` | `64` | 一緒に入れる仲間の距離（リーダーからのブロック数） |
| `dungeon.party.countdown` | `5` | 入場までの秒数（この間、仲間はスニークで辞退できる） |
| `dungeon.party.hp-per-member` | `0.6` | 仲間が1人増えるごとに敵のHPへ足す割合（2人で1.6倍・6人で4倍。`0` で増やさない） |

- 権限：`setspawn` / `spawninfo` は `mmo.dungeon.admin`（default: op）。互換のため `mmo.admin` でも使えます。権限がない人にはヘルプ・タブ補完に出ません。
- 日本語でも打てます（`/dungeon スタート設定 <id>`、`/dungeon スタート確認`）。

!!! info "探索家・フィン（dungeon_npc）は撤去済み"
    「追加ダンジョン（準備中）」と話すだけだった探索家・フィンは撤去しました。プラグイン更新後の起動時に、ワールドに残っているフィンと `npc_data.yml` の配置は自動で消えます。メインクエスト MAIN_5_7 の話す相手はダンジョン案内人に変わっています（定義パッチ `quest_fix_v2` で自動反映）。

一覧は `/dungeon list`、詳細は `/dungeon info <id>`。各ダンジョンには属性とクールダウン（4時間〜23時間）が設定されています。

## フィールドスポーン / NPC配置

常時湧きの雑魚・ボス・NPCはコマンドで配置します。

```text title="フィールド敵スポーンの作成（現在地）"
/fieldspawn create <id> <enemy-id>
```

```text title="ボス出現地点の作成"
/mmobossspawn create <ボス番号> <BOSS_ID>
```

```text title="NPCの配置"
/npc spawn <id>
```

- フィールドスポーンは `/fieldspawn list` `/fieldspawn info <id>` `/fieldspawn set <id> <key> <value>` `/fieldspawn reload` で管理。座標・最大数・半径・検知距離・リスポーン秒・有効フラグを持ちます。
- ボススポーンは `/mmobossspawn list` `/mmobossspawn tp <id>` で下見、`/boss spawn <id>` で手動出現。
- NPCは `/npc list` `/npc remove <id>` `/npc respawn`。

## パーティの人数とドロップ分配（config.yml）

パーティ中のドロップは地面に落とさず、分配ルールに従って **バッグ → インベントリ → メール** の順に直接渡します（どれも満杯のときだけ、本人しか拾えない形で足元に落ちます）。

| キー | 既定 | 内容 |
|---|---|---|
| `party.max-size` | `6` | 1パーティの最大人数（画面に並ぶのは6人まで） |
| `party.loot.share-range` | `64` | 分配の対象になる「敵の近く」の距離（ブロック） |
| `party.loot.dice-min-rarity` | `RARE` | ダイス制で自動ダイスにする最低レアリティ |
| `party.loot.leader-min-rarity` | `UNCOMMON` | リーダー分配でリーダーが決める最低レアリティ |
| `party.loot.leader-timeout` | `60` | リーダー分配の待ち時間（秒）。過ぎるとリーダーが獲得 |

これらの項目はプラグイン更新時に既存の `config.yml` へ自動で追加されます（既存の値は上書きしません）。

## 定義ファイルのパッチ（01_定義）

プラグイン更新で `01_定義/` のymlに足りない項目は、起動時に **定義パッチ** で自動追加されます。一度当てたパッチは `03_プレイヤー/definition_patches.yml` に記録され、二度と当たりません。

- 既定（add）… サーバーに無いエントリだけを追加。運営の編集は残ります。
- `mode: replace` … 同じIDのエントリを丸ごと置き換えます（クエストの修正など）。置き換えた内容はコンソールに出ます。
- これまでのパッチ：`adventurer_magic_v1`（マナ弾の追加）、`quest_fix_v1`（MAIN_1_5・MAIN_5_5 の修正）、`quest_fix_v2`（MAIN_5_7 の話す相手をダンジョン案内人に）、`quest_fix_v3`（釣り系の転職試練の魚の名前・セリフ・必要な釣りLvの説明）、`fisher_skills_v1`（釣り師の技12個の追加）。

## 錬金（クラフト）の設定

クラフトはアトリエ風の **錬金** に作り直し中です（第1段階：カテゴリ枠・錬金釜・失敗なし＋大成功）。

```text title="見ている大釜を公共の錬金釜にする（1見習い・2職人・3名匠・4伝説）"
/craft cauldron add 2
```

```text title="錬金釜の登録を外す（見ている大釜）"
/craft cauldron remove
```

```text title="公共の錬金釜の一覧"
/craft cauldron list
```

- 権限は `mmo.craft.admin`（`mmo.admin` でも可）。公共の錬金釜は一般プレイヤーには壊せません（OPが壊すと登録も外れる）。
- ギルドの錬金釜：ギルドアトリエの中に置いた大釜は、そのギルドのメンバー専用の錬金釜。ランクはアトリエのティアで決まる（`alchemy.guild-rank-by-tier`）。
- 定義ファイル（`01_定義/`）：`alchemy_materials.yml`（素材のカテゴリ・属性・属性値）、`alchemy_recipes.yml`（レシピのカテゴリ枠：replace＝素材をカテゴリ枠に置き換え／add＝カテゴリ枠を追加）。**変更したらサーバーを再起動**（レシピへの反映は起動時）。
- 公共の錬金釜の登録は `02_OP管理/alchemy_cauldrons.yml`。

| config.yml のキー | 既定 | 内容 |
|---|---|---|
| `alchemy.no-fail` | `true` | クラフトの失敗をなくす |
| `alchemy.great-success-chance` | `10.0` | 大成功の確率（%） |
| `alchemy.quality-bonus` | `50` | できあがりの品質に、全員共通で足す値（0 で足さない） |
| `alchemy.great-success-quality` | `1.2` | 大成功の品質の倍率 |
| `alchemy.craft-command` | `allow` | `/craft`・メニュー本から開けるか（`cauldron-only` で錬金釜からだけ） |
| `alchemy.insert-limit.*` | 6/8/10/12 | 環に素材を入れられる回数（見習い・職人・名匠・伝説） |
| `alchemy.ring.enabled` | `true` | 武器・防具・アクセサリーを環の調合で作るか（`false` で、今までの素材を選ぶ画面に戻す。錬金の鍵も出なくなる） |
| `alchemy.ring.value-bonus-quality-1` | `500` | この品質以上の素材は、環に入れたときの属性値が+1 |
| `alchemy.ring.value-bonus-quality-2` | `800` | この品質以上なら、さらに+1 |
| `alchemy.ring.live-title-bedrock` | `true` | 統合版でも、題名の残り回数をその場で変えるか（表示が乱れるときは `false`） |
| `alchemy.quality-cap.*` | 300/500/750/999 | ランクごとの品質の上限（見習い・職人・名匠・伝説） |
| `alchemy.guild-rank-by-tier` | `[2, 3, 4]` | アトリエのティア1・2・3…のときのギルドの釜のランク |

`alchemy.command-rank` は廃止しました（起動時に自動で消えます）。メニュー本・`/craft` から開いたときは、1人ずつの錬金釜のランク（最初は見習い）になります。

### 1人ずつの錬金釜と環の調合

```text title="錬金釜のランクを見る"
/craft cauldron rank <プレイヤー>
```

```text title="錬金釜のランクを変える（1見習い・2職人・3名匠・4伝説）"
/craft cauldron rank <プレイヤー> 2
```

- `01_定義/ring_boards_v3.yml` … 環の並び・必要な属性値・効果・鍵。武器・防具・アクセサリー・調合素材・ばくだん・薬ごとに、目安レベルに合う盤を自動で使います。防御の倍率の上限は `max-def`（ダメージが引き算のため）。前の `ring_boards.yml`・`ring_boards_v2.yml` は使いません。
- `01_定義/ring_materials.yml` … 調合素材（属性・属性値・影響拡大・材料）、錬金の鍵の効果、鍵が出る確率。
- `01_定義/ring_combat.yml` … 攻撃したときの効果（爆発・連鎖・ひび・追い斬り）と共鳴、ばくだんのダメージ。強すぎる・弱すぎるときは、まず `power`（効果全体の倍率。初期値 1.0）を変えます。`enabled: false` で効果を全部止められます。
- `01_定義/ring_extra.yml` … リンクコール・超特性・打ち直し（回数・費用）・還元と複製・強敵（もとのボスの何倍か、報酬、同時に出る数）。
- 錬金の粉は、1人ずつ `03_プレイヤー/alchemy_player_data.yml` の `gems` に保存されます。
- `01_定義/cauldron_missions.yml` … 釜を強化する試練の内容と費用。
- どちらも **変更したらサーバーを再起動**。
- 1人ずつの釜のランクと試練の進みは `03_プレイヤー/alchemy_player_data.yml` に保存されます。

## AI回答Bot に渡す「アイテムの入手方法」

サーバーが起動するたびに、全アイテム・敵・ダンジョンの情報（ドロップと確率・出現場所・レシピ・店・採集・釣り・クエスト報酬など）を `04_自動作成/ai_item_guide.json` に書き出します。Discord の AI回答Bot がこのファイルを読んで答えるので、**手で直すものはありません**。定義ファイルや出現地点を変えたら、サーバーを再起動すると回答も新しくなります。

| config.yml のキー | 既定 | 内容 |
|---|---|---|
| `ai-guide.enabled` | `true` | 書き出すか（false で書き出さない。前に作ったファイルは残る） |

## 最初の案内（第1章）の設定

第1章のクエストは `01_定義/quests_chapter1_v2.yml` を使います（`quests.yml` の第1章と、1.4.0 で作られた `quests_chapter1.yml` は使いません）。文章・報酬・倒す数・ゲートの位置（`MAIN_1_8` の `location`）はこのファイルで変えます。村長・スライム・洞窟の主の位置は、NPC・敵・ボスの配置から自動で読み取ります。変更後はサーバーを再起動してください。

`config.yml` の `guide.chapter1`：

| 項目 | 既定 | 内容 |
|---|---|---|
| `enabled` | true | false にすると以前の第1章（`quests.yml`）と以前の案内に戻る（再起動が必要） |
| `leash-distance` | 25 | 道から何マス離れたら引き戻すか（0 で引き戻さない） |
| `trail-length` | 16 | 光の道を何マス先まで出すか（0 で出さない） |
| `boss-min-hit-percent` | 1.5 | 第1章の人の攻撃1回で、洞窟の主の最大HPを最低何%減らすか（0 で変更なし） |
| `boss-damage-rate` | 0.5 | 第1章の人が洞窟の主から受けるダメージの倍率（1.0 で変更なし） |
| `respawn-nearby` | true | 倒れたとき、目的地の手前から再開するか |
| `blocked-commands` | warp など | 第1章の間は使えないコマンド |

- 目標の種類に `SHOP_BUY`（店で買う）・`SKILL_USE`（技を使う）・`SKILL_LEARN`（技を覚えるか強化する）があります（第1章だけで使えます）。
- クリエイティブ・スペクテイターの人には、案内も制限も付きません（第1章の途中のOPが作業するときに使ってください）。
- 以前の第1章の途中だった人は、次にMMOに入ったとき、新しい第1章の近い手順から続きます。
- どこで止まっている人が多いかは `/mmoadmin funnel [日数]` で見られます。

## 名前の【MMO】の設定（config.yml）

MMO ワールドにいる間だけ、チャット・Tab リスト・頭の上の名前の前に「【MMO】」を付けます（1.2.0 以降）。変えたら `/mmo reload` で反映します。

| config.yml のキー | 既定 | 内容 |
|---|---|---|
| `name-tag.enabled` | `true` | 【MMO】を付けるか |
| `name-tag.display-name` | `MMO` | 【】の中に入れる文字 |
| `name-tag.color` | `GOLD` | 【】の色（`GOLD`・`YELLOW`・`GREEN`・`AQUA`・`RED`・`WHITE` など） |

- 称号を付けている人の頭の上は「【MMO】称号 名前」の1行です（1.3.0 以降）。
- あだ名を付けている人の頭の上の文字は、あだ名プラグイン（Nickname 1.2.0 以降）が出します。称号も MattariMMO から渡します。
- ミニゲームに参加している間は、ゲーム側の「【ゲーム名】」に任せて付けません。

## 転職と技の設定（config.yml）

| config.yml のキー | 既定 | 内容 |
|---|---|---|
| `job.skill-level-shift` | `true` | 技の必要Lvを職業ごとに前倒し（その職業の最初の技がLv1。間隔はそのまま） |
| `job.grant-entry-skills` | `true` | 転職したとき、Lv1で覚えられる技（入門技）を無料で覚える |

## 釣りの設定（config.yml）

| config.yml のキー | 既定 | 内容 |
|---|---|---|
| `fishing.early-exp.rate` | `0.5` | 序盤の釣りLvの必要経験値の倍率（`1.0` で無効） |
| `fishing.early-exp.until-level` | `10` | この釣りLvまでは `rate` のまま |
| `fishing.early-exp.full-level` | `30` | この釣りLvに向けて少しずつ元（1.0倍）に戻す |
| `fishing.timing-game.grace-ms` | `300` | 大物の動作の指示が出てから入力を受け付けない時間（ミリ秒） |
| `fishing.timing-game.look-up-pitch` | `-45.0` | 「上を向いた」とみなす角度（-90が真上） |
| `fishing.hint.interval-seconds` | `180` | 試練の魚がまだ釣りLv不足のときに出すヒントの間隔（秒） |

- 釣り師カイト（`fishing_master`）に話しかけると「釣りの手引き」が開きます。
- 必要経験値を下げても、すでに貯まっている経験値はそのまま。次に釣ったとき・`/fishing`・手引きを開いたとき・釣りの転職NPCに話したときに釣りLvが上がり直します。

## イベント運営

!!! example "ボス討伐イベントの流れ"
    1. **事前**: `/mmobossspawn list` で地点確認 → 未設定なら出現地に立って `/mmobossspawn create <番号> <BOSS_ID>`
    2. **開催**: `/boss spawn <id>` で出現 → `/boss status` `/boss contribution` で監視
    3. **終了**: `/boss despawn <id>` で残敵掃除 → `/boss contribution` で結果発表
    4. **スケジュール制御**: `/boss disable` / `/boss enable` / `/boss setrespawn <id> <秒>`

```text title="経験値ブースト（プレイヤー単位）"
/mmoadmin boost <type> <player> <倍率>
```

`type` は `exp` / `gold` / `mining` など。全員に適用する場合はオンライン各人に実行が必要です。**終了時は倍率を `1.0` に戻します**。参加賞は `/item give`・`/title give`・`/decoration give`・`/daily give` で配布、会場は `/setwarp <id>` と `/npc spawn` で設営し、終了後 `/delwarp` `/npc remove` で撤去します。

!!! info "MMO内カジノは無効"
    生活鯖への同居にあわせ、MMO内カジノ（宝くじ・競馬・スロット等）は無効化し、生活鯖の CasinoPlugin に一本化しています。`config.yml > modules.casino: true` で復活しますが、`/casino` コマンドは CasinoPlugin と衝突するため使えません。

## コンテンツ更新の考え方

新アイテム・新モブ・新クエストの追加は「編集 → 反映 → 確認 → WIKI更新」で通します。

| 追加・変更したいもの | 編集ファイル | 反映 | 確認 |
|---|---|---|---|
| アイテム・装備 | `items.yml` | `/mmo reload` | `/item info <id>` → `/item give` |
| 敵モブ・ボス | `enemies.yml` | `/enemy reload`（ボスは `/boss reload`） | `/enemy spawn <id>` |
| ドロップ | `drops.yml` | `/drop reload` | `/drop test <mob> <回数>` |
| クエスト | `quests.yml` | `/quest reload` | `/quest info <id>` |
| ショップ | `shops.yml` | `/mmoshop reload` | `/mmoshop info <id>` |
| スキル | `skills.yml` | `/skill reload` | `/skill info <id>` |
| 釣り | `fishing.yml` | `/fishing reload` | `/fishing list`・`/fishing guide` |

!!! danger "2か所の同期を忘れずに"
    サーバー側（`plugins/MattariMMO/01_定義/`）だけを編集すると、次のプラグイン更新時にリポジトリ側の内容で巻き戻ります。恒久的な変更は必ずリポジトリの `src/main/resources/` にも同じ変更を入れてください。既存アイテムのIDは変更しないこと（変えるとプレイヤーの所持品が消えます）。

---

[← まったりMMO 概要へ](index.md){ .md-button }
