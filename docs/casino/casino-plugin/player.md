<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# カジノ共通 ― 遊び方 { .page-player #casino-plugin-player }

!!! success "このプラグインでできること"
    - 銀行にエメラルドを預けて、10種類のゲームで使う
    - ポーカーやスロットなど、カジノの定番を遊ぶ
    - 愛馬を育てたり、クイズでエメラルドを稼いだりする

!!! tip "ここが魅力"
    - 口座は1つ。どのゲームでも同じ残高で遊べる
    - 運だめしも読み合いもコツコツ型もあり、その日の気分で選べる

CasinoPlugin は、生活鯖の **カジノ・クイズをまとめて動かしている基盤プラグイン** です。銀行に預けたエメラルドを共通の通貨にして、10のゲームを1つの口座で遊べます。

<!-- 図:casino-plugin_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>預ける</b><span>エメラルドを銀行へ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><g transform="translate(0 0) scale(1.1)"><rect x="-11" y="-11" width="22" height="22" rx="4" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="-5" cy="-5" r="2.1" fill="#3a3f4a"/><circle cx="5" cy="5" r="2.1" fill="#3a3f4a"/><circle cx="-5" cy="5" r="2.1" fill="#3a3f4a"/><circle cx="5" cy="-5" r="2.1" fill="#3a3f4a"/><circle cx="0" cy="0" r="2.1" fill="#3a3f4a"/></g></g><g transform="translate(16 2) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">A</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g></svg><b>選ぶ</b><span>10種類のゲーム</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 2) scale(0.9)"><circle cx="0" cy="0" r="12" fill="var(--f-r)" stroke="#ffffff" stroke-width="2"/><circle cx="0" cy="0" r="7" fill="none" stroke="#ffffff" stroke-width="1.5"/><path d="M0 -12V-8M0 8V12M-12 0H-8M8 0H12" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(13 0) scale(0.85)"><rect x="-2.5" y="2" width="5" height="18" rx="1" fill="#a9743f"/><rect x="-20" y="-17" width="40" height="22" rx="2" fill="#c9964f" stroke="#3a3f4a" stroke-width="1.4"/><text x="0" y="-1.5" font-size="11.5" fill="#3a3f4a" text-anchor="middle" font-weight="700">遊ぶ</text></g></svg><b>遊ぶ</b><span>看板を押して参加</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><ellipse cx="0" cy="9" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="4" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="-1" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="-6" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/></g><g transform="translate(16 2) scale(1)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>増える</b><span>どのゲームでも同じ残高</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 共通通貨 | エメラルド（銀行の口座で管理） |
    | 遊べるゲーム | カジノ系・育成・クイズの全10種類 |
    | 必要なもの | 特になし（サーバーに入れば全員遊べます） |
    | 各ゲームの詳細 | それぞれの個別ページを参照 |

## どんなプラグイン？

<!-- 図:casino-plugin_図1 -->
<figure class="fig"><svg viewBox="0 0 360 150" role="img" aria-label="1つの残高で、全部のゲームが遊べる"><rect x="130" y="46" width="100" height="50" rx="10" fill="var(--f-pan)" stroke="var(--f-g)" stroke-width="2.5"/><g transform="translate(152 71) scale(0.9)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><text x="192" y="76" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">銀行の残高</text><g transform="translate(40 24) scale(0.9)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">A</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><text x="40" y="52" font-size="11" fill="var(--f-ink)" text-anchor="middle">カード</text><g transform="translate(40 96) scale(0.9)"><rect x="-11" y="-11" width="22" height="22" rx="4" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="-5" cy="-5" r="2.1" fill="#3a3f4a"/><circle cx="5" cy="5" r="2.1" fill="#3a3f4a"/><circle cx="-5" cy="5" r="2.1" fill="#3a3f4a"/><circle cx="5" cy="-5" r="2.1" fill="#3a3f4a"/><circle cx="-5" cy="0" r="2.1" fill="#3a3f4a"/><circle cx="5" cy="0" r="2.1" fill="#3a3f4a"/></g><text x="40" y="124" font-size="11" fill="var(--f-ink)" text-anchor="middle">サイコロ</text><g transform="translate(320 24) scale(0.9)"><rect x="-15" y="-5" width="26" height="12" rx="3" fill="#9b6536" stroke="#3a3f4a" stroke-width="1.2"/><path d="M8 -4L13 -16L21 -13L20 -8L14 -6L12 2Z" fill="#9b6536" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-14" y="7" width="4" height="10" rx="1" fill="#9b6536" stroke="#3a3f4a" stroke-width="1"/><rect x="-8" y="7" width="4" height="10" rx="1" fill="#9b6536" stroke="#3a3f4a" stroke-width="1"/><rect x="2" y="7" width="4" height="10" rx="1" fill="#9b6536" stroke="#3a3f4a" stroke-width="1"/><rect x="7" y="7" width="4" height="10" rx="1" fill="#9b6536" stroke="#3a3f4a" stroke-width="1"/><path d="M-15 -3Q-21 2 -19 9" fill="none" stroke="#3a3f4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="-12" r="1.2" fill="#3a3f4a"/></g><text x="320" y="52" font-size="11" fill="var(--f-ink)" text-anchor="middle">競馬・育成</text><g transform="translate(320 96) scale(0.9)"><rect x="-13" y="-16" width="26" height="32" rx="2" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9" y="-16" width="2.5" height="32" rx="0" fill="#3a3f4a" opacity=".35"/><rect x="-3" y="-9" width="12" height="3" rx="1" fill="#ffffff"/><rect x="-3" y="-3" width="9" height="3" rx="1" fill="#ffffff"/></g><text x="320" y="124" font-size="11" fill="var(--f-ink)" text-anchor="middle">クイズ</text><g transform="translate(180 14) scale(0.9)"><rect x="-18" y="-11" width="36" height="22" rx="3" fill="var(--f-y)" stroke="#3a3f4a" stroke-width="1.3"/><path d="M8 -11V11" fill="none" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="-5" y="5" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">券</text></g><text x="180" y="42" font-size="11" fill="var(--f-ink)" text-anchor="middle"></text><text x="228" y="20" font-size="11" fill="var(--f-ink)" text-anchor="middle">宝くじ</text><path d="M64 34L126 58" fill="none" stroke="var(--f-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 92L126 82" fill="none" stroke="var(--f-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M296 34L234 58" fill="none" stroke="var(--f-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M296 92L234 82" fill="none" stroke="var(--f-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M180 28L180 42" fill="none" stroke="var(--f-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption>MMO で稼いだエメラルドも、同じ残高に入ります</figcaption></figure>
<!-- /図 -->

CasinoPlugin には **銀行** と **10のゲーム** が入っています。

- まず **銀行** でエメラルドを口座に預けます。これがすべてのゲームの共通通貨です。
- あとは遊びたいゲームのコマンドや看板から、各ゲームに参加するだけ。
- 賭け金や配当はすべて銀行の口座を通じてやり取りされるので、ゲームをまたいでも残高は1つです。

!!! tip "各ゲームの遊び方は個別ページにあります"
    このページは「どんなゲームがあるか」を一覧で見るための案内ページです。各ゲームの細かいルール・配当・コツは、下の表のゲーム名に対応する **個別ページ** をご覧ください。

## 含まれるゲーム一覧

| ゲーム | 主なコマンド | 一言で言うと |
|---|---|---|
| 🃏 ポーカー（Poker） | `/poker`（`/pk`） | テキサスホールデム。最大6人テーブル |
| 🎰 スロット（Slot） | `/slot` | 目押し対応のスロットマシン。確変モードあり |
| 🎟️ 宝くじ（Lottery） | `/kuzi`（`/lottery`） | 1枚10エメラルドで引く宝くじ。景品が当たる |
| 🎲 チンチロ（Tintiro） | `/tintiro`（`/ti`） | 3つのサイコロを振る日本式の賭博 |
| ♠️ ブラックジャック（BlackJack） | `/blackjack` | ディーラー vs プレイヤーの定番カードゲーム |
| 🐎 競馬（HorseRacing） | `/horseracing` | 7種類の馬券が買える競馬。配当はパリミュチュエル方式 |
| 🐴 育成馬（EmeraldHorse） | （看板・アイテム操作） | 子馬券から自分の愛馬を育て、競馬に出走させて賞金を狙う育成システム |
| ❓ クイズ（Quiz） | `/quiz`（`/q`）、`/qd`、`/qt` | 毎日5問のデイリークイズと100階のクイズタワー |
| 🎡 ルーレット（Roulette） | `/roulette`（`/rl`） | ヨーロピアン盤（0〜36）。1人用GUIとみんなで囲むマルチ卓 |
| 🎲 ヨット（Yacht） | `/yacht` | 5個のサイコロで役を作るヤッツィー風賭博。ジャックポットあり |

!!! note "ゲームごとに参加方法が違います"
    上の表のコマンドはあくまでメインコマンド名です。**ポーカー / スロット / 宝くじ / チンチロ / ブラックジャック / 競馬 / 育成馬の各コマンドは原則 OP 専用** で、プレイヤーは **専用の看板** または **アイテム**（馬券アイテム・起動ロッド・子馬券・呼び笛など）から参加します。クイズは参加看板（`[Quiz]`）から始められます。詳しい参加方法は各ゲームの個別ページで確認してください。

## 銀行（エメラルド）の基本

すべてのゲームの通貨は **エメラルド** です。エメラルドは銀行の口座（残高）として管理されます。

| やりたいこと | 操作 |
|---|---|
| 残高ランキング表示 | **ランキング看板の右クリック**（`/eb list`・`/eb ranking` は OP 専用） |
| 預け入れ・引き出し・送金・残高確認 | **`[EmeraldBank]` 看板の右クリック**、または OP が発行したウォレット/通帳の右クリック |

!!! info "銀行の詳細は個別ページへ"
    通帳（Book）・ウォレット（リアルタイム残高表示）・GUI・ランキング看板・送金などの詳しい使い方は、**エメラルド銀行の個別ページ** にまとめています。`/emerald` 系コマンドは原則 OP 専用ですが、プレイヤーは ATM 看板やウォレット／通帳アイテムから同じ機能を使えます。

## よくある質問

??? question "どのゲームから遊べばいいですか？"
    まず銀行でエメラルドを口座に預けてから、好きなゲームに行きましょう。各ゲームの遊び方は、上の一覧表に対応する個別ページに詳しく書いてあります。

??? question "ゲームごとに口座（お金）は別ですか？"
    いいえ。エメラルドの残高は1つで、すべてのゲームで共通です。ポーカーで勝ったエメラルドをそのままスロットや競馬に使えます。

??? question "遊ぶのに権限の申請は必要ですか？"
    銀行・カジノ・レース系のゲームは、基本的にサーバーに入っていれば全員遊べます。クイズだけは権限の設定によって遊べる範囲が変わる場合があるため、遊べないときは運営に相談してください。

??? question "あるゲームのコマンドが「不明なコマンド」と出ます"
    そのゲームのモジュールが運営側で無効化されている可能性があります。CasinoPlugin はモジュール式で、運営がゲーム単位で ON / OFF できる仕組みです。運営にお問い合わせください。

??? question "各ゲームの配当やルールが知りたいです"
    このページでは深掘りしていません。一覧表のゲーム名に対応する **個別ページ** に、ルール・配当・コツがまとめられています。

---

このプラグインの導入・設定については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
