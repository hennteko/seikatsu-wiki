<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# カジノと銀行 ― 遊び方 { .page-player #casino-plugin-player }

!!! success "このプラグインでできること"
    - 銀行にエメラルドを預ける・引き出す
    - 預けたエメラルドで、ポーカーやスロットなど10種類のゲームを遊ぶ
    - 愛馬を育てたり、クイズでエメラルドを稼いだりする

!!! tip "ここが魅力"
    - 口座は1つ。どのゲームでも同じ残高で遊べる
    - 預けておけば持ち物を圧迫せず、なくす心配もない
    - 運だめしも読み合いもコツコツ型もあり、その日の気分で選べる

エメラルドを **銀行** に預けると、その残高でカジノの全ゲームを遊べます。

<!-- 図:casino-plugin_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>預ける</b><span>エメラルドを銀行へ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><g transform="translate(0 0) scale(1.1)"><rect x="-11" y="-11" width="22" height="22" rx="4" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="-5" cy="-5" r="2.1" fill="#3a3f4a"/><circle cx="5" cy="5" r="2.1" fill="#3a3f4a"/><circle cx="-5" cy="5" r="2.1" fill="#3a3f4a"/><circle cx="5" cy="-5" r="2.1" fill="#3a3f4a"/><circle cx="0" cy="0" r="2.1" fill="#3a3f4a"/></g></g><g transform="translate(16 2) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">A</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g></svg><b>選ぶ</b><span>10種類のゲーム</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 2) scale(0.9)"><circle cx="0" cy="0" r="12" fill="var(--f-r)" stroke="#ffffff" stroke-width="2"/><circle cx="0" cy="0" r="7" fill="none" stroke="#ffffff" stroke-width="1.5"/><path d="M0 -12V-8M0 8V12M-12 0H-8M8 0H12" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(13 0) scale(0.85)"><rect x="-2.5" y="2" width="5" height="18" rx="1" fill="#a9743f"/><rect x="-20" y="-17" width="40" height="22" rx="2" fill="#c9964f" stroke="#3a3f4a" stroke-width="1.4"/><text x="0" y="-1.5" font-size="11.5" fill="#3a3f4a" text-anchor="middle" font-weight="700">遊ぶ</text></g></svg><b>遊ぶ</b><span>看板を押して参加</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><ellipse cx="0" cy="9" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="4" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="-1" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="-6" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/></g><g transform="translate(16 2) scale(1)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>増える</b><span>どのゲームでも同じ残高</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | お金の単位 | E（1E = エメラルド1個） |
    | 銀行の使い方 | `[EmeraldBank]` の看板を右クリック（統合版はタップ） |
    | 遊べるゲーム | 10種類（1人で遊べるものは9種類） |
    | 必要なもの | 特になし（サーバーに入れば全員遊べます） |

## 銀行の使い方 { #bank }

<!-- 図:casino-plugin_図2 -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><rect x="-2.5" y="2" width="5" height="18" rx="1" fill="#a9743f"/><rect x="-20" y="-17" width="40" height="22" rx="2" fill="#c9964f" stroke="#3a3f4a" stroke-width="1.4"/><text x="0" y="-1.5" font-size="11.5" fill="#3a3f4a" text-anchor="middle" font-weight="700">銀行</text></g></svg><b>看板を押す</b><span>銀行の画面が開く</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>預ける</b><span>緑のボタン</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>安心</b><span>持ち物がスッキリ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M0 -14V12M-8 4L0 13L8 4" fill="none" stroke="var(--f-r)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(22 0) scale(0.9)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>引き出す</b><span>赤のボタン</span></li></ol>
<!-- /図 -->

### 看板の種類

`[EmeraldBank]` と書かれた看板を右クリック（統合版はタップ）します。2行目の文字で、できることが変わります。

| 2行目の文字 | できること |
|---|---|
| `gui` | 銀行の画面を開く（預ける・引き出す） |
| `money` | 自分の残高をチャットに表示 |
| `wallet` | エメラルドウォレットをもらう |
| `book` | エメラルド通帳をもらう |
| `ランキング` | 残高ランキング（トップ10）をチャットに表示 |

### 預ける・引き出す

銀行の画面のボタンを押すだけです。

| ボタン | はたらき | 選べる数 |
|---|---|---|
| 緑（上の段） | 預ける | 1個・10個・64個・全額 |
| 赤（下の段） | 引き出す | 1個・10個・64個・全額 |
| ダイヤモンド（中央） | 今の残高 | ― |

- 「全額」のボタンは、預けるほうがエメラルドブロック、引き出すほうがエメラルドの絵です。
- 引き出した分が持ち物に入りきらないときは、あふれた分が足元に落ちます。なくなりません。
- 名前や説明文、エンチャントが付いた **特別なエメラルド** は預けられません。

### ウォレットと通帳

| アイテム | 見た目 | 右クリックすると |
|---|---|---|
| エメラルドウォレット | 金インゴット | 銀行の画面が開く。看板が無い場所でも使える |
| エメラルド通帳 | 紙 | 残高をチャットに表示 |

- どちらも、手に持つと書いてある残高が新しくなります。
- 「空のウォレット」「空の通帳」を手に入れたときは、最初に右クリックした人のものになります。
- ほかの人のものは使えません。

## ゲームの一覧

<!-- 図:casino-plugin_図1 -->
<figure class="fig"><svg viewBox="0 0 360 150" role="img" aria-label="1つの残高で、全部のゲームが遊べる"><rect x="130" y="46" width="100" height="50" rx="10" fill="var(--f-pan)" stroke="var(--f-g)" stroke-width="2.5"/><g transform="translate(152 71) scale(0.9)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><text x="192" y="76" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">銀行の残高</text><g transform="translate(40 24) scale(0.9)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">A</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><text x="40" y="52" font-size="11" fill="var(--f-ink)" text-anchor="middle">カード</text><g transform="translate(40 96) scale(0.9)"><rect x="-11" y="-11" width="22" height="22" rx="4" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="-5" cy="-5" r="2.1" fill="#3a3f4a"/><circle cx="5" cy="5" r="2.1" fill="#3a3f4a"/><circle cx="-5" cy="5" r="2.1" fill="#3a3f4a"/><circle cx="5" cy="-5" r="2.1" fill="#3a3f4a"/><circle cx="-5" cy="0" r="2.1" fill="#3a3f4a"/><circle cx="5" cy="0" r="2.1" fill="#3a3f4a"/></g><text x="40" y="124" font-size="11" fill="var(--f-ink)" text-anchor="middle">サイコロ</text><g transform="translate(320 24) scale(0.9)"><rect x="-15" y="-5" width="26" height="12" rx="3" fill="#9b6536" stroke="#3a3f4a" stroke-width="1.2"/><path d="M8 -4L13 -16L21 -13L20 -8L14 -6L12 2Z" fill="#9b6536" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-14" y="7" width="4" height="10" rx="1" fill="#9b6536" stroke="#3a3f4a" stroke-width="1"/><rect x="-8" y="7" width="4" height="10" rx="1" fill="#9b6536" stroke="#3a3f4a" stroke-width="1"/><rect x="2" y="7" width="4" height="10" rx="1" fill="#9b6536" stroke="#3a3f4a" stroke-width="1"/><rect x="7" y="7" width="4" height="10" rx="1" fill="#9b6536" stroke="#3a3f4a" stroke-width="1"/><path d="M-15 -3Q-21 2 -19 9" fill="none" stroke="#3a3f4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="-12" r="1.2" fill="#3a3f4a"/></g><text x="320" y="52" font-size="11" fill="var(--f-ink)" text-anchor="middle">競馬・育成</text><g transform="translate(320 96) scale(0.9)"><rect x="-13" y="-16" width="26" height="32" rx="2" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9" y="-16" width="2.5" height="32" rx="0" fill="#3a3f4a" opacity=".35"/><rect x="-3" y="-9" width="12" height="3" rx="1" fill="#ffffff"/><rect x="-3" y="-3" width="9" height="3" rx="1" fill="#ffffff"/></g><text x="320" y="124" font-size="11" fill="var(--f-ink)" text-anchor="middle">クイズ</text><g transform="translate(180 14) scale(0.9)"><rect x="-18" y="-11" width="36" height="22" rx="3" fill="var(--f-y)" stroke="#3a3f4a" stroke-width="1.3"/><path d="M8 -11V11" fill="none" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="-5" y="5" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">券</text></g><text x="180" y="42" font-size="11" fill="var(--f-ink)" text-anchor="middle"></text><text x="228" y="20" font-size="11" fill="var(--f-ink)" text-anchor="middle">宝くじ</text><path d="M64 34L126 58" fill="none" stroke="var(--f-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 92L126 82" fill="none" stroke="var(--f-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M296 34L234 58" fill="none" stroke="var(--f-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M296 92L234 82" fill="none" stroke="var(--f-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M180 28L180 42" fill="none" stroke="var(--f-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption>MMO で稼いだエメラルドも、同じ残高に入ります</figcaption></figure>
<!-- /図 -->

ゲーム名を押すと、ルールや配当のページが開きます。会場の看板のほか、次のコマンドでも始められます。

| ゲーム | 1人で遊ぶ | みんなで遊ぶ | どんなゲーム？ |
|---|---|---|---|
| [ポーカー](../poker/player.md) | `/poker solo` | `/poker join` | 手札と場のカードで役を作る（最大6人） |
| [ブラックジャック](../blackjack/player.md) | `/blackjack solo` | `/blackjack join` | 合計を21に近づける |
| [ルーレット](../roulette/player.md) | `/roulette solo` | `/roulette join` | 玉が止まる数字や色に賭ける |
| [チンチロ](../tintiro/player.md) | `/tintiro solo` | `/tintiro join` | 3つのサイコロで勝負。1人のときは CPU と対戦 |
| [ヨット](../yacht/player.md) | `/yacht solo` | `/yacht join` | 5つのサイコロで役を作る。ジャックポットあり |
| [スロット](../slot/player.md) | `/slot solo` | ― | 絵柄をそろえる |
| [宝くじ](../lottery/player.md) | `/kuzi solo` | ― | 1枚10E。景品が当たる |
| [競馬](../horseracing/player.md) | ― | `/horseracing join` | 7種類の馬券で着順を当てる |
| [育成競馬](../emhorse/player.md) | `/emhorse solo` | ― | 自分の馬を育ててレースに出す |
| [クイズ](../quiz/player.md) | `/quiz solo` | ― | 毎日5問のクイズと、100階のタワー |

`/ポーカー` `/スロット` のように、日本語のコマンドでも同じように使えます。

## よくある質問

??? question "どのゲームから遊べばいいですか？"
    まず銀行でエメラルドを預けます。気軽に試すなら、ボタンを押すだけの[スロット](../slot/player.md)や[宝くじ](../lottery/player.md)がおすすめです。

??? question "ゲームごとに口座は別ですか？"
    いいえ。残高は1つで、全部のゲームで共通です。ポーカーで勝ったエメラルドを、そのままスロットや競馬に使えます。

??? question "ほかの人に送金できますか？"
    送金は運営だけが使えます。必要なときは運営に相談してください。手渡しするなら、銀行から引き出して渡せます。

??? question "`/eb` や `/emerald` が使えません"
    銀行のコマンドはすべて運営専用です。看板か、ウォレット・通帳を使ってください。

??? question "エメラルドを持っているのに預けられません"
    名前や説明文、エンチャントが付いたエメラルドは数に入りません。ふつうのエメラルドを持っているか確かめてください。

??? question "残高がマイナスになっています"
    ほかのプラグインの処理などで、マイナスになることがあります。心当たりがなければ運営に相談してください。

??? question "ゲームのコマンドが「不明なコマンド」と出ます"
    そのゲームを運営が止めている可能性があります。運営に聞いてください。

---

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
