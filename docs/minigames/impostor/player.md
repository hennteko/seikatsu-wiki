<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# アモアス ― 遊び方 { .page-player #impostor-player }

!!! success "このゲームでできること"
    - クルーになって、タスクをこなしながらインポスターを探す
    - インポスターになって、正体を隠して人数を減らす
    - 会議で話し合い、投票する

!!! tip "ここが魅力"
    - 誰を信じるか。会話だけで勝負がひっくり返る
    - 推理が苦手でも、タスクでチームに貢献できる

宇宙船を舞台にした人狼系の推理ゲーム（Among Us 風）です。多くの **クルー** の中に隠れた少数の **インポスター** を、話し合いと投票で見つけ出しましょう。クルーはタスクを、インポスターはキルとサボタージュを狙います。

<!-- 図:impostor_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>役職が決まる</b><span>自分の役は自分だけ知る</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-13" y="-12" width="26" height="24" rx="2" fill="#6b7482" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-8" y="-7" width="16" height="8" rx="1" fill="#e8b22e"/><path d="M-8 6H8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M1 -22L-4 -15H2L-2 -9" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fbf8ec" stroke="#3a3f4a" stroke-width="1.3"/><path d="M-7 -8H7M-7 -2H7M-7 4H3" fill="none" stroke="#8d95a3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>タスクをする</b><span>船のあちこちにある</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1)"><rect x="-22.0" y="-12" width="44" height="21" rx="6" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5"/><path d="M-4 8L-7 16L4 9" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-5" y="6" width="10" height="3" rx="0" fill="var(--f-bg)"/><text x="0" y="3" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">会議！</text></g></svg><b>話し合う</b><span>死体の通報かボタンで</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 2) scale(1.2)"><rect x="-14" y="-2" width="28" height="18" rx="2" fill="#7a8797" stroke="#3a3f4a" stroke-width="1.4"/><path d="M-7 -2H7" fill="none" stroke="#3a3f4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="-7" y="-16" width="14" height="13" rx="1" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.2"/><path d="M-3 -10L-1 -7L4 -13" fill="none" stroke="var(--f-r)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>投票</b><span>怪しい人を追放</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | 隠れ役職の推理（4〜15人） |
    | 役職 | クルー（多数）／ インポスター（少数・既定1〜3人の自動調整） |
    | クルーの勝利 | 全員でタスクを全部終える、またはインポスターを全員追放 |
    | インポスターの勝利 | クルーの人数と並ぶまで減らす、または原子炉の妨害を通す |
    | キル | 既定クールタイム25秒・射程3マス |
    | 会議 | 死体を通報、または緊急ボタン（既定1回まで）→ 話し合い30秒 → 投票60秒 |
    | 参加方法 | 参加看板、または `/impostor join` |

## 役職

<!-- 図:impostor_図1 -->
<div class="fig-vs"><div class="fv-b"><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-13" y="-12" width="26" height="24" rx="2" fill="#6b7482" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-8" y="-7" width="16" height="8" rx="1" fill="#e8b22e"/><path d="M-8 6H8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M1 -22L-4 -15H2L-2 -9" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>クルー（多数）</b><em>全部のタスクを終わらせるか、偽物を全員追放</em><ul><li>タスクを進める</li><li>死体を見つけたら通報する</li><li>会議で推理する</li></ul></div><div class="fv-r"><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-16" y="-10" width="32" height="20" rx="2" fill="#6b7482" stroke="#3a3f4a" stroke-width="1.4"/><path d="M-11 -4H11M-11 1H11M-11 6H11" fill="none" stroke="#3a3f4a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>インポスター（1〜3人）</b><em>クルーと同じ人数まで減らしたら勝ち</em><ul><li>こっそりキル（25秒に1回）</li><li>停電・原子炉・ドアでじゃまする</li><li>通気口で移動する</li></ul></div></div>
<!-- /図 -->

試合開始時に、全員が次のどちらかになります（偽物の数は人数で自動調整。既定で〜7人:1人、8〜11人:2人、12人〜:3人）。

- **クルー（船員）** … マップ各所の **タスク** を全部終わらせるのが目標。誰がインポスターかを推理し、会議で追放を目指します。
- **インポスター（偽物）** … クルーのふりをしながら **キル** でこっそり人数を減らし、クルーと同数まで並べば勝ち。**サボタージュ** と **ベント移動** で妨害・逃走できます。インポスターが複数のときは、仲間が誰かを最初に知らされます。

## クルーの遊び方：タスク

マップには、あなた専用に配られた **タスク** の場所がいくつかあります。その場所の装置を使うとタスクが進みます。タスクには次のような種類があります。

- **チェスト画面の作業（GUI）** … 画面が開き、「1から順に押す」「全部クリックして消す」「同じ色をつなぐ」などを行います。
- **しゃがみ続ける作業（HOLD）** … 装置の前で一定時間しゃがんだままにします（医務室のスキャンなど）。
- **右クリックするだけ（CLICK）** … バルブを開ける・電力を分配するなど、その場で押すだけのもの。

複数の手順があるタスクは、配られた場所を順番に回って進めます。画面上部の **タスクバー** で全体の進み具合が分かります（設定で「随時／会議のときだけ／表示しない」が切り替わります）。**全員のタスクが全部終わればクルーの勝ち** です。

!!! tip "インポスターはタスクができない"
    インポスターはタスクを進められません（ふりはできます）。タスクバーが進むのは本物のクルーが作業したときだけなので、怪しい動きを見極める材料になります。

## インポスターの遊び方：キル・サボタージュ・ベント

- **キル** … 近く（既定3マス）のクルーを、キルアイテムで倒します。倒すと **クールタイム**（既定25秒）があり、連続では倒せません。倒れた相手はその場に **死体** を残します。
- **サボタージュ** … サボタージュアイテムから、妨害を起こせます（クールタイム既定30秒）。
    - **停電（lights）** … あたりを暗くして視界を奪います。クルーが電気パネルを直すと復旧します。
    - **原子炉（reactor・重大）** … 制限時間（既定45秒）内に、クルーが **2か所** を同時に押さえて直さないと、**インポスターの勝ち** になります。
    - **ドア封鎖（doors）** … 指定した部屋のドアを一定時間（既定10秒）閉じ込めます。
- **ベント（通気口）** … 通気口に入って、同じグループの別の通気口へ素早く移動できます（クルーからは姿が見えなくなります）。追われたときの逃走や、不意のキルに使えます。
- **暗視** … 設定で有効なら、停電中もインポスターは視界が確保されます。

## 通報・緊急ボタン・会議

<!-- 図:impostor_図2 -->
<figure class="fig"><svg viewBox="0 0 360 112" role="img" aria-label="会議の流れ"><rect x="8" y="14" width="108" height="62" rx="8" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="2"/><text x="62" y="34" font-size="12.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">集まる</text><text x="62" y="52" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">通報 か</text><text x="62" y="68" font-size="11" fill="var(--f-sub)" text-anchor="middle">緊急ボタン</text><rect x="126" y="14" width="108" height="62" rx="8" fill="var(--f-pan)" stroke="var(--f-b)" stroke-width="2"/><text x="180" y="34" font-size="12.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">話し合い</text><text x="180" y="52" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">30秒</text><text x="180" y="68" font-size="11" fill="var(--f-sub)" text-anchor="middle"></text><rect x="244" y="14" width="108" height="62" rx="8" fill="var(--f-pan)" stroke="var(--f-r)" stroke-width="2"/><text x="298" y="34" font-size="12.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">投票</text><text x="298" y="52" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">60秒</text><text x="298" y="68" font-size="11" fill="var(--f-sub)" text-anchor="middle"></text><path d="M117 45L125 45" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M118.0 41.2L125 45L118.0 48.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M235 45L243 45" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M236.0 41.2L243 45L236.0 48.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="180" y="100" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">票がいちばん多い人が追放されます</text></svg></figure>
<!-- /図 -->

怪しい動きや死体を見つけたら、会議を開いてみんなで話し合います。会議は2通りの開き方があります。

1. **死体を通報** … 死体の近く（既定3マス）で通報アイテムを使うと会議が始まります。
2. **緊急ボタン** … マップの緊急ボタンから会議を招集します（1人が押せる回数は既定1回、試合開始・前回の会議からクールタイム既定15秒）。

会議が始まると全員が会議席に集まり、次の流れで進みます。

| フェーズ | 既定時間 | 内容 |
|---|---|---|
| 話し合い | 30秒 | 情報を出し合う（この間は投票できません） |
| 投票 | 60秒 | 怪しい人、または「スキップ」に投票する |

- 投票は **投票アイテム（GUI）** から、または `/impostor vote <色>`／`/impostor vote skip` で行います。
- 最多票の人が **追放** されます。同数・スキップ多数のときは誰も追放されません。
- 設定で「追放者の役職を発表」が有効なら、追放された人がインポスターだったかが分かります。
- 設定で「匿名投票」が有効なら、誰が誰に入れたかは伏せられます。
- 会議・投票が終わると、またそれぞれの持ち場に戻ります。

!!! note "死んでもタスクはできる"
    クルーは倒されても **幽霊** として残り、タスクを続けられます（勝利に貢献できます）。幽霊はキルや投票はできません。

## 勝敗

- **クルーの勝ち** … 全員でタスクを全部終える、またはインポスターを全員追放したとき。
- **インポスターの勝ち** … キルや追放でクルーがインポスターと同数まで減ったとき、または原子炉のサボタージュを時間内に直されなかったとき。

## 参加方法

1. ロビーの **参加看板** をクリック、または `/impostor join`。
2. 人数（最低4人）が集まったら **開始看板** をクリック、または `/impostor start [マップ]` で開始（カウントダウン既定10秒）。
3. 離脱は **離脱看板** か `/impostor leave`。試合中に離脱すると脱落（死亡）扱いになります。

試合中、参加者どうしのチャットは **会議中だけ** 全体に出ます（設定による）。

## Discord ボイスチャット

このサーバーで Discord 連携（`/tutorial link`）を済ませていると、試合中は Discord のボイスチャットが自動でミュートされます（運営が対応 VC を設定している場合）。

- **会議中以外** … 参加者は全員ミュートされ、ボイスでは話せません。
- **会議中** … 生きている人だけミュートが外れ、話し合えます。
- **幽霊・途中で抜けた人** … 試合が終わるまでミュートのままです。
- 試合が終わると自動でミュートが解除されます。連携していない人はミュートされないため、開始時に「連携していない人」が全体に表示されることがあります。

## プレイヤー用コマンド

`/impostor` でも実行できます。

| コマンド | 説明 |
|---|---|
| `/impostor help` | コマンドの一覧を表示する（全員可） |
| `/impostor join` | ロビーに参加する（参加看板と同等） |
| `/impostor leave` | ロビーから離脱する（離脱看板と同等。試合中は脱落扱い） |
| `/impostor start [マップ]` | ゲームを開始する（開始看板と同等・全員可） |
| `/impostor status` | 現在の設定・状況を確認する（読み取り専用） |
| `/impostor vote [色\|skip]` | 会議中に投票する（引数なしで投票画面を開く） |
| `/impostor stats [プレイヤー]` | 自分または指定プレイヤーの記録を見る |

## よくある質問

??? question "インポスターは何人になりますか？"
    既定では人数で自動調整され、〜7人で1人、8〜11人で2人、12人以上で3人です（運営が固定することもできます）。

??? question "インポスターもタスクをやるのですか？"
    タスクを進めることはできません。ただし「やっているふり」はできます。タスクバーが進むのは本物のクルーが作業したときだけです。

??? question "倒されたら何もできませんか？"
    クルーは幽霊として残り、タスクは続けられます（勝利に貢献できます）。キルや投票、通報はできません。

??? question "投票はどうやりますか？"
    会議の投票フェーズに、投票アイテム（GUI）から選ぶか、`/impostor vote <色>` で入れます。誰も怪しくなければ `/impostor vote skip` でスキップできます。

??? question "ベントは誰でも使えますか？"
    いいえ。通気口（ベント）に入って移動できるのはインポスターだけです。クルーからは、ベントに入っている間は姿が見えません。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
