<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# モブボール ― 遊び方 { .page-player #mobball-player }

!!! success "このプラグインでできること"
    - モブをボールに入れて持ち運ぶ
    - 好きな場所で出す
    - 村人・動物・モンスターなど、ほとんどのモブを捕まえる

!!! tip "ここが魅力"
    - 村人をボートやトロッコで運ぶ苦労がなくなる
    - 取引内容や名前もそのまま残るので、大事なモブも安心

モブをボールに入れて持ち歩けるプラグインです。**捕獲ボール** という 1 種類のボールで、村人から動物・モンスターまで幅広く捕まえて、好きな場所で解放できます。

<!-- 図:mb_steps -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.5)"><circle cx="0" cy="0" r="12" fill="#2f8f7a" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-6 -5Q-3 -9 1 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>空のボール</b><span>手に持つ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-18 4) scale(0.9)"><circle cx="0" cy="0" r="12" fill="#2f8f7a" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-6 -5Q-3 -9 1 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1.1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/></g><path d="M-4 2H2" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>右クリック</b><span>捕まえたいモブに</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.5)"><circle cx="0" cy="0" r="12" fill="#2f8f7a" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-6 -5Q-3 -9 1 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="1" r="4.5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>中身入り</b><span>そのまま持ち運べる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-19 6) scale(0.9)"><circle cx="0" cy="0" r="12" fill="#2f8f7a" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-6 -5Q-3 -9 1 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(14 0) scale(1.1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/></g><path d="M-28 22H30" fill="none" stroke="var(--f-g)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>右クリック</b><span>置きたい場所に出す</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 対象モブ | あらゆるモブ（Mob）― 村人・動物・モンスターなど（ボス・プレイヤーは除く） |
    | ボールの入手 | OP からの配布のみ（`/mobball give`、`/mb give`） |
    | 捕獲方法 | 空の捕獲ボールを持ってモブを右クリック |
    | 解放方法 | 中身入りボールで地面・空中を右クリック |
    | 保持されるデータ | 捕獲時にモブの全データ（取引・装備・体力・名前など）をそのまま保存 |

## どんなプラグイン？

MobBall は **1 種類の捕獲ボール** で、あらゆるモブを「箱詰め」して持ち運べるプラグインです。空のボールと中身入りボールは **同じ素材（エンダーパール風）** で、表示名で見分けます。

| ボールの状態 | 見た目 | できること |
|---|---|---|
| **空ボール** | エンダーパール（光ったエフェクト＋「捕獲ボール (空)」表記） | モブを右クリックで捕獲 |
| **中身入りボール** | エンダーパール（「捕獲ボール: 〈モブ名〉」表記） | 空中・ブロックを右クリックで解放 |

!!! tip "全データがそのまま保存される"
    捕獲ボールは、捕まえたモブの **全 NBT データ** を保存します。村人の取引内容・職業・レベル、動物の年齢や体力、カスタム名などが、解放したときにそのまま復元されます。追加コマンドを叩く必要はありません。

## ボールの入手

捕獲ボールは、**プレイヤーは自分では作れません**（クラフトレシピはありません）。OP から配布してもらう形になります。

```text title="捕獲ボールの入手を依頼するコマンド（OP のみ実行可）"
/mobball give [プレイヤー] [個数]
```

!!! note "見た目で見分ける"
    - **空ボール**：エンダーパールに光ったエフェクト。表示名は「捕獲ボール (空)」。
    - **中身入りボール**：同じエンダーパール。表示名が「捕獲ボール: 〈捕まえたモブ名〉」になります。

## モブの捕獲方法

<!-- 図:mb_ok -->
<figure class="fig"><svg viewBox="0 0 360 148" role="img" aria-label="捕まえられるものと捕まえられないもの"><rect x="4" y="4" width="172" height="140" rx="10" fill="var(--f-pan)" stroke="var(--f-g)" stroke-width="2"/><circle cx="24" cy="24" r="10" fill="var(--f-g)"/><path d="M20.4 24L23 27L28 21" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="42" y="29" font-size="12.5" fill="var(--f-g)" text-anchor="start" font-weight="700">捕まえられる</text><g transform="translate(38 74) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/></g><g transform="translate(90 74) scale(1)"><rect x="-15" y="-8" width="24" height="14" rx="2" fill="#f0f0f0" stroke="#3a3f4a" stroke-width="1.2"/><rect x="7" y="-14" width="11" height="11" rx="2" fill="#e7c9b5" stroke="#3a3f4a" stroke-width="1.2"/><rect x="-12" y="6" width="5" height="9" rx="0" fill="#3a3f4a"/><rect x="2" y="6" width="5" height="9" rx="0" fill="#3a3f4a"/></g><g transform="translate(142 74) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#6ba35c"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#2f8f93"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><text x="38" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">村人</text><text x="90" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">動物</text><text x="142" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">モンスター</text><text x="90" y="132" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">取引・装備・名前もそのまま</text><rect x="184" y="4" width="172" height="140" rx="10" fill="var(--f-pan)" stroke="var(--f-r)" stroke-width="2"/><circle cx="204" cy="24" r="10" fill="var(--f-r)"/><path d="M201 21L207 27M207 21L201 27" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="222" y="29" font-size="12.5" fill="var(--f-r)" text-anchor="start" font-weight="700">捕まえられない</text><g transform="translate(218 74) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(270 74) scale(1)"><path d="M-18 6L-8 -12L0 -4L8 -12L18 6L8 2L0 12L-8 2Z" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><rect x="-5" y="-5" width="3" height="3" rx="0" fill="#ffffff"/><rect x="2" y="-5" width="3" height="3" rx="0" fill="#ffffff"/></g><g transform="translate(322 74) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/><g transform="translate(0 -32) scale(0.55)"><rect x="-16" y="-9" width="32" height="18" rx="5" fill="var(--f-bg)" stroke="#3a3f4a" stroke-width="2"/><text x="0" y="6" font-size="16" fill="var(--f-ink)" text-anchor="middle" font-weight="700">…</text></g></g><text x="218" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">プレイヤー</text><text x="270" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">ボス</text><text x="319" y="108" font-size="10.5" fill="var(--f-ink)" text-anchor="middle">取引中の村人</text></svg></figure>
<!-- /図 -->

1. 空の捕獲ボールをメインハンドに持つ。
2. 捕獲したいモブを **右クリック** する。
3. 成功すると、モブがその場で消え、手持ちの空ボールが 1 個消費されて **中身入りボール** がインベントリに追加されます。

!!! warning "捕獲できないケース"
    - 対象が **モブ（Mob）以外**（プレイヤー・防具立て・アイテムフレーム・トロッコなど）だと捕獲できません。これらに右クリックしても何も起きず、通常の操作がそのまま通ります。
    - **ボス**（エンダードラゴン・ウィザーなど）は既定で捕獲できません（「&cボスは捕獲できません。」と表示）。
    - 既定では **取引画面を開いている村人は捕獲不可** です（「&c取引中の村人は捕獲できません。」と表示）。
    - 運営が **捕獲成功率** を 100% 未満に設定している場合は失敗することもあります。失敗してもボールは消費されません。

## モブの解放方法

1. 中身入りのボールをメインハンドに持つ。
2. **空中またはブロック** を右クリックする（モブや他のエンティティに対してではなく）。
3. クリックしたブロックの上、または自分の正面にモブがスポーンします。
4. 中身入りボールが 1 個消費され、**空のボール** が手に入ります。

!!! tip "解放後のデータ"
    解放したモブは、捕獲時のデータ（村人の取引・職業・レベル・経験値、動物の年齢、体力、カスタム名など）をそのまま保持した状態でスポーンします。村人の取引を手動で戻すような作業は不要です。

## 保持されるデータ

捕獲ボールは、モブの状態を **エンティティの全 NBT** としてボールの中に保存します。そのため、おおむね次のようなデータがそのまま復元されます。

| データ | 保存 |
|---|---|
| 村人の取引内容（レシピ全件） | ✅ |
| 村人の職業・レベル・バイオームタイプ・経験値 | ✅ |
| 体力 | ✅ |
| 装備・手持ちアイテム | ✅ |
| カスタム名 | ✅ |
| 年齢（子供／大人）・繁殖クールダウン等 | ✅ |

!!! note "UUID は再生成されます"
    解放されたモブは元の個体そのものではなく、保存データから復元された新しい個体です（内部 UUID は付け直されます）。見た目・能力・取引などのデータは引き継がれますが、UUID で個体を管理している別プラグインがある場合はご注意ください。

## プレイヤー用コマンド

```text title="ヘルプを表示（引数なし）"
/mobball
```

```text title="捕獲ボールを付与（OP のみ・mobball.give 権限）"
/mobball give [プレイヤー] [個数]
```

!!! info "統合管理コマンド `/mobball`（`/mb`）について"
    `/mobball` には管理者向けに `modules`（モジュール一覧）・`reload`（config リロード）・`version`（バージョン表示）も用意されています。プレイヤー側で叩く機会は通常ありません。詳細は OP・運営向けページを参照してください。

## よくある質問

??? question "どんなモブを捕まえられますか？"
    村人・動物・モンスターなど、ほぼすべての **モブ（Mob）** を捕まえられます。ただし **ボス**（エンダードラゴン・ウィザーなど）は既定で除外され、**プレイヤー・防具立て・アイテムフレーム・トロッコ** などモブ以外は対象外です。

??? question "ボールはクラフトで作れますか？"
    作れません。OP に `/mobball give` で配布してもらってください。

??? question "捕獲が失敗するとボールは減りますか？"
    減りません。成功率に外れた場合や、対象がモブでなかった場合は、空のボールがそのまま残ります（クールダウンが有効な設定では、失敗時にクールダウンだけ適用される場合があります）。

??? question "村人の取引は解放後もそのまま残りますか？"
    残ります。捕獲ボールはモブの全データを保存するため、村人の取引内容・職業・レベルなどは解放時にそのまま復元されます。旧 Monsterball のような手動の復元コマンドは不要です。

??? question "中身入りボールを右クリックしても解放されません"
    モブや他のエンティティに向かって右クリックしていませんか？ 解放は **空中またはブロックへの右クリック** で発動します。それでも反応しない場合は、`mobball.release` 権限・クールダウン・モジュールの有効状態を運営に確認してください。

??? question "捕獲ボールを投げても飛んでいきません"
    仕様です。素材はエンダーパールですが、MobBall が **投擲（テレポート）を無効化** しています。右クリックは捕獲・解放のためだけに使われます。

??? question "コマンドが「不明なコマンド」と出ます"
    capture モジュールが運営側で無効化されている可能性があります。MobBall はモジュール式で、運営がモジュール単位で ON / OFF できる仕組みです。運営にお問い合わせください。

---

このプラグインの導入・設定については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
