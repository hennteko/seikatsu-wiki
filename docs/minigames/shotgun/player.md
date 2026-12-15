<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# ショットガンルーレット ― 遊び方 { .page-player #shotgun-player }

!!! success "このゲームでできること"
    - 実弾か空砲か分からない銃を、自分か相手に撃つ
    - アイテムで弾や順番をあやつる
    - 1人で AI のディーラーと勝負する

!!! tip "ここが魅力"
    - 残りの弾数から確率を読む、静かな心理戦
    - 引き金を引く一瞬に、全員が息をのむ

実弾と空砲を混ぜて装填した1丁のショットガンを順番に回す、ターン制の心理戦です。自分か他人を撃ち、アイテムで情報と順番を操作しながら最後の1人を目指します。

<!-- 図:shotgun_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-21 2) scale(1)"><rect x="-5" y="-13" width="10" height="19" rx="3" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.2"/><rect x="-5" y="6" width="10" height="7" rx="1" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/></g><g transform="translate(0 2) scale(1)"><rect x="-5" y="-13" width="10" height="19" rx="3" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1.2"/><rect x="-5" y="6" width="10" height="7" rx="1" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/></g><g transform="translate(21 2) scale(1)"><rect x="-5" y="-13" width="10" height="19" rx="3" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.2"/><rect x="-5" y="6" width="10" height="7" rx="1" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/></g></svg><b>弾を入れる</b><span>実弾と空砲の数だけ公開</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-13" y="-6" width="24" height="7" rx="1.5" fill="#3a3f4a"/><rect x="-13" y="0" width="8" height="11" rx="1.5" fill="#a9743f"/></g><g transform="translate(16 2) scale(1)"><text x="0" y="9.1" font-size="26" fill="var(--f-ink)" text-anchor="middle" font-weight="700">?</text></g></svg><b>だれを撃つ？</b><span>相手か、自分か</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M-4 -14H4V-6Q12 -1 12 6Q12 15 0 15Q-12 15 -12 6Q-12 -1 -4 -6Z" fill="#e9eef4" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-11 4H11Q12 14 0 14Q-12 14 -11 4Z" fill="var(--f-g)"/><rect x="-5" y="-18" width="10" height="4" rx="1" fill="#a9743f"/></g><g transform="translate(16 2) scale(1)"><circle cx="0" cy="0" r="15" fill="none" stroke="var(--f-ink)" stroke-width="2.5"/><path d="M0 -20V-7M0 7V20M-20 0H-7M7 0H20" fill="none" stroke="var(--f-ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>アイテムを使う</b><span>次の弾を見る・入れかえる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M0 7L-7 0Q-9 -6 -4 -7Q-1 -7 0 -4Q1 -7 4 -7Q9 -6 7 0Z" fill="var(--f-r)" stroke="var(--f-r)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>最後の1人</b><span>残機0で脱落</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 人数 | 2〜4人（サーバー設定により変更されることがあります） |
    | 勝利条件 | 最後の1人になる（モードにより異なる） |
    | 残機 | 仮想値（実HPは使わない）。既定3・0で脱落 |
    | 手番タイマー | 既定30秒。時間切れ＝自分を撃つ |
    | 参加方法 | ロビーの参加看板（`[Shotgun]` / `参加`）をクリック、または `/sg join` |

## どんなゲーム？

円卓に着席し、順番に手番を回します。装填時には「実弾◯発・空砲◯発」だけが全員に公開され、**弾の順序は誰にも分かりません**。手番では自分か他人を撃ちます。空砲で自分を撃てば **手番が続き**、実弾を受けると残機が減ります。残機が0になると脱落し、最後の1人が勝ちです。

弾を撃ち切ると再装填され、アイテムが再配布されます（残機は引き継ぎ）。

## 操作方法

<!-- 図:shotgun_図1 -->
<figure class="fig"><svg viewBox="0 0 360 160" role="img" aria-label="撃った結果で変わること"><text x="110" y="18" font-size="12.5" fill="var(--f-r)" text-anchor="middle" font-weight="700">実弾だった</text><text x="270" y="18" font-size="12.5" fill="var(--f-b)" text-anchor="middle" font-weight="700">空砲だった</text><text x="26" y="62" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">相手を</text><text x="26" y="78" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">撃つ</text><text x="26" y="122" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">自分を</text><text x="26" y="138" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">撃つ</text><rect x="56" y="36" width="146" height="54" rx="8" fill="var(--f-pan)" stroke="var(--f-r)" stroke-width="2"/><text x="129" y="60" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">相手の残機 −1</text><text x="129" y="78" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">次の人の番</text><rect x="208" y="36" width="146" height="54" rx="8" fill="var(--f-pan)" stroke="var(--f-line)" stroke-width="2"/><text x="281" y="60" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">何も起きない</text><text x="281" y="78" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">次の人の番</text><rect x="56" y="98" width="146" height="54" rx="8" fill="var(--f-pan)" stroke="var(--f-r)" stroke-width="2"/><text x="129" y="122" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">自分の残機 −1</text><text x="129" y="140" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">次の人の番</text><rect x="208" y="98" width="146" height="54" rx="8" fill="var(--f-pan)" stroke="var(--f-g)" stroke-width="2"/><text x="281" y="122" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">もう一度 自分の番！</text><text x="281" y="140" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">アイテムも使える</text></svg><figcaption>自分を撃って空砲なら、もう一度できます</figcaption></figure>
<!-- /図 -->

着席すると銃（クロスボウ）とアイテムがホットバーに入ります。席からは降りられません。

1. **他人を撃つ** … 銃を持って **視線を相手に向けて右クリック**。
2. **自分を撃つ** … 銃を持って **スニーク＋右クリック**。空砲なら手番継続。
3. **アイテムを使う** … 対象なしのアイテムは右クリックで即発動。対象ありのアイテム（鎖・エンダーパール・盗賊の手）は **チェストGUIで相手を選択**。アイテムは **自分の手番中のみ** 使えます。

!!! warning "時間切れに注意"
    手番タイマー（既定30秒）が切れると、**自動的に自分を撃ちます**。空砲を祈るか、その前に行動しましょう。

## アイテム

<!-- 図:shotgun_図2 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-4 0) scale(1)"><circle cx="0" cy="0" r="15" fill="none" stroke="var(--f-ink)" stroke-width="2.5"/><path d="M0 -20V-7M0 7V20M-20 0H-7M7 0H20" fill="none" stroke="var(--f-ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>望遠鏡</b><span>次の弾を自分だけ見る</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M-14 -12H14L5 2V14H-5V2Z" fill="#8d95a3" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>ホッパー</b><span>次の弾を1つ捨てる（公開）</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><circle cx="0" cy="2" r="12" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4"/><path d="M0 -10Q4 -17 8 -16" fill="none" stroke="#a9743f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>金リンゴ</b><span>残機 +1</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M-20 0H-8M8 0H20" fill="none" stroke="#8d95a3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="0" r="8" fill="none" stroke="#8d95a3" stroke-width="4"/></svg><b>鎖</b><span>相手の番を1回とばす</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><path d="M0 -17L4 -7L14 -12L9 -2L18 3L8 6L10 16L0 10L-10 16L-8 6L-18 3L-9 -2L-14 -12L-4 -7Z" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>火薬</b><span>次の実弾が2倍</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M-4 -14H4V-6Q12 -1 12 6Q12 15 0 15Q-12 15 -12 6Q-12 -1 -4 -6Z" fill="#e9eef4" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-11 4H11Q12 14 0 14Q-12 14 -11 4Z" fill="var(--f-p)"/><rect x="-5" y="-18" width="10" height="4" rx="1" fill="#a9743f"/></svg><b>反転ポーション</b><span>実弾と空砲が入れかわる</span></li></ul>
<!-- /図 -->

再装填のたびに、生存者へアイテムが配られます（人数や装填回数で内容・数が変わります）。

| アイテム | 対象 | 効果 |
|---|---|---|
| 望遠鏡 | なし | 次の1発が実弾か空砲かを **自分だけ** が見る |
| ホッパー | なし | 次の1発を排出して **全員に公開**（弾切れなら再装填） |
| 金リンゴ | なし | 残機+1（上限あり）。サドンデス以降は配られない |
| 鎖 | 選択 | 相手の次の手番をスキップ（スキップ中の相手・自分・同一相手連続は不可） |
| 火薬 | なし | 次の1発が実弾ならダメージ2倍。発砲・排出で解除 |
| 反転ポーション | なし | 次の1発の実弾⇔空砲を反転（重ねがけで再反転） |
| コンパス | なし | 次弾以外のランダムな1発の位置と種類を自分だけが見る |
| 盗賊の手 | 選択×2 | 相手の所持アイテム1つを奪って **その場で自分が使う**（盗賊の手自体は盗めない） |
| エンダーパール | 選択 | 相手と席（＝手番順）を入れ替える。現在の手番はそのまま継続 |
| 盾 | なし | 自分を狙った次の1発を、手番の向き側の隣の人へ逸らす（逸らし先がいなければ自分に当たる） |
| 不死のトーテム | なし | 残機0になった瞬間に残機1で復活（1回） |
| ベル | なし | 手番の向きを反転（時計回り⇔反時計回り）。全員に通知 |
| 怪しい薬 | なし | 使うと50%で残機+1・50%で残機-1。**サドンデス以降のみ**配布（金リンゴの代わり） |
| 二連発 | なし | 次に相手を撃つとき、2発連続で撃つ（自分を撃っても発動しない・再装填でリセット） |
| ランダムショット | なし | 使った瞬間、次の弾を **ランダムな生存者（自分を含む）** に発射する |

!!! tip "アイテムは自分の手番だけ"
    アイテムは自分の手番中にのみ使えます。所持できるのはホットバーの1〜8番（銃は0番）まで。上限を超えた分は配られません。

## モード

開始時に選ぶモードで勝利条件が変わります。

- **バトルロイヤル（br）** … 全員が敵。最後の1人が勝ち。
- **ディーラー戦（dealer）** … プレイヤー対ディーラー。ディーラーは残機が多め（既定5）。
- **チーム戦（team・2v2）** … 2人1組で戦い、相手チームを全滅させたチームの勝ち。

## ソロモード（AIディーラー戦）

1人でも遊べる **AIディーラーとの1対1** です。ソロ看板（`[Shotgun]` ソロ）をクリック、または `/sg solo` でソロメニューを開き、難易度を選んで挑戦します。`/sg solo <難易度>` のように難易度を直接指定するとすぐ開始します。

- 難易度は **かんたん★ / ふつう★★ / むずかしい★★★**（サーバー設定により増減・名称変更されることがあります）。難易度が上がるほどディーラーは読みが鋭く、アイテムを強気に使ってきます。
- ルールは通常のディーラー戦と同じ。ソロでは一部のアイテム（盾・エンダーパール・ベルなど）は配られません。
- ソロメニューには **通算成績（勝敗・連勝・最高連勝）や自己ベスト** が表示されます。

!!! note "卓は通常戦と共用"
    ソロ戦は通常戦と同じ卓（席）を使うため、その卓で誰かが試合中のときは開始できません。

## 勝利条件

残機が0になると脱落（観戦）になります。**バトルロイヤルは最後の1人**、チーム戦は相手チームの全滅、ディーラー戦はディーラーを倒せば勝ちです。結果画面では順位と「誰が誰を何発撃ったか・自撃ち成功数」が表示されます。

## 観戦者の予想

脱落者・観戦者は、**次の1発が実弾か空砲かを予想**できます。`/sg bet live`（実弾）／`/sg bet blank`（空砲）、またはチャットのクリックで予想でき、正解数がチャットに表示されます。

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/shotgun help` | コマンドの一覧を表示する（全員可） |
| `/sg join` | ロビーに参加する（参加看板と同等・全員可） |
| `/sg leave` | ロビーから退出する（試合中の参加者は脱落・全員可） |
| `/sg start <br\|dealer\|team>` | ゲームを開始する（開始看板と同等・全員可） |
| `/sg solo [難易度]` | AIディーラーとの1対1（ソロメニューを開く。難易度を付けると即開始・全員可） |
| `/sg status` | 現在の設定・状況を確認する（全員可） |
| `/sg bet <live\|blank>` | 観戦者の次弾予想（実弾／空砲） |
| `/sg use` | 手に持っているアイテムを使う（右クリック/タップが届かない統合版向けの代替。自分の手番中のみ） |

!!! note "コマンドの短縮形"
    `/shotgun` は `/sg` と短縮できます。

## よくある質問

??? question "自分を撃つメリットは？"
    空砲だと分かっている（または賭ける）ときに自分を撃つと、**手番がもう一度回ってきます**。連続で行動でき、有利に進められます。

??? question "残機やHPはどうなっていますか？"
    残機は仮想値で、実際のHPバーとは別です。実弾を受けると残機が1（火薬中は2）減り、0で脱落します。金リンゴやトーテムで粘れます。

??? question "撃たれた後すぐ撃ち返せません"
    実弾で撃たれると **次の手番を1回スキップ** します（集中砲火の緩和）。

??? question "切断したらどうなりますか？"
    試合中に切断・離脱すると **即脱落・復帰不可** です。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
