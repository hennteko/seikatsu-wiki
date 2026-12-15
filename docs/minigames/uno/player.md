<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# ウノ ― 遊び方 { .page-player #uno-player }

!!! success "このゲームでできること"
    - 色・数字・記号を合わせて、カードを出していく
    - 2〜8人で遊ぶ（足りない分は CPU が入る）
    - ドロー4のチャレンジや UNO! の指摘で駆け引きする

!!! tip "ここが魅力"
    - 人数が足りなくても、CPU が入るのですぐ始められる
    - 記号カードひとつで、順位が大きく入れ替わる

カードの **色・数字・記号** を場札に合わせて出していき、**先に手札を0枚にした人** が勝ちのカードゲームです。手札はチェスト型の画面で見て、カードをクリック（タップ）して出します。

<!-- 図:uno_play -->
<figure class="fig"><svg viewBox="0 0 360 196" role="img" aria-label="場のカードに出せるカード"><rect x="4" y="56" width="84" height="112" rx="10" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="2"/><text x="46" y="76" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">場のカード</text><g transform="translate(46 122) scale(1.5)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-r)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">5</text></g><path d="M94 112L116 112" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M109.0 108.2L116 112L109.0 115.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(146 84) scale(1.25)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-r)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">2</text></g><circle cx="146" cy="130" r="10" fill="var(--f-g)"/><path d="M142.4 130L145 133L150 127" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="146" y="157" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">同じ色</text><text x="146" y="172" font-size="11" fill="var(--f-sub)" text-anchor="middle">赤と赤</text><g transform="translate(208 84) scale(1.25)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-b)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">5</text></g><circle cx="208" cy="130" r="10" fill="var(--f-g)"/><path d="M204.4 130L207 133L212 127" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="208" y="157" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">同じ数字</text><text x="208" y="172" font-size="11" fill="var(--f-sub)" text-anchor="middle">5と5</text><g transform="translate(270 84) scale(1.25)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="#3a3f4a" stroke="#ffffff" stroke-width="2"/><rect x="-9.0" y="-15.0" width="8.5" height="8.5" rx="1.5" fill="var(--f-r)"/><rect x="0.5" y="-15.0" width="8.5" height="8.5" rx="1.5" fill="var(--f-b)"/><rect x="-9.0" y="-5.5" width="8.5" height="8.5" rx="1.5" fill="var(--f-g)"/><rect x="0.5" y="-5.5" width="8.5" height="8.5" rx="1.5" fill="var(--f-y)"/><text x="0" y="15.5" font-size="8" fill="#ffffff" text-anchor="middle" font-weight="700">色変え</text></g><circle cx="270" cy="130" r="10" fill="var(--f-g)"/><path d="M266.4 130L269 133L274 127" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="270" y="157" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ワイルド</text><text x="270" y="172" font-size="11" fill="var(--f-sub)" text-anchor="middle">いつでも</text><g transform="translate(332 84) scale(1.25)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-g)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">8</text></g><circle cx="332" cy="130" r="10" fill="var(--f-r)"/><path d="M329 127L335 133M335 127L329 133" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="332" y="157" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">出せない</text><text x="332" y="172" font-size="11" fill="var(--f-sub)" text-anchor="middle">合わない</text><text x="236" y="28" font-size="12.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">自分の手札</text></svg><figcaption>色・数字・記号のどれかが同じなら出せます。ワイルドはいつでも出せます</figcaption></figure>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 人数 | 2〜8人（人間＋CPU。足りない分はCPUが補充） |
    | 勝利条件 | 先に手札を0枚にする |
    | 最初の手札 | 7枚（既定） |
    | 参加方法 | 卓の参加看板、または `/uno join [卓名]` |
    | 手札を開く | ホットバーの **手札を見る本**、または `/uno hand` |
    | 制限時間 | 1ターン既定30秒（時間切れは1枚引いてパス） |

## どんなゲーム？

席に座って始めると、全員に **7枚** のカードが配られ、中央に最初の場札が1枚めくられます。自分の番が来たら、**場札に合うカード** を1枚出します。出せるカードが無ければ山札から1枚引き、それが出せればそのまま出せます（出せなければパス）。これを繰り返し、**手札を先に0枚にした人が勝ち** です。

- 出せるのは、場札と **同じ色** ／ **同じ数字** ／ **同じ記号** のカード、または **ワイルド（色を選べる）** ／ **ワイルドドロー4** です。
- 手札が **残り1枚になる前（＝2枚のとき）** に **UNO! を宣言** しないと、あとで指摘されてカードを引かされます。

## 手札の画面

<!-- 図:uno_hand -->
<figure class="fig"><svg viewBox="0 0 360 176" role="img" aria-label="手札の画面の見かた"><rect x="4" y="4" width="250" height="168" rx="8" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="2"/><rect x="12" y="12" width="234" height="34" rx="4" fill="var(--f-line)"/><text x="129" y="34" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">場のカード・今の色・手番</text><rect x="12.0" y="54" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="38.2" y="54" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="64.4" y="54" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="90.6" y="54" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="116.8" y="54" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="143.0" y="54" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="169.2" y="54" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="195.4" y="54" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="221.6" y="54" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="12.0" y="84" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="38.2" y="84" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="64.4" y="84" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="90.6" y="84" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="116.8" y="84" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="143.0" y="84" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="169.2" y="84" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="195.4" y="84" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="221.6" y="84" width="23" height="27" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><g transform="translate(23.5 67.5) scale(0.62)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-r)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">2</text></g><rect x="11.0" y="53" width="25" height="29" rx="4" fill="none" stroke="#e8b22e" stroke-width="2.5"/><g transform="translate(49.7 67.5) scale(0.62)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-r)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">9</text></g><rect x="37.2" y="53" width="25" height="29" rx="4" fill="none" stroke="#e8b22e" stroke-width="2.5"/><g transform="translate(75.9 67.5) scale(0.62)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-b)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">1</text></g><path d="M69.4 61L82.4 74M82.4 61L69.4 74" fill="none" stroke="#3a3f4a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(102.1 67.5) scale(0.62)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-b)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">5</text></g><rect x="89.6" y="53" width="25" height="29" rx="4" fill="none" stroke="#e8b22e" stroke-width="2.5"/><g transform="translate(128.3 67.5) scale(0.62)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-g)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">8</text></g><path d="M121.8 61L134.8 74M134.8 61L121.8 74" fill="none" stroke="#3a3f4a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(154.5 67.5) scale(0.62)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-y)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">4</text></g><path d="M148.0 61L161.0 74M161.0 61L148.0 74" fill="none" stroke="#3a3f4a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="12" y="122" width="55" height="30" rx="4" fill="var(--f-line)"/><text x="39.5" y="141" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">引く</text><rect x="71" y="122" width="55" height="30" rx="4" fill="var(--f-line)"/><text x="98.5" y="141" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">パス</text><rect x="130" y="122" width="55" height="30" rx="4" fill="var(--f-line)"/><text x="157.5" y="141" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">UNO!</text><rect x="189" y="122" width="55" height="30" rx="4" fill="var(--f-line)"/><text x="216.5" y="141" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">指摘</text><path d="M256 29H268" fill="none" stroke="var(--f-sub)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="272" y="33" font-size="11.5" fill="var(--f-ink)" text-anchor="start">今の場の様子</text><path d="M170 67H268" fill="none" stroke="var(--f-sub)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/><text x="262" y="66" font-size="11.5" fill="var(--f-ink)" text-anchor="start" font-weight="700">光るカードが</text><text x="262" y="81" font-size="11.5" fill="var(--f-ink)" text-anchor="start" font-weight="700">出せる</text><text x="262" y="96" font-size="11.5" fill="var(--f-sub)" text-anchor="start">×は出せない</text><text x="262" y="141" font-size="11.5" fill="var(--f-ink)" text-anchor="start">ボタン</text></svg></figure>
<!-- /図 -->

ホットバーの **手札を見る本**（右クリック／タップ）か `/uno hand` で、チェスト型の手札画面が開きます。

- **上段** … 場札・今の色・場の向き（時計回り／反時計回り）・累積（ドロー2/4 の重ね枚数）・今の手番と残り時間・次の人・山札の残り・自分の枚数が並びます。
- **手札** … 自分のカードが並び、**今出せるカードは光り**、出せないカードは名前の先頭に「×」が付きます。光っているカードをクリック（タップ）で出します。多いときはページで切り替わります。
- **下段のボタン** … 「引く／N枚引く」「パス」「チャレンジ」「UNO!」「指摘」「並べ替え（色順／数字順）」「閉じる」。状況に応じて押せるボタンだけ表示されます。

!!! note "ホットバーのアイテム"
    席に座ると、**手札を見る本**・**UNO!**（ベル）・**指摘**（羽根）の3つがホットバーに入ります。画面を開かずに、UNO! や指摘はホットバーからも使えます（統合版は空中タップでも使えます）。

## カードの出し方

1. 自分の番になったら、手札の画面を開きます（本やお知らせで分かります）。
2. **光っているカード** をクリック（タップ）して出します。
3. **ワイルド／ワイルドドロー4** を出したときは、続けて **色を選ぶ画面** が出るので、次の色を選びます（時間切れのときは手札に一番多い色になります）。
4. 出せるカードが無ければ **「引く」** で1枚引きます。引いたカードが出せればそのまま出せます（出さないなら **「パス」**）。

## 記号カード

<!-- 図:uno_mark -->
<figure class="fig"><svg viewBox="0 0 360 274" role="img" aria-label="記号カードのはたらき"><rect x="4" y="4" width="172" height="84" rx="10" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><text x="90.0" y="79" font-size="11" fill="var(--f-ink)" text-anchor="middle">次の人の番を飛ばす</text><g transform="translate(30 38) scale(1)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-b)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="18" fill="#ffffff" text-anchor="middle" font-weight="700"></text></g><text x="112" y="21" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">スキップ</text><circle cx="30" cy="38" r="8" fill="none" stroke="#ffffff" stroke-width="2.2"/><path d="M24.5 43.5L35.5 32.5" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(68 46) scale(0.62)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(110 46) scale(0.62)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#8d95a3"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#8d95a3"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#8d95a3"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(152 46) scale(0.62)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-g)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><path d="M78 36Q110 14 142 36" fill="none" stroke="var(--f-sub)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M135 33L142 36L141 28" fill="none" stroke="var(--f-sub)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="184" y="4" width="172" height="84" rx="10" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><text x="270.0" y="79" font-size="11" fill="var(--f-ink)" text-anchor="middle">回る向きが逆になる</text><g transform="translate(210 38) scale(1)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-g)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="18" fill="#ffffff" text-anchor="middle" font-weight="700">⇄</text></g><text x="292" y="21" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">リバース</text><circle cx="292" cy="42" r="15" fill="none" stroke="var(--f-sub)" stroke-width="2.2" stroke-dasharray="70 25"/><path d="M300 25L306 31L298 35" fill="none" stroke="var(--f-sub)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="292" y="46" font-size="11" fill="var(--f-ink)" text-anchor="middle" font-weight="700">逆</text><rect x="4" y="96" width="172" height="84" rx="10" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><text x="90.0" y="171" font-size="11" fill="var(--f-ink)" text-anchor="middle">次の人が2枚引く</text><g transform="translate(30 130) scale(1)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-y)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="14" fill="#ffffff" text-anchor="middle" font-weight="700">+2</text></g><text x="112" y="113" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ドロー2</text><path d="M72 132L96 132" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M89.0 128.2L96 132L89.0 135.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(116 136) scale(0.62)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(142 134) scale(0.55)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="#8d95a3" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700"></text></g><g transform="translate(150 134) scale(0.55)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="#8d95a3" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700"></text></g><rect x="184" y="96" width="172" height="84" rx="10" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><text x="270.0" y="171" font-size="11" fill="var(--f-ink)" text-anchor="middle">色を変えて4枚引かせる</text><g transform="translate(210 130) scale(1)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="#3a3f4a" stroke="#ffffff" stroke-width="2"/><rect x="-9.0" y="-15.0" width="8.5" height="8.5" rx="1.5" fill="var(--f-r)"/><rect x="0.5" y="-15.0" width="8.5" height="8.5" rx="1.5" fill="var(--f-b)"/><rect x="-9.0" y="-5.5" width="8.5" height="8.5" rx="1.5" fill="var(--f-g)"/><rect x="0.5" y="-5.5" width="8.5" height="8.5" rx="1.5" fill="var(--f-y)"/><text x="0" y="15.5" font-size="8" fill="#ffffff" text-anchor="middle" font-weight="700">+4</text></g><text x="292" y="113" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ワイルドドロー4</text><path d="M252 132L272 132" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M265.0 128.2L272 132L265.0 135.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(288 136) scale(0.62)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(308 134) scale(0.55)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="#8d95a3" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700"></text></g><g transform="translate(317 134) scale(0.55)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="#8d95a3" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700"></text></g><g transform="translate(326 134) scale(0.55)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="#8d95a3" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700"></text></g><g transform="translate(335 134) scale(0.55)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="#8d95a3" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700"></text></g><rect x="4" y="188" width="352" height="82" rx="10" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="1.5"/><text x="180" y="207" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">+2 は重ねて次の人へ回せる（卓の設定しだい）</text><g transform="translate(84 232) scale(0.75)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-y)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="14" fill="#ffffff" text-anchor="middle" font-weight="700">+2</text></g><text x="106" y="237" font-size="14" fill="var(--f-ink)" text-anchor="middle">＋</text><g transform="translate(128 232) scale(0.75)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-r)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="14" fill="#ffffff" text-anchor="middle" font-weight="700">+2</text></g><path d="M148 232L178 232" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M171.0 228.2L178 232L171.0 235.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(200 236) scale(0.62)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><text x="222" y="229" font-size="11.5" fill="var(--f-r)" text-anchor="start" font-weight="700">4枚まとめて</text><text x="222" y="244" font-size="11.5" fill="var(--f-r)" text-anchor="start" font-weight="700">引くことになる</text></svg></figure>
<!-- /図 -->

| カード | はたらき |
|---|---|
| 数字（0〜9） | 同じ色・同じ数字の上に出せる |
| スキップ | 次の人の番を飛ばす |
| リバース | 場の向きを逆にする（2人のときはスキップと同じ） |
| ドロー2 | 次の人が2枚引く（重ねられる＝下記） |
| ワイルド | 好きな色に変える（いつでも出せる） |
| ワイルドドロー4 | 好きな色に変えて、次の人が4枚引く（いつでも出せる・チャレンジの対象） |

## ドロー2／ドロー4 の重ね（スタック）

ドロー2・ドロー4 を出されたとき、自分も同じ系統のカードを持っていれば **重ねて次の人へ回せます**（累積して、受けた人がまとめて引きます）。重ねられなければ、累積した枚数をまとめて引いて、その番は飛ばされます。

- ドロー2 には **ドロー4 を重ねられます**（既定）。
- ドロー4 に **ドロー2 を重ねられるか** は設定しだい（既定では重ねられません）。

!!! note "重ねのルールは卓の設定しだい"
    ドロー2/4 の重ねそのものを無効にしているサーバーもあります。重ねられるかどうかは、手札画面でボタンが押せるかで分かります。

## ドロー4のチャレンジ

ワイルドドロー4 は、本来 **「場の色のカードを持っていないとき」** にしか出せません。出された人は、相手がズルをしたと思ったら **チャレンジ** できます。

- **チャレンジ成功**（相手が場の色を持っていた）… 出した本人が4枚引きます。
- **チャレンジ失敗**（相手は場の色を持っていなかった）… チャレンジした人が **さらに2枚足して** 引きます。
- チャレンジしないときは、そのまま4枚引きます。

## UNO! 宣言と指摘

<!-- 図:uno_call -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-9 0) scale(1)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-r)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">3</text></g><g transform="translate(12 0) scale(1)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-b)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">7</text></g></svg><b>残り2枚</b><span>自分の番が来たら</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><circle cx="0" cy="0" r="20" fill="#e8b22e" stroke="#3a3f4a" stroke-width="2"/><text x="0" y="5" font-size="13" fill="#3a3f4a" text-anchor="middle" font-weight="700">UNO!</text></svg><b>ベルを押す</b><span>出す前に宣言</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><rect x="-14" y="-20" width="28" height="40" rx="4" fill="var(--f-b)" stroke="#ffffff" stroke-width="2"/><text x="0" y="5.5" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">7</text></g></svg><b>1枚出す</b><span>残り1枚になる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><circle cx="0" cy="0" r="16" fill="var(--f-g)"/><path d="M-3.6 0L-1 3L4 -3" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>セーフ</b><span>忘れて指摘されると2枚引く</span></li></ol>
<!-- /図 -->

- **UNO! 宣言** … 手札が **2枚のとき**、カードを出して残り1枚になる前に **UNO! を押して** おきます（画面のベル、またはホットバーのベル）。準備しておくと、次に出したとき宣言済みになります。
- **指摘** … 誰かが **UNO! を言わずに残り1枚** になったら、受付時間内（既定3秒）に **指摘** を押すと、その人がペナルティで引きます（既定2枚）。
- UNO! 宣言のルール自体を無効にしているサーバーもあります。

## 制限時間

ターンには制限時間があります（既定30秒。色選び・チャレンジ選択・引いたカードを出すかは別途10秒など）。残りわずかになると効果音で知らせます。時間切れになると、**1枚引いてパス**（累積中なら累積分を引く）、色選びは **手札に一番多い色**、チャレンジ選択は **受ける** が自動で選ばれます。

## CPU（1人でも遊べる）

参加人数が足りないときは **CPU** が入ります。人間が1人のときでもCPUが相手になるので、1人で練習できます。CPUの人数と強さ（**かんたん／ふつう／むずかしい**）は卓ごとに運営が設定します。

## 参加方法

1. 卓の **参加看板** をクリック、または `/uno join [卓名]`（卓が1つなら卓名は省略できます）。
2. 席に座って待ちます。持ち物はロビーに入った時点で安全に預かられます。
3. **開始看板** のクリック、または `/uno start [卓名]`（全員可）で開始。全員ぶんのカウントダウンのあと試合が始まります。

離脱は **離脱看板** か `/uno leave` です。試合中に離脱すると脱落扱いになります。試合が進行中のときに参加した場合は、次の試合から入れます。

## ソロ（CPU練習）

1人で練習したいときは、ミニゲームメニューの **ソロ** のページからこのゲームを押すか、`/uno solo` を実行します。ソロ用の画面が開くので、CPU の **強さ**（かんたん／ふつう／むずかしい）と **人数** を選ぶと、空いている卓であなた1人の試合が始まります。

- ロビーにいる **ほかの人は出場しません**（あなたと CPU だけの試合です）。
- 試合中（ほかの人の試合を含む）は始められません。終わってからもう一度お試しください。

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/uno help` | コマンドの一覧を表示する（全員可） |
| `/uno join [卓名]` | 卓に参加する（参加看板と同等。卓が1つなら卓名は省略可・全員可） |
| `/uno leave` | 卓から離脱する（離脱看板と同等。試合中は脱落扱い・全員可） |
| `/uno start [卓名]` | 試合を開始する（開始看板と同等・全員可） |
| `/uno solo` | ソロ（CPU練習）の画面を開く（ミニゲームメニューのソロボタンと同じ・全員可） |
| `/uno hand` | 手札の画面を開く |
| `/uno status [卓名]` | 設定・状況を確認する（全員可・読み取り専用） |

## よくある質問

??? question "出せるカードがどれか分かりません。"
    手札画面で **光っているカード** が今出せるカードです。出せないカードは名前の先頭に「×」が付きます。自分の番でないときは、どのカードも出せません。

??? question "UNO! を押すタイミングは？"
    手札が **2枚のとき**、カードを出して残り1枚になる前に押します。準備しておけば、次に出したときに宣言済みになります。言い忘れると、ほかの人に指摘されて引かされます。

??? question "ワイルドドロー4を出したのにチャレンジされました。"
    ワイルドドロー4 は、本来 **場の色のカードを持っていないとき** にしか出せないルールです。場の色を持っていたのに出すと、チャレンジが成功して自分が4枚引きます。

??? question "自分の持ち物はどうなりますか？"
    卓に入った時点で安全に預かられ、離脱すると元どおり戻ります。試合中の手持ちは、手札を見る本・UNO!・指摘の3つだけです。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
