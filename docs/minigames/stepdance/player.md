<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# ステップダンス ― 遊び方 { .page-player #stepdance-player }

!!! success "このゲームでできること"
    - 流れてくるノーツに合わせて、1〜4のキーを押す
    - 好きな曲を選んで遊ぶ
    - 最大4人で点数を競う

!!! tip "ここが魅力"
    - 使うのは4つのキーだけ。音楽ゲームが初めてでも始めやすい
    - PERFECT がつながっていく気持ちよさがある

座席に座って、壁を流れてくる **4色のノーツ** が一番下の光る判定ラインに来た瞬間に **ホットバーの 1〜4 番** を押すリズムゲームです。タイミングの正確さで点数が入り、曲が終わったときの合計点を競います。

<!-- 図:stepdance_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-9" y="-17" width="4" height="32" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/><rect x="-9" y="-2" width="19" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/><rect x="6" y="3" width="4" height="12" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>座る</b><span>空いているブースへ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M-5 10V-13L9 -16V6" fill="none" stroke="var(--f-p)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-8.5" cy="10" r="4.5" fill="var(--f-p)"/><circle cx="5.5" cy="6" r="4.5" fill="var(--f-p)"/></g><g transform="translate(16 2) scale(1)"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fbf8ec" stroke="#3a3f4a" stroke-width="1.3"/><path d="M-7 -8H7M-7 -2H7M-7 4H3" fill="none" stroke="#8d95a3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>曲を選ぶ</b><span>難しさは3段階</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><rect x="-26.0" y="6" width="12" height="8" rx="1" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1"/><rect x="-12.5" y="6" width="12" height="8" rx="1" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1"/><rect x="1.0" y="6" width="12" height="8" rx="1" fill="#8cc63f" stroke="#3a3f4a" stroke-width="1"/><rect x="14.5" y="6" width="12" height="8" rx="1" fill="#e3c52f" stroke="#3a3f4a" stroke-width="1"/><path d="M0 -22V-4M-6 -10L0 -3L6 -10" fill="none" stroke="var(--f-sub)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>タイミングよく押す</b><span>1〜4のキー</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>点数を競う</b><span>曲が終わったら結果</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | リズムゲーム（スコアアタック・最大4人） |
    | 操作 | ホットバーの **1・2・3・4 番キー**（レーン＝赤・青・黄緑・黄） |
    | 判定 | PERFECT / GREAT / GOOD / MISS（空押しは減点） |
    | 勝利条件 | 曲が終わったときの合計点が高い人が上位 |
    | 参加方法 | 参加看板、メニューの参加ボタン、または `/sdance join` |
    | 開始 | 開始看板、または `/sdance start`（選曲画面が開く・全員可） |
    | 曲 | サーバーに入っている `.nbs`・`.mid` から自動で譜面生成（選曲画面で選択・おまかせも可） |

## どんなゲーム？

参加すると **ロビー** に入り、開始すると空いている **ブース（座席）** に座ります。目の前の壁を、上から **4本のレーン**（左から 赤・青・黄緑・黄）のノーツが流れてきます。ノーツが一番下の **判定ライン**（光っている列）に重なった瞬間に、そのレーンに対応する **ホットバー 1〜4 番** を押します。タイミングのずれが小さいほど高い判定・高い点数になります。

- ブースは最大 **4つ**。参加者が多いときは参加順に入り、入れなかった人は **次の曲** から（遊んだ人は列の後ろへ回ります）。
- 曲が終わると **点数ランキング** と判定の内訳が表示されます。

## 操作（1〜4キー）

<!-- 図:stepdance_図1 -->
<figure class="fig"><svg viewBox="0 0 360 166" role="img" aria-label="画面の見かたと押すキー"><rect x="110" y="6" width="32" height="134" rx="2" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1"/><rect x="110" y="118" width="32" height="14" rx="2" fill="var(--f-r)" stroke="var(--f-ink)" stroke-width="2"/><text x="126" y="158" font-size="15" fill="var(--f-ink)" text-anchor="middle" font-weight="700">1</text><rect x="113" y="30" width="26" height="10" rx="2" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1"/><rect x="146" y="6" width="32" height="134" rx="2" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1"/><rect x="146" y="118" width="32" height="14" rx="2" fill="var(--f-b)" stroke="var(--f-ink)" stroke-width="2"/><text x="162" y="158" font-size="15" fill="var(--f-ink)" text-anchor="middle" font-weight="700">2</text><rect x="149" y="62" width="26" height="10" rx="2" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1"/><rect x="182" y="6" width="32" height="134" rx="2" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1"/><rect x="182" y="118" width="32" height="14" rx="2" fill="#8cc63f" stroke="var(--f-ink)" stroke-width="2"/><text x="198" y="158" font-size="15" fill="var(--f-ink)" text-anchor="middle" font-weight="700">3</text><rect x="185" y="14" width="26" height="10" rx="2" fill="#8cc63f" stroke="#3a3f4a" stroke-width="1"/><rect x="185" y="90" width="26" height="10" rx="2" fill="#8cc63f" stroke="#3a3f4a" stroke-width="1"/><rect x="218" y="6" width="32" height="134" rx="2" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1"/><rect x="218" y="118" width="32" height="14" rx="2" fill="#e3c52f" stroke="var(--f-ink)" stroke-width="2"/><text x="234" y="158" font-size="15" fill="var(--f-ink)" text-anchor="middle" font-weight="700">4</text><rect x="221" y="48" width="26" height="10" rx="2" fill="#e3c52f" stroke="#3a3f4a" stroke-width="1"/><path d="M104 125H70" fill="none" stroke="var(--f-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="66" y="122" font-size="11" fill="var(--f-ink)" text-anchor="end">この線に</text><text x="66" y="136" font-size="11" fill="var(--f-ink)" text-anchor="end" font-weight="700">来たら押す</text><path d="M98 30V70M92 63L98 71L104 63" fill="none" stroke="var(--f-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="52" y="50" font-size="11" fill="var(--f-ink)" text-anchor="middle">上から</text><text x="52" y="64" font-size="11" fill="var(--f-ink)" text-anchor="middle">流れてくる</text><text x="264" y="60" font-size="11.5" fill="var(--f-ink)" text-anchor="start">同じ色のレーンの</text><text x="264" y="76" font-size="11.5" fill="var(--f-ink)" text-anchor="start" font-weight="700">番号を押す</text></svg></figure>
<!-- /図 -->

!!! tip "基本はホットバーのキーを押すだけ"
    座ると、ホットバーに **レーンのアイテム（1〜4 番）** と **待機（9 番）** が配られ、最初は 9 番が選ばれています。ノーツが判定ラインに来たら、押したいレーンの **番号キーを押す** だけです。押すとすぐ 9 番（待機）へ自動で戻るので、**同じレーンを続けて** 押せます。

| キー | レーン | 色 |
|---|---|---|
| `1` | 1レーン | 赤 |
| `2` | 2レーン | 青 |
| `3` | 3レーン | 黄緑 |
| `4` | 4レーン | 黄 |
| `9` | 待機 | 押したあとに自動で戻る枠 |

- マウスホイールでスロットを変えても入力になりますが、**番号キーで押すほうが確実** です。
- 統合版（スマホ・スイッチなど）でもホットバーの番号選択で同じように遊べます。

## 判定と点数

<!-- 図:stepdance_図2 -->
<figure class="fig"><svg viewBox="0 0 360 92" role="img" aria-label="ずれが小さいほど高い点"><rect x="8" y="28" width="50" height="26" rx="0" fill="#8aa0c0"/><text x="33.0" y="45" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">GOOD</text><rect x="58" y="28" width="60" height="26" rx="0" fill="#8cc63f"/><text x="88.0" y="45" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">GREAT</text><rect x="118" y="28" width="124" height="26" rx="0" fill="#e8b22e"/><text x="180.0" y="45" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">PERFECT</text><rect x="242" y="28" width="60" height="26" rx="0" fill="#8cc63f"/><text x="272.0" y="45" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">GREAT</text><rect x="302" y="28" width="50" height="26" rx="0" fill="#8aa0c0"/><text x="327.0" y="45" font-size="11" fill="#3a3f4a" text-anchor="middle" font-weight="700">GOOD</text><text x="33" y="72" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">40点</text><text x="88" y="72" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">70点</text><text x="180" y="72" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">100点</text><text x="272" y="72" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">70点</text><text x="327" y="72" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">40点</text><text x="24" y="20" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">早い</text><text x="336" y="20" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">遅い</text><path d="M180 14V26" fill="none" stroke="var(--f-r)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption>何もない所で押すと、20点引かれます</figcaption></figure>
<!-- /図 -->

ノーツが判定ラインに重なるタイミングにどれだけ近いかで判定が決まります（1tick = 0.05秒）。

| 判定 | タイミングのずれ（既定） | 点数（既定） |
|---|---|---|
| PERFECT | ±1tick 以内 | 100点 |
| GREAT | ±2tick 以内 | 70点 |
| GOOD | ±3tick 以内 | 40点 |
| MISS | ±3tick を過ぎても押さなかった | 0点 |

- 判定が出ると、画面下（アクションバー）に判定・コンボ数と、`FAST`（早押し）／`SLOW`（遅押し）の目安が出ます。
- **空押し**（判定の範囲にノーツが無いのに押した）をすると、1回ごとに点が引かれます（既定 −20点）。連打で稼げない仕組みです。

!!! note "通信の遅れは自動で補正されます"
    入力は ping（往復の通信時間）の分だけ早めて判定されるため、多少 ping が大きくても不利になりにくいようになっています（既定で上限6tick）。ping の大きい参加者がいるときは、同じレーンの連打が詰まりすぎないよう、その曲だけ譜面の間隔が自動で少し広がることがあります。

## 譜面と難易度

- 曲は `.nbs`（Note Block Studio の曲）から、**音の高さでレーン分け** して自動で譜面が作られます。曲ごとに同じ譜面になります。
- 難易度は **EASY / NORMAL / HARD** の3段階で、難しいほどノーツが詰まります（最小間隔が狭くなります）。
- 開始時に **選曲画面（GUI）** が開き、入っている曲の一覧から曲を選べます。難易度もこの画面で選べます（サーバー設定で難易度選択を切っている場合は既定の難易度に固定）。「おまかせで開始」でランダムに始めることもできます。
- コマンドで直接指定して始めることもできます（`/sdance start [識別子] [曲ID|random] [難易度]`）。曲を省くと選曲画面が開きます。入っている曲は `/sdance songs` で確認できます。

## 結果の見方

曲が終わると、順位・点数と判定の内訳（PERFECT / GREAT / GOOD / MISS の数と最大コンボ）が表示されます。

- **FULL COMBO** … 一度も MISS せずに最後まで叩けた。
- **ALL PERFECT** … すべてのノーツが PERFECT。

結果を少し表示したあと、自動でロビーへ戻ります。続けて次の曲を遊べます。

## 参加・離脱

1. ロビーの **参加看板** をクリック、メニューの参加ボタン、または `/sdance join`（アリーナは選ばず、全アリーナ共通のロビーに入ります。空いているアリーナで遊びます）。
2. **開始看板** のクリック、または `/sdance start`（全員可）で開始。カウントダウンのあと曲が始まります。
3. 離脱は **離脱看板** か `/sdance leave`。

曲の途中で離脱・切断すると、その曲は脱落（順位から除外）になります。ロビーに入るとき元の持ち物は安全に預かられ、離脱すると元どおり戻ります。

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/stepdance help` | コマンドの一覧を表示する（全員可） |
| `/sdance join` | 共通ロビーに参加する（参加看板と同等・全員可） |
| `/sdance leave` | ロビーから離脱する（離脱看板と同等・全員可） |
| `/sdance start [識別子] [曲ID\|random] [難易度]` | 曲を開始する（開始看板と同等・全員可）。曲を省くと選曲画面が開く |
| `/sdance status` | 現在の設定・状況を確認する（全員可・読み取り専用） |
| `/sdance songs` | 入っている曲の一覧を見る（全員可） |

!!! note "コマンドの別名"
    メインコマンドは `/stepdance` ですが、短い `/sdance` でも同じように使えます。

## よくある質問

??? question "どのキーを押せばいいですか？"
    壁のノーツと同じ色のレーンの **番号キー（1〜4）** を、ノーツが一番下の光る判定ラインに重なった瞬間に押します。押すと自動で9番（待機）に戻るので、同じレーンも続けて押せます。

??? question "自分で用意した道具は使えますか？"
    いいえ。曲中の手持ちは配られたレーンのアイテムと待機アイテムだけです。ロビーに入った時点で元の持ち物は安全に預かられ、離脱すると元どおり戻ります。

??? question "1人でも遊べますか？"
    はい。1人でもスコアアタックとして遊べます（サーバーの設定で最低人数が1人のとき）。

??? question "連打すれば点が稼げますか？"
    いいえ。ノーツが無いのに押す「空押し」は1回ごとに減点されます。きちんとタイミングを合わせて押しましょう。

??? question "難易度や曲は自分で選べますか？"
    開始時に選曲画面が開き、曲と難易度（EASY / NORMAL / HARD）を選べます。「おまかせで開始」でランダムにもできます。サーバー設定で難易度選択を切っている場合は、難易度は既定のものに固定されます。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
