<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# クラフト戻し ― 遊び方 { .page-player #uncraft-player }

!!! success "このプラグインでできること"
    - 作ったアイテムを元の素材に戻す
    - レシピが複数あるときは、戻し方を選ぶ
    - 専用の作業台「アンクラフトステーション」を使う

!!! tip "ここが魅力"
    - 作りすぎ・作り間違いをやり直せる
    - いらない道具や余りものが、素材として生き返る

クラフト済みのアイテムを **元の素材に戻せる** プラグインです。`/uncraft` で専用GUIを開き、戻したいアイテムを入れるだけで自動的にレシピを検索して素材を返してくれます。

<!-- 図:uncraft_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><rect x="-14" y="-14" width="28" height="28" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.4"/><path d="M-14 -5H14M-14 5H14M-5 -14V14M5 -14V14" fill="none" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>作業台を開く</b><span>アンクラフトステーション</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g><g transform="translate(16 2) scale(1)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-sub)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>入れる</b><span>いちばん左のマス</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-6 -12L-6 8L-1 4L3 12L7 10L3 2L10 1Z" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>3番目のマスを押す</b><span>素材を確かめてから</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-21 2) scale(0.75)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9.5" y="-9.5" width="19" height="4" rx="1" fill="#ffffff" opacity=".35"/></g><g transform="translate(0 2) scale(0.75)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9.5" y="-9.5" width="19" height="4" rx="1" fill="#ffffff" opacity=".35"/></g><g transform="translate(21 2) scale(0.75)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9.5" y="-9.5" width="19" height="4" rx="1" fill="#ffffff" opacity=".35"/></g></svg><b>素材に戻る</b><span>持ち物に入る</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | コマンド | `/uncraft`（権限 `uncraft.use` 既定で **OPのみ**。一般プレイヤーは配布される「アンクラフトステーション」アイテムを右クリック） |
    | GUIサイズ | 1段（9スロット） |
    | 投入スロット | 左端（スロット 0） |
    | 結果／実行スロット | 中央（スロット 2、クリックで分解実行） |
    | レシピ切替 | 矢印ボタン（スロット 4 = 前 / スロット 5 = 次） |
    | 対応レシピ | Shaped レシピ・Shapeless レシピ |
    | アンクラフトステーション | 右クリックで `/uncraft` と同じGUIを開く作業台アイテム（管理者から付与） |

## どんな機能？

Uncraft2 は、サーバーに登録されているクラフトレシピを **動的に検索** して、その逆算で素材を返却するプラグインです。

1. `/uncraft` でGUIを開く。
2. 左端のスロットに **戻したいアイテム** を入れる。
3. 中央スロットにレシピ候補が表示されるので、必要なら矢印で別レシピに切り替える。
4. 中央スロットを **クリックして分解実行**。素材がインベントリに返却される。

GUIを閉じても、スロットに残ったアイテムは自動でインベントリに戻ります（インベントリが満杯なら足元にドロップします）。

## `/uncraft` の使い方

| コマンド | 説明 |
|---|---|
| `/uncraft` | アンクラフトGUIを開く（プレイヤー専用・既定で `uncraft.use` は **OPのみ** 有効） |

コンソールから実行した場合は「このコマンドはプレイヤーのみ実行できます。」と表示されます。

!!! info "一般プレイヤーはアンクラフトステーションを使ってください"
    `uncraft.use` 権限は既定で OP のみに付与されています。一般プレイヤーは、運営から配布される **「アンクラフトステーション」（作業台アイテム）を右クリック** して同じGUIを開いてください（右クリック側は権限チェックが行われないため、アイテムさえ持っていれば誰でも開けます）。

## GUI「アンクラフトステーション」の操作

<!-- 図:uncraft_図1 -->
<figure class="fig"><svg viewBox="0 0 360 106" role="img" aria-label="画面の使い方"><rect x="10" y="20" width="34" height="34" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="48" y="20" width="34" height="34" rx="3" fill="var(--f-line)" stroke="var(--f-line)" stroke-width="1"/><rect x="86" y="20" width="34" height="34" rx="3" fill="var(--f-bg)" stroke="var(--f-g)" stroke-width="2.5"/><rect x="124" y="20" width="34" height="34" rx="3" fill="var(--f-line)" stroke="var(--f-line)" stroke-width="1"/><rect x="162" y="20" width="34" height="34" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="200" y="20" width="34" height="34" rx="3" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1"/><rect x="238" y="20" width="34" height="34" rx="3" fill="var(--f-line)" stroke="var(--f-line)" stroke-width="1"/><rect x="276" y="20" width="34" height="34" rx="3" fill="var(--f-line)" stroke="var(--f-line)" stroke-width="1"/><rect x="314" y="20" width="34" height="34" rx="3" fill="var(--f-line)" stroke="var(--f-line)" stroke-width="1"/><g transform="translate(27 37) scale(0.8)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g><g transform="translate(103 37) scale(0.7)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9.5" y="-9.5" width="19" height="4" rx="1" fill="#ffffff" opacity=".35"/></g><text x="179" y="42" font-size="14" fill="var(--f-b)" text-anchor="middle">◀</text><text x="217" y="42" font-size="14" fill="var(--f-b)" text-anchor="middle">▶</text><text x="30" y="74" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ここに</text><text x="30" y="89" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">入れる</text><text x="103" y="74" font-size="11.5" fill="var(--f-g)" text-anchor="middle" font-weight="700">押すと</text><text x="103" y="89" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">戻る</text><text x="198" y="74" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">レシピの</text><text x="198" y="89" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">切り替え</text></svg><figcaption>レシピがいくつもあるときは、矢印で切り替えます</figcaption></figure>
<!-- /図 -->

GUIは横1列・9スロット構成です。スロットの役割は次のとおりです。

| スロット | 役割 | 表示 |
|---|---|---|
| 0（左端） | **投入スロット** | 戻したいアイテムをここへ |
| 1 | 装飾（灰色ガラス板） | 操作不可 |
| 2（中央） | **結果／実行スロット** | レシピ情報を表示、クリックで分解実行 |
| 3 | 装飾（灰色ガラス板） | 操作不可 |
| 4 | **前のレシピへ**（矢印） | 別レシピへ切り替え |
| 5 | **次のレシピへ**（矢印） | 別レシピへ切り替え |
| 6・7・8 | 装飾（灰色ガラス板） | 操作不可 |

### 操作の流れ

1. 左端（スロット 0）に戻したいアイテムを置く。シフトクリックでも投入できます。
2. 中央（スロット 2）に **レシピ情報** が表示されます。lore には次の項目が並びます。
    - 選択中レシピ番号（例：`選択: 1/3`）
    - クラフト結果数量
    - 分解時の最小消費数
    - 必要素材（マテリアル名と個数）
3. 複数レシピがある場合は、矢印ボタン（スロット 4 / 5）で **前後のレシピに切り替え** できます（クリック音つき）。
4. 中央スロットをクリックすると **分解実行**。成功すると次のメッセージが表示されます。

    ```
    [アンクラフト成功]
    消費: ○個 → 素材: ○個
    ```

5. アンビル音と経験値オーブの音が鳴り、素材がインベントリに入ります（入りきらない分はその場にドロップします）。

### 分解できる「最小数量」のルール

分解はレシピ単位で行われます。**レシピの結果アイテム数（=クラフト時にできる数）の倍数** ぶんだけ消費されます。

- 例：丸石→石の階段は1回のクラフトで4個できるため、階段は **4個単位** でしか戻せません（4個なら4個消費／7個なら4個だけ消費、残り3個はそのまま残る）。
- 必要数に満たないとき：

    ```
    アンクラフトにはこのアイテムが少なくとも ○個 必要です。
    現在: ○個
    ```

    と表示され、村人の「無理」音が鳴ります。

### レシピが見つからないとき

入力スロットに置いたアイテムにクラフトレシピが見つからない場合、結果スロットに **赤いバリアブロックで「レシピが見つかりません」** と表示されます。

## アンクラフト可能／不可なアイテム

Uncraft2 は **サーバーの登録レシピを走査** し、次の条件を満たすレシピのみを対象にします。

### 対象になるレシピ

- **Shaped レシピ**（並びが決まっているクラフト：階段・剣・かまど など）
- **Shapeless レシピ**（並び順を問わないクラフト：花染料・本＋革→本と羽 など）

複数レシピを持つアイテム（例：板材は丸太4種ぶん登録されている）では、矢印で順に切り替えられます。Uncraft2 は内部で次のように **優先順** を決めています。

1. Shaped レシピを Shapeless より優先
2. 結果数量が多いレシピを優先

### 対象にならないもの

| 種類 | 例 | 理由 |
|---|---|---|
| かまど系レシピ | 鉄インゴット（鉄鉱石を焼く） | Furnace / Smoker / Blast Furnace は対象外 |
| 焚き火 | 焼き肉類 | Campfire レシピは対象外 |
| 醸造（ポーション） | スプラッシュポーション | 対象外 |
| 鍛冶台・石切台のレシピ | ネザライト装備のアップグレード | Smithing / Stonecutter は対象外 |
| そもそもレシピが存在しないアイテム | スポーンエッグ など | 「レシピが見つかりません」と表示 |
| 結果が空 / AIR / 数量0 のレシピ | プラグイン側で除外 | 安全のため非対応 |

### 素材表示の注意

- 結果スロットの lore に表示される素材は、**マテリアル単位** にまとめて表示されます（同じ素材が複数マスにある場合は合算）。
- 一部の素材は日本語表示にマッピングされています（オークの板材・トウヒの板材・シラカバの板材・ジャングルの板材・アカシアの板材・ダークオークの板材・棒・丸石・石・鉄インゴット・金インゴット・ダイヤモンド・糸・革・レッドストーン）。それ以外の素材は、マテリアル名がそのまま小文字＋半角スペース表記で表示されます。
- 「いずれかの素材で良い」レシピ（例：丸石でも他の石材でも作れる類）の場合、Uncraft2 は **最初の候補マテリアル** を返却素材として使用します。

## アンクラフトステーションを使う

管理者から **「アンクラフトステーション」** という名前の作業台（CRAFTING_TABLE）を受け取った場合、それを **手に持って右クリック** するだけで `/uncraft` と同じGUIが開きます。

- 見た目：金色＋太字＋下線で「アンクラフトステーション」と書かれた作業台。
- lore：
    - 右クリックでアンクラフト画面を開く
    - アイテムを素材に戻すことができます
    - ※ 何度でも使用可能
- 操作：手に持って **右クリック（空中／ブロック）**。チェストを開く音が鳴り、GUIが開きます。
- 設置：右クリック時にイベントがキャンセルされるため、**ブロックとして設置することはできません**。アイテムのまま持ち歩いて使います。
- 受け取り時：チャットに次のメッセージが流れます。

    ```
    [アンクラフト] アンクラフトステーション x○ を受け取りました！
    ```

!!! tip "コマンドが使えない場合の代替"
    `uncraft.use` 権限が剥奪されている／コマンドUIを使いたくない、といった場合でも、アンクラフトステーションを持っていれば右クリックでGUIを開けます（コマンド権限のチェックは右クリック側では行われません）。

## よくある質問

??? question "戻したいアイテムが「レシピが見つかりません」になります"
    Uncraft2 が対象にするのは **クラフト台で作れる Shaped / Shapeless レシピ** だけです。かまどで焼く・醸造する・鍛冶台でアップグレードする…といった作り方のアイテムは対象外なので「レシピが見つかりません」と表示されます。

??? question "7個持っているのに「4個必要」と言われます"
    レシピの結果数（クラフト1回でできる数）の倍数でしか分解できません。例えば階段は4個単位なので、7個あっても **4個ぶんだけ** 分解され、残り3個はそのまま残ります。表示は「最低でも4個必要」という意味合いです。

??? question "返ってきた素材の種類が違う気がします"
    1つの素材スロットに複数のマテリアル候補があるレシピ（例：板材ならどの種類でも可）の場合、Uncraft2 は **最初の候補マテリアル** を返却します。狙ったマテリアルが戻ってほしい場合は、対応するレシピを矢印ボタンで選び直してください。

??? question "GUIを閉じたらアイテムが消えました"
    投入スロットに残ったアイテムは GUI を閉じたタイミングで **自動的にインベントリに返却** されます。インベントリが満杯だった場合は **その場にドロップ** します（紛失ではないので、ドロップを拾ってください）。

??? question "アンクラフトステーションを地面に置きたい"
    仕様上、右クリック時にブロック設置がキャンセルされるため設置はできません。アイテムのまま使う想定の道具です。

??? question "経験値や手数料はかかりますか？"
    かかりません。Uncraft2 はアイテムの消費だけで素材を返却します。

---

このプラグインの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
