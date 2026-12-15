<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# ブロックフォール ― 遊び方 { .page-player #blockfall-player }

!!! success "このゲームでできること"
    - 落ちてくるピースを並べて、列をそろえて消す
    - マラソンで高得点を狙う
    - スプリントで40ラインの速さに挑む

!!! tip "ここが魅力"
    - マイクラの中に現れた大きな盤面で、本格的な落ち物パズルが遊べる
    - 1人でいつでも始められ、ランキングで自己ベストを競える

大きな盤面の前に座って、落ちてくるピースを並べ、横一列をそろえて消していく落ち物パズルです。

<!-- 図:blockfall_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-9" y="-17" width="4" height="32" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/><rect x="-9" y="-2" width="19" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/><rect x="6" y="3" width="4" height="12" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>座る</b><span>開始看板を押すだけ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 -12) scale(1)"><rect x="-10" y="0" width="10" height="10" rx="1.5" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1"/><rect x="0" y="0" width="10" height="10" rx="1.5" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1"/><rect x="10" y="0" width="10" height="10" rx="1.5" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1"/><rect x="0" y="10" width="10" height="10" rx="1.5" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1"/></g><path d="M0 12V24M-5 19L0 25L5 19" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>動かす・回す</b><span>番号キーで操作</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 4) scale(1)"><rect x="-30.0" y="0" width="12" height="12" rx="1.5" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="-18.0" y="0" width="12" height="12" rx="1.5" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="-6.0" y="0" width="12" height="12" rx="1.5" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="6.0" y="0" width="12" height="12" rx="1.5" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="18.0" y="0" width="12" height="12" rx="1.5" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/></g><path d="M-32 10H34" fill="none" stroke="var(--f-r)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>そろえて消す</b><span>横1列で消える</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>記録に挑戦</b><span>点数かタイムで</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | 1人用パズル（マラソン／スプリント） |
    | 操作 | ホットバーの **1〜9 番キー**（Java 版は移動キーでも可） |
    | 盤面 | 横10×縦20、ネクスト3個、ホールド1個 |
    | 勝利条件 | マラソン＝高いスコア／スプリント＝40ラインを消すまでのタイム |
    | 参加方法 | 開始看板を押すだけ（参加看板、`/bf join` でも可） |
    | 開始 | 開始看板（マラソン／スプリント）、または `/bf start <marathon\|sprint>` |

!!! info "対戦モードは今後追加予定"
    2〜4人でお邪魔ラインを送り合う対戦モードは、第2段階で追加する予定です。

## どんなゲーム？

開始看板を押すと **ロビーに参加** し、空いている **ブース** の座席に座ります。カウントダウンのあと、目の前の盤面の上からピースが落ちてきます。

- ピースは **7種類**（I・O・T・S・Z・J・L）。7種類が1回ずつシャッフルされて順に来るので、同じ形ばかり続くことはありません。
- **横一列** がそろうと消えます。一度に消すライン数が多いほど高得点です。
- 床に着いても少しの間（0.5秒）は動かせます。動かしたり回したりすると猶予が延びます（回数に上限あり）。
- ピースが一番上まで積み上がって、新しいピースが出られなくなったら **ゲームオーバー** です。

盤面の左に **ホールド**、右に **ネクスト**（次に来るピース）が表示されます。盤面の中の **薄い灰色のガラス** は、今のピースをそのまま落としたときの位置（ゴースト）です。

## 操作（ホットバー）

<!-- 図:blockfall_図1 -->
<figure class="fig"><svg viewBox="0 0 360 158" role="img" aria-label="盤面とキー"><rect x="20" y="6" width="104" height="143" rx="0" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="2"/><rect x="20" y="123" width="13" height="13" rx="1" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="20" y="136" width="13" height="13" rx="1" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="33" y="123" width="13" height="13" rx="1" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="33" y="136" width="13" height="13" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="46" y="123" width="13" height="13" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="46" y="136" width="13" height="13" rx="1" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="59" y="136" width="13" height="13" rx="1" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="72" y="136" width="13" height="13" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="85" y="123" width="13" height="13" rx="1" fill="var(--f-c)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="85" y="136" width="13" height="13" rx="1" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="98" y="123" width="13" height="13" rx="1" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="111" y="123" width="13" height="13" rx="1" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="111" y="136" width="13" height="13" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="0.8"/><rect x="59" y="32" width="13" height="13" rx="1" fill="#e8b22e" stroke="#3a3f4a" stroke-width="0.8"/><rect x="72" y="32" width="13" height="13" rx="1" fill="#e8b22e" stroke="#3a3f4a" stroke-width="0.8"/><rect x="59" y="45" width="13" height="13" rx="1" fill="#e8b22e" stroke="#3a3f4a" stroke-width="0.8"/><rect x="72" y="45" width="13" height="13" rx="1" fill="#e8b22e" stroke="#3a3f4a" stroke-width="0.8"/><rect x="59" y="110" width="13" height="13" rx="1" fill="none" stroke="var(--f-sub)" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="72" y="110" width="13" height="13" rx="1" fill="none" stroke="var(--f-sub)" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="59" y="123" width="13" height="13" rx="1" fill="none" stroke="var(--f-sub)" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="72" y="123" width="13" height="13" rx="1" fill="none" stroke="var(--f-sub)" stroke-width="1.2" stroke-dasharray="3 2"/><path d="M72 71V97" fill="none" stroke="var(--f-r)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="146" y="10" width="24" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="158" y="27" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">4</text><text x="176" y="27" font-size="12" fill="var(--f-ink)" text-anchor="start">左へ</text><rect x="252" y="10" width="24" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="264" y="27" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">6</text><text x="282" y="27" font-size="12" fill="var(--f-ink)" text-anchor="start">右へ</text><rect x="146" y="44" width="24" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="158" y="61" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">2</text><text x="176" y="61" font-size="12" fill="var(--f-ink)" text-anchor="start">左に回す</text><rect x="252" y="44" width="24" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="264" y="61" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">7</text><text x="282" y="61" font-size="12" fill="var(--f-ink)" text-anchor="start">右に回す</text><rect x="146" y="78" width="24" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="158" y="95" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">3</text><text x="176" y="95" font-size="12" fill="var(--f-ink)" text-anchor="start">1つ下へ</text><rect x="252" y="78" width="24" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="264" y="95" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">8</text><text x="282" y="95" font-size="12" fill="var(--f-ink)" text-anchor="start">一気に落とす</text><rect x="146" y="112" width="24" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="158" y="129" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">1</text><text x="176" y="129" font-size="12" fill="var(--f-ink)" text-anchor="start">取っておく</text><rect x="252" y="112" width="24" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="264" y="129" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">9</text><text x="282" y="129" font-size="12" fill="var(--f-ink)" text-anchor="start">一時停止</text></svg><figcaption>点線は、落ちる場所の目安です</figcaption></figure>
<!-- /図 -->

!!! tip "基本はホットバーのキーを押すだけ"
    座ると、ホットバーに操作アイテムが配られ、**5番（待機）** が選ばれた状態になります。押したい操作の **番号キー** を押すと、すぐに操作が実行されて 5 番のまま戻ります。同じキーを続けて押せます。

| キー | 操作 | アイテム |
|---|---|---|
| `1` | ホールド（取っておく／入れ替える） | チェスト |
| `2` | 左回転 ⟲ | 時計 |
| `3` | 1マス下へ（ソフトドロップ） | 石の感圧板 |
| `4` | 左へ ← | 矢 |
| `5` | 待機（何もしない） | ガラス板 |
| `6` | 右へ → | 矢 |
| `7` | 右回転 ⟳ | 時計 |
| `8` | 一気に落とす（ハードドロップ） | 金床 |
| `9` | 一時停止 | バリア |

- **Java 版はマウスホイール** を1目盛り回すと左右に動きます（上＝左、下＝右）。
- **同じキーをとても速く連打** すると、5番に戻る前の2回目が届かないことがあります（通信の往復の間）。左右の連続移動はホイールか移動キー（A/D の押しっぱなし）が確実です。
- 統合版のスマホはホットバーをタップ、PC は数字キーで操作します。
- ホールドは、取り出したピースを落とすまでもう一度は使えません（ホールド欄が薄い灰色になっている間は使えません）。
- 壁や床のそばで回せないときは、自動で位置を少しずらして回します。

## 操作（移動キー・Java 版向け）

座ったまま移動キーを押しても操作できます（サーバーの設定で有効なとき）。押しっぱなしにすると連続で動きます。

| キー | 操作 |
|---|---|
| `A` / `D` | 左右に動かす（押しっぱなしで連続） |
| `S` | 1マス下へ（押しっぱなしで連続） |
| ジャンプ | 一気に落とす |
| スニーク | ホールド（座席からは降りません） |

!!! warning "統合版の場合"
    統合版では移動キーの入力がサーバーに届かないことがあります。その場合はホットバー操作で遊んでください（ホットバー操作だけで全部の操作ができます）。

## モード

<!-- 図:blockfall_図2 -->
<div class="fig-vs"><div class="fv-b"><svg viewBox="-34 -28 68 56" aria-hidden="true"><text x="0" y="4.55" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">10→9→8</text></svg><b>マラソン</b><em>負けるまでの点数を競う</em><ul><li>10ラインごとに速くなる</li><li>4ライン同時に消すと高得点</li></ul></div><div class="fv-g"><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><circle cx="0" cy="0" r="16" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="2.5"/><path d="M0 -9V0L7 4" fill="none" stroke="var(--f-ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>スプリント</b><em>40ライン消すまでの速さ</em><ul><li>途中で負けると記録なし</li></ul></div></div>
<!-- /図 -->

| モード | 内容 | 記録 |
|---|---|---|
| **マラソン** | 積み上がって負けるまでスコアを伸ばします。10ライン消すごとにレベルが上がり、落ちるのが速くなります | 最高スコア |
| **スプリント** | 40ラインを消すまでのタイムを競います。途中で負けたら記録なし | 最短タイム |

## スコア（マラソン）

| 操作 | 点数 |
|---|---|
| 1ライン消し | 100 × レベル |
| 2ライン消し | 300 × レベル |
| 3ライン消し | 500 × レベル |
| 4ライン消し | 800 × レベル |
| 1マス下へ（ソフトドロップ） | 1マスにつき 1点 |
| 一気に落とす（ハードドロップ） | 1マスにつき 2点 |

スコア・レベル・ライン数・時間は、画面右のサイドバーと画面下（アクションバー）に表示されます。

## 一時停止

`9` を押すと一時停止します。一時停止中は **盤面が隠れ**、スプリントのタイムも止まります。

| キー | 一時停止中の操作 |
|---|---|
| `3` / `5` | 再開（Java 版はホイールをどちらに回しても再開） |
| `9` | やめる（3秒以内にもう一度 `9` で確定） |

- やめた場合、マラソンはそれまでのスコアで記録します。スプリントは記録なしです。
- 一時停止が5分（サーバーの設定）を過ぎると、自動でやめた扱いになります。

## 結果とランキング

ゲームが終わると結果がタイトルとチャットに表示され、少しのあいだ最後の盤面を見られます。そのあと自動でロビーへ戻ります（ロビーには残っているので、すぐに次を遊べます）。

- **自己ベストを更新** すると「自己ベスト更新！」と表示されます。
- **ランキング1位を更新** すると、サーバー全体にお知らせが流れます。
- ランキングは `/bf top marathon`・`/bf top sprint` で見られます（上位10人）。

## 参加・離脱

1. **開始看板**（マラソン／スプリント）を押すと、ロビーへの参加と開始を一度に行います。
2. ロビーだけに入るときは **参加看板** か `/bf join`。
3. 離脱は **離脱看板** か `/bf leave`。元の持ち物が戻り、初期地点へ移動します。

- 空いているブースが無いときは開始できません（開始看板に空きブースの数が出ます）。
- ゲームの途中で離脱・切断すると、その時点でゲームオーバー扱いです（マラソンはスコアを記録、スプリントは記録なし）。
- ロビーに入ると元の持ち物は安全に預かられ、離脱すると元どおり戻ります。

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/blockfall help` | コマンドの一覧を表示する（全員可） |
| `/bf join` | ロビーに参加する（参加看板と同じ） |
| `/bf leave` | ロビーから離脱する（離脱看板と同じ） |
| `/bf start <marathon\|sprint>` | 空いているブースで開始する（モードは省略できません） |
| `/bf status` | 設定・状況を確認する（読み取り専用） |
| `/bf top <marathon\|sprint>` | ランキング上位10人 |

!!! note "コマンドの別名"
    メインコマンドは `/blockfall` ですが、短い `/bf` でも同じように使えます。

## 統合版で見え方・動きが違う点

- 移動キー操作は届かないことがあります（ホットバー操作で遊べます）。
- サイドバーの右側に並び順の数字が見えることがあります（Java 版では消しています）。
- 押したあとに5番へ戻る表示が少し遅れることがあります。
- **コントローラー（ゲームパッド）だけ** で遊ぶ場合、ホットバーは左右に1つずつしか動かせないため、左右移動しかできません（回転・一気に落とす・一時停止ができません）。数字キーやタッチ操作が使える機器で遊んでください。
- 盤面全体が画面に収まらないときは、OP に伝えてください（座席の向き・距離を調整できます）。

## よくある質問

??? question "連続で左右に動かすには？"
    Java 版はマウスホイールを回すか、移動キー（A/D）を押しっぱなしにします。統合版はキーを連打してください。

??? question "自分の道具は使えますか？"
    いいえ。プレイ中に持てるのは配られた操作アイテムだけです。元の持ち物は離脱すると元どおり戻ります。

??? question "座席から降りられません"
    プレイ中は降りられません（スニークはホールドに使います）。やめるときは `9` で一時停止してから、`9` を3秒以内に2回押してください。

??? question "一時停止中に盤面を見て考えられますか？"
    いいえ。一時停止中は盤面が隠れます。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
