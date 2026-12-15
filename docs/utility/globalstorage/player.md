<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# グローバルストレージ ― 遊び方 { .page-player #globalstorage-player }

!!! success "このプラグインでできること"
    - みんなで使う倉庫に、アイテムを預ける・取り出す
    - カテゴリで探す
    - 拾ったアイテムを自動で倉庫に送る

!!! tip "ここが魅力"
    - 数の上限が無いので、チェスト整理から解放される
    - 余った素材を分け合えるので、みんなの建築がはかどる

サーバー全体で共有できる **共有倉庫** に、アイテムを **個数制限なく** 預けたり取り出したりできます。専用の **GS スティック** や `/gs` のサブコマンドから倉庫 GUI を開き、収納・取り出し・カテゴリ絞り込み・ページ送りが可能です。さらに、拾った特定アイテムを倉庫へ自動で送る **自動転送フィルター** にも対応しています。

<!-- 図:globalstorage_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><g transform="rotate(40)"><rect x="-2" y="-8" width="4" height="25" rx="1" fill="#a9743f"/><rect x="-2.5" y="-15" width="5" height="32" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></g></svg><b>GSスティック</b><span>運営からもらう</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-6 -12L-6 8L-1 4L3 12L7 10L3 2L10 1Z" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>右クリック</b><span>倉庫が開く</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 2) scale(0.9)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(1 2) scale(0.6)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-sub)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(21 2) scale(0.9)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>預ける</b><span>数の上限なし</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 2) scale(0.9)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g><g transform="translate(1 2) scale(0.6)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-sub)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(21 2) scale(0.9)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-g)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>だれでも使える</b><span>みんなの倉庫</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | できること | 共有倉庫への収納・取り出し・カテゴリ閲覧・自動転送 |
    | スタック上限 | **なし**（同種アイテムは無限にスタック） |
    | プレイヤー操作 | OP から **GS スティック**（棒）を配布してもらい、右クリックで倉庫を開く |
    | コマンド | `/gs` は **OP 限定**（`gs.admin` 必要）。プレイヤーから `/gs` を直接叩く場面はありません |

## 共有倉庫のしくみ

倉庫の中身は **サーバー全体で共有** です。誰かが預けたアイテムは他の全員が取り出せます。アイテムは種類ごとに 1 つのエントリにまとめられ、上限なくスタックされます（例: 丸石 100,000 個など）。倉庫の中身は JSON ファイルに自動保存されます。

!!! note "メタデータも保持されます"
    エンチャント本・名前付きアイテム・染色した革防具など、メタデータ付きのアイテムも別アイテムとして個別に保存されます（中身が違えば別エントリ）。

## GS スティックを入手する

倉庫を素早く開ける専用アイテム「**Global Storage Stick**」（見た目は棒）を OP から配布してもらいます。OP は `/gs give [プレイヤー名]` で任意のプレイヤーに配布できます。

- スティックを **右クリック** すると共有倉庫 GUI が開きます（権限不要）。
- スティック自体は倉庫に収納できません（誤って収納される事故を防止）。
- 運営から禁止指定されたワールドではスティックを使用できません。
- スティックを紛失したら、もう一度 OP に依頼すれば何度でも再発行してもらえます。

## 倉庫 GUI の操作

<!-- 図:globalstorage_図1 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g><g transform="translate(16 2) scale(1)"><text x="0" y="5.6" font-size="16" fill="var(--f-ink)" text-anchor="middle" font-weight="700">64</text></g></svg><b>左クリック</b><span>1スタック取り出す</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g><g transform="translate(16 2) scale(1)"><text x="0" y="6.3" font-size="18" fill="var(--f-ink)" text-anchor="middle" font-weight="700">1</text></g></svg><b>右クリック</b><span>1個だけ取り出す</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g><g transform="translate(16 2) scale(1)"><text x="0" y="4.55" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">全部</text></g></svg><b>Shift＋クリック</b><span>持てるだけ取り出す</span></li></ul>
<!-- /図 -->

GUI は 6 行 54 スロットで、上 5 行（45 スロット）にアイテム、最下行に操作ボタンが並びます。

### アイテムの取り出し

倉庫内のアイテムをクリックして取り出します。

| クリック | 動作 |
|---|---|
| **左クリック** | そのアイテムを **1 スタック** 取り出す |
| **右クリック** | そのアイテムを **1 個だけ** 取り出す |
| **Shift + クリック** | インベントリが満杯になるまで一気に **充填** |

- インベントリに入りきらなかった分は倉庫に残ります。
- 倉庫内のアイテム残数が 0 になると、自動的に一覧から消えます。

### アイテムの収納

自分のインベントリ（GUI 下半分）から倉庫へ送ります。

- **Shift + クリック** … インベントリにあるアイテムを倉庫へ収納します。
- 統合版（Geyser）プレイヤー向けに、カーソルにアイテムを持った状態で倉庫エリア（上部 45 マス）をクリックしても収納できます。
- **GS スティックは収納できません**（収納しようとするとエラーが表示されます）。

### カテゴリで絞り込む

最下行のアイコンでカテゴリ別に表示を絞り込めます。

| スロット | アイコン | 左クリック | 右クリック |
|---|---|---|---|
| 46 | レンガ（建築/天然） | 建築ブロック | 天然ブロック |
| 47 | 白色羊毛（色付/機能） | 色付きブロック | 機能的ブロック |
| 48 | 鉄インゴット（材料/RS） | 材料 | レッドストーン |
| 49 | 鉄ピッケル（道具/戦闘） | 道具と実用品 | 戦闘 |
| 50 | リンゴ（食べ物） | 食べ物と飲み物 | — |
| 51 | バリア（その他） | その他 | — |

### ナビゲーション・その他のボタン

| スロット | 表示 | 動作 |
|---|---|---|
| 45 | 矢印「前のページ」 | 前のページへ |
| 51 | バリア「その他」 | その他カテゴリ＋現在の表示状態と件数情報 |
| 52 | ホッパー「ソート」 / バリア「リセット」 | 全表示中は **アルファベット順にソート**、カテゴリ表示中は **全表示に戻る** |
| 53 | 矢印「次のページ」 | 次のページへ |

!!! tip "アイテム数の確認"
    スロット 51（その他）にマウスを乗せると、ロアに **現在のカテゴリ・種類数・ページ番号** が表示されます。

## 自動転送フィルター（tensou）

<!-- 図:globalstorage_図2 -->
<figure class="fig"><svg viewBox="0 0 360 88" role="img" aria-label="自動転送フィルター"><g transform="translate(34 36) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(34 36) scale(0.01)"></g><text x="34" y="76" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">拾う</text><path d="M62 36L116 36" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M109.0 32.2L116 36L109.0 39.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="122" y="14" width="110" height="44" rx="8" fill="var(--f-pan)" stroke="var(--f-p)" stroke-width="2"/><text x="177" y="33" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">設定した物？</text><text x="177" y="50" font-size="11" fill="var(--f-sub)" text-anchor="middle">（丸石など）</text><path d="M238 28L290 20" fill="none" stroke="var(--f-g)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M282.5 17.3L290 20L283.6 24.9" fill="none" stroke="var(--f-g)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M238 46L290 60" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M284.2 54.5L290 60L282.2 61.9" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="326" y="24" font-size="12" fill="var(--f-g)" text-anchor="middle" font-weight="700">倉庫へ</text><text x="326" y="66" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">持ち物へ</text></svg><figcaption>設定したアイテムだけが、倉庫へ送られます</figcaption></figure>
<!-- /図 -->

拾ったアイテムを **倉庫へ自動転送** するフィルターを、プレイヤーごとに設定できます。フィルターはプレイヤーごとに保存され、ログアウト後も残ります。

設定 GUI を開くコマンド `/gs tensou` は **OP 限定** です。フィルターを設定したい場合は OP に依頼するか、運営に GUI を開いてもらった状態でアイテム選択を行ってください。

### 設定 GUI の使い方

`/gs tensou` で開く GUI には、共有倉庫に **すでに入っているアイテムの種類** が一覧表示されます。

- **アイテムをクリック** … 自動転送 ON/OFF を切り替え（ON のアイテムには緑色の表示とエンチャント光沢が付きます）。
- **スロット 48（バリア「全て解除」）** … 自分のフィルターを全解除。
- **スロット 49（書「フィルター情報」）** … 現在の登録数を確認。
- **矢印（スロット 45 / 53）** … ページ送り。

### 動作

フィルターに登録した素材（Material 名）に該当するアイテムを **地面から拾った瞬間**、

1. ピックアップがキャンセルされる（インベントリに入らない）
2. その分が **共有倉庫に直接追加** される
3. チャットに「自動転送: 〇x 〇〇 → 共有倉庫」と通知される

!!! note "フィルターは Material 単位"
    自動転送の判定は素材名（`COBBLESTONE` などの内部名）で行われます。同じ素材なら名前やエンチャントが付いていても自動転送の対象になります。

## プレイヤーは GS スティックだけ使う

`/gs` 系コマンドはすべて **OP 限定**（`gs.admin` が必要）です。プレイヤーは OP から配布された GS スティックを右クリックして倉庫を開き、収納・取り出し・カテゴリ操作を行います。倉庫ソート（`/gs sort`）、自動転送フィルター（`/gs tensou`）、再配布（`/gs give`）が必要なときは運営に依頼してください。

## よくある質問

??? question "倉庫を開こうとしたら「このワールドでは使用できません」と表示された"
    そのワールドは運営によって GS の利用が禁止されています。利用可能なワールドへ移動してから再度試してください。

??? question "GS スティックをなくしました"
    OP に依頼して `/gs give` で再発行してもらえば何度でも入手できます。スティック自体は誰でも使用できる前提の道具で、紛失しても問題ありません。

??? question "GS スティックを倉庫に入れようとしたら拒否された"
    仕様です。スティック自体は倉庫に収納できません（収納事故防止のため）。

??? question "倉庫から取り出したいアイテムが見つかりません"
    最下行のカテゴリボタンでフィルター中の可能性があります。**スロット 52 のバリア（リセット）** をクリックすると全表示に戻ります。

??? question "拾ったアイテムが勝手に倉庫に送られます"
    自動転送フィルターに登録されたアイテムです。`/gs tensou` の GUI で対象アイテムをクリックして OFF にするか、スロット 48 の「全て解除」で一括解除できます。`/gs tensou` 自体は OP 限定なので、解除は運営に依頼してください。

??? question "誰かが倉庫からアイテムを抜きました"
    倉庫は **サーバー全体で共有** されており、GS スティックを持っている全プレイヤーが取り出せます。大切なアイテムは個人のエンダーチェストや保護されたチェストで管理してください。

??? question "倉庫の中身は消えませんか？"
    5 分ごとの自動保存と、サーバーシャットダウン時の保存に対応しています。通常運用ではアイテムが消えることはありません。

---

このプラグインの導入・設定については OP 向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
