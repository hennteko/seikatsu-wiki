<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# ペアくずし ― 遊び方 { .page-player #paircrush-player }

!!! success "このゲームでできること"
    - 同じ柄の牌を2枚ずつ選んで消していく
    - 1日1回の「今日の一局」に挑戦する
    - 2〜4人で早解き対戦をする

!!! tip "ここが魅力"
    - ヒント・戻す・シャッフルがあるので、行きづまっても大丈夫
    - 「今日の一局」は全員同じ配置。みんなと速さを比べられる

壁に積まれた牌ブロックから **同じ柄の2枚** を選んで消していきます。全部消せばクリアです。

<!-- 図:paircrush_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-11" y="-15" width="22" height="30" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.4"/><text x="0" y="5" font-size="13" fill="var(--f-r)" text-anchor="middle" font-weight="700">花</text></g><g transform="translate(16 2) scale(1)"><rect x="-11" y="-15" width="22" height="30" rx="3" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.4"/><text x="0" y="5" font-size="13" fill="var(--f-r)" text-anchor="middle" font-weight="700">花</text></g></svg><b>同じ柄を探す</b><span>2枚1組</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-6 -12L-6 8L-1 4L3 12L7 10L3 2L10 1Z" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>2枚選ぶ</b><span>クリックか選択の杖</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><g transform="translate(0 0) scale(1)"><path d="M0 -14L4 -5L14 -4L6 3L9 13L0 8L-9 13L-6 3L-14 -4L-4 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg><b>消える</b><span>奥の牌が取れるように</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>全部消す</b><span>クリアまでの速さを競う</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | モード | ソロ（タイム）／今日の一局（1日1回・全員同じ配置）／対戦（2〜4人・早解き） |
    | 盤の形 | 小さな山（72枚）／お城（108枚）／大きな山（144枚） |
    | 操作 | 牌を直接クリック、または「選択の杖」で見ている牌を選ぶ |
    | 救済 | ヒント・戻す・シャッフル（ソロはタイム加算、対戦は一時的に選べなくなる） |
    | 参加方法 | 参加看板、ミニゲームメニュー、または `/paircrush join`（`/paircrush join`） |

## 取れる牌のルール

<!-- 図:paircrush_図1 -->
<figure class="fig"><svg viewBox="0 0 360 126" role="img" aria-label="取れる牌・取れない牌"><rect x="36" y="20" width="34" height="42" rx="4" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.5"/><text x="53" y="47" font-size="17" fill="var(--f-r)" text-anchor="middle" font-weight="700">花</text><rect x="72" y="20" width="34" height="42" rx="4" fill="#b9c0ca" stroke="#3a3f4a" stroke-width="1.5"/><text x="89" y="47" font-size="17" fill="#6b7482" text-anchor="middle" font-weight="700">月</text><rect x="108" y="20" width="34" height="42" rx="4" fill="#b9c0ca" stroke="#3a3f4a" stroke-width="1.5"/><text x="125" y="47" font-size="17" fill="#6b7482" text-anchor="middle" font-weight="700">鳥</text><rect x="144" y="20" width="34" height="42" rx="4" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.5"/><text x="161" y="47" font-size="17" fill="var(--f-r)" text-anchor="middle" font-weight="700">花</text><circle cx="53" cy="78" r="10" fill="var(--f-g)"/><path d="M49.4 78L52 81L57 75" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="89" cy="78" r="10" fill="var(--f-r)"/><path d="M86 75L92 81M92 75L86 81" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="125" cy="78" r="10" fill="var(--f-r)"/><path d="M122 75L128 81M128 75L122 81" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="161" cy="78" r="10" fill="var(--f-g)"/><path d="M157.4 78L160 81L165 75" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="107" y="110" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">左か右があいている牌だけ取れる</text><g transform="translate(0 0) scale(1)"></g><rect x="250" y="16" width="34" height="42" rx="4" fill="#b9c0ca" stroke="#3a3f4a" stroke-width="1.5"/><rect x="264" y="28" width="34" height="42" rx="4" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.5"/><text x="281" y="55" font-size="17" fill="var(--f-r)" text-anchor="middle" font-weight="700">雪</text><text x="272" y="92" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">奥の牌は</text><text x="272" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">手前を取ってから</text></svg><figcaption>手前に別の牌が重なっているときも、取れません</figcaption></figure>
<!-- /図 -->

選べるのは **取れる牌** だけです。取れる牌は、次の2つを両方満たす牌です。

1. **すぐ手前の段**（同じ左右・上下の位置）に牌がない
2. 同じ段・同じ高さで、**左隣か右隣のどちらか** に牌がない

同じ柄の取れる牌を2枚選ぶと消えます。盤は手前に向かって段が出っ張っているので、手前の段から崩していくのが基本です。

!!! tip "どれとでもペアになる牌"
    「季節の組」「花の組」は、**同じ組の中ならどの牌とでもペア** になります（柄が違っても消せます）。

## ホットバー

| 枠 | アイテム | 使い方 |
|---|---|---|
| 1 | 選択の杖（棒） | 見ている牌を選ぶ（右クリック・左クリックどちらでも。遠くの牌も選べる） |
| 5 | ヒント | 取れるペアを1組光らせる |
| 6 | 戻す | 最後に消したペアを元に戻す |
| 7 | シャッフル | 残っている牌の配置を混ぜ直す |
| 8 | あきらめる | このゲームを終えてロビーへ戻る（記録なし） |
| 9 | 退出（赤いベッド） | ペアくずしから抜けて初期地点へ戻る |

- 牌は **直接クリック** しても選べます。選んでいる牌はふちが光ります。もう一度クリックすると選択を解除します。
- 「取れるペアがなくなった」ときは画面に **手詰まり！** と出ます。シャッフルか戻すを使ってください。

## 救済とペナルティ（既定）

<!-- 図:paircrush_図2 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(0.9)"><path d="M0 -14L4 -5L14 -4L6 3L9 13L0 8L-9 13L-6 3L-14 -4L-4 -5Z" fill="var(--f-c)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>ヒント</b><span>取れるペアが光る（+15秒）</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M14 8A14 14 0 1 0 8 14M16 -2L14 9L4 5" fill="none" stroke="var(--f-b)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>戻す</b><span>最後のペアを元に（+10秒）</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M-18 -8H-6L8 10H18M-18 10H-6L8 -8H18M12 -14L19 -8L12 -2M12 4L19 10L12 16" fill="none" stroke="var(--f-g)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>シャッフル</b><span>並びを混ぜ直す（+30秒）</span></li></ul>
<!-- /図 -->

| 救済 | ソロ・今日の一局 | 対戦 |
|---|---|---|
| ヒント | タイム +15秒 | 15秒間 選べない |
| 戻す | タイム +10秒 | 10秒間 選べない |
| シャッフル | タイム +30秒 | 30秒間 選べない |

シャッフルできなかったときはペナルティはありません。

## ソロ

開始看板（ソロ）を押すか、ミニゲームメニューのソロのボタンを押すと、**盤の形を選ぶ画面** が開きます。選ぶと空いている盤に牌が並び、タイム計測が始まります。全部消すとクリアで、タイム（ペナルティ込み）が記録されます。盤の形ごとに自己ベストとランキングがあります。

## 今日の一局

**1日1回**、全員が **同じ配置** に挑戦して、タイムを競います。盤の形は日替わりです（既定：小さな山 → お城 → 大きな山の順）。

- 記録が残るのは **その日の最初の1回だけ**。2回目以降は練習（記録なし）になります。
- `/paircrush daily` で今日の盤の形・自分の結果・ランキングを確認できます。
- 日付が変わると、前の日の1位がサーバー全体に告知されます。

## 対戦（2〜4人）

1. 誰かが **対戦の開始看板**（盤の形ごと）を押すと、受付が始まります（既定30秒。満員になると残り10秒）。
2. 受付中に同じ看板を押した人が参加します。
3. 受付が終わると、全員に **同じ配置** が配られ、それぞれの盤で一斉に解き始めます。
4. **最初に全部消した人が優勝** です。ほかの人も続けて解けば、クリアした順に順位が付きます。

| 終わり方 | 優勝 |
|---|---|
| 全員がクリア・脱落した | 最初にクリアした人 |
| 制限時間（既定20分） | クリアした人がいればその人。いなければ残りの枚数が一番少ない人 |
| 誰もクリアしないまま1人以外が脱落 | 最後の1人 |

「あきらめる」「退出」・切断は **脱落** です。空いている盤より参加者が多いときは、あふれた人は次の対戦から参加できます。

## ランキング

- `/paircrush ranking` で共通のランキング画面（歴代／今月）が開きます。対戦の勝利数と、盤の形ごとのソロのベストタイムが載ります。
- ロビーのランキング看板や `/paircrush top <種類>`（盤の形・`daily`・`wins`）で、チャットに上位10人を表示できます。

## 統合版（Bedrock）で遊ぶとき

- 牌のタップ、または選択の杖を持って **空中タップ** で見ている牌を選べます。救済アイテムも空中タップで使えます。
- 確認画面・盤の形を選ぶ画面のボタンは、名前（1行目）だけで意味が分かるようにしています。

## コマンド

| コマンド | 説明 |
|---|---|
| `/paircrush help` | コマンドの一覧を表示する（全員可） |
| `/paircrush join` | ロビーに参加（参加看板と同じ） |
| `/paircrush solo` | ソロを始める（盤の形を選ぶ画面） |
| `/paircrush start <solo\|daily\|versus-<盤の形>>` | 開始看板と同じ |
| `/paircrush leave` | 抜ける |
| `/paircrush daily` | 今日の一局の情報 |
| `/paircrush stats` | 自分の記録 |
| `/paircrush ranking` | ランキング画面 |
| `/paircrush top <種類>` | ランキングをチャットに表示 |
| `/paircrush status` | 設定状況 |

`/paircrush` は `/paircrush` の短縮です。

---

[🛠️ OP・運営向けページへ →](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
