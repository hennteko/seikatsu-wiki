<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# スライムサッカー ― 遊び方 { .page-player #soccer-player }

!!! success "このゲームでできること"
    - スライムのボールを蹴って、ゴールを決める
    - 溜めシュート・ドリブル・スライディングを使う
    - ノーマルとカオスの2モードで遊ぶ

!!! tip "ここが魅力"
    - ボールがはねるので、予想外のゴールが生まれる
    - カオスモードは、何が起きるか分からない大騒ぎ

スライムのボールを蹴り合い、赤チーム・青チームで相手ゴールへの得点を競うチーム対戦です。蹴る・溜めてシュート・ドリブル・スライディングを使ってゴールを狙いましょう。

<!-- 図:soccer_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.8)"><circle cx="0" cy="0" r="9" fill="#7ccb5c" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-4" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/></g></svg><b>ボールが出る</b><span>真ん中から始まる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-14 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(12 10) scale(1.1)"><circle cx="0" cy="0" r="9" fill="#7ccb5c" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-4" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/></g></svg><b>けって運ぶ</b><span>左クリックでける</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-18 10) scale(1.1)"><circle cx="0" cy="0" r="9" fill="#7ccb5c" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-4" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/></g><path d="M-6 8Q8 -10 20 -2" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"/><path d="M20 -16H30V16H20" fill="none" stroke="var(--f-ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>ゴール</b><span>相手のゴールへ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>多いほうの勝ち</b><span>5分間の得点で決まる</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | チーム対戦（赤チーム vs 青チーム） |
    | 勝利条件 | 試合時間（既定5分）内に多く得点したチーム |
    | 同点のとき | サドンデス（次の1点で決着・既定で有効） |
    | モード | ノーマル／カオス（ランダムイベント・アイテムあり） |
    | 操作 | 左クリックで蹴る／長押しで溜めシュート／体当たりでドリブル／アイテムでスライディング |
    | 参加方法 | ロビーの参加看板、または `/soccer join` |
    | 開始 | 開始看板、または `/soccer start <normal\|chaos>` |

## どんなゲーム？

試合が始まると、フィールド中央の **センター** に **スライムのボール** が現れます。赤・青のチームに分かれ、ボールを蹴って相手のゴールへ入れると **得点** です。

- **試合時間** … 既定5分。時間内に多く得点したチームが勝ちます。
- **キックオフ** … 得点後や開始時は、少しの間（既定3秒）ボールに触れられない時間があります。
- **同点のとき** … サドンデス（次の1点を入れたチームの勝ち）。それでも決まらなければ引き分けです。

## ボールの操作

<!-- 図:soccer_図1 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-12 2) scale(0.9)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(14 10) scale(1)"><circle cx="0" cy="0" r="9" fill="#7ccb5c" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-4" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/></g><path d="M2 10H4" fill="none" stroke="#3a3f4a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>ける</b><span>左クリック</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 10) scale(1)"><circle cx="0" cy="0" r="9" fill="#7ccb5c" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-4" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/></g><path d="M-4 8L24 -12" fill="none" stroke="var(--f-r)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 -12H24V-3" fill="none" stroke="var(--f-r)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>溜めシュート</b><span>左クリック長押し→離す</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 10) scale(1)"><circle cx="0" cy="0" r="9" fill="#7ccb5c" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-4" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/></g><path d="M-6 4Q8 -22 24 8" fill="none" stroke="var(--f-b)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"/></svg><b>浮かせる</b><span>上を向いてける</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-8 2) scale(0.9)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(10 10) scale(1)"><circle cx="0" cy="0" r="9" fill="#7ccb5c" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-4" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-3" width="2.5" height="3.5" rx="0" fill="#3a3f4a"/></g><path d="M22 10H30" fill="none" stroke="var(--f-sub)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>ドリブル</b><span>体を当てて運ぶ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="rotate(-70)"><g transform="translate(0 0) scale(0.9)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></g><path d="M-28 18H24" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>スライディング</b><span>アイテムを右クリック</span></li></ul>
<!-- /図 -->

| 操作 | やり方 |
|---|---|
| **キック** | ボールを左クリック（タップ）で蹴ります。少し離れていても、ボールの方を向いて左クリックすれば蹴れます（既定3ブロックまで）。 |
| **溜めシュート** | 左クリックを長押しして離すと、溜めた分だけ強いシュートになります（最大で既定2.2倍）。 |
| **浮かせる** | 上を向いて蹴るほどボールが浮きます。山なりのパスやループシュートに。 |
| **ドリブル** | ボールに体を当てると、進む方向へ押し出せます。走りながら運べます。 |
| **スライディング** | 配られたアイテムを右クリック（統合版はタップ／長押し）で滑り込み、相手を吹き飛ばせます（クールタイム既定5秒）。 |

!!! tip "ボールは自動でセンターへ戻ります"
    誰も触らないまま時間がたったり（既定30秒）、壁にはまったまま動かなくなると、ボールはセンターに戻ります。最後に触れたチームの色のパーティクルが出るので、どちらが触ったかの目印になります。

## ノーマルとカオス

| モード | 内容 |
|---|---|
| **ノーマル**（normal） | 余計な仕掛けのない、純粋なサッカー。基本の操作だけで勝負します。 |
| **カオス**（chaos） | 試合中に **ランダムイベント** が起き、**フィールドアイテム** も出現する、にぎやかなモードです。 |

### カオスのイベント（一例）

一定時間ごとにルーレットでイベントが起こります。

- **マルチボール** … ボールが増える（どれが入っても1点）。
- **ボム** … ボールが光り、時間がたつと爆発して周りを吹き飛ばす（地形は壊れません）。
- **ジャイアント／ミニ** … ボールが大きく／小さくなる。
- **低重力** … ボールも人もふわふわに。
- **ゴールデンゴール** … この間のゴールは高得点（既定2点）。
- **スーパーキック** … 全員のキック力が上がる。
- **アイス** … 全員とボールが滑りやすくなる。
- **フリー／ワープ／マグネット** … ボールが人から逃げる／ワープする／近くの人に吸い寄せられる。
- **リバースゴール** … 自陣ゴールに入れると自分のチームの得点に。
- **スロー** … ボールがゆっくりになる。

### カオスのフィールドアイテム（一例）

フィールドに湧くアイテムを拾うと使えます。

- **スピード／ジャンプ** … しばらく移動・ジャンプ力アップ。
- **パワーキック** … 次の1回のキックが強くなる。
- **ガスト** … 自分の周りの相手を吹き飛ばす。
- **フリーズ** … 相手チーム全員が少しの間動けなくなる。
- **プル** … 一番近いボールを自分の足元へ。
- **インビジブル** … 少しの間、透明になる。

## チーム分け

ロビーで待機中に **チーム看板**、または `/soccer team <red|blue>` で入りたいチームを選べます。選ばなかった人は、試合開始時に人数が均等になるよう自動で振り分けられます。

## 参加方法

1. ロビーの **参加看板** をクリック、または `/soccer join`。
2. **チーム看板** または `/soccer team red|blue` で赤／青を選ぶ（任意）。
3. **開始看板**、または `/soccer start <normal|chaos>` で開始（最低人数は既定2人）。

離脱は **離脱看板** か `/soccer leave` です。

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/soccer help` | コマンドの一覧を表示する（全員可） |
| `/soccer join` | ロビーに参加する（参加看板と同等） |
| `/soccer leave` | ロビーから離脱する（離脱看板と同等） |
| `/soccer start <normal\|chaos>` | ゲームを開始する（開始看板と同等） |
| `/soccer team <red\|blue>` | チームを選ぶ（ロビー待機中） |
| `/soccer status` | 現在の設定・状況を確認する（全員可・読み取り専用） |

## よくある質問

??? question "ボールを蹴るには直接当たらないとダメですか？"
    いいえ。ボールの方を向いて左クリックすれば、少し離れていても（既定3ブロックまで）蹴れます。長押しで溜めると強いシュートになります。

??? question "溜めシュートはどれくらい強くなりますか？"
    最大まで溜めると、既定でキック力が約2.2倍になります。溜めすぎは隙にもなるので、状況を見て使いましょう。

??? question "カオスの『リバースゴール』って？"
    カオス中に起こるイベントの1つで、**自陣のゴールに入れると自分のチームの得点** になる、という逆転ルールです。普段とは逆を狙うことになります。

??? question "同点で時間切れになったら？"
    サドンデス（次の1点で決着）に入ります。サドンデスの時間も過ぎたら引き分けです（設定で変わります）。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
