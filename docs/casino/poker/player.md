<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# ポーカー ― 遊び方 { .page-player #poker-player }

!!! success "このゲームでできること"
    - 2〜6人でテキサスホールデムを遊ぶ
    - 1人で Bot と対戦して練習する
    - 勝った分をダブルアップでさらに増やす

!!! tip "ここが魅力"
    - 手が弱くても、駆け引きしだいで勝てる
    - 手札は自分だけに見えるので、本物のテーブルのように読み合える

トランプの定番ゲーム **テキサスホールデム** です。配られた2枚の手札と、テーブル中央に公開される5枚のカードを組み合わせて、一番強い5枚の役を作ります。最後まで残った人、または役が一番強い人が、テーブルの賭け金（ポット）をすべて獲得します。

<!-- 図:poker_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-21 2) scale(0.8)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="var(--f-b)" stroke="#ffffff" stroke-width="1.6"/><rect x="-8" y="-13" width="16" height="26" rx="2" fill="none" stroke="#ffffff" stroke-width="1.2"/></g><g transform="translate(0 2) scale(0.8)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="var(--f-b)" stroke="#ffffff" stroke-width="1.6"/><rect x="-8" y="-13" width="16" height="26" rx="2" fill="none" stroke="#ffffff" stroke-width="1.2"/></g><g transform="translate(21 2) scale(0.8)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>2枚もらう</b><span>自分だけに見える</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-21 2) scale(0.8)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">9</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><g transform="translate(0 2) scale(0.8)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="var(--f-r)" text-anchor="middle" font-weight="700">J</text><text x="0" y="12" font-size="12" fill="var(--f-r)" text-anchor="middle">♥</text></g><g transform="translate(21 2) scale(0.8)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="var(--f-r)" text-anchor="middle" font-weight="700">3</text><text x="0" y="12" font-size="12" fill="var(--f-r)" text-anchor="middle">♦</text></g></svg><b>場に5枚出る</b><span>全員で使うカード</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><circle cx="0" cy="0" r="12" fill="var(--f-r)" stroke="#ffffff" stroke-width="2"/><circle cx="0" cy="0" r="7" fill="none" stroke="#ffffff" stroke-width="1.5"/><path d="M0 -12V-8M0 8V12M-12 0H-8M8 0H12" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><circle cx="0" cy="0" r="12" fill="var(--f-b)" stroke="#ffffff" stroke-width="2"/><circle cx="0" cy="0" r="7" fill="none" stroke="#ffffff" stroke-width="1.5"/><path d="M0 -12V-8M0 8V12M-12 0H-8M8 0H12" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>賭ける・降りる</b><span>自信しだいで決める</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">A</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><g transform="translate(16 2) scale(1)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>役で勝負</b><span>いちばん強い人の総取り</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 人数 | 2〜6人（最少2人で開始できます） |
    | 通貨 | エメラルド（銀行の口座残高） |
    | 参加方法 | `[Poker]` 看板を右クリック |
    | 手札 | 紙アイテムで配られる秘密の2枚 |
    | アクション | 棒アイテムの CALL / RAISE / FOLD から選ぶ |
    | 勝利条件 | 最後まで残る、または役の強さで勝つ |

## どんなゲーム？

ポーカーは、手元の2枚（手札）と、全員が共有する公開カード5枚を合わせた **7枚の中から一番強い5枚の組み合わせ（役）** を作るゲームです。

ゲームは「賭け（ベット）」と「カード公開」を交互に繰り返しながら進みます。自分の役に自信があれば賭け金を増やし（RAISE）、勝てそうにないと思えば降りる（FOLD）こともできます。**最後まで降りずに残った人が1人だけ** になればその人の勝ち、複数人が残ったまま最後まで進んだ場合は **役が一番強い人** の勝ちです。

勝った人は、そのゲームでテーブルに集まった賭け金（ポット）をすべて受け取ります。引き分けの場合はポットを均等に分けます。

## 参加方法

ポーカーは **専用の看板** から参加します。

1. ポーカー会場にある `[Poker]`（クリックで参加）と書かれた看板を **右クリック** します。
2. 参加登録されると、自動でポーカーロビーへ移動します。
3. 看板には現在の参加人数（例: `2/6人`）が表示されます。**最大6人** まで参加できます。
4. 運営または対象コマンドでゲームが開始されると、ゲームエリアへ転送され、手札が配られます。

参加をやめたいときは、`[Poker]`（クリックで離脱）の **離脱看板を右クリック** します。

!!! note "ゲーム開始には2人以上が必要です"
    ポーカーは最少2人から開始できます。1人しか待機していないと開始できません。ゲームが進行中のあいだは新しく参加登録できないので、次のゲームを待ってください。また、開始時に全員がビッグブラインド分（スモールブラインドの2倍）の残高を持っている必要があり、1人でも足りないとそのゲームは開始できません（残高を用意すれば次の開始から参加できます）。

## ソロモード（Bot対戦・1人で遊べる）

人が集まらなくても、**Bot（CPU）を相手に1人でいつでも遊べる** ソロモードがあります（キャッシュゲーム形式）。

1. `[Poker Solo]` 看板を右クリック、または `/poker solo <卓ID>` で卓に着席します。
2. 卓は **レート別に3種類**（低レート／中レート／高レート）。着席時にバイイン（持ち込みチップ）が決まります。
3. 4人程度のBotと対戦します。Botは性格（積極的・堅実・ブラフ多用など）や「強い手のときの反応（長考／即決）」がそれぞれ違い、台詞もしゃべります。
4. 席を立てば持ちチップが精算されます（無操作が続くと自動でチェック/フォールド、連続すると自動離席）。
5. チップが尽きた（バスト）ときは、制限時間内に `/poker solo rebuy` でチップを買い直して続行できます。

!!! note "レートとチップ"
    卓ごとにスモール/ビッグブラインドとバイイン範囲が異なります（例：低レート 5/10）。フロップ以降のポットには少額の手数料（レーキ）がかかる場合があります。統合版（Bedrock）プレイヤーには手番でアクションGUIが自動表示されます。

## ゲームの流れ

テキサスホールデムは、次の順番でカードが公開されながら進みます。各段階のあいだに「ベット（賭けの回し合い）」があります。

1. **手札配布（プリフロップ）** — 全員に秘密の手札が2枚配られます。スモールブラインド・ビッグブラインドの2人が、最初の賭け金を自動で支払います。
2. **フロップ** — 公開カードが3枚オープンされます。
3. **ターン** — 公開カードがもう1枚（合計4枚）オープンされます。
4. **リバー** — 公開カードがもう1枚（合計5枚）オープンされます。
5. **ショーダウン** — 残ったプレイヤーの手札を見せ合い、役の強さで勝者を決めます。

途中で自分以外の全員が FOLD（降り）すれば、その時点で勝利が確定します。

!!! note "ブラインド（最初の強制ベット）"
    各ゲームの開始時、2人のプレイヤーが「ブラインド」と呼ばれる賭け金を自動で支払います。スモールブラインド（SB）は基準額、ビッグブラインド（BB）はその2倍です。基準額は運営が `/poker bet` で設定します。

!!! note "手番には制限時間があります"
    自分の手番が回ってきてから一定時間（既定90秒）反応しないと、自動でチェック（支払い不要のとき）またはフォールド（支払いが必要なとき）になります。残り10秒で警告が出ます。統合版（Bedrock）で操作画面が開かない・固まったときは `/poker action` でアクション画面を開き直せます。

## 手札と公開カード

<!-- 図:poker_図1 -->
<figure class="fig"><svg viewBox="0 0 360 126" role="img" aria-label="7枚の中から、強い5枚を作る"><text x="48" y="20" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">自分の手札</text><g transform="translate(34 48) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="var(--f-r)" text-anchor="middle" font-weight="700">K</text><text x="0" y="12" font-size="12" fill="var(--f-r)" text-anchor="middle">♥</text><rect x="-13.5" y="-18.5" width="27" height="37" rx="4" fill="none" stroke="#e8b22e" stroke-width="2.5"/></g><g transform="translate(64 48) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="var(--f-r)" text-anchor="middle" font-weight="700">K</text><text x="0" y="12" font-size="12" fill="var(--f-r)" text-anchor="middle">♦</text><rect x="-13.5" y="-18.5" width="27" height="37" rx="4" fill="none" stroke="#e8b22e" stroke-width="2.5"/></g><text x="230" y="20" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">場のカード</text><g transform="translate(140 48) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">K</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text><rect x="-13.5" y="-18.5" width="27" height="37" rx="4" fill="none" stroke="#e8b22e" stroke-width="2.5"/></g><g transform="translate(184 48) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">7</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♣</text><rect x="-13.5" y="-18.5" width="27" height="37" rx="4" fill="none" stroke="#e8b22e" stroke-width="2.5"/></g><g transform="translate(228 48) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="var(--f-r)" text-anchor="middle" font-weight="700">2</text><text x="0" y="12" font-size="12" fill="var(--f-r)" text-anchor="middle">♦</text></g><g transform="translate(272 48) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="var(--f-r)" text-anchor="middle" font-weight="700">7</text><text x="0" y="12" font-size="12" fill="var(--f-r)" text-anchor="middle">♥</text><rect x="-13.5" y="-18.5" width="27" height="37" rx="4" fill="none" stroke="#e8b22e" stroke-width="2.5"/></g><g transform="translate(316 48) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">4</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><text x="180" y="94" font-size="14" fill="var(--f-ink)" text-anchor="middle" font-weight="700">K が3枚 ＋ 7 が2枚 ＝ フルハウス</text><text x="180" y="114" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">金色の5枚が、自分の役になる</text></svg><figcaption>手札2枚と場の5枚から、いちばん強い組み合わせを選びます</figcaption></figure>
<!-- /図 -->

- **手札（紙アイテム）** — ゲーム開始時、紙のアイテムとして秘密の2枚が配られます。アイテムの説明文（lore）にスートと数字が書かれており、自分にしか見えません。
- **公開カード（看板）** — フロップ・ターン・リバーで公開されるカードは、テーブル周辺の **公開札看板（sign1〜sign5）** に表示されます。チャットにも「公開カード: …」として流れます。

## アクション（CALL / RAISE / FOLD）

<!-- 図:poker_図2 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><circle cx="0" cy="0" r="12" fill="var(--f-g)" stroke="#ffffff" stroke-width="2"/><circle cx="0" cy="0" r="7" fill="none" stroke="#ffffff" stroke-width="1.5"/><path d="M0 -12V-8M0 8V12M-12 0H-8M8 0H12" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><circle cx="0" cy="0" r="10" fill="var(--f-g)"/><path d="M-3.6 0L-1 3L4 -3" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>CALL</b><span>前の人と同じ額を出す</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><circle cx="0" cy="0" r="12" fill="var(--f-y)" stroke="#ffffff" stroke-width="2"/><circle cx="0" cy="0" r="7" fill="none" stroke="#ffffff" stroke-width="1.5"/><path d="M0 -12V-8M0 8V12M-12 0H-8M8 0H12" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-r)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>RAISE</b><span>賭け金を上げる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#8d95a3" stroke="#ffffff" stroke-width="1.6"/><rect x="-8" y="-13" width="16" height="26" rx="2" fill="none" stroke="#ffffff" stroke-width="1.2"/></g><g transform="translate(16 2) scale(1)"><path d="M-12 -12L12 12M12 -12L-12 12" fill="none" stroke="var(--f-r)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>FOLD</b><span>この回は降りる</span></li></ul>
<!-- /図 -->

自分のターンになると、3種類の **棒アイテム** がインベントリに配られます。アイテムを持って使う（右クリック）ことでアクションを選びます。

| アクション | アイテム名 | 効果 |
|---|---|---|
| CALL / CHECK | 【 CALL / CHECK 】 | 現在の最高ベット額に合わせて支払う。追加で支払う額が無ければ「チェック」となり、賭けずにターンを回す |
| RAISE | 【 RAISE 】 | 賭け金を増額する。使用後、チャットに **合計ベット額（数字）** を入力する |
| FOLD / STAND | 【 FOLD / STAND 】 | このゲームから降りる。それまでに賭けた分はポットに残る |

RAISE を選んだあとは、**チャットに増額後の合計ベット額を数字で入力** します。入力した額は、現在の最高ベット額より大きく、運営が設定したレイズ上限以下である必要があります。

!!! tip "残高が足りないときは FOLD を"
    CALL や RAISE で支払う額がエメラルドの残高を超えていると、そのアクションは失敗します。支払えないときは FOLD を選んでゲームから降りましょう。賭け金やレイズ上限は、ゲームの状況によって運営が調整します。

## 役の強さ

ショーダウンでは、7枚（手札2枚＋公開5枚）から作れる最強の5枚の役を比べます。下にいくほど強い役です。

| 役 | 名前 |
|---|---|
| ハイカード | 役なし。一番強いカードで勝負 |
| ワンペア | 同じ数字が2枚 |
| ツーペア | ワンペアが2組 |
| スリーカード | 同じ数字が3枚 |
| ストレート | 数字が5枚連続 |
| フラッシュ | 同じスートが5枚 |
| フルハウス | スリーカード＋ワンペア |
| フォーカード | 同じ数字が4枚 |
| ストレートフラッシュ | 同じスートで数字が5枚連続 |
| ロイヤルストレートフラッシュ | 10・J・Q・K・A の同じスートのストレートフラッシュ |

役が同じ強さで並んだ場合は、その中のカードの強さで優劣が決まります。完全に同じ強さなら引き分けとなり、ポットを均等に分け合います。

## ダブルアップ（勝った分を倍プッシュ）

ゲームに勝って利益が出ると、その利益を賭けて倍に増やすことに挑戦できる **ダブルアップ** が提案されることがあります（運営が有効にしている場合のみ。ソロ・マルチどちらでも発生します）。成功すれば利益が倍になり、失敗すると賭けた利益を失います。画面を閉じてしまったときは `/poker doubleup` で開き直せます。

## プレイヤー用コマンド

```text title="会場の設定状況・待機人数・ゲーム状態・現在のポット額・レイズ上限を確認"
/poker status
```

```text title="自分の手番のアクション画面を開き直す（統合版向け）"
/poker action
```

```text title="閉じてしまったダブルアップ画面を開き直す"
/poker doubleup
```

```text title="Bot対戦のソロ卓に着席（卓ID: low / mid / high）"
/poker solo <卓ID>
```

```text title="ソロ卓から離席して精算"
/poker solo leave
```

```text title="ソロの戦績・ランキングを表示"
/poker solo stats [名前]
```

!!! note "コマンドのエイリアス"
    `/poker` は `/pk` でも実行できます。参加・離脱・アクションは基本的に **看板とアイテム** で行うため、プレイヤーがコマンドを覚える必要はほとんどありません。

## よくある質問

??? question "どうやってポーカーに参加しますか？"
    ポーカー会場の `[Poker]` 看板を右クリックすると参加登録され、ロビーへ移動します。最大6人まで参加でき、運営または対象コマンドでゲームが始まると手札が配られます。

??? question "手札はどこにありますか？"
    ゲーム開始時、紙のアイテムとして手札2枚がインベントリに入ります。アイテムの説明文にスートと数字が書かれており、あなたにしか見えません。

??? question "自分のターンで何をすればいいですか？"
    ターンが回ってくると、CALL / RAISE / FOLD の3つの棒アイテムが配られます。アイテムを使って（右クリック）アクションを選びます。RAISE を選んだ場合は、続けてチャットに合計ベット額を数字で入力してください。

??? question "RAISE の金額はどう入力しますか？"
    RAISE アイテムを使うと「チャットに合計ベット額を入力してください」と表示されます。増額後の **合計ベット額** を数字でチャット送信してください。現在の最高ベット額より大きく、レイズ上限以下である必要があります。

??? question "チェックとコールの違いは？"
    どちらも同じ CALL アイテムで行います。追加で支払う額があるときは「コール（その額を支払う）」、支払う額が無いときは「チェック（賭けずにターンを回す）」として扱われます。

??? question "賭け金が足りなくなったらどうなりますか？"
    残高が足りないと CALL・RAISE は失敗します。その場合は FOLD を選んでゲームから降りてください。それまでに賭けた分はポットに残ります。

??? question "ゲームの途中で抜けられますか？"
    離脱看板を右クリックすれば途中でも抜けられます。ただし途中離脱は自動的に FOLD 扱いとなり、賭けた分は戻りません。なお、ゲーム中に接続が切れた場合も自動でフォールドされます。

??? question "勝つとどれくらいもらえますか？"
    そのゲームでテーブルに集まった賭け金（ポット）をすべて受け取ります。複数人が同じ強さで引き分けた場合は、ポットを均等に分け合います。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
