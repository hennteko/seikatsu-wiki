<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# オセロ ― 遊び方 { .page-player #othello-player }

!!! success "このゲームでできること"
    - 実物大の盤でオセロを打つ
    - ほかのプレイヤーと1対1で対局する
    - ロビーのみんなでトーナメントを開いて、優勝を目指す
    - ソロのCPU段位戦で、11段階を勝ち抜く

!!! tip "ここが魅力"
    - 大きな石がひっくり返る光景が気持ちいい
    - 置けるマスが光るので、初めてでも迷わない
    - 盤が複数あれば、何組も同時に対局できる

ブロックで作られた実物大のオセロ盤で対局します。マスをクリックして石を置き、相手の石をはさんでひっくり返しながら、盤面の石を多くした方が勝ちです。

<!-- 図:othello_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#3a3f4a"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#3a3f4a"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#3a3f4a"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#e9eef4"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#e9eef4"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#e9eef4"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>黒と白に分かれる</b><span>黒が先</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1)"><rect x="-16" y="-16" width="32" height="32" rx="2" fill="#3f8f5a"/></g><circle cx="0" cy="0" r="5" fill="#b6f58e"/><g transform="translate(18 14) scale(0.8)"><path d="M-6 -12L-6 8L-1 4L3 12L7 10L3 2L10 1Z" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>緑の粒をクリック</b><span>そこに置ける</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 2) scale(0.9)"><circle cx="0" cy="0" r="12" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.3"/></g><g transform="translate(1 2) scale(0.6)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-sub)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(21 2) scale(0.9)"><circle cx="0" cy="0" r="12" fill="#3a3f4a"/></g></svg><b>はさむ</b><span>相手の石が裏返る</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>多いほうの勝ち</b><span>置けなくなったら終わり</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | 対人戦（1対1・勝ち残り）／**トーナメント**（ロビー全員で勝ち抜き戦）／**ソロ：CPU段位戦**（1人・11段階を勝ち抜き） |
    | 1手の制限時間 | 既定30秒（時間切れはランダム着手または負け・運営設定） |
    | 石の置き方 | 盤を見て置きたいマスをクリック（既定32ブロック以内） |
    | 参加方法 | 対人戦・トーナメント：参加看板／`/othello join`　ソロ：ソロ看板／`/othello solo`（`/oth` でも可） |
    | 会場（盤） | 運営が複数の盤を置いていれば、空いている盤で同時に対局できる |

## 遊び方

<!-- 図:othello_図1 -->
<figure class="fig"><svg viewBox="0 0 360 140" role="img" aria-label="石のひっくり返し方"><rect x="22" y="24" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="48" y="24" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="74" y="24" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="100" y="24" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="126" y="24" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="22" y="50" width="25" height="25" rx="1" fill="#3f8f5a"/><circle cx="34.5" cy="62.5" r="4" fill="#b6f58e"/><rect x="48" y="50" width="25" height="25" rx="1" fill="#3f8f5a"/><circle cx="60.5" cy="62.5" r="9.88" fill="#ffffff"/><rect x="74" y="50" width="25" height="25" rx="1" fill="#3f8f5a"/><circle cx="86.5" cy="62.5" r="9.88" fill="#ffffff"/><rect x="100" y="50" width="25" height="25" rx="1" fill="#3f8f5a"/><circle cx="112.5" cy="62.5" r="9.88" fill="#ffffff"/><rect x="126" y="50" width="25" height="25" rx="1" fill="#3f8f5a"/><circle cx="138.5" cy="62.5" r="9.88" fill="#3a3f4a"/><rect x="22" y="76" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="48" y="76" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="74" y="76" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="100" y="76" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="126" y="76" width="25" height="25" rx="1" fill="#3f8f5a"/><path d="M160 62L196 62" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M189.0 58.2L196 62L189.0 65.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="206" y="24" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="232" y="24" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="258" y="24" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="284" y="24" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="310" y="24" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="206" y="50" width="25" height="25" rx="1" fill="#3f8f5a"/><circle cx="218.5" cy="62.5" r="9.88" fill="#3a3f4a" stroke="#e8b22e" stroke-width="3"/><rect x="232" y="50" width="25" height="25" rx="1" fill="#3f8f5a"/><circle cx="244.5" cy="62.5" r="9.88" fill="#3a3f4a"/><rect x="258" y="50" width="25" height="25" rx="1" fill="#3f8f5a"/><circle cx="270.5" cy="62.5" r="9.88" fill="#3a3f4a"/><rect x="284" y="50" width="25" height="25" rx="1" fill="#3f8f5a"/><circle cx="296.5" cy="62.5" r="9.88" fill="#3a3f4a"/><rect x="310" y="50" width="25" height="25" rx="1" fill="#3f8f5a"/><circle cx="322.5" cy="62.5" r="9.88" fill="#3a3f4a"/><rect x="206" y="76" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="232" y="76" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="258" y="76" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="284" y="76" width="25" height="25" rx="1" fill="#3f8f5a"/><rect x="310" y="76" width="25" height="25" rx="1" fill="#3f8f5a"/><text x="86" y="18" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">黒の番</text><text x="270" y="18" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">3つとも黒になる</text><text x="34" y="124" font-size="11.5" fill="var(--f-g)" text-anchor="start" font-weight="700">ここに置くと…</text><path d="M36 112V90M31 96L36 89L41 96" fill="none" stroke="var(--f-g)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption>たて・よこ・ななめの、どの向きでもはさめます</figcaption></figure>
<!-- /図 -->

1. ロビーの参加看板か `/othello join` で参加します（出場者以外は観戦。盤が複数あるときは、いちばん近い盤の対局が見えます）。
2. 対局が始まると、黒（先手）・白（後手）に分かれて盤の前に立ちます。
3. 自分の手番になったら、**置けるマス（自分にだけ緑の粒で表示）** を見て、そのマスを **クリック** します。
4. はさんだ相手の石が自動でめくれます。直前に置かれた石は光ります。
5. 置ける場所が無い手番はパスになります。両者とも置けなくなったら終局です。
6. 盤上の石が **多い方が勝ち**。同数なら引き分けです。

!!! tip "操作のコツ"
    石は盤に触れなくても、**離れた位置（既定32ブロック以内）からマスをクリック** すれば置けます。緑の粒が出ているマスが合法手です。制限時間（既定30秒）に注意しましょう。

## 対戦モード

| モード | 内容 |
|---|---|
| 対人戦（classic） | プレイヤー同士の1対1。**勝者は次の対局にも続けて出場**（勝ち残り）。盤が複数あれば、開始看板を押すたびに空いている盤で次の2人が対局 |
| トーナメント | 開始したときにロビーにいる人 **全員で勝ち抜き戦**。最後まで勝ち残った人が優勝（下の章） |
| ソロ：CPU段位戦 | 1人で CPU と対局。**5級から順に勝ち抜き**、何段まで行けるかを競う（下の章） |
| ソロ：練習1局 | 好きな段位の CPU と1局だけ（段位戦の記録には残らない） |

!!! note "CPU との対局はソロ（段位戦・練習）だけになりました"
    以前の「やさしい／ふつう／むずかしい」の CPU 戦は、段位に一本化しました。CPU と遊ぶときは **ソロ看板** か `/othello solo` を使ってください（以前の CPU の開始看板は、ソロ看板に変わっています）。
    以前の CPU 戦の勝敗は、同じ強さの段位（やさしい→5級、ふつう→4級、むずかしい→1級）の成績に引き継いでいます。

## トーナメント

<!-- 図:othello_図3 -->
<figure class="fig"><svg viewBox="0 0 360 150" role="img" aria-label="トーナメントの進み方"><rect x="8" y="14" width="62" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><text x="39" y="30" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">Aさん</text><rect x="8" y="44" width="62" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><text x="39" y="60" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">Bさん</text><rect x="8" y="86" width="62" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><text x="39" y="102" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">Cさん</text><rect x="8" y="116" width="62" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><text x="39" y="132" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">Dさん</text><path d="M70 26H96V56H70M96 41H124" fill="none" stroke="var(--f-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 98H96V128H70M96 113H124" fill="none" stroke="var(--f-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="124" y="29" width="70" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-b)" stroke-width="2"/><text x="159" y="45" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">勝った人</text><text x="110" y="23" font-size="10.5" fill="var(--f-b)" text-anchor="start" font-weight="700">会場1</text><rect x="124" y="101" width="70" height="24" rx="4" fill="var(--f-pan)" stroke="var(--f-b)" stroke-width="2"/><text x="159" y="117" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">勝った人</text><text x="110" y="95" font-size="10.5" fill="var(--f-b)" text-anchor="start" font-weight="700">会場2</text><path d="M194 41H222V113H194M222 77H262" fill="none" stroke="var(--f-sub)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="228" y="70" font-size="12" fill="var(--f-ink)" text-anchor="start" font-weight="700">決勝</text><g transform="translate(284 77) scale(1)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g><text x="306" y="82" font-size="13" fill="var(--f-ink)" text-anchor="start" font-weight="700">優勝！</text></svg><figcaption>会場が2つあれば、準決勝の2局を同時に行います。引き分けは色を入れ替えてもう1局</figcaption></figure>
<!-- /図 -->

ロビーにいる人 **全員で勝ち抜き戦** をします（既定では3人から）。

1. 参加看板か `/othello join` でロビーに入ります。
2. だれかが **トーナメントの開始看板** を押す（または `/othello start tournament`）と、そのときロビーにいる人 **全員** で組み合わせが決まります（くじ引き）。
3. 人数が 4・8・16… に足りないときは、何人かが **シード**（1回戦は不戦勝）になります。
4. 盤（会場）が2つ以上あるときは、同じ回戦の対局を **同時に** 行います。足りなければ、盤が空いた順に対局します。
5. 勝った人が次の回戦へ進みます。**決勝** で勝った人が優勝です（サーバー全体に知らせます）。3位決定戦はありません。

- **引き分けは、黒と白を入れ替えてもう1局** です（決着がつくまで）。
- 自分の対局の前にロビーを出る・切断すると **不戦敗** です。対局中に出たときは、その対局の負けです。
- トーナメントの間は、ほかの対人戦は始められません（あとから来た人は次から参加できます）。ソロは、空いている盤があれば遊べます。
- 組み合わせと勝ち上がりは `/othello bracket` で見られます。
- 優勝回数はランキング（`/othello ranking`）の「トーナメント優勝」に残ります。

## CPU段位戦（ソロモード）

<!-- 図:othello_図2 -->
<figure class="fig"><svg viewBox="0 0 360 92" role="img" aria-label="CPU段位戦の進み方"><rect x="10" y="64" width="50" height="16" rx="3" fill="var(--f-line)"/><text x="35" y="60" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">5級</text><rect x="68" y="55" width="50" height="25" rx="3" fill="var(--f-line)"/><text x="93" y="51" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">4級</text><rect x="126" y="46" width="50" height="34" rx="3" fill="var(--f-line)"/><text x="151" y="42" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">3級</text><rect x="184" y="37" width="50" height="43" rx="3" fill="var(--f-line)"/><text x="209" y="33" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">…</text><rect x="242" y="28" width="50" height="52" rx="3" fill="var(--f-line)"/><text x="267" y="24" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">段位</text><rect x="300" y="19" width="50" height="61" rx="3" fill="#e8b22e"/><text x="325" y="15" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">名人</text></svg><figcaption>負けるまで、上の段位に挑戦できます</figcaption></figure>
<!-- /図 -->

**CPU に何段まで勝ち抜けるか** を競うモードです。

1. **ソロ看板** をクリック、または `/othello solo` → ロビーに入り、**ソロメニュー** が開きます。
2. ソロメニューの **「段位戦スタート」** を押すと、5級の CPU との対局が始まります。
3. 勝ったら、ロビーに戻って数秒後にソロメニューが開きます。**「次の対局」** を押すと1段上の CPU と対局します。
4. **負けたら挑戦終了**（引き分け・投了・時間切れの負けも同じ）。1回の挑戦で突破した一番上の段位が **あなたの段位** になります。
5. 名人まで突破すると **完全制覇** です。

- 途中でやめたいときは、ソロメニューの **「ここでやめる」**。そこまで突破した段位で記録されます。
- メニューを閉じてもロビーにいるままです。ホットバーの **ネザースター（ソロメニュー）** を右クリック／タップで開き直せます。
- 盤面は対人戦と共用です。空いている盤（会場）で対局します。全部の盤が使用中のときは始められません（空くとメニューのボタンが戻ります）。

### 段位と CPU の強さ

| 段位 | CPU の強さ |
|---|---|
| 5級 | 置ける場所からランダム（角は半分くらいの確率で取る） |
| 4級 | 1手先だけを見る |
| 3級 | 2手先まで読む（ときどきミスをする） |
| 2級 | 3手先まで読む |
| 1級 | 5手先まで読む。残り10マスから最後まで読み切る |
| 初段 | 4手先まで読み、盤面の見方が上手になる。終盤は最後まで読み切る |
| 二段 | 5手先まで読む（上手な見方）。終盤の読み切りが早い |
| 三段 | 6手先まで読む（上手な見方）。終盤の読み切りがさらに早い |
| 四段 | 7手先まで読む。残り16マスから最後まで読み切る |
| 五段 | 8手先まで読む。残り18マスから最後まで読み切る（1手に最大2.5秒考える） |
| 名人 | 10手先まで読む。残り20マスから最後まで読み切る（1手に最大3秒考える）。最強の CPU |

上の段位ほど強くなります（となりの段位どうしで対局させて、上の段位が7割くらい勝つように調整しています）。

### 結果の扱い

| 状況 | 段位戦 |
|---|---|
| 勝ち | その段位を突破 → 次の段位へ |
| 負け・引き分け・投了・時間切れの負け | 挑戦終了。突破した段位で記録 |
| 対局中に `/othello leave`・切断 | その対局は負け。突破した段位で記録 |
| 対局の合間にロビーを出る・切断 | 突破した段位で記録 |
| OP が対局を止めた（`/othello stop`） | その対局は無かったことになり、**同じ段位からやり直せる** |

- 5級で負けたときは「段位なし」です（挑戦回数だけ数えます）。
- 同じ段位の人どうしは、**突破した対局の石差の合計 → 対局時間の短さ** で順位が決まります。
- 挑戦が終わると、サーバー全体に結果が流れます（1段も突破できなかったときは流れません）。

### 練習1局

ソロメニューの下の段に段位が並んでいます。**今までに段位戦で突破した段位の1つ上まで** を選んで1局だけ対局できます（段位戦の記録には残りません。段位ごとの勝敗には数えます）。段位戦で段位を突破すると、**その場で次の段位が解放** されます（挑戦が終わるのを待ちません）。段位戦の挑戦中は練習できないので、挑戦が終わってから選んでください。

### ソロメニュー

| ボタン | 内容 |
|---|---|
| ダイヤの剣 | 段位戦スタート／次の対局 |
| 赤いベッド | ここでやめる（挑戦中だけ） |
| 下の段のブロック | 練習：その段位と1局（灰色はまだ選べない段位） |
| 本 | ルール |
| 紙 | 前回の結果 |
| 金ブロック | ランキング上位5人と自分の順位 |
| ガラス板 | 盤面の状況（空いている盤があるか） |
| プレイヤーの頭 | あなたの段位と段位ごとの勝敗 |
| ドア | ロビー退出（持ち物が戻ります） |

!!! info "統合版（スマホ・Switch など）で遊ぶとき"
    - ソロメニューは統合版用の **フォーム画面**（ボタンが縦に並ぶ画面）で開きます。ボタンをタップして操作します。
        - メイン：段位戦スタート／次の対局・ここでやめる（挑戦中だけ）・練習・記録・ランキング・ルール・ロビー退出
        - 「練習」「記録・ランキング」「ルール」は別の画面が開き、「戻る」でメインに戻ります。
        - フォームは開いたまま中身が更新されません。盤面が使用中だったときは、閉じてからもう一度開いてください。
    - メニューがどうしても開かないときは、コマンドでも遊べます：`/othello solo dan`（段位戦・次の対局）／`/othello solo <段位>`（練習。例：`/othello solo kyu5`）。
    - ネザースターを持って **空中をタップ** するか、**持ってスニーク** してもメニューが開きます。
    - ランキングでは統合版で出した記録に `[BE]` の印が付きます（記録は Java 版と同じランキングです）。

## 勝敗と成績

終局時に石が多い方の勝ちです。**投了**（`/othello resign`）すると負けになります。対人戦の勝利数は `/othello top`、トーナメントの優勝回数は `/othello ranking`、CPU段位戦のランキングは `/othello ranking dan` で確認できます。`/othello stats` では自分の成績（対人戦・段位・段位ごとの勝敗）を表示します。

## 参加方法

1. `[Othello]` 参加看板をクリック、または `/othello join`。
2. 開始看板のクリックまたは `/othello start classic`（全員可）で対人戦を開始。
   トーナメントは、トーナメントの開始看板か `/othello start tournament` で開始（ロビーの全員が出場）。
   1人で遊ぶときは、ソロ看板か `/othello solo` で CPU段位戦へ。
3. ロビーが混んでいるときは、出場者以外は観戦になります（対人戦は勝ち残り式で順に出場）。

離脱は `/othello leave` です。

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/othello help` | コマンドの一覧を表示する（全員可） |
| `/othello join` | ロビーに参加する（参加看板と同等・全員可） |
| `/othello leave` | ロビーから離脱する（全員可） |
| `/othello start classic` | 対人戦を開始する（開始看板と同等・全員可。`classic` は省略可） |
| `/othello start tournament` | ロビーの全員でトーナメントを開始する（全員可） |
| `/othello bracket` | トーナメントの組み合わせと勝ち上がりを見る |
| `/othello solo` | ソロ（CPU段位戦）で参加してソロメニューを開く |
| `/othello solo dan` | メニューを通さずに段位戦を始める（挑戦中なら次の対局） |
| `/othello solo <段位>` | メニューを通さずに練習1局（例：`/othello solo kyu3`） |
| `/othello ranking dan` | CPU段位戦のランキングと自分の記録 |
| `/othello resign` | 投了する（負け） |
| `/othello status` | 現在の設定・状況を確認する（全員可） |
| `/othello top` | 勝利数などのランキングを表示 |
| `/othello stats` | 自分の成績を表示 |

!!! note "コマンドの短縮形"
    `/othello` は `/oth` と短縮できます。

## よくある質問

??? question "石はどうやって置くの？"
    自分の手番のとき、置けるマス（緑の粒が表示される合法手）を見てクリックします。盤に乗る必要はなく、少し離れた位置（既定32ブロック以内）からでも置けます。

??? question "置ける場所が無いときは？"
    その手番はパスになり、相手の番になります。両者とも置けなくなったら終局です。

??? question "CPUと1人で遊べますか？"
    はい。ソロ看板か `/othello solo` で **CPU段位戦** が遊べます。5級から順に勝ち抜いて、自分の段位を上げていきましょう。1局だけ遊びたいときは、ソロメニューの「練習」から段位を選べます。

??? question "段位戦の途中でやめたら記録はどうなる？"
    そこまで突破した段位で記録されます。対局中にロビーを出たり切断したりした場合は、その対局は負けになります。

??? question "ソロ在籍から対人戦に戻るには？"
    参加看板か `/othello join` を使うと、通常の在籍（対人戦に出場する側）に切り替わります。段位戦の挑戦中なら、そこまでで記録されます。

??? question "対人戦で自分の番が来ません"
    対人戦は勝ち残り式です。すでに対局中の場合は、空くまで待つか観戦になります（運営の設定によります）。盤が複数ある場合は、もう一度開始看板を押すと、空いている盤で次の2人が対局します。

??? question "トーナメントの途中から入れますか？"
    始まったあとに来た人は、そのトーナメントには入れません。ロビーで観戦して、次の対局から参加してください。

??? question "トーナメントで引き分けたら？"
    黒と白を入れ替えて、決着がつくまでもう1局します。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
