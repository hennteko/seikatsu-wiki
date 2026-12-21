<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# オセロ（Othello） ― OP・運営ガイド { .page-op #othello-op }

オセロ（実物大オセロ）の導入・盤（会場）／スポーン／看板設定・盤の敷設・トーナメント・config・権限・管理コマンドをまとめます。地点・盤・看板はコマンドで登録すると自動保存されます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | Othello |
| メインコマンド | `/othello`（エイリアス `/oth`・`/オセロ`） |
| api-version | 26.1.2 |
| 依存プラグイン | MiniGameMenu（必須）／floodgate・Geyser-Spigot（任意） |
| 設定ファイル | `plugins/Othello/config.yml` |
| 記録ファイル | `plugins/Othello/stats.yml`（対人戦の勝敗）／`plugins/Othello/solo-records.yml`（CPU段位戦・段位ごとの勝敗） |
| 権限ノード | `othello.admin`（既定OP） |

## 導入手順

1. ビルドした `Othello` の jar をサーバーの `plugins/` フォルダに配置する。
2. サーバーを起動すると `config.yml` が自動生成される。
3. `/othello wand` で設定ツールを受け取ると、以下の設定をコマンドなしで行えます（コマンドでも可）。
4. `/othello setstartspawn`・`/othello setlobby` で初期スポーンとロビーを設定する。
5. 盤を置きたい場所の真ん中に立って `/othello setboard` で盤を設定し、`/othello buildboard` で盤の床を敷く。
6. 黒・白の観戦（着席）位置を `/othello setspawn black`・`setspawn white` で設定する。
7. 盤を増やすときは、別の場所の真ん中に立って `/othello setboard 2`（3つ目は `setboard 3`…）。下の「複数の会場（盤）」を参照。
8. 参加・離脱・開始（対人戦・トーナメント）の看板と、**ソロ看板（CPU段位戦の入口）** を設置し、`/othello status` で確認する。

## 設定ツール（ワンド）

```text title="設定ツールを受け取る（OP限定・対局中は受け取れません。ロビー待機中は受け取れます）"
/othello wand
```

```text title="設定メニューを直接開く（統合版でしゃがみ＋タップが効かないとき）"
/othello menu
```

ブレイズロッドの「オセロ 設定ツール」で、見ているブロック・看板に直接セットアップできます。受け取り時・使用時の両方で `othello.admin` を確認するため、OP以外が手に入れても使えません。

| 操作 | 動作 |
|---|---|
| 左クリック／長押し（ブロック） | 盤の設定方法を案内するだけ（盤は下の「ここを盤の中心にする」か `setboard` で設定） |
| 右クリック／タップ（看板） | 選んでいる看板モードで登録・解除する（モードなしなら登録状況を表示） |
| 右クリック／タップ（空中・ブロック） | 設定状況の要約＋盤の枠を表示 |
| しゃがみ＋左クリック／長押し | 盤の枠を表示 |
| しゃがみ＋右クリック／タップ | 設定メニューを開く |

設定メニューでできること（すべて即保存）：

- **地点**：初期スポーン／ロビー／黒・白のスポーンを現在地に設定、**ここを盤の中心にする**（押した人の足元を真ん中に盤を設定）、盤の床を敷く、盤の枠を表示
- **看板モード**：参加／離脱／開始（対人戦）／ソロ（CPU段位戦）／登録解除／モード解除
- **数値**：手番の制限時間（5秒刻み）、開始カウントダウン、1マスのブロック数（1〜4・対局中は不可）、ロビー定員
- **切り替え**：ソロ（CPU段位戦）の有効／無効、置けるマスのヒント、めくるアニメーション、直前の石を光らせる、時間切れの扱い（ランダム／負け）、勝ち残り、CPU戦のプレイヤーの色（ランダム→黒→白）
- **進行**：対局の強制停止、設定の再読み込み、設定ツールの回収

!!! note "統合版（Geyser）での操作"
    統合版はブレイズロッドで空中をタップしてもサーバーに届かないため、**空中タップ（腕振り）で設定状況の表示**になります。しゃがみ＋タップでメニューが開かないときは `/othello menu` を使ってください。

## セットアップ手順（コマンド）

地点系は **実行した位置**、看板系は看板を **見ながら** 実行します。すべて `othello.admin` 権限が必要です。

```text title="初期スポーン（途中抜けの戻り先）"
/othello setstartspawn
```

```text title="受付ロビー"
/othello setlobby
```

```text title="黒／白のプレイ位置を設定"
/othello setspawn black
/othello setspawn white
```

```text title="盤を設定（盤を置きたい場所の真ん中に立って実行）"
/othello setboard
```

!!! info "盤の設定のしかた"
    - 盤を置きたい場所の **真ん中に立って** 実行します。立っている床ブロックの上に、あなたを中心にして盤ができます（大きさは 8マス×`board.cell-size`。既定 2 → 16×16 ブロック）。
    - 盤は東西・南北にまっすぐ置かれ、**北西の角（X と Z が一番小さい角）が a1** になります。
    - 実行すると、盤の外周が **黄色のコンクリート（a1 の角は金ブロック）** に10秒間だけ見えます（本人にだけ・見た目だけで、ワールドは変わりません）。ずれていたら、立つ位置を変えてもう一度実行してください。
    - 足元が空気のとき（飛んでいるとき）は設定できません。着地してから実行してください。
    - 管理メニューの **「ここを盤の中心にする」** でも同じことができます。
    - `buildboard` は、盤の範囲（足元の床と同じ高さ）を市松模様の床で **上書き** します。床を自分で作った場合は実行しないでください。
    - `board.cell-size` を変えたら、もう一度 `setboard` してから（必要なら）`buildboard` してください。

```text title="盤の床を敷き直す（cell-size・床素材の変更後にも実行）"
/othello buildboard
```

## 複数の会場（盤）

盤は何面でも置けます。会場1 が今までの盤で、会場2 以降を足すと、**対人戦・トーナメント・ソロが空いている盤を使って同時に進みます**（共通ルール 5-2：会場1 → 空いている会場の順）。開始看板・参加看板はどの会場とも共通です（会場を選ぶ看板はありません）。

```text title="会場2 の盤を設定（会場2 の盤の真ん中に立って実行。無ければ会場2 を作る）"
/othello setboard 2
```

```text title="会場2 の盤の床を敷く"
/othello buildboard 2
```

```text title="会場2 の黒（先手）のスポーン"
/othello setspawn black 2
```

```text title="会場2 の白（後手）のスポーン"
/othello setspawn white 2
```

- 番号を省略すると会場1 です（今までどおり）。
- ほかの会場の盤と重なる位置には設定できません（離れた場所に立ってやり直してください）。
- 会場2 以降の黒・白のスポーンが未設定のときは、盤の北側（黒）・南側（白）のすぐ外に立たせます。
- 管理メニュー（マルチ設定）の1段目の **フィールド＝会場** です。②〜④で会場を選び（無ければ作る）、⑦「ここを盤の中心にする」・⑧「盤面の床を敷く」、その下の黒・白のスポーンと盤の枠の表示は、選んでいる会場に対して働きます。⑨で会場2 以降を削除できます（2回押し。会場1 は消せません。盤の床ブロックは残ります）。
- 会場が2つ以上あるとき、対局に出ていない在籍者には **いちばん近い盤** の手の進み・ボスバーが見えます。対局の開始と結果は在籍者全員に流れます。
- 保存先：会場1 は `board.origin`・`spawns.black|white`、会場2 以降は `venues.<番号>.origin|black|white`（今の設定の移し替えは不要）。

## トーナメント

開始したときにロビーにいる人（ソロ在籍を除く）**全員で勝ち抜き戦** をします。遊び方は [プレイヤー向けページ](player.md#トーナメント) を見てください。

```text title="トーナメントの開始看板を登録（看板を見て実行）"
/othello setsign start tournament
```

```text title="トーナメントを開始（開始看板と同じ。全員可）"
/othello start tournament
```

```text title="組み合わせを見る（全員可）"
/othello bracket
```

- くじ（並べ替え）で組み合わせを作り、2の累乗に足りない分はシード（1回戦は不戦勝）にします。
- 同じ回戦の対局は、空いている会場に順番に入れます。会場が足りなければ、空いた順に対局します。
- 引き分けは黒と白を入れ替えてもう1局（決着まで）。3位決定戦はなし。
- 対局の前にロビーにいない人は不戦敗、カウントダウン中・対局中に抜けた人はその対局の負けです。
- トーナメントの間は、対人戦（classic）は始められません。ソロは、まだ会場に入っていない組の分の会場を残したうえで、空いていれば遊べます。
- 優勝者はサーバー全体に知らせ（`tournament.broadcast-result`）、共通ランキングの「トーナメント優勝」（`multi.tournament`）に1回足します。各対局の勝敗は今までどおり対人戦の戦績・勝利数に入ります（カウントダウン中の不戦勝は入れません）。
- `/othello stop` はトーナメントごと中止します（記録なし）。トーナメントの対局は会場ごとには止められません。

```text title="参加／離脱／開始の看板を登録（看板を見て実行）"
/othello setsign join
/othello setsign leave
/othello setsign start classic
```

```text title="ソロ看板（CPU段位戦の入口）を登録（看板を見て実行）"
/othello setsign solo
```

設定ツール（ワンド）でも、メニューの **「ソロ看板モード」** を選んで看板を右クリック／タップすれば登録できます。

!!! note "盤の敷設（buildboard）"
    `/othello setboard` で盤の位置を決めたあと、`/othello buildboard` を実行すると **8×8の市松模様の床が自動で敷かれます**。1マスのブロック数（`board.cell-size`）や床素材（`floor-a`/`floor-b`）を変更したら、再度 `buildboard` で敷き直してください。

## CPU段位戦（ソロモード）

1人で CPU に何段まで勝ち抜けるかを競うモードです。遊び方は [プレイヤー向けページ](player.md#cpu段位戦ソロモード) を見てください。

- 入口は **ソロ看板** と `/othello solo`。ソロで入った人は **ソロ在籍** になり、対人戦には出場しません（`/othello join` で通常在籍に戻れます）。
- 盤面は対人戦と共用です。空いている会場で対局します（全部の会場が使用中なら始められません）。
- **CPU との対局はソロだけ** です（以前の「やさしい／ふつう／むずかしい」＝ `start cpu-○○` は廃止）。`/othello start cpu-○○` を実行すると `/othello solo` を案内します。開始看板は対人戦（classic）とトーナメント（tournament）です。
- ソロの対局には **ほかの在籍者が観戦** できます（ボスバーも見えます）。
- 記録は `solo-records.yml`（データ用。ConfigUpdater の対象外）。段位ごとの勝敗（段位戦・練習）もここに残ります。

!!! note "以前の CPU 戦からの移行（自動・1回だけ）"
    更新後の起動時（config の版 2 → 3）に、次のことを自動で行います。コンソールに結果が出ます。

    - 以前の CPU の開始看板（`signs.start.cpu-easy` など）を **ソロ看板** に変えます（看板の位置はそのまま。表示も自動で書き換わります）
    - `solo.legacy-modes` を config.yml から削除します
    - `stats.yml` に残っている以前の CPU 戦の勝敗を、段位ごとの勝敗に足します（やさしい→5級、ふつう→4級、むずかしい→1級）。`stats.yml` の元のデータは消さずに残します

### 段位の調整

段位は config の `solo.dan.stages`（リスト）で決めます。**上から順に勝ち抜く** 順番です。行を足す・消す・並べ替えると段位が変わります（消した段位の記録は「（削除された段位）」と表示され、順位は突破数で比べます）。

| 項目 | 説明 |
|---|---|
| `id` | 記録のキー。`.` と空白は使えない。**変えると今までの記録とつながらない** |
| `display` | 表示名（例：3級） |
| `icon` | ソロメニューのアイコン（ブロック・アイテム名） |
| `depth` | 読みの手数。0＝ランダム、1＝1手読み、2以上＝探索 |
| `solve` | 空きマスがこの数以下なら最後まで読み切る（0＝しない） |
| `mistake` | ミス率（0.0〜1.0。その確率でランダムな手を打つ） |
| `strong-eval` | 確定石・角の取られ方・開放度も見る評価を使う（2手以上読むときに強くなる） |
| `think-ms` | その段位の1手の思考時間の上限（ミリ秒・最大10000）。省略・0 なら `solo.dan.max-think-ms` |

既定の11段階（5級〜三段＋高難易度の四段・五段・名人）は、となりの段位どうしで対局させて（60〜100局ずつ）、**上の段位が7割前後勝つ** ように調整しています。

!!! tip "調整のコツ"
    - `strong-eval: false` で偶数の手数（2・4…）を読ませると、1つ下の段位とあまり差が出ません。2手以上読む段位は `strong-eval: true` がおすすめです。
    - 思考時間は既定で1手 **最大1.5秒**（`solo.dan.max-think-ms`）。超えそうなときは読み終えた一番深い結果で打つので、深くしすぎてもサーバーは止まりません。
    - 思考は非同期スレッドで行うので、深く読ませてもサーバー（メインスレッド）は止まりません。CPU の対局は会場の数まで同時に行えます。
    - 1手あたりの最長思考時間（テスト環境：2コア）：三段 約0.4秒、四段 約1.3秒（上限1.5秒）、五段 2.5秒（上限）、名人 3秒（上限。平均は約0.7秒）。
    - 段位ごとに `think-ms` で思考時間の上限を変えられます（省略すると `solo.dan.max-think-ms`）。

```text title="段位戦の記録を消す（1人／全員。コンソールからも可）"
/othello ranking reset <プレイヤー>
/othello ranking reset all
```

!!! note "統合版（Geyser）"
    ソロメニューは、統合版の人には **フォーム画面**（Floodgate / Geyser のフォーム）で開きます（`solo.bedrock-menu: FORM`。既定）。チェスト画面が開かない端末があったための対応です。Floodgate・Geyser が見つからないときや `CHEST` にしたときはチェスト画面で開き、開かなかったら1回だけ開き直し、それでも駄目ならチャットにコマンドでの遊び方を出します。どちらで開いているかは `/othello status` の「統合版のメニュー」に出ます。統合版はネザースター（アイテムに使う動作が無い）で空中をタップしてもサーバーに届かないため、**空中タップ（腕振り）** と **持ってスニーク** でもメニューが開くようにしています。lore の改行や色の見え方は実機で確認してください。

## config.yml 設定項目

### 人数・時間

| キー | 既定値 | 説明 |
|---|---|---|
| `max-lobby` | 16 | ロビーに入れる人数（出場者以外は観戦） |
| `countdown-seconds` | 3 | 開始カウントダウン |
| `turn-seconds` | 30 | 1手の制限時間（秒） |
| `timeout-action` | random | 時間切れ時：`random`＝ランダムに置く／`forfeit`＝負け |
| `result-seconds` | 8 | 終局後、盤面を残す秒数 |

### 盤面（`board`）

| キー | 既定値 | 説明 |
|---|---|---|
| `board.cell-size` | 2 | 1マスのブロック数（1〜4）。変更したら `buildboard` で敷き直す |
| `board.floor-a` | GREEN_CONCRETE | 市松模様の床A |
| `board.floor-b` | LIME_CONCRETE | 市松模様の床B |
| `board.black-stone` | BLACK_CONCRETE | 黒石の素材 |
| `board.white-stone` | WHITE_CONCRETE | 白石の素材 |
| `board.stone-margin` | 0.1 | 石の余白（マスに対する割合） |
| `board.stone-thickness` | 0.15 | 石の厚み（ブロック） |

### 操作・表示・待機列・CPU

| キー | 既定値 | 説明 |
|---|---|---|
| `click-range` | 32 | 盤を指せる距離（ブロック） |
| `hints` | true | 置けるマスを本人にだけ緑の粒で表示 |
| `flip-animation` | true | 石をめくるアニメーション |
| `glow-last-move` | true | 直前に置いた石を光らせる |
| `queue.winner-stays` | true | 対人戦の勝者を次の対局にも続けて出す（勝ち残り） |
| `tournament.min-players` | 3 | トーナメントを始められる最低人数（2以上） |
| `tournament.round-interval` | 5 | 回戦と回戦の間の待ち時間（秒） |
| `tournament.broadcast-result` | true | 優勝者をサーバー全体に知らせる |
| `cpu.think-ticks` | 20 | CPUが打つまでの最低待ち時間（20＝1秒） |
| `cpu.player-color` | random | CPU と対局するとき（ソロ）のプレイヤーの色（`random`/`black`＝先手/`white`＝後手） |

### ソロモード（`solo`）

| キー | 既定値 | 説明 |
|---|---|---|
| `solo.enabled` | true | false でソロを無効にする（ソロメニュー・ソロ看板から始められない）。設定メニューでも切り替え可 |
| `solo.menu-delay` | 3 | 対局が終わってからソロメニューを開き直すまで（秒） |
| `solo.bedrock-menu` | FORM | 統合版のソロメニューの開き方。`FORM`＝統合版のフォーム画面（Floodgate か Geyser が必要。無ければチェスト画面）／`CHEST`＝Java 版と同じチェスト画面 |
| `solo.broadcast-result` | true | 段位戦の結果をサーバー全体に流す（1段も突破できなかったときは流さない） |
| `solo.ranking-size` | 10 | `/othello ranking dan` に表示する人数 |
| `solo.dan.draw-clears` | false | true で引き分けを突破扱いにする |
| `solo.dan.max-think-ms` | 1500 | CPU の1手の思考時間の上限（ミリ秒）。段位に `think-ms` があればそちらを使う |
| `solo.dan.stages` | 11段階 | 段位のリスト（上の「段位の調整」） |

!!! note "既存サーバーへの反映"
    更新後の起動時に、ConfigUpdater が `solo` ブロックを config.yml に自動で追加します（今の値は上書きしません。旧ファイルは `config.yml.bak` に退避）。config.yml を作り直す必要はありません。

    高難易度の段位（四段・五段・名人）を足した版（`config-version: 2`）では、起動時に今の `solo.dan.stages` の **最後に、まだ無い段位だけ** を自動で足します。消したり並べ替えたりした段位・変えた値はそのままです。コンソールに「solo.dan.stages に 3 段位を追加しました（四段・五段・名人…）」と出ます。前の最上段（三段）で「制覇」だった記録は、段位が増えたので制覇ではなくなります（突破数・順位はそのまま）。

### 環境・ロビー共通インベントリ

| キー | 既定値 | 説明 |
|---|---|---|
| `keep-food` | true | ロビー在籍中は満腹度を減らさない |
| `protect-lobby` | true | ロビー在籍中はダメージを受けない |
| `lobby-inventory.*` | ― | ロビー入退室時の所持品退避・復元（`enabled`/`gamemode`/`clear-effects`/`reset-health`/`reset-exp`） |

### 名前表示・メッセージ（`name-tag` / `messages`）

| キー | 既定値 | 説明 |
|---|---|---|
| `name-tag.enabled` | true | 参加中の名前を「【ゲーム名】名前」表示にする（頭上・Tab・チャット） |
| `name-tag.display-name` | オセロ | 【】に入れる正式名 |
| `name-tag.color` | GOLD | 【ゲーム名】の色（`GOLD`/`AQUA`/`GREEN`/`RED`/`YELLOW` など） |
| `name-tag.announce-join` | true | false でサーバー全体への参加通知を出さない |
| `messages.prefix` | `[オセロ]` | メッセージの接頭辞 |

### 統合版（Geyser / Floodgate）（`bedrock`）

| キー | 既定値 | 説明 |
|---|---|---|
| `bedrock.wax-signs` | true | 登録看板を蝋引きする（統合版でタップしても編集画面が開かない） |
| `bedrock.swing-to-use` | true | 統合版は空中タップ（腕振り）でも盤面に石を置ける／投了の旗を使えるようにする |
| `bedrock.stone-render` | AUTO | 石の見せ方。`AUTO`＝全員に BlockDisplay＋統合版にはブロックでも表示 / `DISPLAY`＝全員 BlockDisplay のみ（統合版では石が見えない） / `BLOCK`＝全員ブロック表示 |
| `bedrock.black-block` | BLACK_CARPET | ブロック表示のときの黒石（見た目だけ・ワールドは変えない） |
| `bedrock.white-block` | WHITE_CARPET | ブロック表示のときの白石 |
| `bedrock.stone-resend-seconds` | 3 | ブロック表示の石を送り直す間隔（秒）。チャンク読み直しで消えたときの保険 |
| `bedrock.name-prefix` | `"."` | Floodgate が入っていないときに統合版と見なす名前の接頭辞 |

!!! note "自動生成される領域（手動編集不要）"
    `default-spawn` / `lobby-spawn` / `spawns`（black/white）/ `board.origin` / `venues`（会場2 以降）/ `signs`（看板）はコマンドで自動保存されます。設定変更は次の対局から反映されます（`/othello reload` で再読み込み）。

## 管理コマンド

| コマンド | 説明 |
|---|---|
| `/othello wand` | 設定ツール（ワンド）を受け取る |
| `/othello menu` | 設定メニュー（GUI）を開く |
| `/othello setstartspawn` | 初期スポーンを設定 |
| `/othello setlobby` | ロビーを設定 |
| `/othello setspawn <black\|white> [会場]` | 黒／白のプレイ位置を設定（会場を省略すると会場1） |
| `/othello setboard [会場]` | 立っている位置を真ん中にして盤を設定（新しい番号なら会場を作る） |
| `/othello buildboard [会場]` | 盤の床を敷く／敷き直す |
| `/othello setsign <join\|leave\|start <モード>\|delete>` | 看板を設定／解除 |
| `/othello setsign solo` | ソロ看板（CPU段位戦の入口）を登録 |
| `/othello ranking reset <プレイヤー\|all>` | 段位戦の記録を消す（コンソールからも可） |
| `/othello stop [会場]` | 対局を強制終了（会場を省略すると全会場とトーナメント。段位戦の対局なら、その対局は無効で挑戦は続く） |
| `/othello reload` | config を再読み込み |
| `/othello leave <プレイヤー>` | 指定プレイヤーを強制離脱させる（OP限定。引数なしは全員可の自己離脱） |
| `/othello lobbyfix <プレイヤー> [force]` | ロビー退避データを手動で復旧 |
| `/othello status` | 設定状況・現在の状況を確認（会場ごとの盤・スポーン・対局、トーナメント。全員可） |
| `/othello start tournament` / `bracket` | トーナメントの開始／組み合わせの表示（全員可） |
| `/othello top` / `stats` | ランキング／成績を表示（全員可） |
| `/othello solo [dan\|<段位>]` / `ranking dan` | ソロ（CPU段位戦）／段位戦ランキング（全員可） |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `othello.admin` | OP | セットアップ・盤敷設・看板設置・設定ツール／メニュー・強制停止・lobbyfix など管理系すべて |

!!! info "権限不要で全員が使えるコマンド"
    `/othello help`・`/othello join`・`/othello leave`・`/othello start <モード>`・`/othello bracket`・`/othello solo`・`/othello resign`・`/othello status`・`/othello top`・`/othello stats`・`/othello ranking dan` は権限チェックがなく、全プレイヤーが使えます。

## トラブルシューティング

??? failure "対局が開始できない"
    `/othello status` を確認してください。盤（`setboard`＋`buildboard`）・黒/白のプレイ位置・ロビーが設定されている必要があります。トーナメント中は対人戦を始められません（`/othello bracket` で進み具合を確認、止めるなら `/othello stop`）。全部の会場が対局中のときも始められません。

??? failure "盤・ロビーを設定したのに「未設定」と出る（1.1.1 まで）"
    1.1.1 までは、設定した直後は「未設定」の扱いになり、`/othello reload` か再起動で直っていました。1.2.0 で、設定した直後から使えるようにしました。

??? failure "ソロ（段位戦）が始められない"
    ソロメニューの開始ボタンがバリアのときは、理由が表示されています。「盤面を使用中」は対人戦か他の人のソロが対局中、「ソロは無効」は `solo.enabled: false` です。`/othello status` の [ソロ（CPU段位戦）] でも確認できます。

??? failure "石を置いても反応しない"
    `click-range`（既定32）以内から、置けるマス（緑の粒が出る合法手）をクリックしているか確認してください。自分の手番であることも必要です。

??? failure "盤の床がずれている・マスが合わない"
    `board.cell-size` を変えたら、盤の真ん中に立って `/othello setboard` をやり直し、`/othello buildboard` で敷き直してください。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
