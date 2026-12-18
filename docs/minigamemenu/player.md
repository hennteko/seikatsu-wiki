<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# MiniGameMenu（ミニゲームメニュー）― 使い方 { .page-player #minigamemenu-player }

!!! success "このプラグインでできること"
    - メニューから遊びたいゲームを選んで参加する
    - マルチ・ソロ・協力の遊び方ごとにゲームを探す
    - ゲームごとのランキングを見る
    - まったりMMO への移動や、スポーン地点への移動をする

!!! tip "ここが魅力"
    - コマンドを覚えなくても、選ぶだけで全部のゲームに行ける
    - 人が待っているゲームは光るので、すぐに一緒に遊べる

ホットバーのメニューブックからメニューを開き、遊びたいミニゲームの **参加ボタン** を押すだけで、そのゲームのロビーへ行けます。各ゲームのコマンドを覚える必要はありません。

<!-- 図:minigamemenu_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fbf8ec" stroke="#3a3f4a" stroke-width="1.3"/><path d="M-7 -8H7M-7 -2H7M-7 4H3" fill="none" stroke="#8d95a3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>メニューを持つ</b><span>ホットバーの右はし</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-6 -12L-6 8L-1 4L3 12L7 10L3 2L10 1Z" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>右クリック</b><span>統合版は長押し</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><rect x="-26.0" y="-14.0" width="12" height="12" rx="1" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1"/><rect x="-12.5" y="-14.0" width="12" height="12" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="1.0" y="-14.0" width="12" height="12" rx="1" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1"/><rect x="14.5" y="-14.0" width="12" height="12" rx="1" fill="var(--f-y)" stroke="#3a3f4a" stroke-width="1"/><rect x="-26.0" y="-0.5" width="12" height="12" rx="1" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1"/><rect x="-12.5" y="-0.5" width="12" height="12" rx="1" fill="var(--f-c)" stroke="#3a3f4a" stroke-width="1"/><rect x="1.0" y="-0.5" width="12" height="12" rx="1" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1"/><rect x="14.5" y="-0.5" width="12" height="12" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/></svg><b>ゲームを選ぶ</b><span>たくさんの中から</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><rect x="-2.5" y="2" width="5" height="18" rx="1" fill="#a9743f"/><rect x="-20" y="-17" width="40" height="22" rx="2" fill="#c9964f" stroke="#3a3f4a" stroke-width="1.4"/><text x="0" y="-1.5" font-size="11.5" fill="#3a3f4a" text-anchor="middle" font-weight="700">参加</text></g></svg><b>参加を押す</b><span>ロビーへ移動</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 開き方 | メニューブック（「生活鯖メニュー」）を **右クリック**（統合版は長押し）、または `/mgmenu` |
    | 1段目 | MattariMMO に移動／マルチ／ソロ／協力／全部／ランキング／ページ送り |
    | 参加 | ゲームの右にある参加ボタンを押す → そのゲームのロビーへ |
    | 2段目の左 | 共通スポーン・スポーン地点の一覧 |

## メニューの開き方

- **メニューブックを右クリック** — 入室時にホットバー9番目（右端）に配られる **「生活鯖メニュー」** を右クリック（統合版は長押し）すると開きます。
- **コマンド** — チャットで `/mgmenu` と入力しても開きます（`/menu`・`/mgm`・`/ミニゲーム` も使えます）。

!!! tip "メニューブックは捨てられません"
    ドロップやインベントリ外への移動はできません。なくしても、入り直すと配り直されます。ゲームのロビーにいる間は、ほかの持ち物と一緒に預かられ、離脱すると戻ります。

## 画面の見方

### 1段目（切り替えボタン）

| ボタン | 内容 |
|---|---|
| **MattariMMO に移動**（左上） | まったりMMO のワールドへ移動します。くわしくは [まったりMMO](../mmo/index.md) |
| **マルチモード**（鉄の剣） | みんなで遊ぶゲームの一覧。押すとマルチのロビーへ参加します |
| **ソロモード**（頭） | ひとりで遊べるゲームの一覧（`/〇〇 solo`） |
| **協力モード**（ケーキ） | 協力して遊ぶゲームの一覧（`/〇〇 coop`） |
| **全部**（本棚） | マルチ → 協力 → ソロの順に、すべて並べます |
| **ランキング（全ゲーム）**（金ブロック） | ランキングのあるゲームの一覧。ゲームを押すと、そのゲームのランキング（今月／累計）が開きます |
| **◀ 前のページ／次のページ ▶** | ゲームが多いときにページを切り替えます |

いま表示している切り替えボタンは光り、「（表示中）」と出ます。

### 2段目から下（ゲームの一覧）

- 各ゲームは **アイコン** と、その右の **参加ボタン** で1組です。参加ボタンを押すと、そのゲームのロビーへ移動します（`/〇〇 join` と同じ）。
- **ロビーで人が待っているゲーム** は前のほうに並び、参加ボタンが光ります。ボタンの名前に「待機中 ○人・あと○人で開始」のように出ます。
- ステージやコースを選ぶゲームは、ステージごとに参加ボタンが出ます。
- 開始・離脱は、ロビーの看板か `/〇〇 start`・`/〇〇 leave` で行います。

### スポーン地点（2段目の左）

ランキング以外のページでは、2段目の左にスポーン用のボタンがあります。

- **共通スポーン**（赤いベッド） … 押すと共通スポーンへ移動します（`/spawn`）。
- **スポーン地点を開く**（エンダーパール） … 登録した地点の一覧が開きます。
    - 番号のベッドを押すと、その地点へ移動します（`/spawn 1` など）。
    - 「今いる場所を登録する」を押してから番号を押すと、今いる場所をその番号に登録します（`/spawn set 1` など）。
    - 「登録した地点の一覧」を押すと、チャットに一覧が出ます（`/spawn list`）。

## ランキングの見方

1. メニューの1段目の **ランキング（全ゲーム）** を押します。
2. 見たいゲームのアイコンを押すと、そのゲームのランキング画面が開きます（`/〇〇 ranking` と同じ）。
3. 今月と累計（歴代）の上位が見られます。今月の分は毎月1日にリセットされます。

## よくある質問

??? question "メニューブックをなくしました"
    入り直すと自動で配り直されます。`/mgmenu` でもメニューを開けます。

??? question "遊びたいゲームが一覧にありません"
    切り替えボタンを確かめてください。ソロや協力だけのゲームは、マルチモードには出ません。「全部」を押すと、すべてのゲームが並びます。

??? question "ランキングに出てこないゲームがあります"
    ランキングのあるゲームだけが並びます。

??? question "コマンドからも開けますか？"
    はい。`/mgmenu`（または `/menu`・`/mgm`・`/ミニゲーム`）で開けます。

---

このメニューの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../index.md){ .md-button }
