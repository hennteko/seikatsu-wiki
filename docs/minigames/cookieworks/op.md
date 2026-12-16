<div class="audience-banner op">🛠️ OP・運営向けページ — 運営スタッフ向けの導入・設定情報です。遊び方は <a href="player.html">👤 プレイヤー向けページ</a> をご覧ください。</div>

# クッキー工房（CookieWorks） ― OP・運営ガイド { .page-op #cookieworks-op }

クッキー工房の導入・工房の入口と巨大クッキーの範囲・看板の設定・管理メニュー・設定ファイル（config・施設・強化・天界の強化・実績）・プレイヤーデータの操作・権限をまとめます。

## 基本情報

| 項目 | 値 |
|---|---|
| プラグイン名 | CookieWorks |
| バージョン | 0.8.1（pom.xml） |
| メインコマンド | `/cookie`（別名 `/ck`・`/クッキー工房`・`/クッキー`） |
| api-version | 26.1.2 |
| depend | `MiniGameMenu`（管理メニュー・管理ツール・告知・共通の初期スポーン） |
| softdepend | `floodgate` / `Geyser-Spigot`（統合版対応） |
| 設定ファイル | `config.yml`・`buildings.yml`（施設）・`upgrades.yml`（強化）・`heaven.yml`（天界の強化）・`galaxy.yml`（銀河の強化）・`trials.yml`（試練の周回）・`achievements.yml`（実績）・`messages.yml`（文言） |
| プレイヤーデータ | `plugins/CookieWorks/playerdata/<UUID>.yml`（1人1ファイル） |
| 権限ノード | `cookieworks.admin`（既定OP） |

!!! info "ほかのミニゲームとの違い"
    試合がなく、**1人ずつ出入り自由** の放置ゲームです。人数の上限は `players.max`（既定30人）だけで、開始看板はありません。工房を出ても・切断しても脱落はなく、進み具合を保存して抜けるだけです。報酬はゲーム内のクッキーだけで、銀行・カジノとは連携しません。

## 導入手順

1. MiniGameMenu（前提プラグイン）が入っていることを確認する。
2. `CookieWorks` の jar を `plugins/` に置く（動いているサーバーでは `plugins/update/` に置いて次の再起動で入れ替え）。
3. 起動すると設定ファイル一式が作られる。
4. 工房と **巨大クッキー（ブロックで作った円盤）を建築** する。プラグインはクッキーのブロックを置いたり壊したりしません。
5. `/cookie wand` で管理ツールを受け取り、右クリックで管理メニューを開いて、工房の入口・巨大クッキーの範囲・看板を設定する。
6. `/cookie status` で設定状況を確認する。
7. MiniGameMenu のソロのページにボタンを出すには、MiniGameMenu の `modes.cookie.solo` を true にする（MiniGameMenu 2.4.0 以降は既定で true）。ボタンは `/cookie solo`（`join` と同じ）を実行します。

!!! warning "巨大クッキーの作り方の注意"
    範囲の中の **空気以外のブロック** を右クリックすると「クッキーをクリックした」とみなします。範囲は **巨大クッキーだけを囲む** ようにしてください（床や壁が入るとそれもクッキー扱いになります）。ゴールデンクッキーは **上か横が空気に接しているブロック** に出るので、クッキーの表面が空気に接するように建ててください。

## セットアップ

| 設定 | 管理メニュー | コマンド |
|---|---|---|
| 工房の入口（参加したときの移動先） | ロビー（立ち位置） | `/cookie setlobby` |
| 巨大クッキーの範囲 | フィールド1 の ⑦ 角1・⑧ 角2 | `/cookie setfield <1\|2>` |
| 参加・離脱・ランキングの看板 | 看板ボタン（看板を見ながら押す） | `/cookie setsign <join\|leave\|ranking\|delete>` |

- 巨大クッキーの角は **見ているブロック（5ブロック以内）**、無ければ **立ち位置** になります。角を置くと範囲の大きさとクッキーのブロック数が表示されます（ブロックが0個・範囲がとても大きいときは警告）。
- 巨大クッキーは1つだけです。直すときは角を設定し直してください。
- 工房を出たときの移動先（初期スポーン）は **MiniGameMenu の共通の初期スポーン**（`/mgmenu admin` → 共通設定）を使います。共通設定が未設定のときだけ、以前の版の `default-spawn` を使います。

```text title="工房の入口を立ち位置に設定"
/cookie setlobby
```

```text title="巨大クッキーの角1（見ているブロック、無ければ立ち位置）"
/cookie setfield 1
```

```text title="巨大クッキーの角2"
/cookie setfield 2
```

```text title="参加看板を登録（看板を見て実行）"
/cookie setsign join
```

```text title="離脱看板を登録"
/cookie setsign leave
```

```text title="ランキング看板を登録"
/cookie setsign ranking
```

```text title="見ている看板の登録を解除"
/cookie setsign delete
```

## 管理メニュー・管理ツール

!!! info "範囲の表示"
    管理ツールを **手に持っている間**、設定中のフィールドの範囲が粒子の枠で表示されます（持っている本人にだけ見えます）。黄緑の枠＝範囲、水色の線＝目の高さの境目、黄色の小さな枠＝片方の角だけ設定済みのとき。
    表示するフィールドは、管理メニューの1段目の「フィールド」ボタンで切り替わります。表示をやめたいときは `/mgmenu admin` の共通設定で切れます（全ゲーム共通）。

```text title="管理ツール（ブレイズロッド）を受け取る"
/cookie wand
```

```text title="管理メニューを開く"
/cookie menu
```

管理ツールを **右クリック（統合版はタップ）** すると管理メニューが開きます。押して行う操作はこれだけです。捨てると消えるので `/cookie wand` で取り直してください。

| 場所 | 内容 |
|---|---|
| 協力・ソロ 1段目 | 工房の入口（ロビー）・フィールド1（巨大クッキー）・⑦⑧ クッキーの角1・角2 |
| 協力・ソロ 2段目 | 看板：参加・離脱・ランキング・看板の登録を解除 |
| 設定値 | `config.yml` の全項目（地点・クッキー・看板のデータは除く） |
| 最下段 | 設定状況・リロード・強制停止（＝工房のリセット）・MiniGameMenu へ |

!!! note "強制停止（`/cookie stop`）について"
    試合がないので「強制停止」は **工房のリセット** です。出ているゴールデンクッキー・発動中の効果・ボスバーを消して、工房にいる全員を入口へ戻します。**進み具合は消えません**。誤操作防止のため、5秒以内にもう一度実行すると確定します。

## config.yml 設定項目

| キー | 既定値 | 説明 |
|---|---|---|
| `announce.cooldown-minutes` | 30 | 同じ人の参加・離脱の告知は、この分数に1回だけ出す（0で毎回） |
| `players.max` | 30 | 工房に同時に入れる人数 |
| `click.max-per-second` | 20 | 1人が1秒に数えるクリックの上限（オートクリッカー対策） |
| `click.sound` / `sound-volume` | `block.wood.hit` / 0.4 | クリックの音（空欄で鳴らさない） |
| `building.price-multiplier` | 1.15 | 施設を1つ買うごとに値段が何倍になるか |
| `idle.rate` | 0.10 | 放置収入の割合（工房の外・居眠り中） |
| `idle.max-rate` | 0.50 | 放置収入の割合の上限（強化で上がる） |
| `idle.max-hours` | 12 | 放置収入が貯まる上限（時間） |
| `idle.afk-minutes` | 5 | クリックも移動もしないで居眠り中になるまでの分数（0で居眠りなし） |
| `golden.min-seconds` / `max-seconds` | 180 / 480 | ゴールデンクッキーが出るまでの最短・最長の秒数 |
| `golden.lifetime-seconds` | 13 | ゴールデンクッキーが消えるまでの秒数 |
| `golden.resend-seconds` | 2 | 金ブロックを送り直す間隔（チャンクの再送で消えないように） |
| `golden.effects.lucky.weight` | 50 | 大当たり（所持の15%・上限は毎秒の枚数の15分ぶん）の重み |
| `golden.effects.frenzy.*` | 重み40・77秒・×7 | 大増産（毎秒の枚数 ×倍率） |
| `golden.effects.click-frenzy.*` | 重み10・13秒・×777 | 黄金の手（1クリックの枚数 ×倍率） |
| `golden.effects.star-shower.*` | 重み5・30秒・×15 | 星降り（天界の強化「金色の予感Ⅱ」を買った人だけ） |
| `achievement.bonus-per-achievement` | 0.01 | 実績1つあたりの毎秒の枚数のボーナス（+1%） |
| `prestige.thresholds` | 1.0e9・1.0e10・1.0e12 | 転生ライン（今回の周回で何枚焼くと転生できるか）。上から1回目・2回目・3回目 |
| `prestige.threshold-growth` | 10 | リストより後の転生ラインは、1回ごとにこの倍率で増える |
| `prestige.bonus-per-shard` | 0.10 | 星のかけら1個あたりの毎秒の枚数のボーナス（+10%） |
| `prestige.shard-unit` / `shard-exponent` | 1.0e9 / 0.3333 | 星のかけら＝(前の銀河転生からの合計 ÷ unit) の exponent 乗（3乗根） |
| `prestige.sugar-unit` / `sugar-exponent` | 1.0e8 / 0.5 | 星の砂糖＝(前の銀河転生からの合計 ÷ unit) の exponent 乗（平方根） |
| `prestige.effects.title` / `sound` / `particles` | true | 転生したときの演出（本人だけ） |
| `galaxy.unit` / `exponent` | 1.0e24 / 0.1 | 銀河のかけら＝(前の銀河転生からの合計 ÷ unit) の exponent 乗。unit の枚数から銀河転生できる |
| `galaxy.bonus-per-shard` | 0.10 | もらった銀河のかけらの合計1個につき、全施設の生産が増える割合 |
| `galaxy.auto-building-seconds` | 5 | 銀河の強化「棟梁のロボット」が施設を買う間隔（秒） |
| `trial.min-prestiges` | 10 | 試練の周回に挑めるようになる転生回数（銀河転生をまたいだ合計） |
| `display.style` | ja | 数字の表示（ja＝万・億・兆… ／ en＝K・M・B…） |
| `display.star-symbol` | ☆ | ☆の記号（統合版で出ないときは `*` などに） |
| `display.galaxy-symbol` | ◆ | 銀河のかけらの合計の前に付く記号 |
| `hotbar.cookie-looks` | 0:BROWN_DYE ほか | ホットバー1枠目のクッキーの見た目（転生回数 → アイテム。食べられる物・置ける物は不可） |
| `save.interval-seconds` | 30 | プレイヤーデータを書き込む間隔（秒） |

`display-name`・`messages.*`（参加・離脱の告知文など）は共通部品の項目です。他のゲームに参加中のときの文・持ち物の退避失敗の文は MiniGameMenu の共通設定が優先されます。

## 施設・強化・天界の強化・実績の yml

それぞれのファイルの先頭に書き方の説明があります。**運営が変えた値はプラグインの更新で上書きされません**（新しいIDが増えたときだけ節ごと追加されます）。`enabled: false` で一覧から外せます（買った人・解除した人の効果も止まります）。変更後は `/cookie reload` で読み込みます。

| ファイル | 中身 | 主な項目 |
|---|---|---|
| `buildings.yml` | 施設（既定18種） | `name`・`icon`・`price`（基本の値段）・`cps`（1つあたりの毎秒の枚数）・`requires`（先に持つ施設）・`prestige`（必要な転生回数）・`galaxy`（必要な銀河転生の回数）・`description` |
| `upgrades.yml` | 強化（既定214個） | `type`：building（施設×）・click（クリック×）・click-cps（毎秒の枚数の〇%をクリックに足す）・global（全体+%）・idle（放置+%）・golden-interval・golden-duration ／ `require`：building・clicks・baked・golden ＋ `amount` |
| `heaven.yml` | 天界の強化（既定240個・星の砂糖で買う） | `cost`・`requires`・`type`（効果の種類。一覧はファイルの先頭）・`value`・`target` ／ `timing`（now／next。説明の表示用） |
| `galaxy.yml` | 銀河の強化（既定36個・銀河のかけらで買う） | `cost`・`requires`・`type`（cps-mult・keep-heaven・auto-building など。一覧はファイルの先頭）・`value` |
| `trials.yml` | 試練の周回（既定27個） | `goal`（この周回で焼く枚数）・`requires`・`rules`（no-click・max-kinds・no-upgrades・no-golden・price-growth・max-owned・no-heaven・no-shards・time-limit。組み合わせ可）・`reward`（効果の種類は galaxy.yml と同じ）・`value` |
| `achievements.yml` | 実績（既定69個） | `type`：baked-all・cps・clicks・buildings・golden・prestige・heaven・building・galaxy・trial ＋ `amount`（`target`） |

!!! note "0.7.5 より前から遊んでいる人のデータ"
    0.8.0 への更新で、進み具合はそのまま引き継がれます。前の版に戻した場合、0.8.0 で増えた分（銀河のかけら・達成した試練など）は次の保存で消えます。

## ランキング

共通のランキング画面（歴代／今月）。`/cookie ranking` かランキング看板で開きます。種類は「焼いたクッキー（合計）」「星のかけら（合計）」「毎秒の枚数（最高）」「銀河のかけら（合計）」です。

```text title="ランキングを消す（プレイヤー1人、または all で全員）"
/cookie ranking reset <プレイヤー|all>
```

## プレイヤーデータの操作

オフラインのプレイヤーも指定できます（一度でも遊んだ人）。

```text title="所持枚数を変更（補填・テスト用）"
/cookie setcookies <プレイヤー> <枚数>
```

```text title="星の砂糖を変更（補填・テスト用）"
/cookie setsugar <プレイヤー> <数>
```

```text title="使える銀河のかけらを変更（補填・テスト用。合計より多くすると合計も増える）"
/cookie setgalaxy <プレイヤー> <数>
```

```text title="プレイヤーデータを最初からにする（5秒以内に2回実行で確定。元に戻せません）"
/cookie resetplayer <プレイヤー>
```

## 管理コマンド

| コマンド | 説明 |
|---|---|
| `/cookie wand` | 管理ツールを受け取る |
| `/cookie menu` | 管理メニューを開く |
| `/cookie setlobby` | 工房の入口を立ち位置に設定 |
| `/cookie setfield <1\|2>` | 巨大クッキーの角（見ているブロック、無ければ立ち位置） |
| `/cookie setsign <join\|leave\|ranking\|delete>` | 見ている看板を登録／解除 |
| `/cookie stop` | 工房のリセット（2回実行で確定・進み具合は消えない） |
| `/cookie reload` | 設定ファイルを読み直す |
| `/cookie lobbyfix <プレイヤー> [force]` | 工房に入る前の持ち物の手動復旧 |
| `/cookie ranking reset <プレイヤー\|all>` | ランキングを消す |
| `/cookie setcookies <プレイヤー> <枚数>` | 所持枚数を変更 |
| `/cookie setsugar <プレイヤー> <数>` | 星の砂糖を変更 |
| `/cookie setgalaxy <プレイヤー> <数>` | 使える銀河のかけらを変更 |
| `/cookie resetplayer <プレイヤー>` | プレイヤーデータを最初からにする |

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/cookie join`（`solo`） | 工房に入る |
| `/cookie leave` | 工房を出る |
| `/cookie stats` | 自分の記録 |
| `/cookie ranking` | ランキング画面 |
| `/cookie status` | 設定状況 |

## 権限ノード

| 権限ノード | 既定 | 用途 |
|---|---|---|
| `cookieworks.admin` | OP | セットアップ・看板・管理ツール・管理メニュー・工房のリセット・リロード・持ち物復旧・ランキングのリセット・プレイヤーデータの操作 |

`join`・`solo`・`leave`・`stats`・`ranking`・`status` は権限なしで全員が使えます。

## トラブルシューティング

??? failure "巨大クッキーをクリックしても増えない"
    `/cookie status` で範囲が設定されているか確認してください。範囲の中の空気以外のブロックだけがクッキーです。1秒に20回（`click.max-per-second`）を超えたクリックは数えません。

??? failure "ゴールデンクッキーが出ない"
    巨大クッキーの表面のブロックが空気に接していないと出る場所がありません。また、工房を出ると出現のタイマーは止まり、入り直すと数え直します。

??? failure "工房に入る前の持ち物が戻らない"
    `/cookie lobbyfix <プレイヤー>` で復旧できます。どうしても戻らないときだけ `force` を付けます（退避データを捨ててロックを解除する最終手段）。

---

[← 👤 プレイヤー向けページへ](player.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
