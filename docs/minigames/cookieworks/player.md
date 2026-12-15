<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# クッキー工房 ― 遊び方 { .page-player #cookieworks-player }

!!! success "このゲームでできること"
    - 巨大クッキーをクリックして、クッキーを焼く
    - 施設や強化を買って、焼ける枚数を増やす
    - 転生して、さらに強い工房を作る

!!! tip "ここが魅力"
    - 外にいる間も焼けるので、戻ってくるたびに増えている
    - 勝ち負けも時間制限もなく、自分のペースで遊べる

巨大クッキーをクリックして焼き、施設を買って **毎秒の枚数** を増やしていくゲームです。いつ入っても、いつ抜けても大丈夫。進み具合は保存され、工房の外にいる間も少しずつ焼けています。

<!-- 図:cookieworks_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-6 0) scale(1.1)"><circle cx="0" cy="0" r="17" fill="#c98a45" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="-7" cy="-6" r="2.6" fill="#5a3419"/><circle cx="4" cy="-9" r="2.6" fill="#5a3419"/><circle cx="9" cy="2" r="2.6" fill="#5a3419"/><circle cx="-2" cy="2" r="2.6" fill="#5a3419"/><circle cx="-8" cy="7" r="2.6" fill="#5a3419"/><circle cx="4" cy="9" r="2.6" fill="#5a3419"/></g><g transform="translate(16 12) scale(0.8)"><path d="M-6 -12L-6 8L-1 4L3 12L7 10L3 2L10 1Z" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>クリック</b><span>クッキーを焼く</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/></g><g transform="translate(16 2) scale(1)"><path d="M-14 0L0 -13L14 0" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="0" width="22" height="14" rx="0" fill="#e9d3a7" stroke="#3a3f4a" stroke-width="1.3"/><rect x="-3" y="5" width="6" height="9" rx="0" fill="#a9743f"/></g></svg><b>施設を買う</b><span>何もしなくても焼ける</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><circle cx="0" cy="0" r="17" fill="#c98a45" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="-7" cy="-6" r="2.6" fill="#5a3419"/><circle cx="4" cy="-9" r="2.6" fill="#5a3419"/><circle cx="9" cy="2" r="2.6" fill="#5a3419"/><circle cx="-2" cy="2" r="2.6" fill="#5a3419"/><circle cx="-8" cy="7" r="2.6" fill="#5a3419"/><circle cx="4" cy="9" r="2.6" fill="#5a3419"/></g></svg><b>強化する</b><span>何倍にも増える</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><g transform="translate(0 0) scale(1)"><path d="M0 -14L4 -5L14 -4L6 3L9 13L0 8L-9 13L-6 3L-14 -4L-4 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg><b>転生する</b><span>強くなって最初から</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | ソロ（出入り自由・勝ち負けなし）。工房は全員で共有、クッキーは個人ごと |
    | 操作 | 巨大クッキーを **右クリック（統合版はタップ）** |
    | 施設 | 13種類（最後の3つは転生すると解放） |
    | 放置収入 | 工房の外・ログアウト中も毎秒の枚数の10%（既定）が貯まる。最大12時間ぶん |
    | 転生 | 今回の周回で100兆枚（既定）焼くとできる |
    | 参加方法 | 参加看板、ミニゲームメニューのソロ、または `/cookie join`（`/ck join`） |

## 遊び方の流れ

<!-- 図:cookieworks_図1 -->
<figure class="fig"><svg viewBox="0 0 360 112" role="img" aria-label="クッキーが増えるしくみ"><g transform="translate(40 40) scale(1)"><circle cx="0" cy="0" r="17" fill="#c98a45" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="-7" cy="-6" r="2.6" fill="#5a3419"/><circle cx="4" cy="-9" r="2.6" fill="#5a3419"/><circle cx="9" cy="2" r="2.6" fill="#5a3419"/><circle cx="-2" cy="2" r="2.6" fill="#5a3419"/><circle cx="-8" cy="7" r="2.6" fill="#5a3419"/><circle cx="4" cy="9" r="2.6" fill="#5a3419"/></g><text x="40" y="78" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">焼く</text><g transform="translate(134 40) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/></g><text x="134" y="78" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">施設を買う</text><g transform="translate(228 40) scale(1)"><g transform="translate(-21 2) scale(0.38)"><circle cx="0" cy="0" r="17" fill="#c98a45" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="-7" cy="-6" r="2.6" fill="#5a3419"/><circle cx="4" cy="-9" r="2.6" fill="#5a3419"/><circle cx="9" cy="2" r="2.6" fill="#5a3419"/><circle cx="-2" cy="2" r="2.6" fill="#5a3419"/><circle cx="-8" cy="7" r="2.6" fill="#5a3419"/><circle cx="4" cy="9" r="2.6" fill="#5a3419"/></g><g transform="translate(0 2) scale(0.38)"><circle cx="0" cy="0" r="17" fill="#c98a45" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="-7" cy="-6" r="2.6" fill="#5a3419"/><circle cx="4" cy="-9" r="2.6" fill="#5a3419"/><circle cx="9" cy="2" r="2.6" fill="#5a3419"/><circle cx="-2" cy="2" r="2.6" fill="#5a3419"/><circle cx="-8" cy="7" r="2.6" fill="#5a3419"/><circle cx="4" cy="9" r="2.6" fill="#5a3419"/></g><g transform="translate(21 2) scale(0.38)"><circle cx="0" cy="0" r="17" fill="#c98a45" stroke="#3a3f4a" stroke-width="1.5"/><circle cx="-7" cy="-6" r="2.6" fill="#5a3419"/><circle cx="4" cy="-9" r="2.6" fill="#5a3419"/><circle cx="9" cy="2" r="2.6" fill="#5a3419"/><circle cx="-2" cy="2" r="2.6" fill="#5a3419"/><circle cx="-8" cy="7" r="2.6" fill="#5a3419"/><circle cx="4" cy="9" r="2.6" fill="#5a3419"/></g></g><text x="228" y="78" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">毎秒ふえる</text><g transform="translate(322 40) scale(1)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g><text x="322" y="78" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">もっと買う</text><path d="M68 40L104 40" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M97.0 36.2L104 40L97.0 43.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M160 40L188 40" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M181.0 36.2L188 40L181.0 43.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M266 40L298 40" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M291.0 36.2L298 40L291.0 43.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M322 88Q180 118 46 88" fill="none" stroke="var(--f-g)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"/><path d="M55 86L45 87L50 96" fill="none" stroke="var(--f-g)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="184" y="98" font-size="11.5" fill="var(--f-g)" text-anchor="middle" font-weight="700">くり返すほど速くなる</text></svg><figcaption>工房を出ている間も、10%の速さで焼けています（最大12時間分）</figcaption></figure>
<!-- /図 -->

1. **工房に入る** … 参加看板などで工房の入口へ移動します。持ち物は預かり、工房用のホットバーが配られます。
2. **巨大クッキーをクリック** … 1回のクリックで「1クリックの枚数」ぶん焼けます（最初は1枚）。
3. **施設を買う** … ホットバーの「ショップ」で施設を買うと、毎秒クッキーが増えていきます。
4. **強化を買う** … 条件を満たすとショップの「強化」に並びます。施設やクリックが何倍にもなります。
5. **転生** … 今回の周回でたくさん焼いたら転生して、星のかけら・星の砂糖をもらって最初からやり直します。
6. **工房を出る** … ホットバーの赤いベッドか離脱看板で出ます。持ち物が戻り、進み具合は保存されます。

!!! tip "連打のしすぎに注意"
    数えるクリックは **1人1秒に20回まで**（既定）です。それより速く押しても増えません。

## ホットバー

| 枠 | アイテム | 右クリックで |
|---|---|---|
| 1 | クッキー（見た目） | 何もしない（手に持つ用。転生回数で見た目が変わる） |
| 5 | 本「ショップ」 | 施設・強化を買う画面 |
| 6 | 時計「統計」 | 自分の記録をチャットに表示 |
| 7 | ネザースター「転生」 | 転生メニュー（転生する・天界の強化） |
| 9 | 赤いベッド「工房を出る」 | 工房を出て持ち物を戻す |

工房の中はアドベンチャーモードです。ブロックを壊す・置く、ホットバーのアイテムを捨てる・動かすことはできません。

## 画面の見方

- **サイドバー** … 所持枚数・毎秒の枚数・1クリックの枚数・星のかけら・今の状態（居眠り中など）。
- **アクションバー** … クリックで増えた枚数。
- **ボスバー** … 発動中のゴールデンクッキーの効果と残り時間。
- 大きな数は **万・億・兆…** で短く表示します。

## 施設

ショップの「施設」タブで買います。施設は **1つ買うごとに値段が1.15倍** になります。売ることはできません。下の「1個／10個／買えるだけ」のボタンで、1回に買う数を切り替えられます。

| 施設 | 基本の値段 | 毎秒の枚数（1つあたり） | 解放条件 |
|---|---|---|---|
| お手伝いの手 | 15 | 0.1 | 最初から |
| パン屋の村人 | 100 | 1 | 最初から |
| 小麦畑 | 1,100 | 8 | 1つ前の施設を持っている |
| ココア豆の農園 | 1.2万 | 47 | 〃 |
| 牛小屋（ミルク） | 13万 | 260 | 〃 |
| かまど工房 | 140万 | 1,400 | 〃 |
| レッドストーン工場 | 2,000万 | 7,800 | 〃 |
| ネザーの溶岩窯 | 3.3億 | 4.4万 | 〃 |
| エンドの次元パン焼き機 | 51億 | 26万 | 〃 |
| エンチャントの魔法オーブン | 750億 | 160万 | 〃 |
| 星くずの窯 | 1兆 | 1,000万 | 1つ前の施設＋転生1回以上 |
| 天空のパン工場 | 14兆 | 6,500万 | 1つ前の施設＋転生3回以上 |
| 時のオーブン | 170兆 | 4.3億 | 1つ前の施設＋転生5回以上 |

※値段・枚数は既定値です（サーバーによって変わることがあります）。

## 強化

ショップの「強化」タブに、条件を満たしたものだけが並びます。一度買えば **転生するまでずっと効きます**。

| 種類 | 効果 | 出てくる条件の例 |
|---|---|---|
| 施設強化 | その施設の生産 ×2 | その施設を 1／5／25／50／100／150／200 個 |
| クリック強化 | 1クリックの枚数 ×〇 | クリック回数 |
| クリック＋毎秒 | 1クリックで、毎秒の枚数の〇%ぶんを足す | クリック回数 |
| 全体強化 | 全施設の生産 +〇% | 今回の周回で焼いた枚数 |
| 放置強化 | 放置収入の割合 +〇% | 今回の周回で焼いた枚数 |
| ゴールデン強化 | ゴールデンクッキーの出る間隔が短く／効果が長く | ゴールデンクッキーを押した回数 |

## ゴールデンクッキー

工房にいると、**3〜8分に1回**（既定）、巨大クッキーの表面のどこかに **金ブロック** が1つ現れます。**自分にしか見えない** ので取り合いにはなりません。**13秒** で消えるので、見つけたら右クリック（タップ）で押しましょう。

| 効果 | 内容（既定） |
|---|---|
| 大当たり | 所持枚数の15%をその場でもらえる（上限は毎秒の枚数の15分ぶん） |
| 大増産 | 77秒間、毎秒の枚数 ×7 |
| 黄金の手 | 13秒間、1クリックの枚数 ×777 |
| 星降り | 30秒間、毎秒の枚数 ×15（天界の強化「金色の予感Ⅱ」を買った人だけ出る） |

発動中の効果はボスバーに残り時間が出ます。**工房を出ると、出ている金ブロックと発動中の効果は消えます**。

## 放置収入と居眠り

- 工房の外にいる間（ロビー・ほかのゲーム中・ログアウト中）も、**出たときの毎秒の枚数の10%**（既定）が貯まります。貯まるのは **12時間ぶんまで**（既定）。次に工房へ入ったときに「留守の間に〇〇枚焼けていました」と出て加算されます。
- 工房の中でも、**5分間**（既定）クリックも移動もしないと **居眠り中** になり、毎秒の枚数が放置収入と同じ割合に下がります。動くかクリックすると起きます。
- 放置収入の割合は、強化や天界の強化で上げられます（割合の上限は既定50%）。

## 転生

**今回の周回で100兆枚**（既定）焼くと、転生メニューから転生できます。確認画面でもう一度押すと転生します。

| 転生で消えるもの | 消えないもの |
|---|---|
| 所持枚数・施設・強化・今回の周回の枚数・発動中のゴールデンクッキーの効果 | 星のかけら・星の砂糖・天界の強化・実績・転生回数・クリック回数・これまでの合計枚数 |

転生すると、これまでの合計枚数に応じて2つもらえます。

- **星のかけら** … 1個につき **毎秒の枚数 +10%**（既定）。ずっと効き、減りません。
- **星の砂糖** … **天界の強化** を買うお金です。

!!! note "もらえる数"
    どちらも「これまでの合計枚数」で決まり、すでにもらった数を引いた分だけ増えます。0個のときは転生できません。転生メニューに、もらえる数・次の星のかけらまでの枚数が出ます。転生回数が増えるとホットバーのクッキーの見た目が変わり、新しい施設も解放されます。

## 天界の強化

転生メニューの「天界の強化」で、**星の砂糖** を使って買います。**転生しても消えません**。転生する前でもいつでも買えます。前の段階を買わないと買えないものがあります。

| 強化 | 効果（既定） | 星の砂糖 |
|---|---|---|
| ポケットのクッキー | 転生後、1万枚を持って始まる | 1 |
| スタートダッシュⅠ〜Ⅲ | 転生後、施設をいくつか持って始まる | 1／3／10 |
| 職人の記憶 | クリック強化を転生しても持ち越す | 2 |
| 家宝のレシピⅠ・Ⅱ | 施設強化の一部を最初から持っている | 4／12 |
| 天使の値引きⅠ〜Ⅲ | 施設の値段 −5%ずつ | 2／5／10 |
| 夢見る工房 | 放置収入の上限を24時間に・割合 +10% | 3 |
| 金色の予感 | ゴールデンクッキーの出る間隔 −10% | 3 |
| 金色の予感Ⅱ | ゴールデンクッキーの効果「星降り」が出るようになる | 8 |
| 星の導き | 実績1つあたりのボーナス +1% | 6 |

「スタートダッシュ」「ポケットのクッキー」は **次の転生から** 効きます。それ以外は買ってすぐ効きます。

## 実績

焼いた枚数・毎秒の枚数・クリック回数・施設の数・ゴールデンクッキー・転生回数・天界の強化などの節目で解除されます（約37個）。**実績1つにつき毎秒の枚数 +1%**（既定）。転生しても消えません。

## ランキング

`/cookie ranking` かランキング看板で、ランキング画面（歴代／今月）が開きます。

| 種類 | 内容 |
|---|---|
| 焼いたクッキー | 焼いた枚数の合計 |
| 星のかけら | もらった星のかけらの合計 |
| 毎秒の枚数 | 毎秒の枚数の最高 |

## 統合版（Bedrock）で遊ぶとき

- クッキーのクリックはタップです。ゴールデンクッキー（金ブロック）もタップで押せます。
- ショップ・転生メニューのボタンは、名前（1行目）だけで意味が分かるようにしています。1回に買う数は「1個／10個／買えるだけ」のボタンで切り替えます（左右クリックの違いは使いません）。

## コマンド

| コマンド | 説明 |
|---|---|
| `/cookie help` | コマンドの一覧を表示する（全員可） |
| `/cookie join` | 工房に入る（参加看板と同じ。`/cookie solo` も同じ） |
| `/cookie leave` | 工房を出る（進み具合は保存） |
| `/cookie stats` | 自分の記録を見る |
| `/cookie ranking` | ランキング画面を開く |
| `/cookie status` | 設定状況を見る |

`/cookie` は `/ck` でも使えます。

---

[🛠️ OP・運営向けページへ →](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
