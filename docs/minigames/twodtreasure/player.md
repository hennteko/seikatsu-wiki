<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# 2D宝探し ― 遊び方 { .page-player #twodtreasure-player }

!!! success "このゲームでできること"
    - 横から見た2Dの世界を掘り進む
    - 誰よりも早く宝箱を見つける
    - ソロのスコアアタックで、掘り当てた宝の価値を競う

!!! tip "ここが魅力"
    - いつものマイクラとは違う、平面の世界が新鮮
    - 地形は毎回自動で作られ、宝箱の場所は誰にも分からない

Terraria風の2D宝探しミニゲームです。Z軸が固定された横スクロール風のマップを掘り進め、地中にランダムに埋まった **宝箱を最初に開けた人** が勝ちです。

1人で遊べる **ソロ（スコアアタック）** もあります。制限時間内に掘り当てた宝の価値の合計で競います（[スコアアタック](#スコアアタックソロ) を参照）。

<!-- 図:twodtreasure_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M-16 0Q0 -15 16 0Q0 15 -16 0Z" fill="#ffffff" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="0" r="6" fill="var(--f-b)"/><circle cx="0" cy="0" r="2.6" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>場所を見る</b><span>始まる前に20秒だけ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><g transform="rotate(40)"><rect x="-2" y="-8" width="4" height="25" rx="1" fill="#a9743f"/><path d="M-15 -6Q0 -20 15 -6Q0 -12 -15 -6Z" fill="#cfd6df" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg><b>掘る</b><span>鉄のツルハシで</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.3)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>開ける</b><span>右クリックで開ける</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>最初の人の勝ち</b><span>宝箱は1つだけ</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 人数 | 通常戦：最低2人（既定値）から／スコアアタック：1人 |
    | ゲームモード | マップ確認中はスペクテイター、ゲーム中はサバイバル |
    | 勝利条件 | 宝箱を最初に右クリックで開ける |
    | 配布アイテム | 鉄のツルハシ（ゲーム開始時に1本） |
    | 終了後 | 20秒後にロビーへ戻る（参加状態は維持） |

## どんなゲーム？

<!-- 図:twodtreasure_図1 -->
<figure class="fig"><svg viewBox="0 0 360 172" role="img" aria-label="横から見た平面の世界"><rect x="20" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="40" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="60" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="100" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="120" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="140" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="160" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="180" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="200" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="220" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="240" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="260" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="280" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="300" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="320" y="40" width="19.5" height="19.5" rx="0" fill="#74a857" stroke="#3a3f4a" stroke-width="0.5"/><rect x="20" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="40" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="60" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="100" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="120" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="140" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="160" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="180" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="200" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="220" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="240" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="260" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="280" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="300" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="320" y="60" width="19.5" height="19.5" rx="0" fill="#9a6b43" stroke="#3a3f4a" stroke-width="0.5"/><rect x="20" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="40" y="80" width="19.5" height="19.5" rx="0" fill="#6fb7c9" stroke="#3a3f4a" stroke-width="0.5"/><rect x="60" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="140" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="160" y="80" width="19.5" height="19.5" rx="0" fill="#6fb7c9" stroke="#3a3f4a" stroke-width="0.5"/><rect x="180" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="200" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="220" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="240" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="260" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="280" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="300" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="320" y="80" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="20" y="100" width="19.5" height="19.5" rx="0" fill="#6fb7c9" stroke="#3a3f4a" stroke-width="0.5"/><rect x="40" y="100" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="60" y="100" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="80" y="100" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="100" y="100" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="220" y="100" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="240" y="100" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="260" y="100" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="280" y="100" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="300" y="100" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="320" y="100" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="20" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="40" y="120" width="19.5" height="19.5" rx="0" fill="#6fb7c9" stroke="#3a3f4a" stroke-width="0.5"/><rect x="60" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="80" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="100" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="120" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="140" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="160" y="120" width="19.5" height="19.5" rx="0" fill="#6fb7c9" stroke="#3a3f4a" stroke-width="0.5"/><rect x="180" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="200" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="220" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="240" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="260" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="280" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="300" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="320" y="120" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="20" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="40" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="60" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="80" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="100" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="120" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="140" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="160" y="140" width="19.5" height="19.5" rx="0" fill="#6fb7c9" stroke="#3a3f4a" stroke-width="0.5"/><rect x="180" y="140" width="19.5" height="19.5" rx="0" fill="#6fb7c9" stroke="#3a3f4a" stroke-width="0.5"/><rect x="200" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="220" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="240" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="260" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="280" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="300" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><rect x="320" y="140" width="19.5" height="19.5" rx="0" fill="#8c929c" stroke="#3a3f4a" stroke-width="0.5"/><g transform="translate(90 26) scale(0.65)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(210 112) scale(0.7)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(290 130) scale(0.75)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g><text x="120" y="26" font-size="11.5" fill="var(--f-b)" text-anchor="start" font-weight="700">ここから掘る</text></svg><figcaption>左右と上下にだけ動けます。宝箱の場所は毎回変わります</figcaption></figure>
<!-- /図 -->

マップはZ軸が1マスに固定された **2D平面** です。左右（X軸）と上下（Y軸）にだけ移動でき、エリアの外側はバリアブロックで囲まれています。

ゲームが始まるとマップが自動生成され、地中には土・石・鉱石、そしてどこか1か所に **宝箱** が埋まっています。鉄のツルハシで地形を掘り進め、宝箱にいち早くたどり着いて開けた人が勝者です。

## ゲームの流れ

1. **ロビーへ移動** — 初期リスポーン地点からロビーへ向かいます。
2. **参加する** — ロビーにある **[2DT] 参加看板** をクリックしてゲームに参加します。
3. **開始を待つ** — 最低人数（既定2人）が集まり、運営またはコマンドブロックがゲームを開始します。**[2DT] 開始看板** が設置されている場合は、プレイヤー自身が右クリックして始めることもできます。
4. **マップ確認タイム** — マップ生成後、全員がスペクテイターモードでマップ上空へ移動します。**約20秒間**、宝箱の位置を上空から探せます。
5. **ゲームスタート** — カウントダウン後、サバイバルモードでマップ上のランダムな地点にスポーンします。鉄のツルハシが配られます。
6. **掘り進める** — 地形を掘って宝箱を目指します。
7. **宝箱を開ける** — 宝箱を最初に **右クリック** で開けた人が勝利！ 勝者には報酬としてダイヤモンドが配られます。
8. **ロビーへ戻る** — 勝敗が決まると全員スペクテイターになり、約20秒後にロビーへ戻ります。**参加状態は維持される** ので、続けて次のゲームを遊べます。

## ルール

!!! tip "マップ確認タイムを活かそう"
    ゲーム開始前のマップ確認タイムは、宝箱の位置をあらかじめ把握できる重要な時間です。上空からマップ全体をよく観察しましょう。

- 掘れるのは **ゲームエリア内のブロックだけ** です。エリア外のブロックは破壊できません。
- エリアを囲む **バリアブロックは破壊できません**。
- **宝箱はツルハシで壊せません**。必ず右クリックで開けてください。
- ゲーム中はマップに牛・豚・羊・ニワトリなどの動物が定期的にスポーンします。
- ゲーム中にログアウトすると、ゲームから離脱した扱いになります。

## スコアアタック（ソロ）

**制限時間内に掘り当てた宝の価値の合計（スコア）** を競う1人用のモードです。コースは **★1** があります（運営が追加すると増えます）。

1. **ソロ看板** をクリック、または `/2dtreasure solo` → ロビーに入り、**ソロメニュー** が開きます。
2. ソロメニューの **「スコアアタック ★1」** を押すと、マップを作り直して始まります。
3. **マップ確認タイム（10秒）** — 観戦で平面を見て、宝の位置を覚えます。
4. **掘削タイム（120秒）** — 鉄のツルハシで掘り、宝ブロックを壊すと得点が入ります。**宝箱は開けても（右クリック/タップ）** 回収できます。宝はドロップしません。
5. 時間切れで終了します。**宝を全部回収すると、その場で終了して残り時間がボーナス** になります（残り1秒につき5点）。
6. 結果を表示してロビーへ戻り、数秒後にソロメニューがまた開きます。続けて挑戦できます。

### ★1 の宝

| 宝 | 見た目 | 点数 | 数 | 深さ（地表から） |
|---|---|---|---|---|
| 宝箱 | チェスト | 300 | 1 | 50〜70 |
| エメラルドの宝 | エメラルドブロック | 100 | 2 | 35〜65 |
| 金の宝 | 金の原石ブロック | 50 | 4 | 20〜55 |
| 鉄の宝 | 鉄の原石ブロック | 20 | 6 | 8〜35 |
| 銅の宝 | 銅の原石ブロック | 10 | 8 | 3〜20 |

- 満点は **900点（21個）＋全回収ボーナス** です。宝の種類と数は毎回同じで、位置だけが変わります。
- 深いところほど高い宝があります。浅い宝を確実に拾うか、深い宝箱を狙うかが勝負どころです。
- 制限時間・宝の内容は運営が変えることがあります。ソロメニューの「ルール」で今の内容を確認できます。
- 掘削中は残り時間・スコア・回収数がボスバーに出ます。
- 死亡しても得点は残ります（フィールドのどこかにリスポーンし、ツルハシも戻ります）。

### 記録とランキング

- 終わるたびに記録され、**自己ベストを更新するとサーバー全体にお知らせ** が流れます。
- 同じ点数なら、**最後に宝を取った時刻が早い人** が上位です。
- ランキングはソロメニューの金ブロック、または `/2dtreasure ranking` で見られます。
- 統合版で出した記録には `[BE]` が付きます（Java 版と同じランキングです）。

### 途中でやめたとき

| 状況 | 扱い |
|---|---|
| 時間切れ・全回収 | 記録する |
| 挑戦中に `/2dtreasure leave`・切断 | 中止（記録しない）。持ち物が戻り、初期地点へ |
| OP が止めた（`/2dtreasure stop`） | 中止（記録しない）。ロビーに戻り、ソロメニューが開く |

### ソロメニュー

| ボタン | 内容 |
|---|---|
| 鉄のツルハシ（★1） | 挑戦開始（自己ベスト・前回・挑戦回数も表示） |
| 本 | ルールと宝の一覧 |
| 紙 | 前回の結果 |
| 金ブロック | ランキング上位5人と自分の順位 |
| ガラス板 | フィールドの状況（緑＝空き／赤＝使用中） |
| プレイヤーの頭 | あなたの記録（コースごとの自己ベストと挑戦回数） |
| ドア | ロビー退出（持ち物が戻ります） |

- メニューを閉じてもロビーにいるままです。ホットバーの **ネザースター（ソロメニュー）** を右クリック／タップすると開き直せます。
- フィールドは通常戦と共用です。だれかが遊んでいる間は始められません（空くとメニューのボタンが戻ります）。
- ソロで入った人は通常戦には出場しません。通常戦に出るときは `/2dtreasure join`（参加看板）で切り替えます。

!!! info "統合版（スマホ・Switch など）で遊ぶとき"
    - ソロメニューはチェストの画面で表示され、タップで操作できます。
    - ネザースターを持って **空中をタップ** するか、**持ってスニーク** してもメニューが開きます。
    - マップ確認タイムは平面の正面に移動し、土や石がガラスに透けて見えます。**宝ブロックは透けずにそのまま見える** ので、位置を覚えやすくなっています。

## 勝利条件

地中にランダムに埋まっている **宝箱を最初に右クリックで開ける** ことが勝利条件です。

- 宝箱を開けた瞬間にゲームが終了し、勝者の名前が全体にアナウンスされます。
- 勝者には報酬として **ダイヤモンド64個** が贈られます。

## 参加方法

参加・退出は **ロビーの看板** または **コマンド** のどちらでも行えます。看板クリックとコマンドはまったく同じ効果です。

| 操作 | 看板 | コマンド |
|---|---|---|
| ゲームに参加 | **[2DT] 参加看板** を右クリック | `/2dtreasure join` |
| ロビー／ゲームから退出 | **[2DT] 退出看板** を右クリック | `/2dtreasure leave` |
| ゲームを開始 | **[2DT] 開始看板** を右クリック（設置されている場合） | `/2dtreasure start` |
| スコアアタック（ソロ） | **[2DT] ソロ看板** を右クリック | `/2dtreasure solo` |

!!! note "ゲーム中の参加"
    ゲームの進行中に参加すると、ロビーで待って **次のゲームから** 参加します。進行中のゲームには加わりません。

## プレイヤー用コマンド

参加・退出は看板のほか、以下のコマンドでも行えます（`twodtreasure.play` 権限。既定で全員に付与）。

```text title="ロビーに参加する（参加看板クリックと同じ）"
/2dtreasure join
```

```text title="ロビー／ゲームから離脱する（退出看板クリックと同じ）"
/2dtreasure leave
```

```text title="スコアアタック（ソロ）のメニューを開く（ソロ看板クリックと同じ）"
/2dtreasure solo
```

```text title="メニューを通さずにスコアアタック ★1 を始める"
/2dtreasure solo star1
```

```text title="スコアアタックのランキングを見る"
/2dtreasure ranking
```

そのほかの管理系コマンド（地点設定・看板登録・`stop`・`reload` など）は運営（OP）向けです。詳しくは OP向けページをご覧ください。

## よくある質問

??? question "どうやってゲームに参加しますか？"
    ロビーにある **[2DT] と書かれた参加看板** を右クリックするか、`/2dtreasure join` コマンドを実行してください。どちらも同じ効果です。

??? question "宝箱が掘っても壊れません"
    宝箱はツルハシでは破壊できない仕様です。宝箱を見つけたら **右クリック** で開けてください。開けた人が勝者になります。

??? question "ゲームの途中から参加できますか？"
    進行中のゲームには加われません。参加するとロビーで待ち、次のゲームから参加します。

??? question "1人でも遊べますか？"
    遊べます。ソロ看板か `/2dtreasure solo` でスコアアタックを選んでください。

??? question "スコアアタックのボタンが押せません（バリアになっています）"
    フィールドを使用中です（通常戦、またはほかの人のスコアアタック）。空くとボタンが戻ります。

??? question "スコアアタックで掘った宝は持ち帰れますか？"
    持ち帰れません。宝は得点になるだけで、アイテムは落ちません。

??? question "エリアの端が掘れません"
    ゲームエリアの外側はバリアブロックで囲まれています。バリアやエリア外のブロックは破壊できません。エリア内を掘って宝箱を探しましょう。

??? question "ゲーム中に動物が出てきました"
    仕様です。ゲーム中はマップに牛・豚・羊・ニワトリが定期的にスポーンします。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
