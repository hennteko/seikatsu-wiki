<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# 車 ― 遊び方 { .page-player #customvehicles-player }

!!! success "このプラグインでできること"
    - スポーツカー・SUV・バンを買う
    - エンジンや色を変えて、自分だけの車にする
    - 仲間を乗せてドライブする（最大4人）

!!! tip "ここが魅力"
    - ブーストやジャンプ付き。段差も登れるので、走れる場所が広い
    - 強化するほど速くなる、愛車を育てる楽しさがある

エメラルドで車両を購入し、自分だけの愛車を **アップグレード・カラー変更・修理** しながら走らせる車両プラグインです。スポーツカーで一人ドライブ、SUV や バン で複数人乗車もできます。

<!-- 図:customvehicles_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><rect x="-2.5" y="2" width="5" height="18" rx="1" fill="#a9743f"/><rect x="-20" y="-17" width="40" height="22" rx="2" fill="#c9964f" stroke="#3a3f4a" stroke-width="1.4"/><text x="0" y="-1.5" font-size="11.5" fill="#3a3f4a" text-anchor="middle" font-weight="700">車</text></g></svg><b>看板を押す</b><span>カタログが開く</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-22 0) scale(0.85)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(10 2) scale(0.95)"><path d="M-21 6V-2L-13 -4L-7 -12H7L13 -4L21 -2V6Z" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -10H0V-4H-10ZM2 -10H6L10 -4H2Z" fill="#cfe6f2"/><circle cx="-11" cy="7" r="5" fill="#3a3f4a"/><circle cx="11" cy="7" r="5" fill="#3a3f4a"/></g></svg><b>買う</b><span>3種類から選ぶ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-9 2) scale(0.95)"><path d="M-21 6V-2L-13 -4L-7 -12H7L13 -4L21 -2V6Z" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -10H0V-4H-10ZM2 -10H6L10 -4H2Z" fill="#cfe6f2"/><circle cx="-11" cy="7" r="5" fill="#3a3f4a"/><circle cx="11" cy="7" r="5" fill="#3a3f4a"/></g><g transform="translate(23 0) scale(0.8)"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-g)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>改造する</b><span>エンジン・色など</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-21 6V-2L-13 -4L-7 -12H7L13 -4L21 -2V6Z" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -10H0V-4H-10ZM2 -10H6L10 -4H2Z" fill="#cfe6f2"/><circle cx="-11" cy="7" r="5" fill="#3a3f4a"/><circle cx="11" cy="7" r="5" fill="#3a3f4a"/></g><path d="M-32 14H32" fill="none" stroke="var(--f-sub)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>走る</b><span>仲間も乗れる</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 車種 | スポーツカー（1人乗り）／SUV（2人乗り）／バン（4人乗り） |
    | 通貨 | エメラルド（CasinoPlugin の `EmeraldAPI` 経由） |
    | プレイヤー操作 | `[Vehicle]` 看板または OP 配布の **車両カタログ**（紙アイテム）を右クリック → 購入GUI |
    | コマンド | `/vehicle` は **OP 限定**（`customvehicles.admin` 必要） |
    | 操作 | WASD（移動）／右クリック（ブースト）／左クリック（ジャンプ）／Shift（降車） |
    | カスタマイズ | エンジン・タイヤ・サスペンション・ブースト・カラー |

## どんな機能？

CustomVehicles は、カスタマイズ可能な3車種を扱える車両プラグインです。

1. **`[Vehicle]` 看板** または OP 配布の **車両カタログ**（紙アイテム）を右クリックして購入GUIを開く。
2. エメラルドで好きな車種を購入し、所持車両に追加する。
3. OP に `/vehicle spawn <ID>` で召喚してもらう（プレイヤーは `/vehicle` を直接実行できません）。
4. アップグレードGUIで **エンジン／タイヤ／サスペンション／ブースト** を強化し、**カラー** も変更できる。
5. ダメージを受けたら修理ボタンで耐久値を回復する。

すべての車両は **ブースト・ジャンプ・段差登り** を標準で備えています。

## 車種一覧

<!-- 図:customvehicles_図1 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M-21 6V-2L-13 -4L-7 -12H7L13 -4L21 -2V6Z" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -10H0V-4H-10ZM2 -10H6L10 -4H2Z" fill="#cfe6f2"/><circle cx="-11" cy="7" r="5" fill="#3a3f4a"/><circle cx="11" cy="7" r="5" fill="#3a3f4a"/></svg><b>スポーツカー</b><span>1人乗り・いちばん速い</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.05)"><path d="M-21 6V-2L-13 -4L-7 -12H7L13 -4L21 -2V6Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -10H0V-4H-10ZM2 -10H6L10 -4H2Z" fill="#cfe6f2"/><circle cx="-11" cy="7" r="5" fill="#3a3f4a"/><circle cx="11" cy="7" r="5" fill="#3a3f4a"/></g></svg><b>SUV</b><span>2人乗り・バランス型</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><rect x="-23" y="-15" width="44" height="20" rx="4" fill="var(--f-y)" stroke="#3a3f4a" stroke-width="1.5"/><rect x="-19" y="-11" width="10" height="8" rx="0" fill="#cfe6f2"/><rect x="-6" y="-11" width="10" height="8" rx="0" fill="#cfe6f2"/><rect x="7" y="-11" width="10" height="8" rx="0" fill="#cfe6f2"/><circle cx="-13" cy="7" r="5" fill="#3a3f4a"/><circle cx="12" cy="7" r="5" fill="#3a3f4a"/></svg><b>バン</b><span>4人乗り・みんなで移動</span></li></ul>
<!-- /図 -->

| 車種 | 座席数 | カスタム上限 | 速度（カタログ表記） | 価格（既定値） |
|---|---|---|---|---|
| スポーツカー（`sports_car`） | 1人 | Lv.5 | ★★★★★ | 500エメラルド |
| SUV（`suv`） | 2人 | Lv.3 | ★★★☆☆ | 800エメラルド |
| バン（`van`） | 4人 | Lv.2 | ★★☆☆☆ | 1200エメラルド |

!!! note "座席数と乗車処理"
    座席が1の **スポーツカー** は召喚と同時に運転席へ自動着席します。SUV・バンは **座席選択GUI** が開き、乗りたい席を選んで着席します。運転席（座席0）に座ったプレイヤーだけがブースト・ジャンプを発動できます。

## 車両の入手方法（カタログ）

車両は **車両カタログ**（紙アイテム、緑色で「車両カタログ」と表示）から購入します。プレイヤーは次の2通りでカタログGUIを開きます。

### `[Vehicle]` 看板から

1. 1行目に `[Vehicle]` と書いて看板を設置（リスナーが整形して水色見出しに）。
2. 看板を **右クリック** すると車両購入GUI が開きます。
3. 看板の設置自体には権限不要です。

### 車両カタログ（紙アイテム）から

カタログアイテムは **`customvehicles.catalog` 権限**（既定 OP）が必要です。一般プレイヤーは管理者にカタログを配布してもらうか、サーバー独自の入手手段を確認してください。

### GUIで購入

1. カタログ（紙アイテム）または `[Vehicle]` 看板から **車両購入GUI**（27スロット、タイトル「車両購入」）を開く。
2. スポーツカー（鉄の馬鎧）／SUV（金の馬鎧）／バン（ダイヤの馬鎧）から購入したい車をクリックする。
3. エメラルド残高が足りていれば購入が成立し、所持車両に追加される。

購入GUIの中央下段にはエメラルドアイコンで **現在の残高** が表示されます。残高不足の場合は購入できず、不足分がメッセージで通知されます。

!!! note "支払いは CasinoPlugin 経由"
    車両の購入代金、アップグレード費用、カラー変更費用（50E）、ブースト・ジャンプ時の燃料コスト（既定 2E／1E）は **すべて CasinoPlugin（EmeraldAPI）の残高** から引き落とされます。CasinoPlugin が未導入のサーバーでは購入・カスタマイズ・燃料消費は動作しません。

## 操作方法

<!-- 図:customvehicles_図2 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><rect x="-6.5" y="-15" width="13" height="13" rx="3" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="0.0" y="-5" font-size="9.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">W</text><rect x="-20.5" y="-1" width="13" height="13" rx="3" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="-14.0" y="9" font-size="9.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">A</text><rect x="-6.5" y="-1" width="13" height="13" rx="3" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="0.0" y="9" font-size="9.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">S</text><rect x="7.5" y="-1" width="13" height="13" rx="3" fill="var(--f-pan)" stroke="var(--f-ink)" stroke-width="1.5"/><text x="14.0" y="9" font-size="9.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">D</text></svg><b>動く</b><span>移動キー</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><path d="M0 -16Q12 -3 10 6Q9 15 0 15Q-9 15 -10 6Q-9 0 -4 -4Q-3 2 0 1Q4 -6 0 -16Z" fill="#ec7a2d" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 14Q-6 12 -4 6L0 2L4 6Q6 12 0 14Z" fill="#e8b22e"/></g></svg><b>ブースト</b><span>右クリック</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M0 12V-12M-8 -4L0 -12L8 -4" fill="none" stroke="var(--f-b)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>ジャンプ</b><span>左クリック</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-12 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(12 2) scale(1)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-sub)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>降りる</b><span>しゃがむ（運転席で降りると消えます）</span></li></ul>
<!-- /図 -->

車両に乗ったら以下の操作で運転します。

| 操作 | 効果 |
|---|---|
| **WASD** | 移動 |
| **右クリック** | ブースト発動（運転席のみ） |
| **左クリック** | ジャンプ発動（運転席のみ） |
| **Shift** | 降車（運転席で降りると車両が削除されます） |

!!! tip "ブースト・ジャンプを使うコツ"
    - 右クリックは **手にブロック／クラフター系の対話可能アイテムを持っていると無視** されます（誤発動防止）。素手や剣などに持ち替えてから操作してください。
    - ブーストは標準で **3秒間 +(ブーストLv.分の秒数)** 速度倍率が上がります。クールダウン中は発動できません（既定 10秒）。
    - ジャンプも独立したクールダウンを持ちます（既定 5秒）。
    - どちらの能力も **発動ごとにエメラルドを燃料として消費** します（既定 ブースト 2E／ジャンプ 1E）。残高が無いと発動できません。

## アップグレードと修理

`/vehicle upgrade` で **アップグレードGUI**（タイトル「★ 車両アップグレード ★」）を開けます。所持車両の最初の1台を対象に、各種強化と修理ができます。

| 項目 | 効果 | 上限 |
|---|---|---|
| **エンジン** | 最高速度を向上 (+5%/Lv) | 車種のカスタム上限まで |
| **タイヤ** | 加速力を向上 (+6%/Lv) | 同上 |
| **サスペンション** | 段差登り高さが上昇（1.5 + Lv×0.2 ブロック） | 同上 |
| **ブースト** | ブースト継続時間が延長（3秒 + Lv 秒） | 同上 |
| **カラー** | 12色から外装色を変更（費用 50E） | ― |
| **車両修理** | 耐久値を全回復（費用 = 失った耐久 × `repair.cost_per_durability`） | ― |

アップグレード費用は Lv.1→Lv.2 が 100E、以降 200E・400E・800E と倍々で上がります（Lv.4→Lv.5 は 800E）。最大レベルに達した項目は「最大レベル!」と表示され、クリックしてもアップグレードされません。

!!! note "車両ごとのカスタム上限"
    各車種にはアップグレード上限があります。スポーツカーは Lv.5、SUVは Lv.3、バンは Lv.2 までしか上げられません。長期的に強化したいならスポーツカーが有利です。

### カラーカスタマイズ

アップグレードGUIで「カラーカスタマイズ」をクリックすると、**カラーGUI**（タイトル「★ カラーカスタマイズ ★」）が開きます。

選べる色は次の12色です。1回の変更につき **50エメラルド** が必要です。

> 赤・オレンジ・黄・黄緑・緑・水色・青・紫・マゼンタ・ピンク・白・灰

### 修理

アップグレードGUIの「車両修理」アイコン（金床）をクリックすると、耐久値が **全回復** します。費用は失った耐久値1ポイントあたり `repair.cost_per_durability`（既定 1E）です。耐久値が100ならクリックしても費用はかかりません。

## 所持車両の管理（運営に依頼）

`/vehicle` コマンドは **OP 限定** です。一覧表示・召喚・情報表示・削除などは運営に依頼してください。OP 側で以下のコマンドを実行することになります。

| コマンド（OP が実行） | 説明 |
|---|---|
| `/vehicle list` | プレイヤーの所持車両一覧（ID・表示名・耐久値・燃料） |
| `/vehicle spawn <ID>` | 指定 ID の車両を周囲に召喚（燃料 0 では召喚不可） |
| `/vehicle info <ID>` | 車種・座席数・耐久値・燃料・各アップグレードLv・走行距離・ブースト回数 |
| `/vehicle delete <ID> confirm` | 車両を完全削除（取り消し不可、要 `confirm`） |
| `/vehicle upgrade` | アップグレードGUI（所持車両の先頭1台が対象） |

!!! tip "プレイヤーが自分でできること"
    プレイヤーは `[Vehicle]` 看板から購入GUI を、運転中の車両でアップグレードGUI を（OPが召喚した状態で開く）操作できます。日常的な購入・カスタマイズは看板＋GUI 経由で完結し、車両の召喚や ID 管理だけ OP に依頼する運用になります。

## よくある質問

??? question "車両カタログが手に入りません"
    `customvehicles.catalog` は既定で OP のみが持つ権限です。サーバー独自の配布手段（ショップ・スタッフ配布など）があるかは運営に確認してください。OPは `/vehicle catalog` で自分のインベントリに追加できます。プレイヤーはカタログを持っていなくても `[Vehicle]` 看板から購入GUI を開けます。

??? question "`/vehicle` を打ったら『権限がありません』と出る"
    仕様です。`/vehicle` 系コマンドはすべて **OP 専用**（`customvehicles.admin` が必要）。プレイヤーは `[Vehicle]` 看板またはカタログから購入GUI を開いてください。車両の召喚や情報確認は OP に依頼します。

??? question "購入できません（エメラルド不足と表示される）"
    支払いは CasinoPlugin の `EmeraldAPI` から行われます。CasinoPlugin 内でのエメラルド残高を確認し、不足分を入金してください。CasinoPlugin が導入されていないサーバーでは購入そのものが動作しません。

??? question "右クリックでブーストできません"
    手に **ブロック** や **対話可能なアイテム**（クラフター系など）を持っていると、誤発動防止のため右クリックが無視されます。素手や剣などに持ち替えてからもう一度試してください。また、運転席（座席0）に座っていない場合もブースト・ジャンプは発動しません。

??? question "ブースト／ジャンプを連発できません"
    クールダウン制です（既定 ブースト10秒・ジャンプ5秒）。クールダウン中は「残り◯秒」のメッセージが出ます。

??? question "燃料が足りないと言われます"
    ブースト・ジャンプは1回ごとに **エメラルドを燃料として消費** します（既定 ブースト2E・ジャンプ1E）。CasinoPlugin の残高を補充してください。

??? question "Shiftで降りたら車が消えました"
    仕様です。運転席でShiftすると車両エンティティ自体が削除されます。再び乗るには `/vehicle spawn <ID>` で召喚し直してください。

??? question "アップグレードしたい車両を切り替えたい"
    現状 `/vehicle upgrade` は **所持車両の先頭（最初に作った1台）** が対象です（複数車両の選択GUIは未実装）。別の車両を強化したい場合は、対象でない車両を `/vehicle delete <ID> confirm` で整理する必要があります。実行は慎重に行ってください。

---

このプラグインの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
