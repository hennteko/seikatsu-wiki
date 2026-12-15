<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# マインスイーパー ― 遊び方 { .page-player #minesweeper-player }

!!! success "このゲームでできること"
    - 実物大の盤面を歩きながら、地雷を見つける
    - 対戦・協力・交代制で遊ぶ
    - 初級から上級まで、ソロでタイムに挑む

!!! tip "ここが魅力"
    - 盤面の上に立って解く、マイクラならではの迫力
    - 最初の1手は必ず安全。考えて解く楽しさに集中できる

地面に敷かれた **実物大のマインスイーパー** を、シャベルで開き・旗を立てて攻略します。地雷を踏まないよう、数字を手がかりに安全マスを読み解きましょう。ソロのタイムアタックから、対戦・協力・交代制まで遊べます。

<!-- 図:minesweeper_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><g transform="rotate(40)"><rect x="-2" y="-8" width="4" height="25" rx="1" fill="#a9743f"/><path d="M-6 -8V-14Q0 -21 6 -14V-8Z" fill="#8fdbe0" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg><b>開く</b><span>シャベルでマスを押す</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1)"><rect x="-14" y="-14" width="28" height="28" rx="1" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><text x="0.0" y="5.5440000000000005" font-size="15.4" fill="var(--f-g)" text-anchor="middle" font-weight="700">2</text></g></svg><b>数字を見る</b><span>まわりの地雷の数</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><rect x="-11" y="-17" width="3" height="35" rx="1" fill="#8d95a3"/><path d="M-8 -16L14 -9L-8 -1Z" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>旗を立てる</b><span>地雷だと思う所に</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>全部開ける</b><span>踏むと失敗・脱落</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | ソロ / 対戦 / 協力 / 交代制（ステージごとにモードが決まっている） |
    | 操作 | シャベル＝マスを開く（コード開きも）／ 旗＝旗を立てる・外す |
    | 開け方 | マスを見て右クリック（統合版はタップ） |
    | 初手 | 最初に開けたマスは必ず安全（周囲も空く） |
    | 難易度 | 初級 9×9・地雷10 ／ 中級 16×16・地雷40 ／ 上級 30×16・地雷99 |
    | 勝利条件 | 安全マスを全部開けたら成功。地雷を踏むと失敗・脱落 |
    | 参加方法 | 参加看板・`/minesweeper join`、ソロは `/minesweeper solo` |

## どんなゲーム？

<!-- 図:minesweeper_図1 -->
<figure class="fig"><svg viewBox="0 0 360 136" role="img" aria-label="数字の読み方"><rect x="14" y="10" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="42" y="10" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><text x="56" y="30" font-size="16" fill="var(--f-b)" text-anchor="middle" font-weight="700">1</text><rect x="70" y="10" width="28" height="28" rx="0" fill="#8fa3b8" stroke="var(--f-line)" stroke-width="1"/><rect x="98" y="10" width="28" height="28" rx="0" fill="#8fa3b8" stroke="var(--f-line)" stroke-width="1"/><rect x="14" y="38" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="42" y="38" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><text x="56" y="58" font-size="16" fill="var(--f-b)" text-anchor="middle" font-weight="700">1</text><rect x="70" y="38" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><text x="84" y="58" font-size="16" fill="var(--f-g)" text-anchor="middle" font-weight="700">2</text><rect x="98" y="38" width="28" height="28" rx="0" fill="#8fa3b8" stroke="var(--f-line)" stroke-width="1"/><g transform="translate(113 52) scale(0.55)"><rect x="-11" y="-17" width="3" height="35" rx="1" fill="#8d95a3"/><path d="M-8 -16L14 -9L-8 -1Z" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="14" y="66" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="42" y="66" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="70" y="66" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><text x="84" y="86" font-size="16" fill="var(--f-b)" text-anchor="middle" font-weight="700">1</text><rect x="98" y="66" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><text x="112" y="86" font-size="16" fill="var(--f-b)" text-anchor="middle" font-weight="700">1</text><rect x="14" y="94" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="42" y="94" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="70" y="94" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="98" y="94" width="28" height="28" rx="0" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><text x="146" y="30" font-size="12" fill="var(--f-ink)" text-anchor="start">青い 1 のまわり8マスに</text><text x="146" y="48" font-size="12" fill="var(--f-ink)" text-anchor="start" font-weight="700">地雷が1つだけある</text><g transform="translate(156 74) scale(0.5)"><rect x="-11" y="-17" width="3" height="35" rx="1" fill="#8d95a3"/><path d="M-8 -16L14 -9L-8 -1Z" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g><text x="170" y="79" font-size="12" fill="var(--f-ink)" text-anchor="start">地雷だと思う所に旗</text><rect x="148" y="94" width="16" height="16" rx="0" fill="#8fa3b8" stroke="var(--f-line)" stroke-width="1"/><text x="170" y="107" font-size="12" fill="var(--f-ink)" text-anchor="start">まだ開いていないマス</text></svg><figcaption>数字は、まわり8マスにある地雷の数です</figcaption></figure>
<!-- /図 -->

床のマス目が1マスずつのブロックになっていて、これが丸ごとマインスイーパーの盤面です。

- **開く** … **シャベル** を持ってマスを見て右クリック（統合版はタップ）すると、そのマスを開きます。
- **数字** … 開いたマスには、**周囲8マスにある地雷の数** が色ブロックと数字で表示されます。
- **連鎖** … 周囲に地雷が1つもない（`0`）マスを開くと、まわりの `0` マスが波紋のように連鎖して自動で開いていきます。
- **旗** … 地雷だと思うマスには **旗** を立てて目印にします（開けなくなるので誤操作防止にも）。

!!! tip "最初の一手は安全"
    最初に開けるマスは、そのマスと **周囲が必ず安全** になるよう地雷が配置されます。いきなり地雷を踏むことはないので、まず真ん中あたりを開いて手がかりを広げましょう。

## 操作（シャベルと旗）

ホットバーには **シャベル（開く）** と **旗（赤い旗）** が入っています。どちらも **マスを見て右クリック／タップ** で使います。

| 道具 | 操作 | はたらき |
|---|---|---|
| シャベル | 未開封マスを見て右クリック/タップ | そのマスを開く |
| シャベル | 数字マスを見て右クリック/タップ | **コード開き**（下記） |
| 旗 | 未開封マスを見て右クリック/タップ | 旗を立てる／外す |

!!! note "コード開き"
    すでに開いた **数字マス** をシャベルで押すと、その周りに立てた **旗の数が数字と同じ** なら、残りの未開封マスを一括で開きます。安全確認ができたマスをまとめて素早く開けますが、旗を立て間違えていると地雷を開いてしまうので注意してください。

同じマスへの連続操作や、操作の連打には短いクールタイムがあります（誤爆防止）。マスを操作できるのは一定の距離（既定6ブロック）までです。

## モード（4種類）

<!-- 図:minesweeper_図2 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></svg><b>ソロ</b><span>自分のタイムに挑戦</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>対戦</b><span>同じ盤を早く開けた人の勝ち</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-g)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>協力</b><span>1つの盤をみんなで開ける</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 2) scale(0.9)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(1 2) scale(0.6)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-sub)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(21 2) scale(0.9)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>交代制</b><span>順番に1マス。踏んだら脱落</span></li></ul>
<!-- /図 -->

1つのステージ＝1つのモードです。看板や `/minesweeper start` で選んだステージのモードで遊びます。

| モード | 人数 | 内容 | 勝敗 |
|---|---|---|---|
| **ソロ** | 1人 | 1つの盤面を自分だけで攻略 | 安全マスを全部開けたらクリア（タイムを記録） |
| **対戦** | 2〜4人 | 1人1つずつ **別々の同じ盤面** を同時に攻略 | 先に全部開けた人の勝ち。地雷を踏むと脱落 |
| **協力** | 2〜8人 | **1つの盤面をみんなで** 開ける | 全員で全部開けたらクリア。地雷を踏むと **チームのライフ** が減り、0でゲームオーバー |
| **交代制** | 2〜6人 | 1つの盤面を **順番に1マスずつ** 開ける | 地雷を踏んだ人から脱落。最後まで残った人が勝ち |

- **対戦** は全員の盤面が同じ配置なので、純粋な速さ勝負になります。
- **協力** はライフ（既定1）を共有します。相談しながら慎重に進めましょう。
- **交代制** は自分の番だけ操作でき、1手ごとに制限時間（既定20秒）があります。

## 難易度

難易度は盤面の大きさと地雷の数で決まります（ステージごとに設定）。

| 難易度 | 盤面 | 地雷 | 制限時間（既定） |
|---|---|---|---|
| 初級 | 9×9 | 10 | 5分 |
| 中級 | 16×16 | 40 | 10分 |
| 上級 | 30×16 | 99 | 20分 |

## ソロですぐ遊ぶ

- `/minesweeper solo` で **ソロメニュー** が開き、難易度を選んですぐ挑戦できます。
- ロビーで待っているときは、ホットバーの **ネザースター** を右クリック/タップでもソロメニューを開けます。
- ソロの試合が終わってロビーに戻ると、もう一度ソロメニューが自動で開きます（続けて遊べます）。
- クリアタイムは難易度ごとに記録され、`/minesweeper top [難易度]` でランキングを確認できます。

## 参加方法

1. **ソロ** … `/minesweeper solo`、またはロビーのネザースターから。すぐ難易度を選んで挑戦できます。
2. **対戦・協力・交代制** … ロビーの **参加看板** をクリック、または `/minesweeper join`。人数が集まったら **開始看板** か `/minesweeper start [ステージ]` で開始します（カウントダウン既定5秒）。
3. 離脱は **離脱看板** か `/minesweeper leave`。試合中に離脱すると脱落扱いになります。

## プレイヤー用コマンド

`/msw` でも実行できます。

| コマンド | 説明 |
|---|---|
| `/minesweeper help` | コマンドの一覧を表示する（全員可） |
| `/minesweeper join` | ロビーに参加する（参加看板と同等） |
| `/minesweeper leave` | ロビーから離脱する（離脱看板と同等。試合中は脱落扱い） |
| `/minesweeper start [ステージ]` | ゲームを開始する（開始看板と同等・全員可） |
| `/minesweeper solo` | ソロの難易度を選んですぐ開始（メニュー） |
| `/minesweeper status` | 現在の設定・状況を確認する（読み取り専用） |
| `/minesweeper top [easy\|normal\|hard]` | ソロのクリアタイムランキングを見る |

## よくある質問

??? question "最初の一手でいきなり地雷を踏むことはありますか？"
    ありません。最初に開けるマスとその周囲は必ず安全になるよう地雷が配置されます。まず盤面の内側を開いて、数字から読み進めましょう。

??? question "旗を立てたマスは開けますか？"
    旗を立てている間は、そのマスをシャベルで開けません（誤爆防止）。もう一度旗で押すと旗を外せます。

??? question "数字マスを押しても何も起きません。"
    コード開きは「周りの旗の数が、そのマスの数字と同じ」ときだけ残りを開きます。旗が足りない・多いと作動しません。旗の数を数字に合わせてから押してください。

??? question "協力モードで地雷を踏んだらすぐ負けですか？"
    いいえ。協力はチームでライフ（既定1）を共有します。ライフが残っていれば続行でき、0になるとゲームオーバーです。

??? question "対戦でみんな同じ盤面なのですか？"
    はい。対戦は全員が同じ配置の盤面を別々に解く速さ勝負です。先に安全マスを全部開けた人が勝ちで、地雷を踏むと脱落します。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
