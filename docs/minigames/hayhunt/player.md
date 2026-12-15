<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# 干し草の針さがし ― 遊び方 { .page-player #hayhunt-player }

!!! success "このゲームでできること"
    - みんなで巨大な干し草の山を崩す
    - 隠れた針を見つける
    - コインで道具を強化して、タイムを縮める

!!! tip "ここが魅力"
    - 対戦なしの協力プレイ。初めての人とも気軽に遊べる
    - 強化するほど、山がどんどん崩れていくのが気持ちいい

巨大な干し草の山をみんなで崩し、隠れた **針** を見つけながら、最後は山を **崩しきる** までのタイムを競う協力プレイです。コインを稼いで道具を強化し、より速いクリアを目指しましょう。

<!-- 図:hayhunt_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-12 6) scale(0.9)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="1.5" fill="#dcb13f" stroke="#3a3f4a" stroke-width="1.2"/><path d="M-12.0 -4.0H12.0M-12.0 4.0H12.0" fill="none" stroke="#a5532a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(10 6) scale(0.9)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="1.5" fill="#dcb13f" stroke="#3a3f4a" stroke-width="1.2"/><path d="M-12.0 -4.0H12.0M-12.0 4.0H12.0" fill="none" stroke="#a5532a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(-1 -14) scale(0.9)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="1.5" fill="#dcb13f" stroke="#3a3f4a" stroke-width="1.2"/><path d="M-12.0 -4.0H12.0M-12.0 4.0H12.0" fill="none" stroke="#a5532a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>山が出る</b><span>大きな干し草の山</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><g transform="rotate(40)"><rect x="-2" y="-8" width="4" height="25" rx="1" fill="#a9743f"/><rect x="-9" y="-18" width="13" height="7" rx="1" fill="#cfd6df" stroke="#3a3f4a" stroke-width="1.2"/></g></g><g transform="translate(16 2) scale(1)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="1.5" fill="#dcb13f" stroke="#3a3f4a" stroke-width="1.2"/><path d="M-12.0 -4.0H12.0M-12.0 4.0H12.0" fill="none" stroke="#a5532a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>崩す</b><span>コインがたまる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="1.5" fill="#dcb13f" stroke="#3a3f4a" stroke-width="1.2"/><path d="M-12.0 -4.0H12.0M-12.0 4.0H12.0" fill="none" stroke="#a5532a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><path d="M-12 13L11 -12" fill="none" stroke="#aeb9c7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="-11" r="3.5" fill="none" stroke="#aeb9c7" stroke-width="2"/></g></svg><b>針を探す</b><span>山の中に10本</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><ellipse cx="0" cy="9" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="4" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="-1" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="-6" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/></g><g transform="translate(16 2) scale(1)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>強くして速く</b><span>全部崩したらクリア</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | 協力タイムアタック（対戦なし・みんなで同じ山を掘る） |
    | クリア条件 | 山の干し草をすべて崩しきる |
    | モード | 通常（強化あり）／素手チャレンジ（強化なし・針1本・小さな山） |
    | 針 | 通常 既定10本 / 素手 1本（見つけると全員に通知・リセットができる） |
    | コイン | 干し草・お宝・クリアボーナスで獲得。強化や行商人の袋に使う |
    | 参加方法 | ロビーの参加看板、または `/hh join` |
    | 開始 | 開始看板、または `/hh start <normal\|bare>` |

## どんなゲーム？

試合が始まると、大きな **干し草の山**（既定は階段状のピラミッド）が現れます。ロビーにいた全員が山の前に移動し、カウントダウン（既定3秒）のあと、いっせいに干し草を掘り始めます。

- 干し草を崩すたびに **コイン** がたまり、ときどき **お宝** が出ます。
- 山の中には **針** が隠れています。見つけると全員に知らせが届き、見つけた人は **リセット（周回）** ができるようになります。
- 山の干し草を **すべて崩しきる** とクリア。みんなの **遊んだ時間（タイム）** が記録され、ランキングに残ります。

対戦する相手はいません。**みんなで協力して同じ山を速く崩す** のが目的です。

## 2つのモード

<!-- 図:hayhunt_図2 -->
<div class="fig-vs"><div class="fv-g"><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-12 6) scale(0.8)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="1.5" fill="#dcb13f" stroke="#3a3f4a" stroke-width="1.2"/><path d="M-12.0 -4.0H12.0M-12.0 4.0H12.0" fill="none" stroke="#a5532a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(8 6) scale(0.8)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="1.5" fill="#dcb13f" stroke="#3a3f4a" stroke-width="1.2"/><path d="M-12.0 -4.0H12.0M-12.0 4.0H12.0" fill="none" stroke="#a5532a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(-2 -12) scale(0.8)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="1.5" fill="#dcb13f" stroke="#3a3f4a" stroke-width="1.2"/><path d="M-12.0 -4.0H12.0M-12.0 4.0H12.0" fill="none" stroke="#a5532a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(24 8) scale(0.8)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>通常</b><em>大きな山・針10本</em><ul><li>コインで道具を強くできる</li><li>強化は次の試合にも残る</li></ul></div><div class="fv-y"><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 4) scale(1)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="1.5" fill="#dcb13f" stroke="#3a3f4a" stroke-width="1.2"/><path d="M-12.0 -4.0H12.0M-12.0 4.0H12.0" fill="none" stroke="#a5532a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>素手チャレンジ</b><em>小さな山・針1本</em><ul><li>強化は使えない</li><li>純粋な速さの勝負</li></ul></div></div>
<!-- /図 -->

| モード | 内容 |
|---|---|
| **通常**（normal） | 大きな山（既定 312×312×156 のピラミッド）・針10本。コインで強化でき、行商人の袋（試合中ショップ）も使えます。 |
| **素手チャレンジ**（bare） | 小さな山（既定 38×38×19）・針1本。**強化ショップ・行商人の袋は使えず**、素のクワだけで崩しきるタイムに挑みます。 |

通常と素手は **別々の山** として同時に走らせることができます（片方を遊んでいても、もう片方を別の人が遊べます）。

## 針さがしと探知道具

<!-- 図:hayhunt_図1 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-18 4) scale(0.9)"><rect x="-9" y="-14" width="18" height="28" rx="3" fill="#6b7482" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="3.8499999999999996" font-size="11" fill="#ffffff" text-anchor="middle" font-weight="700">12</text></g><g transform="translate(14 0) scale(1)"><path d="M-12 13L11 -12" fill="none" stroke="#aeb9c7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="-11" r="3.5" fill="none" stroke="#aeb9c7" stroke-width="2"/></g></svg><b>金属探知機</b><span>針までの距離がわかる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1)"><circle cx="0" cy="0" r="17" fill="none" stroke="var(--f-b)" stroke-width="5"/></g><path d="M0 10V-10M-6 -4L0 -11L6 -4" fill="none" stroke="var(--f-r)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>ダウジング棒</b><span>針の方角がわかる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M0 20V-20M-6 -13L0 -20L6 -13M-6 13L0 20L6 13" fill="none" stroke="var(--f-p)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>聴診器</b><span>上か下かがわかる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M-24 0H22M14 -7L22 0L14 7" fill="none" stroke="#a9743f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>ピッチフォーク</b><span>まっすぐ掘り進む</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><path d="M-16 -6H6Q13 -6 12 -12Q9 -17 5 -13M-16 1H13Q19 2 16 8Q12 12 9 8M-13 8H3Q9 9 6 14" fill="none" stroke="var(--f-c)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>突風玉</b><span>まとめて吹き飛ばす</span></li></ul>
<!-- /図 -->

針は山の中にランダムに隠れています。見つけやすくするために、いくつかの **探知道具** が使えます（通常モードでは強化で性能が上がります）。

- **クワ** … 壊したブロックを中心に、強化した範囲（横×縦×奥行）をまとめて崩します。掘るほどコインがたまる基本の道具です。
- **金属探知機** … 一番近い（まだ見つかっていない）針までの距離を、強い／弱いの段階や「約◯ブロック」で教えます。近いほど高い音が鳴ります。
- **ダウジング棒** … 針のある **水平方向（方角）** を、光の筋やアクションバーの矢印で示します。
- **聴診器** … 針が自分より **上の方／同じくらい／下の方** のどこにあるかを示します。
- **ピッチフォーク** … 右クリックで、視線の先へ一直線に掘り進みます（強化で断面・長さが伸び、待ち時間が短くなる）。
- **突風玉** … 右クリックで投げ、当たった所から半径ぶんの干し草を一気に消します。

!!! tip "探知結果の共有"
    金属探知機・ダウジング棒・聴診器の結果は、`/hh share on` にしていると **仲間に座標付きで共有** されます。座標を出したくないときは `/hh share off` にすると、座標なしで共有します。みんなで情報を出し合うと針さがしが早く進みます。

## 強化ショップ（通常モード）

ロビーの **強化ショップ看板**、または `/hh` の強化メニューから、コインで道具を強化できます。強化は **自分だけ** に適用され、コインや強化はプレイヤーごとに保存されます（試合をまたいで引き継ぎます）。

| 強化 | 内容 |
|---|---|
| クワ | 一度に崩せる範囲（横×縦×奥行）が広がる |
| 金属探知機 | 距離表示がより正確に・待ち時間が短く |
| ダウジング棒 | 方角の誤差が小さくなる |
| 聴診器 | 高さの判定が細かくなる |
| ピッチフォーク | 掘る断面・長さが伸び、待ち時間が短く |
| 突風玉 | 消せる半径が広がり、待ち時間が短く |
| 目利き | お宝・干し草のコインが増える |
| 幸運 | お宝の出る確率が上がる |

!!! note "素手チャレンジでは使えません"
    素手チャレンジ中は強化ショップ・行商人の袋を使えません。強化していても、素手チャレンジの山では素のクワだけで掘ります。

## コインとお宝図鑑

- **コイン** … 干し草を崩す（1個ごと）・お宝を拾う・クリアボーナスで増えます。通常モードでは **目利き** の強化やリセットの倍率がかかります（1回の操作ごとに端数切り捨て）。
- **お宝** … 干し草の中からときどき出ます（ボロブーツ・古い銅貨・錆びた鍵・指輪・エメラルド・黄金のりんご など）。拾うとコインになり、**お宝図鑑**（`/hh book`）に登録されます。
- **図鑑コンプリート** … すべてのお宝を集めると称号「**干し草マスター**」を獲得し、`/hh stats` やランキングに表示されます。

## リセット（周回）

**針を見つけた人** は、山から出たあとで **リセット** ができます（`/hh reset`、または強化メニューから）。リセットすると山が作り直され、**リセット回数に応じてコイン倍率が上がります**（既定で1回ごとに +5%・上限 +50%）。コインや強化はそのまま引き継ぐので、周回して強化を進めながらタイム短縮を狙えます。

!!! tip "リセットは全員に影響します"
    リセットすると、その山にいる全員のために山が作り直されます（今の山を片付けてから新しい山を作ります）。前回のリセット以降に針を1本以上見つけていないとリセットできません。

## 行商人の袋（通常モード・試合中ショップ）

通常モードの山にいる間は、**行商人の袋** で試合中に **ヒント** や **使い切りの道具** をコインで買えます（効果は買った本人だけ）。

- **ヒント** … 高さのヒント（上／真ん中／下）・区画のヒント（山を4分割したどこか）・列のヒント（針のある縦の列の X・Z）。いちばん近い、まだ見つかっていない針が対象です。
- **道具** … ダイナマイト（当たった所の半径を消す）・剛力の薬（しばらくクワの範囲が広がる）・探知の電池（しばらく推理道具の待ち時間が半分）。

## 目印・持ち物

- **目印の羊毛** … 気になった場所に目印を置けます（1人あたり既定16個まで。左クリックで回収）。
- ロビーに入ると、元の持ち物は安全に預かられ、離脱すると元どおり戻ります。

## 参加方法

1. ロビーの **参加看板** をクリック、または `/hh join`。
2. **開始看板**（通常／素手）をクリック、または `/hh start <normal|bare>` で山へ向かいます。
3. 試合が進行中の山には、同じ開始看板／`/hh start` で **途中参加** できます。

離脱は **離脱看板** か `/hh leave` です。

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/hayhunt help` | コマンドの一覧を表示する（全員可） |
| `/hh join` | ロビーに参加する（参加看板と同等） |
| `/hh leave` | ロビーから離脱する（離脱看板と同等） |
| `/hh start <normal\|bare>` | 山を開始／進行中なら途中参加（開始看板と同等） |
| `/hh status` | 現在の設定・状況を確認する（全員可・読み取り専用） |
| `/hh stats` | 自分の記録（ベストタイム・リセット回数・称号など）を見る |
| `/hh reset` | リセット（周回）する ※針を見つけてから・山の外で |
| `/hh share <on\|off>` | 探知結果を共有するときに座標を出すか切り替える |
| `/hh book` | お宝図鑑を開く |
| `/hh top [normal\|bare]` | クリアタイムのランキングを見る |

!!! info "`/hh` は `/hayhunt` の短縮形"
    `/hayhunt` でも同じコマンドが使えます。このページでは短い `/hh` を使っています。

## よくある質問

??? question "これは対戦ゲームですか？"
    いいえ。みんなで同じ山を協力して崩す **タイムアタック** です。勝ち負けはなく、山を崩しきるまでの時間を縮めるのが目的です。

??? question "針を全部見つけないとクリアできませんか？"
    クリア条件は **山の干し草をすべて崩しきる** ことです。崩していく途中で針は自然に見つかります。針は探知道具のヒントや、リセット（周回）のために役立ちます。

??? question "強化やコインは試合が終わると消えますか？"
    いいえ。コインと強化は **プレイヤーごとに保存** され、次の試合にも引き継がれます。周回して強化を進めれば、どんどん速く掘れるようになります。

??? question "素手チャレンジで強化が使えません。"
    素手チャレンジは、あえて **強化なし・素のクワだけ** で小さな山を崩すモードです。強化ショップ・行商人の袋は使えません（通常モードでお使いください）。

??? question "リセットできません。"
    リセットは **針を見つけてから**（前回のリセット以降に1本以上）、**山の外** で行ってください。山にいる間はリセットできません。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
