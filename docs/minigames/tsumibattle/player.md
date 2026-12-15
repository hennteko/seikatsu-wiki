<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# どうぶつ積みバトル ― 遊び方 { .page-player #tsumibattle-player }

!!! success "このゲームでできること"
    - 動物の形のピースを、順番に積み上げる
    - 向きと位置を考えて、崩れないように落とす
    - 最高の高さの記録を残す

!!! tip "ここが魅力"
    - 操作は動かす・回す・落とすだけ。誰とでも遊べる
    - ぐらぐらのタワーに、全員がハラハラする

順番に動物のかたちのピースを土台へ積み上げ、自分の番にタワーを崩したり、ピースを落としたりしたら負けです。最後まで残った1人が勝ちます。

<!-- 図:tsumibattle_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-18 2) scale(1)"><rect x="0" y="0" width="9" height="9" rx="1.5" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="9" y="0" width="9" height="9" rx="1.5" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="9" y="9" width="9" height="9" rx="1.5" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/></g><g transform="translate(18 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>ピースが出る</b><span>動物の形いろいろ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 0) scale(0.6)"><g transform="rotate(180)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-b)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g></g><path d="M-6 6A10 10 0 1 1 8 4M2 2L8 5L10 -2" fill="none" stroke="var(--f-b)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(24 0) scale(0.6)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-b)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>動かす・回す</b><span>20秒以内に決める</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 -10) scale(1)"><rect x="-9" y="0" width="9" height="9" rx="1.5" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="0" y="0" width="9" height="9" rx="1.5" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/></g><path d="M0 2V20M-6 14L0 21L6 14" fill="none" stroke="var(--f-r)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>落とす</b><span>そっと積み上げる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-10 6) scale(1)"><g transform="rotate(25)"><rect x="-12" y="-12" width="12" height="12" rx="1.5" fill="#e8a0a8" stroke="#3a3f4a" stroke-width="1"/><rect x="0" y="-12" width="12" height="12" rx="1.5" fill="#e8a0a8" stroke="#3a3f4a" stroke-width="1"/><rect x="0" y="0" width="12" height="12" rx="1.5" fill="#e8a0a8" stroke="#3a3f4a" stroke-width="1"/></g></g><g transform="translate(18 0) scale(0.6)"><path d="M-14 -14L14 14M14 -14L-14 14" fill="none" stroke="var(--f-r)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>崩したら負け</b><span>最後の1人が勝ち</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 形式 | 2〜4人の手番制（順番に1手ずつ積む） |
    | 勝敗 | タワーを崩す・ピースを下まで落とした人が負け。最後の1人が勝ち |
    | 引き分け | タワーが高さの上限に届いたとき |
    | 1手の操作 | ← 左へ / → 右へ / ⟳ 回転 / ▼ 落とす（操作アイテムを右クリック） |
    | 持ち時間 | 1手 既定20秒（過ぎるとその位置で自動的に落下） |
    | 参加方法 | ロビーの参加看板、または `/tsumi join` |
    | 記録 | 勝ち・負け・引き分け・最高タワー高さ（`/tsumi stats` / `/tsumi top`） |

## どんなゲーム？

試合が始まると全員が観戦席に座り、1人ずつ順番に手番が回ってきます。手番になると **動物のピースが1つ** 配られ、タワーの一番上の少し上から出現します。操作アイテムで位置と向きを決めて落とすだけの、かんたんだけど奥の深い積み上げゲームです。

- 自分が落としたピースで **タワーが崩れたら負け**。
- 自分のピースが土台に乗らず **下まで落ちてしまっても負け**。
- 負けた人は抜け、残りのメンバーで続行します。**最後まで残った1人が勝ち** です。
- タワーが **高さの上限** に届いたら、そこまで残っていた全員が引き分けになります。

## 手番の流れ

<!-- 図:tsumibattle_図1 -->
<figure class="fig"><svg viewBox="0 0 360 146" role="img" aria-label="手番の操作"><rect x="120" y="128" width="120" height="10" rx="1" fill="#8d95a3" stroke="#3a3f4a" stroke-width="1.3"/><rect x="148" y="114" width="14" height="14" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="162" y="114" width="14" height="14" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="176" y="114" width="14" height="14" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="190" y="114" width="14" height="14" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="162" y="100" width="14" height="14" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="176" y="100" width="14" height="14" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="162" y="86" width="14" height="14" rx="1" fill="#e8a0a8" stroke="#3a3f4a" stroke-width="1"/><rect x="176" y="86" width="14" height="14" rx="1" fill="#e8a0a8" stroke="#3a3f4a" stroke-width="1"/><rect x="190" y="86" width="14" height="14" rx="1" fill="#e8a0a8" stroke="#3a3f4a" stroke-width="1"/><rect x="162" y="72" width="14" height="14" rx="1" fill="#e8a0a8" stroke="#3a3f4a" stroke-width="1"/><rect x="176" y="24" width="14" height="14" rx="1" fill="var(--f-y)" stroke="#3a3f4a" stroke-width="1"/><rect x="190" y="24" width="14" height="14" rx="1" fill="var(--f-y)" stroke="#3a3f4a" stroke-width="1"/><rect x="190" y="38" width="14" height="14" rx="1" fill="var(--f-y)" stroke="#3a3f4a" stroke-width="1"/><path d="M168 38L142 38" fill="none" stroke="var(--f-b)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M149.0 41.8L142 38L149.0 34.2" fill="none" stroke="var(--f-b)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M212 38L238 38" fill="none" stroke="var(--f-b)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M231.0 34.2L238 38L231.0 41.8" fill="none" stroke="var(--f-b)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M190 56V68M185 63L190 69L195 63" fill="none" stroke="var(--f-r)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="116" y="42" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">1 左へ</text><text x="266" y="42" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">2 右へ</text><text x="296" y="74" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">3 回す（90度）</text><text x="290" y="100" font-size="12" fill="var(--f-r)" text-anchor="middle" font-weight="700">4 落とす</text><text x="58" y="124" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">台から落ちても</text><text x="58" y="140" font-size="11.5" fill="var(--f-r)" text-anchor="middle" font-weight="700">負けです</text></svg><figcaption>ホットバーの1〜4番を、右クリック（タップ）で使います</figcaption></figure>
<!-- /図 -->

1. **自分の番** になると「あなたの番です」と表示され、ホットバーに操作アイテムが配られます。配られたピースがタワーの上に出現します。
2. **← 左へ／→ 右へ／⟳ 回転** で位置と向きを調整します。
3. **▼ 落とす** で真下へ落とします。ほかのピースか土台に着地すると、その場に固定されます。
4. 着地すると **安定判定** が働きます。タワーが安定していれば次の人の番へ、崩れたら・落ちたら、その人の負けです。
5. **持ち時間（既定20秒）** を過ぎると「時間切れ！」となり、その位置で自動的に落ちます。残り5秒を切ると音で知らせます。

## 操作アイテム

自分の番になると、ホットバーに次のアイテムが並びます。**右クリック（統合版はタップ／長押し）** で操作します。

| スロット | アイテム | 操作 |
|---|---|---|
| 1 | &nbsp;← 左へ（矢） | ピースを1マス左へ |
| 2 | → 右へ（スペクトル矢） | ピースを1マス右へ |
| 3 | ⟳ 回転（時計） | ピースを90°回す |
| 4 | ▼ 落とす（金床） | ピースを真下へ落とす |
| 9 | ⓘ ルール（本） | 遊び方を表示 |

自分の番ではないときは、1〜4が灰色の「待機中」になり操作できません。壁や他のピースにぶつかって動かせないときは低い音が鳴ります。

!!! tip "回転のコツ"
    回転したときに周りにぶつかる場合、プラグインが自動で少し左右にずらして置ける位置を探します（最大2マスまで）。それでも置けないときは回転できず、音で知らせます。

## ピースの種類

動物をかたどったピースが、重み付きのランダムで配られます。既定では次のピースが用意されています（サーバーによって追加・変更されている場合があります）。

| ピース | ピース | ピース | ピース |
|---|---|---|---|
| カメ | ウシ | ラマ | ニワトリ |
| ウーパールーパー | イカ | キツネ | ウサギ |
| ヒツジ | ブタ | スライム | パンダ |

!!! note "同じピースの連続"
    同じピースばかりが続かないよう、直前に出たピースが一定回数（既定2回）続くと、次は別のピースが選ばれやすくなります。ピースごとに大きさ・形・出やすさが違います。

## 勝敗と引き分け

- **崩れた** … 着地したピースのせいでタワーの重心が崩れると「くずれた！」と表示され、崩れたピースが吹き飛びます。崩した人の負けです。
- **おちた** … 自分のピースが土台に乗らず、土台から規定マス（既定6マス）より下まで落ちると「おちた！」と表示され、その人の負けです。
- **最後の1人** … 負けが続き残り1人になると、その人の勝ちです。
- **引き分け** … タワーが高さの上限（アリーナごとの設定）に届いたときは、残っていた全員が引き分けになります。
- 試合中に **離脱・切断** すると、その人は負け扱いになります。

## 記録とランキング

試合の結果は記録され、サーバー全体にも結果が告知されます。

- `/tsumi stats [プレイヤー]` … 勝ち・負け・引き分け・プレイ回数・勝率・最高タワー高さを表示します（省略すると自分）。
- `/tsumi top` … 勝ち数ランキングを表示します。
- ロビーの **ランキング看板** でも上位を確認できます。

## 参加方法

1. ロビーの **参加看板** をクリック、または `/tsumi join`。ロビーへ移動し、元の持ち物は安全に預かられます。
2. **開始看板** をクリック、または `/tsumi start [アリーナ]`（全員可）で開始します。開始には最低人数（既定2人）が必要です。
3. 離脱は **離脱看板** か `/tsumi leave`。試合中に離脱すると負け扱いになります。

試合が進行中のときに参加した場合は、次の試合から参加できます。

## プレイヤー用コマンド

| コマンド | 説明 |
|---|---|
| `/tsumi help` | コマンドの一覧を表示する（全員可） |
| `/tsumi join` | ロビーに参加する（参加看板と同等・全員可） |
| `/tsumi leave` | ロビーから離脱する（離脱看板と同等。試合中は負け扱い・全員可） |
| `/tsumi start [アリーナ]` | 試合を開始する（開始看板と同等・全員可） |
| `/tsumi status` | 現在の設定・状況を確認する（全員可・読み取り専用） |
| `/tsumi stats [プレイヤー]` | 自分または指定した人の記録を見る |
| `/tsumi top` | 勝ち数ランキングを見る |

## よくある質問

??? question "ピースの位置はどこまで動かせますか？"
    プレイ面の幅の中だけです。左右の端や、すでに積まれたピースにぶつかる位置へは動かせません（低い音で知らせます）。

??? question "持ち時間を過ぎたらどうなりますか？"
    「時間切れ！」と表示され、そのときの位置でピースが自動的に落とされます。持ち時間はサーバー設定によっては無制限になっている場合もあります。

??? question "自分のピースで崩れていないのに負けになりました。"
    崩れは「そのピースを置いた人」の責任になります。前のピースのせいでギリギリだったタワーでも、あなたのピースが着地した瞬間に崩れたら、あなたの負けです。慎重に位置を選びましょう。

??? question "自分で用意した持ち物は使えますか？"
    いいえ。ロビーに入った時点で元の持ち物は安全に預かられ、試合中の手持ちは操作アイテムだけです。離脱すると元どおり戻ります。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
