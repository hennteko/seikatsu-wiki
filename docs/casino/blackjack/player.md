<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# ブラックジャック ― 遊び方 { .page-player #blackjack-player }

!!! success "このゲームでできること"
    - みんなで卓を囲んで、21に近い手を競う（最大10人の卓も）
    - 1人でディーラーと勝負する（ソロ卓）
    - 勝ったら賭け金のポットを総取りする

!!! tip "ここが魅力"
    - 「もう1枚引くか、止めるか」だけの簡単ルールで、すぐ遊べる
    - 相手はディーラーではなく参加者どうし。最後まで勝負の行方が分からない

ブラックジャックは、配られたトランプの合計を **21 に近づける** ことを目指すカードゲームです。エメラルドを賭けてロビーに参加し、ゲームが始まったら手札のカードを「もう1枚引く（ヒット）」か「ここで止める（スタンド）」かを選びます。21 を超える（バースト）と負け。バーストしなかったプレイヤーの中で **最も合計が大きい人** が、全員の賭け金を集めたポットを丸ごと受け取ります。

<!-- 図:blackjack_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><ellipse cx="0" cy="9" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="4" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="-1" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="-6" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/></g><g transform="translate(16 2) scale(1)"><circle cx="0" cy="0" r="12" fill="var(--f-r)" stroke="#ffffff" stroke-width="2"/><circle cx="0" cy="0" r="7" fill="none" stroke="#ffffff" stroke-width="1.5"/><path d="M0 -12V-8M0 8V12M-12 0H-8M8 0H12" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>賭ける</b><span>全員のお金をポットへ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">8</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><g transform="translate(16 2) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="var(--f-r)" text-anchor="middle" font-weight="700">5</text><text x="0" y="12" font-size="12" fill="var(--f-r)" text-anchor="middle">♥</text></g></svg><b>2枚もらう</b><span>合計を数える</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">6</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g></svg><b>引く？止める？</b><span>21に近づける</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>いちばん近い人</b><span>ポットを総取り</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 通貨 | エメラルド（銀行の口座残高） |
    | 人数 | マルチ卓 1〜10人（既定の上限6人）／ソロ卓は1人でディーラーと勝負 |
    | 賭け方 | マルチ=ロビー参加後にベット額を設定／ソロ=メニューで卓とベット額を選ぶ |
    | 勝利条件 | バーストせず、参加者中で最も高いスコアを出す |
    | 配当 | 勝者が全員の賭け金（ポット）を総取り。同点は山分け |
    | 操作 | HIT 棒 / STAND 棒を右クリック（または `/blackjack action` の操作画面） |

## どんなゲーム？

ブラックジャックは「プレイヤー同士でポットを奪い合う」形式のカードゲームです。

- 参加者は全員、同じ額をエメラルドで賭けます。賭け金はすべて1つの **ポット** に集められます。
- ゲームが始まると、各プレイヤーに **カードが2枚ずつ** 配られます。
- 自分の番に「もう1枚引く（ヒット）」か「止める（スタンド）」かを選び、合計を 21 に近づけます。
- 21 を超えたら **バースト（負け）** です。
- 全員が手を止めたら勝敗判定。バーストしなかった人の中で **合計が最も大きいプレイヤー** がポットを総取りします。

!!! note "ディーラーはサーバー（ハウス）"
    賭け金はいったんサーバー（ハウス）の口座に集められ、ゲーム終了時に勝者へ支払われます。ディーラー自身が手札を持って勝負するわけではなく、勝負するのは **参加プレイヤー同士** です。

## カードの数え方

<!-- 図:blackjack_図1 -->
<figure class="fig"><svg viewBox="0 0 360 128" role="img" aria-label="合計の数え方"><rect x="6" y="6" width="112" height="114" rx="10" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="2"/><g transform="translate(34.0 40) scale(0.85)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">K</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><g transform="translate(90.0 40) scale(0.85)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">7</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><text x="62" y="84" font-size="16" fill="var(--f-ink)" text-anchor="middle" font-weight="700">17</text><text x="62" y="106" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">まだ引ける</text><rect x="124" y="6" width="112" height="114" rx="10" fill="var(--f-pan)" stroke="var(--f-g)" stroke-width="2"/><g transform="translate(152.0 40) scale(0.85)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">A</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><g transform="translate(208.0 40) scale(0.85)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">K</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><text x="180" y="84" font-size="16" fill="var(--f-g)" text-anchor="middle" font-weight="700">21</text><text x="180" y="106" font-size="12" fill="var(--f-g)" text-anchor="middle" font-weight="700">最強！</text><rect x="242" y="6" width="112" height="114" rx="10" fill="var(--f-pan)" stroke="var(--f-r)" stroke-width="2"/><g transform="translate(270.0 40) scale(0.85)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">K</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><g transform="translate(298.0 40) scale(0.85)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">8</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><g transform="translate(326.0 40) scale(0.85)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">6</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><text x="298" y="84" font-size="16" fill="var(--f-r)" text-anchor="middle" font-weight="700">24</text><text x="298" y="106" font-size="12" fill="var(--f-r)" text-anchor="middle" font-weight="700">バースト（負け）</text></svg><figcaption>絵札（J・Q・K）は10、A は11 か 1 の都合のいいほうで数えます</figcaption></figure>
<!-- /図 -->

手札のカードの合計（スコア）は、次のように計算します。

| カード | スコア |
|---|---|
| 2 〜 10 | 数字どおり（2〜10） |
| J・Q・K（絵札） | すべて 10 |
| A（エース） | 通常は 11。ただし合計が 21 を超えるときは自動的に 1 として数える |

!!! tip "エースは自動でいい方に計算されます"
    A は「11」または「1」のどちらか有利な方で自動計算されます。たとえば手札が「A・8」なら合計19、ここに「5」を引いて24になりそうなときは、A が自動的に1に切り替わって合計14として扱われます。自分で切り替える操作は不要です。

## ルール

- 開始時、各プレイヤーに **カード2枚** が配られます。
- 合計を **21 に近づける** のが目標です。21 ちょうどが最強です。
- 合計が **21 を超えたらバースト**。その時点でその人の勝負は終了（負け）です。
- 全員が手を止めると勝敗判定に入ります。
- バーストしなかったプレイヤーの中で、**合計が最も大きい人が勝者** です。
- スコアが同点の場合は、**より少ない枚数で** その点を作った人が勝ちます。それも同じなら **山分け** です。
- 全員がバーストした場合、勝者なし。ポットはサーバーに返還されます。

## 賭け方・配当

| 項目 | 内容 |
|---|---|
| 賭け金 | ロビー参加後に **ベット額** をエメラルドで設定 |
| ベットのタイミング | ゲーム開始前のみ。ゲーム中は変更不可 |
| 賭け金の徴収 | ゲーム開始時に口座から自動で引き落とし |
| 配当 | 勝者が **ポット（全員の賭け金の合計）を総取り** |
| 同点時 | 勝者でポットを **均等に山分け**（端数はサーバー側に残る） |

!!! warning "残高が足りないと参加できません"
    ゲーム開始時に、設定したベット額が口座残高より多いと **自動的にロビーから外されます**。先に銀行（`/ed <金額>` など）で口座にエメラルドを十分に預けておいてください。ベット額が未設定のままでもゲーム開始時にロビーから外れます。

## 参加方法

プレイヤーは会場に設置された **`[BlackJack]` 看板** からマルチ卓に参加します。参加・退出・ベット・開始は看板でもコマンドでも行えます。

| 看板 | 操作 | はたらき |
|---|---|---|
| `[BlackJack] lobby` | 右クリック | ロビーに参加。ロビー地点へテレポートします |
| `[BlackJack] bet` | 右クリック | **掛け金変更GUI** を開き、選んだ額を **ロビー参加者全員の** ベット額に設定 |
| `[BlackJack] leave` | 右クリック | ロビーから退出。スポーン地点へテレポートします |
| `[BlackJack] start` | 右クリック | ゲームを開始。**参加者なら誰でも** 押せます（ロビー全員がベット済みのとき） |

!!! note "看板での参加の流れ"
    まず `lobby` 看板をクリックしてロビーに入り、次に `bet` 看板をクリックして開く **掛け金変更GUI** から金額を選んでベット額を決めます。看板から参加できる人数は **最大6人** です。ロビーが満員のときは参加できません。

!!! note "プレイヤーが使えるコマンド"
    `/blackjack join` ・ `/blackjack leave` ・ `/blackjack bet <金額>`（ロビー参加後。全員ぶんのベット額を設定）・ `/blackjack start` ・ `/blackjack status` ・ `/blackjack action` ・ `/blackjack solo` ・ `/blackjack doubleup` は **一般プレイヤーでも実行できます**。OP が必要なのは `stop` やセットアップ系（`setsign` ・ `set*`）、および `bet <金額> <プレイヤー>` ・ `join` / `leave` で **他プレイヤーを指定する** 場合だけです。

!!! tip "ベットは全員ぶんまとめて設定されます"
    `bet` 看板をクリックして開く掛け金変更GUIで金額を選ぶと、**そのときロビーにいる参加者全員** のベット額が同じ金額に揃えられます。卓の参加者は全員同額を賭けて勝負する形式です。

## ゲームの流れ

1. **ロビーに参加** — `lobby` 看板を右クリックしてロビーに入ります。
2. **ベット額を決める** — `bet` 看板を右クリックして賭け金を設定します。
3. **ゲーム開始** — `start` 看板（参加者なら誰でも押せます）または運営の開始で、賭け金が口座から引き落とされ、各自にカードが2枚配られます。
4. **ヒット / スタンド** — 配られた **HIT 棒 / STAND 棒** を使って、引くか止めるかを選びます。
5. **勝敗判定** — 全員が手を止めると、最も高いスコアのプレイヤーが勝者に。
6. **配当** — 勝者にポットが支払われます。終了後はロビー地点へ戻されます。

## ソロ卓（1人 対ディーラー）

ロビーに人を集めなくても、1人でディーラーと勝負できる **ソロ卓** があります。`[BlackJack] solo` 看板、または `/blackjack solo` でメニューが開きます。

- メニューで **卓（ロー / ミドル / ハイ）** と **ベット額** を選び、「開始」で1ハンドを prepare します。
- 卓ごとのベット範囲は、ロー卓 **10〜500**、ミドル卓 **100〜5,000**、ハイ卓 **1,000〜50,000** エメラルドです。
- ディーラーは **6 デッキのシュー** から配り、持ち札が一定割合まで減ると次のハンドの前にシャッフルします。
- 最初の2枚で合計21（**ブラックジャック**）を作って勝つと、配当は **3:2（1.5 倍）** です。
- 最初の2枚のあとに **ダブルダウン**（賭け金を倍にして1枚だけ引く）ができます。**スプリットは未対応** です。
- 一定時間操作が無いと自動で **スタンド** になります。
- 勝ったハンドは、その純利益で **ダブルアップ**（`/blackjack doubleup`）に挑戦できます。

!!! tip "ソロの戦績・ランキング"
    `/blackjack solo stats [名前]` で自分（または指定プレイヤー）のソロ戦績、`/blackjack solo ranking` で収支ランキングを確認できます。

## 操作（ヒット / スタンド）

<!-- 図:blackjack_図2 -->
<div class="fig-vs"><div class="fv-g"><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">3</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle">♠</text></g><g transform="translate(16 2) scale(1)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>ヒット（もう1枚）</b><em>合計が小さいとき</em><ul><li>HIT棒を右クリック</li></ul></div><div class="fv-r"><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><path d="M0 -16L13 -11V1Q12 12 0 17Q-12 12 -13 1V-11Z" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -11V11M-8 -2H8" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>スタンド（止める）</b><em>21に近いとき</em><ul><li>STAND棒を右クリック</li></ul></div></div>
<!-- /図 -->

ゲームが始まると、手札のカード（紙アイテム）と一緒に、操作用の **棒（スティック）** が2本配られます。

| アイテム | 操作 | 効果 |
|---|---|---|
| **HIT**（緑色の棒） | 手に持って右クリック | カードを1枚引く。引いた後も続けてヒットできます |
| **STAND**（赤色の棒） | 手に持って右クリック | カードを確定し、自分のターンを終了します |

- **HIT** を使うとカードが1枚増え、現在のスコアがチャットに表示されます。
- 21 を超えると **バースト** となり、その時点で自動的にターン終了です。
- **STAND** を使うと、その時点の手札で勝負が確定します。
- 全員のターンが終わると、自動で勝敗判定に進みます。

!!! note "ロビーのスコアボード表示"
    画面サイドに「[BlackJack Lobby]」のスコアボードが表示され、参加者一覧・各自のベット額・ポット金額・プレイ状況が確認できます。

## プレイヤー用コマンド

プレイヤーは基本的に看板操作と HIT / STAND 棒だけで遊べますが、次の `/blackjack` サブコマンドは一般プレイヤーでも実行できます。

| コマンド | はたらき |
|---|---|
| `/blackjack join` | 自分をロビーに参加させる（`lobby` 看板と同じ） |
| `/blackjack leave` | 自分をロビーから退出させる（`leave` 看板と同じ） |
| `/blackjack bet <金額>` | ロビー参加後に **参加者全員ぶん** のベット額を設定（`bet` 看板と同じ） |
| `/blackjack start` | ゲームを開始（`start` 看板と同じ。ロビー全員がベット済みのとき） |
| `/blackjack status` | 地点・看板の設定状況と現在のロビー人数を表示 |
| `/blackjack action` | HIT / STAND の操作画面を開く（棒が使えないときの代替） |
| `/blackjack solo [卓ID]` | ソロ卓（ディーラー戦）のメニューを開く（`solo` 看板と同じ） |
| `/blackjack solo stats [名前]` | ソロ卓の戦績を表示 |
| `/blackjack solo ranking` | ソロ卓の収支ランキングを表示 |
| `/blackjack doubleup` | ソロ卓で勝ったあとのダブルアップ画面を開き直す |

!!! tip "HIT / STAND 棒が使えないときは `/blackjack action`"
    統合版（Java 以外）などで棒の右クリックが反応しないときは、`/blackjack action` で HIT / STAND を選べる操作画面（GUI）を開けます。統合版のプレイヤーには、自分の番になると自動でこの画面が開きます。

!!! info "ゲーム中の途中離脱"
    ゲーム中に切断したり `leave` 看板を押したりすると、その手札は **その場で確定（強制スタンド）** され、勝敗判定の対象になります。

## よくある質問

??? question "ブラックジャックを始めるには何が必要ですか？"
    銀行の口座にエメラルドを預けておくことだけです。あとは `lobby` 看板でロビーに参加し、`bet` 看板でベット額を設定すれば準備完了です。ゲームの開始は `start` 看板（参加者なら誰でも押せます。ロビー全員がベット済みのとき）か `/blackjack start`、または運営が行います。

??? question "カードはどうやって引くのですか？"
    ゲームが始まると、手札のカードと一緒に **HIT 棒（緑）** と **STAND 棒（赤）** が配られます。HIT 棒を持って右クリックすればカードが1枚増え、STAND 棒を右クリックすればその手札で勝負を確定できます。

??? question "21 を超えてしまいました"
    合計が 21 を超えると **バースト** で、その時点で負け（自動的にターン終了）です。バーストしないギリギリのところで STAND するのがコツです。A は超えそうになると自動で 1 として数えられます。

??? question "勝つとどれくらいもらえますか？"
    バーストせず最も高いスコアを出した勝者が、**参加者全員の賭け金（ポット）を総取り** します。同じスコアの人が複数いる場合は、ポットを山分けします（より少ない枚数で作った人が優先されます）。

??? question "ベット額を自分だけ変えられますか？"
    `bet` 看板や `/blackjack bet` でのベット設定は、**ロビー参加者全員が同じ額** に揃います。卓の全員が同額を賭けて勝負する形式です。ゲームが始まった後はベット額を変更できません。

??? question "ゲーム中に抜けるとどうなりますか？"
    ゲーム中に退出・切断すると、その時点の手札で **強制的にスタンド** 扱いになり、勝敗判定に含まれます。賭け金は戻りません。

??? question "「不明なコマンド」と表示されます"
    ブラックジャック（blackjack モジュール）が運営側で無効化されている可能性があります。CasinoPlugin はゲーム単位で ON / OFF できる仕組みなので、運営にお問い合わせください。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
