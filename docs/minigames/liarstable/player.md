<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# ライアーズテーブル ― 遊び方 { .page-player #liarstable-player }

!!! success "このゲームでできること"
    - カードを伏せて出し、うそをつき通す
    - 「ライアー！」で相手のうそを見破る
    - 負けたらゾギーの歯を抜いて運だめし

!!! tip "ここが魅力"
    - 相手の様子を読む、はったりの心理戦
    - どの歯がハズレか分からない、最後のドキドキまで楽しい

カードを伏せて出し「テーブルカードです」と言い張り、怪しければ「ライアー！」でめくって嘘を見破るはったりゲームです。見破られた人（または疑いを外した人）が **ゾギー** の歯を抜き、ハズレを引くと噛まれます。2回噛まれると脱落、最後まで残った1人が勝ちです。

<!-- 図:liarstable_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">Q</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle"></text></g><text x="0" y="26" font-size="9" fill="var(--f-ink)" text-anchor="middle"></text></svg><b>テーブルカード</b><span>今回は Q、と決まる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="var(--f-b)" stroke="#ffffff" stroke-width="1.6"/><rect x="-8" y="-13" width="16" height="26" rx="2" fill="none" stroke="#ffffff" stroke-width="1.2"/></g><g transform="translate(16 2) scale(1)"><rect x="-17.0" y="-12" width="34" height="21" rx="6" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5"/><path d="M-4 8L-7 16L4 9" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-5" y="6" width="10" height="3" rx="0" fill="var(--f-bg)"/><text x="0" y="3" font-size="10" fill="var(--f-ink)" text-anchor="middle" font-weight="700">Qだよ</text></g></svg><b>ふせて出す</b><span>うそでもいい</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><rect x="-30.0" y="-12" width="60" height="21" rx="6" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5"/><path d="M-4 8L-7 16L4 9" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-5" y="6" width="10" height="3" rx="0" fill="var(--f-bg)"/><text x="0" y="3" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ライアー！</text></g></svg><b>うたがう</b><span>前の人のカードをめくる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M-8 -10Q0 -15 8 -10Q10 0 6 12Q3 13 0 3Q-3 13 -6 12Q-10 0 -8 -10Z" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><path d="M-14 14V-3Q-14 -16 0 -16Q14 -16 14 -3V14L7 8L0 14L-7 8Z" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-7" y="-6" width="4" height="5" rx="0" fill="#ffffff"/><rect x="3" y="-6" width="4" height="5" rx="0" fill="#ffffff"/></g></svg><b>負けたら歯を抜く</b><span>2回かまれると脱落</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 人数 | 1テーブル 2〜4人 |
    | 勝利条件 | 最後まで脱落せずに残った1人 |
    | 脱落 | ゾギーに2回噛まれる（既定） |
    | 手番の制限時間 | 30秒（既定・時間切れはランダムに1枚出す） |
    | 歯選びの制限時間 | 15秒（既定・時間切れはランダムな歯） |
    | 操作 | すべてチェスト画面（Java版・統合版共通） |
    | 参加方法 | ロビーの参加看板、または `/lt join` |

## 参加と離脱

1. 参加看板をクリック、または `/lt join` でロビーに入ります。持ち物は預かられ、離脱すると元に戻ります。
2. 離脱看板をクリック、または `/lt leave` で抜けます。
3. 開始看板をクリック、または `/lt start`（全員可）で試合が始まります（2人以上）。人数がそろっても自動では始まりません。
4. 1つのテーブルに座れるのは最大4人です。席に入れなかった人はロビーで次の試合を待ちます。

## ルール（デッキモード）

<!-- 図:liarstable_図1 -->
<div class="fig-vs"><div class="fv-r"><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 0) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">K</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle"></text></g><g transform="translate(16 0) scale(1)"><path d="M-12 -12L12 12M12 -12L-12 12" fill="none" stroke="var(--f-r)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>うそだった！</b><em>出した人が歯を抜く</em><ul><li>ちがうカードが1枚でも混ざっていた</li></ul></div><div class="fv-b"><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 0) scale(1)"><rect x="-12" y="-17" width="24" height="34" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/><text x="0" y="-1" font-size="14" fill="#3a3f4a" text-anchor="middle" font-weight="700">Q</text><text x="0" y="12" font-size="12" fill="#3a3f4a" text-anchor="middle"></text></g><g transform="translate(16 0) scale(1)"><circle cx="0" cy="0" r="12" fill="var(--f-g)"/><path d="M-3.6 0L-1 3L4 -3" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>本当だった</b><em>うたがった人が歯を抜く</em><ul><li>全部テーブルカードかジョーカーだった</li></ul></div></div>
<!-- /図 -->

- カードは **Q・K・A が6枚ずつと、ジョーカー2枚の計20枚**（既定）。全員に5枚ずつ配ります。
- ラウンドの最初に「**テーブルカード**」（Q・K・A のどれか）が決まります。ジョーカーは何にでもなります。
- 自分の番では、次のどちらかを選びます。
    - **出す** … 手札から1〜3枚を伏せて出し、「テーブルカードです」と言い張ります（嘘でもかまいません）。
    - **ライアー！** … 前の人が出したカードをめくります。ラウンドの最初の人は押せません。
- めくったカードに、テーブルカードでもジョーカーでもないものが **1枚でもあれば、出した人が嘘つき** です。嘘つきがゾギーの歯を抜きます。全部正しければ、疑った人が歯を抜きます。
- 手札が無くなった人の番は飛ばされます。手札が残っているのが自分だけになったら、「ライアー！」しか選べません。
- 罰が終わると、全員に配り直して次のラウンドです。罰を受けた人から始めます。

!!! tip "はったりのコツ"
    テーブルカードが手元に少なくても、堂々と複数枚出して言い張れます。相手が「ライアー！」を押さなければそのまま通ります。逆に、残り手札が少ない相手の大量出しは怪しいサインです。

## ゾギーの歯抜き

<!-- 図:liarstable_図2 -->
<figure class="fig"><svg viewBox="0 0 360 112" role="img" aria-label="ゾギーの歯"><rect x="40" y="10" width="280" height="60" rx="16" fill="#7a4fa0" stroke="#3a3f4a" stroke-width="1.6"/><g transform="translate(74 40) scale(1.1)"><path d="M-8 -10Q0 -15 8 -10Q10 0 6 12Q3 13 0 3Q-3 13 -6 12Q-10 0 -8 -10Z" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(116 40) scale(1.1)"><path d="M-8 -10Q0 -15 8 -10Q10 0 6 12Q3 13 0 3Q-3 13 -6 12Q-10 0 -8 -10Z" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(158 40) scale(1.1)"><path d="M-8 -10Q0 -15 8 -10Q10 0 6 12Q3 13 0 3Q-3 13 -6 12Q-10 0 -8 -10Z" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(200 40) scale(1.1)"><path d="M-8 -10Q0 -15 8 -10Q10 0 6 12Q3 13 0 3Q-3 13 -6 12Q-10 0 -8 -10Z" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(242 40) scale(1.1)"><path d="M-8 -10Q0 -15 8 -10Q10 0 6 12Q3 13 0 3Q-3 13 -6 12Q-10 0 -8 -10Z" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(284 40) scale(1.1)"><path d="M-8 -10Q0 -15 8 -10Q10 0 6 12Q3 13 0 3Q-3 13 -6 12Q-10 0 -8 -10Z" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><text x="180" y="92" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">6本のうち1本がハズレ（どれかは分からない）</text></svg><figcaption>だれかが抜くほど、残りが少なくなって危なくなります</figcaption></figure>
<!-- /図 -->

- ゾギーの歯は **6本**（既定）で、そのうち1本がハズレです。歯はテーブル全員で共有しているので、前の人が抜くほど次の人が危なくなります。
- 普通の歯ならセーフです。ハズレを抜くと噛まれ、歯は全部生え戻ります。
- **2回噛まれたら脱落**（既定）です。最後まで残った1人の勝ち。全員いなくなったら引き分けです。
- ゾギーの頭上に残りの歯の本数、右のサイドバーに全員の手札の枚数と噛まれた回数が出ます。

## 操作

- 自分の番になると手札の画面が自動で開きます。閉じても、ホットバーの「手札を見る」（本）か `/lt hand` で開き直せます。
- 手札をクリックして選び（選んだカードは光ります）、「出す」を押します。「ライアー！」はボタンを押すだけです。
- 手番は30秒（既定）です。時間切れになると、手札からランダムに1枚出します（「ライアー！」しか選べないときは自動でライアー！）。
- 歯を選ぶ画面では、骨（歯）を1本クリックします。15秒（既定）で時間切れになり、ランダムな歯を抜きます。
- 試合中は席から降りられません。

## 途中で抜けたとき

- 試合中に `/lt leave` やログアウトをすると脱落扱いになり、ロビーからも抜けます。再ログインしても試合には戻れません（持ち物は戻ります）。
- 試合中に参加した人は、次の試合から参加できます（観戦はできません）。
- 歯を抜く途中の人が抜けたときは、その罰はなかったことにして次のラウンドへ進みます。

## 観戦（脱落したとき）

- 脱落すると観戦になり、生き残っている人の視点で試合を見られます。スニークで見る人を切り替えます。自由に動き回ることはできません。
- 手札はその人の画面にしか出ないため、観戦中に他の人の手札は見えません。
- 試合が終わると、全員ロビーへ戻ります。続けて次の試合に参加できます。

## 統合版での見え方

!!! note "統合版のプレイヤーへ"
    - 操作はすべてチェスト画面なので、Java版と同じ操作で遊べます。カードの意味はアイテムの名前（1行目）で分かります。
    - 「手札を見る」は空中タップ（腕振り）でも開けます。
    - **観戦** は、観戦モードの視点固定が効かないため、透明になって見ている人の後ろへ一定間隔で移動する方式になります（スニークで切り替え）。

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/liarstable help` | コマンドの一覧を表示する（全員可） |
| `/lt join` | ロビーに参加する（参加看板と同等・全員可） |
| `/lt leave` | ロビーから離脱する（離脱看板と同等。試合中は脱落扱い・全員可） |
| `/lt start [アリーナ]` | ゲームを開始する（開始看板と同等・全員可） |
| `/lt hand` | 手札の画面を開き直す（全員可） |
| `/lt status` | 現在の設定・状況を確認する（全員可・読み取り専用） |

## よくある質問

??? question "嘘をついてもいいのですか？"
    はい。それがこのゲームの核心です。テーブルカードを持っていなくても「テーブルカードです」と言い張って伏せて出せます。相手が「ライアー！」でめくらなければ、そのまま通ります。

??? question "「ライアー！」が押せません。"
    ラウンドの最初の人（まだ誰も出していないとき）は押せません。また、手札が残っているのが自分だけになると「ライアー！」しか選べなくなります。

??? question "必ず歯を抜かないといけませんか？"
    はい。見破られた人、または疑いが外れた人は必ず歯を1本抜きます。歯は全員で共有しているので、前の人が普通の歯を抜くほど、残りの歯でハズレを引く確率が上がります。

??? question "噛まれたら手札はどうなりますか？"
    罰のあとは全員に配り直して次のラウンドになります。歯も全部生え戻ります。噛まれた回数だけが積み重なり、2回（既定）で脱落です。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
