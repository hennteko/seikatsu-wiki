<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# ランキング ― 遊び方 { .page-player #ranking-player }

!!! success "このプラグインでできること"
    - 採掘・釣り・討伐など7種類の記録を自動で残す
    - ランキングでほかの人と競う
    - 一定の回数ごとにエメラルドをもらう

!!! tip "ここが魅力"
    - いつもどおり遊ぶだけで記録と報酬がたまる
    - 毎月リセットされるので、誰でも上位を狙える

採掘や釣りなど、あなたの行動が自動でカウントされ、**ランキング** に反映されます。さらに、一定回数の行動を達成するたびに **エメラルド報酬** が自動で支払われます。特別な操作は不要で、いつも通りプレイするだけです。

<!-- 図:ranking_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-21 2) scale(0.75)"><g transform="rotate(40)"><rect x="-2" y="-8" width="4" height="25" rx="1" fill="#a9743f"/><path d="M-15 -6Q0 -20 15 -6Q0 -12 -15 -6Z" fill="#cfd6df" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(0 2) scale(0.75)"><path d="M-14 15L10 -15" fill="none" stroke="#a9743f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 -15Q16 -2 13 9" fill="none" stroke="var(--f-sub)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 9Q13 14 9 12" fill="none" stroke="#3a3f4a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(21 2) scale(0.75)"><g transform="translate(0 0) scale(1)"><g transform="rotate(45)"><rect x="-2.5" y="-17" width="5" height="22" rx="1" fill="#b9c3d0" stroke="#3a3f4a" stroke-width="1"/><rect x="-7" y="5" width="14" height="3.5" rx="1" fill="#3a3f4a"/><rect x="-2" y="8" width="4" height="8" rx="1" fill="#a9743f"/></g></g></g></svg><b>いつもどおり遊ぶ</b><span>採掘・釣り・討伐など</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><text x="0" y="7.699999999999999" font-size="22" fill="var(--f-g)" text-anchor="middle" font-weight="700">＋1</text></svg><b>自動で数える</b><span>7種類の記録</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><ellipse cx="0" cy="9" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="4" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="-1" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/><ellipse cx="0" cy="-6" rx="12" ry="5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2"/></g></svg><b>ごほうび</b><span>決まった回数ごとに</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-10 -15H10V-5Q10 5 0 6Q-10 5 -10 -5Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -12H-16Q-16 -2 -9 -2M10 -12H16Q16 -2 9 -2" fill="none" stroke="#e8b22e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.5" y="6" width="5" height="6" rx="0" fill="#e8b22e"/><rect x="-9" y="12" width="18" height="5" rx="1" fill="#a9743f" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>ランキング</b><span>毎月1日にリセット</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | カウントされる統計 | 採掘・釣り・設置・食事・討伐・レベル・与ダメージ（7種） |
    | できること | 自分の統計確認・ランキング表示 |
    | 報酬 | 一定回数の行動ごとにエメラルドが自動で入る |
    | リセット | 毎月1日に統計が自動リセット |
    | メインコマンド | `/ranking`（エイリアス `/rank` ほか・**OP限定**） |
| 一般プレイヤーの確認方法 | **マイステータス看板を右クリック** または **ランキング看板を見る** |

!!! warning "コマンドは原則OP限定です"
    本プラグインの `/ranking` 系コマンドは **すべて OP のみ実行可能** です（実装側で `sender.isOp()` のチェックが行われます）。一般プレイヤーは、運営が設置した **マイステータス看板を右クリック** することで自分の統計GUIを開けます。ランキングはマップ各所の **ランキング看板** で確認してください。

!!! info "ミニゲームのランキングとは別です"
    ここで説明しているのは、採掘や釣りなどの回数を競うランキングです。各ミニゲームの順位は `/〇〇 ranking`（例：`/bedwars ranking`）で見られます。

## カウントされる統計の種類

<!-- 図:ranking_図1 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="rotate(40)"><rect x="-2" y="-8" width="4" height="25" rx="1" fill="#a9743f"/><path d="M-15 -6Q0 -20 15 -6Q0 -12 -15 -6Z" fill="#cfd6df" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>採掘</b><span>壊した数</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M-14 15L10 -15" fill="none" stroke="#a9743f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 -15Q16 -2 13 9" fill="none" stroke="var(--f-sub)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 9Q13 14 9 12" fill="none" stroke="#3a3f4a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>釣り</b><span>釣った回数</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><rect x="-12.0" y="-12.0" width="24" height="24" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9.5" y="-9.5" width="19" height="4" rx="1" fill="#ffffff" opacity=".35"/></svg><b>設置</b><span>置いた数</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M-12 2Q-12 -11 2 -10Q15 -8 12 3Q8 12 -2 9Q-12 10 -12 2Z" fill="#b5524a" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>食事</b><span>食べた回数</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#6ba35c"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#2f8f93"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></svg><b>討伐</b><span>倒した数</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1)"><path d="M0 -14L4 -5L14 -4L6 3L9 13L0 8L-9 13L-6 3L-14 -4L-4 -5Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>レベル</b><span>今のレベル</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M0 -17L4 -7L14 -12L9 -2L18 3L8 6L10 16L0 10L-10 16L-8 6L-18 3L-9 -2L-14 -12L-4 -7Z" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>与ダメージ</b><span>与えた合計</span></li></ul>
<!-- /図 -->

Ranking は次の7種類の統計を自動でカウントします。

| 統計 | 内容 | 数え方 |
|---|---|---|
| ⛏ 採掘 | ブロックを破壊した数 | ブロック |
| 🎣 釣り | 釣りで魚（アイテム）を釣り上げた回数 | 回 |
| 🧱 設置 | ブロックを設置した数 | ブロック |
| 🍖 食事 | 食べ物を食べた回数 | 個 |
| ⚔ 討伐 | モンスターなどを倒した数 | 体 |
| ⭐ レベル | 現在の経験値レベル | Lv |
| 💥 与ダメージ | エンティティに与えたダメージの合計 | ダメージ |

!!! note "カウントされないケース"
    クリエイティブモードでの採掘・設置はカウントされません。釣りは魚やアイテムを釣り上げた成功時のみカウントされます。食事はポーションなどではなく「食べられるアイテム」のみが対象です。討伐・与ダメージは **対プレイヤー（PvP）は対象外** で、モンスターなどへの行動だけがカウントされます。

## 自分の統計を見る

**一般プレイヤーは「マイステータス看板」を右クリック** すると、専用のGUIが開いて自分の統計を確認できます。GUI には各統計の累計や、報酬が有効な統計の「次の報酬まであと何回」などが表示されます。

OP（運営）の場合のみ、`/ranking` を引数なしで実行すると同等の統計をチャットに表示できます。

- 各統計の累計と、報酬が有効な統計では「次の報酬まであと何回」かが表示されます。
- 採掘順位（自分が採掘で何位か）も表示されます。
- 「よく掘るブロック TOP5」「よく討伐するMob TOP5」も合わせて表示されます。

| 手段 | 対象 | 説明 |
|---|---|---|
| マイステータス看板を右クリック | 全員 | GUIで自分の統計を確認（プレイヤー推奨） |
| `/ranking` / `/ranking stats` | OP のみ | チャットに自分の全統計を表示 |

## ランキングを見る

ランキングは **マップ各所に設置された「ランキング看板」** で確認するのが基本です。看板には統計ごとの上位プレイヤーが表示され、一定間隔で自動更新されます。

OPの場合のみ、以下のコマンドでもランキングを表示できます。

| コマンド | 対象 | 説明 |
|---|---|---|
| `/ranking ranking [種類] [人数]` | OP のみ | 指定した統計のランキングを表示 |
| `/ranking top [種類] [人数]` | OP のみ | 同上（`ranking` と同じ動作） |

- 種類を省略すると **採掘** のランキングになります。
- 種類に指定できるのは `mining` `fishing` `placing` `eating` `killing` `level` `damage` です。
- 例：`/ranking ranking fishing 10` で釣りランキングの上位10人を表示します。
- `ranking` は人数を1～100の範囲で指定できます（省略時は `ranking.display-limit`／既定10人）。
- 1位は金色、2位は灰色、3位は青色（DARK_AQUA）で強調表示されます。

## 月次リセットと報酬

### 月次リセット

統計データは **毎月1日（日本時間）に自動でリセット** されます。

- リセット時、前月のランキングは運営側のフォルダにアーカイブ（保存）されます。
- リセットが実行されると、全体チャットに月次リセットのお知らせが流れます。
- リセット後は全員の統計が0からの再スタートになります。毎月ランキング上位を狙えます。

### エメラルド報酬

報酬が有効な統計では、**一定回数の行動ごとにエメラルドが自動で支払われます**。報酬は CasinoPlugin の銀行口座（残高）に直接入ります。

- 例（初期設定）：採掘は20ブロックごとに1エメラルド、釣りは30回ごとに1エメラルド、討伐は50体ごとに2エメラルド。
- 報酬を受け取ると、チャットにメッセージが表示され、効果音が鳴ります。
- どの統計に報酬が付くか、何回ごとにいくら貰えるかは **サーバーの設定によって変わります**。詳しくは運営にご確認ください。

!!! warning "報酬が受け取れないとき"
    報酬は CasinoPlugin（EmeraldAPI）を経由して支払われます。CasinoPlugin が停止しているなどで利用できない場合、報酬は支払われず、その旨のメッセージが表示されることがあります。その際は運営にご連絡ください。

## プレイヤー用の操作（コマンドなし）

一般プレイヤーがランキング系コマンドを叩いても、現バージョンでは **「このコマンドはOPのみ実行可能です」** と表示されます。代わりに次の方法で確認します。

| 操作 | 説明 |
|---|---|
| マイステータス看板を右クリック | 自分の統計GUIが開く |
| ランキング看板を見る | 統計ごとの上位プレイヤーが表示される |

OP向けに以下のコマンドが用意されています（参考）。

| コマンド | 説明 |
|---|---|
| `/ranking` | 自分の全統計を表示（OPのみ） |
| `/ranking stats` | 自分の統計を表示（OPのみ） |
| `/ranking ranking [種類] [人数]` | ランキングを表示（OPのみ） |
| `/ranking top [種類] [人数]` | ランキングを表示（OPのみ・`ranking` と同じ） |
| `/ranking help` | ヘルプを表示（OPのみ） |

!!! note "コマンドのエイリアス"
    `/ranking` は `/rank` `/miningrank` `/mrank` `/digcount` でも実行できます。どれを使っても動作は同じで、OP限定の制限も変わりません。

## よくある質問

??? question "統計が増えていません"
    クリエイティブモードでの採掘・設置はカウントされません。サバイバル（またはアドベンチャー）モードでプレイしているか確認してください。釣りは魚やアイテムを釣り上げた成功時のみ、食事は「食べられるアイテム」のみがカウント対象です。

??? question "エメラルド報酬が入りません"
    報酬はすべての統計に付くわけではありません。サーバーの設定で報酬が無効になっている統計（設置・食事・レベル・与ダメージなど）では報酬は支払われません。また、報酬は CasinoPlugin の口座へ入金されるため、CasinoPlugin が動作している必要があります。

??? question "ランキングがリセットされました"
    統計は毎月1日に自動でリセットされる仕様です。前月の記録は運営側に保存されています。毎月新しい気持ちで上位を目指せます。

??? question "他のプレイヤーの統計を見たいです"
    `/ranking stats <プレイヤー名>` で他人の統計を見られますが、これには専用の権限が必要で、通常は運営スタッフのみが使用できます。

??? question "PvPで倒した相手は討伐数に入りますか？"
    入りません。討伐数・与ダメージは対モンスターなどの行動のみがカウントされ、プレイヤー同士の戦闘（PvP）は対象外です。

---

このプラグインの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
