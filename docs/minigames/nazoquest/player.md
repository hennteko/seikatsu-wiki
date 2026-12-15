<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# 謎解き館 ― 遊び方 { .page-player #nazoquest-player }

!!! success "このゲームでできること"
    - 館を調べて手がかりを集める
    - 謎を解き、合言葉を入力して扉を開ける
    - 途中でやめて、続きから遊ぶ

!!! tip "ここが魅力"
    - いつでも1人でも、自分のペースでじっくり楽しめる
    - 扉が開いた瞬間の「分かった！」が気持ちいい

いつでも遊びに行ける **常設の謎解きアトラクション** です。館に入り、章を選んで入場したら、部屋を調べて手がかりを集め、**答えの合言葉を入力して扉を開き、脱出** を目指します。対戦ではなく、ソロ中心（1〜2人）でじっくり楽しむ探索型。中断しても **続きから** 遊べ、クリアタイムが記録されます。

<!-- 図:nazoquest_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><rect x="-11" y="-18" width="22" height="36" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><rect x="-7" y="-14" width="14" height="12" rx="1" fill="#c99a63"/><circle cx="6" cy="4" r="2" fill="#e8b22e"/></g></svg><b>章を選ぶ</b><span>看板を押して入る</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M-16 0Q0 -15 16 0Q0 15 -16 0Z" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="0" r="6" fill="var(--f-b)"/><circle cx="0" cy="0" r="2.6" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-13" y="-16" width="26" height="32" rx="2" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9" y="-16" width="2.5" height="32" rx="0" fill="#3a3f4a" opacity=".35"/><rect x="-3" y="-9" width="12" height="3" rx="1" fill="#ffffff"/><rect x="-3" y="-3" width="9" height="3" rx="1" fill="#ffffff"/></g></svg><b>調べる</b><span>あやしい物をクリック</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><rect x="-29.0" y="-12" width="58" height="21" rx="6" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5"/><path d="M-4 8L-7 16L4 9" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-5" y="6" width="10" height="3" rx="0" fill="var(--f-bg)"/><text x="0" y="3" font-size="11" fill="var(--f-ink)" text-anchor="middle" font-weight="700">合言葉は？</text></g></svg><b>答えを入力</b><span>手がかりから考える</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-8 0) scale(1.1)"><rect x="-11" y="-18" width="22" height="36" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><rect x="-7" y="-14" width="14" height="12" rx="1" fill="#c99a63"/><circle cx="6" cy="4" r="2" fill="#e8b22e"/></g><g transform="translate(18 0) scale(0.9)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-g)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>扉が開く</b><span>外へ出たらクリア</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | 常設・周遊型の謎解き（探索・脱出） |
    | 人数 | ソロ中心（1〜2人） |
    | ゴール | 手がかりを集め、答えを入力して扉を開き、外へ出る |
    | 入館方法 | 館の参加看板、または `/nazo join` |
    | 章の開始 | 章の看板、または `/nazo start [章ID]` |
    | 中断 | ホットバー9番の「中断」アイテム（進み具合を保存して館へ戻る） |

## はじめかた（入館 → 章を選ぶ）

1. **入館する** … 謎解き館の **参加看板** をクリック、または `/nazo join`。元の持ち物は安全に預かられ、館を出るときに戻ります。
2. **章を選ぶ** … 館内の **章の看板** をクリック（または `/nazo start [章ID]`）すると、その章の専用エリアへ入場します。
3. **続きがあるとき** … 前回の途中から保存された進み具合があると、**「続きから／最初から」を選ぶ画面** が開きます。好きな方を選んで始めます。

!!! note "入場できないとき"
    章によっては、先に別の章をクリアしておく必要があります（その場合はメッセージで案内されます）。無効になっている章や「今は遊べない」章は選べません。

## 謎の解き方

<!-- 図:nazoquest_図1 -->
<figure class="fig"><svg viewBox="0 0 360 104" role="img" aria-label="謎の解き方"><g transform="translate(42 36) scale(1)"><rect x="-13" y="-16" width="26" height="32" rx="2" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9" y="-16" width="2.5" height="32" rx="0" fill="#3a3f4a" opacity=".35"/><rect x="-3" y="-9" width="12" height="3" rx="1" fill="#ffffff"/><rect x="-3" y="-3" width="9" height="3" rx="1" fill="#ffffff"/></g><text x="42" y="74" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">本棚を調べる</text><g transform="translate(134 36) scale(1)"><g transform="translate(-11 2) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-c)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(11 2) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-y)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g></g><text x="134" y="74" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">欠片を集める</text><g transform="translate(226 36) scale(1)"><rect x="-14.0" y="-12" width="28" height="21" rx="6" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5"/><path d="M-4 8L-7 16L4 9" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-5" y="6" width="10" height="3" rx="0" fill="var(--f-bg)"/><text x="0" y="3" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">？</text></g><text x="226" y="74" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">合言葉を入力</text><g transform="translate(318 36) scale(1)"><rect x="-11" y="-18" width="22" height="36" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><rect x="-7" y="-14" width="14" height="12" rx="1" fill="#c99a63"/><circle cx="6" cy="4" r="2" fill="#e8b22e"/></g><text x="318" y="74" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">扉が開く</text><path d="M70 36L102 36" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M95.0 32.2L102 36L95.0 39.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M162 36L194 36" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M187.0 32.2L194 36L187.0 39.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M254 36L286 36" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M279.0 32.2L286 36L279.0 39.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="180" y="96" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">少しの書き方のちがいは、正解にしてくれます</text></svg><figcaption>とちゅうでやめても、続きから遊べます</figcaption></figure>
<!-- /図 -->

章に入ると、部屋をめぐって手がかりを集め、答えを導いて扉を開けていきます。基本の操作は3つです。

- **調べる（クリック）** … 本棚・樽・床の印・あやしいブロックなどを **クリック** すると、手紙が開いたり、手がかりのアイテムがもらえたりします。まずは部屋の中をくまなく調べましょう。
- **答えを入力する** … 謎の答えがわかったら、決められた場所（看板や入力パネル）で **合言葉を入力** します。Java版は入力欄つきのダイアログ、統合版はフォーム、どちらも使えないときはチャット入力（あなたにだけ見える・既定60秒以内）で受け付けます。
- **進む（扉を開ける）** … 必要な手がかり（欠片）がそろった状態で正しい答えを入力すると **扉が開き**、先の部屋や外へ進めます。

!!! tip "答えの判定はやさしめ"
    答えの入力は、ちょっとした表記ゆれは吸収して判定します。答えは合っていそうでも「まだ何かが足りない」と出たときは、**必要な手がかり（欠片）がまだ集まっていない** 合図です。足りない部屋を探してみましょう。

## 手がかりとアイテム

- 集めた手がかりは **ホットバーの3〜8枠** に「欠片」などのアイテムとして入ります（同時に持てるのは6個まで）。
- 章によっては **隠し要素** が用意されていて、見つけると知らせが出ます。
- プレイ中は **他のプレイヤーが見えなくなり**（ネタバレ防止）、自分（とパートナー）だけで探索に集中できます。

## 中断と続き

- ホットバー **9番の「中断」アイテム** を使うと、**進み具合を保存して館に戻れます**。急用のときや、あとで続きを遊びたいときに使えます。
- 次に同じ章を始めると「続きから／最初から」を選べます。**続きから** を選ぶと、保存した地点・手がかり・経過時間を引き継いで再開します。

!!! note "運営が章を止めたとき"
    運営の都合で章が停止されることがあります。その場合も進み具合は保存されているので、次は続きから遊べます。

## クリアと記録

- 必要な謎をすべて解いて扉を開け、**外（脱出口）へ出ればクリア** です。「脱出成功！」とともにクリアタイムが表示されます。
- クリアタイムは **自己ベスト** として記録され、更新すると知らせが出ます（ソロ・ふたりは別々の記録）。
- クリア後は館に戻り、別の章に挑戦できます。

## コマンド

| コマンド | 説明 |
|---|---|
| `/nazo help` | コマンドの一覧を表示する（全員可） |
| `/nazo join` | 謎解き館に入る（参加看板と同等） |
| `/nazo leave` | 館を出る（持ち物が戻ります） |
| `/nazo start [章ID]` | 章を始める（章の看板と同等。章が1つなら省略可） |
| `/nazo status` | 設定・状況を確認（読み取り専用） |

## よくある質問

??? question "1人でも遊べますか？"
    はい。謎解き館はソロ中心のアトラクションで、1人でじっくり遊べます（ふたりでの挑戦は今後の更新で広がります）。

??? question "答えを入れても扉が開きません。"
    答えが合っていても「まだ何かが足りない」と出るときは、**必要な手がかり（欠片）がまだ集まっていません**。別の部屋を調べて、足りない欠片を集めてから、もう一度答えを入力してください。

??? question "途中でやめたら最初からになりますか？"
    いいえ。ホットバー9番の「中断」で戻れば進み具合が保存され、次は「続きから」を選べます。ログアウトや切断のあとでも、保存した続きから遊べます。

??? question "持ち物はどうなりますか？"
    入館した時点で元の持ち物は安全に預かられ、館を出ると元どおり戻ります。謎解き中に使うのは、館が配るキットや手がかりのアイテムだけです。

??? question "他の人に答えやギミックが見られませんか？"
    プレイ中はパーティ以外のプレイヤーが見えなくなり、答えの入力も本人にだけ見える形で受け付けます（ネタバレ防止）。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
