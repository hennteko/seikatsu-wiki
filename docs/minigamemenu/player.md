<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# MiniGameMenu（ミニゲームメニュー）― 使い方 { .page-player #minigamemenu-player }

!!! success "このプラグインでできること"
    - メニューから遊びたいゲームを選んで参加する
    - ゲームを抜ける・始める
    - スポーン移動などの便利ボタンを使う

!!! tip "ここが魅力"
    - コマンドを覚えなくても、選ぶだけで全部のゲームに行ける
    - どんなゲームがあるかを眺めて、次の遊びを見つけられる

専用アイテムやコマンドからメニューを開き、遊びたいミニゲームを選んでワンクリックで **参加・離脱・開始** できます。各ゲームのコマンドを覚える必要はありません。

<!-- 図:minigamemenu_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fbf8ec" stroke="#3a3f4a" stroke-width="1.3"/><path d="M-7 -8H7M-7 -2H7M-7 4H3" fill="none" stroke="#8d95a3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>メニューを持つ</b><span>ホットバーの右はし</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-6 -12L-6 8L-1 4L3 12L7 10L3 2L10 1Z" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>右クリック</b><span>統合版は長押し</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><rect x="-26.0" y="-14.0" width="12" height="12" rx="1" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1"/><rect x="-12.5" y="-14.0" width="12" height="12" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/><rect x="1.0" y="-14.0" width="12" height="12" rx="1" fill="var(--f-b)" stroke="#3a3f4a" stroke-width="1"/><rect x="14.5" y="-14.0" width="12" height="12" rx="1" fill="var(--f-y)" stroke="#3a3f4a" stroke-width="1"/><rect x="-26.0" y="-0.5" width="12" height="12" rx="1" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1"/><rect x="-12.5" y="-0.5" width="12" height="12" rx="1" fill="var(--f-c)" stroke="#3a3f4a" stroke-width="1"/><rect x="1.0" y="-0.5" width="12" height="12" rx="1" fill="var(--f-r)" stroke="#3a3f4a" stroke-width="1"/><rect x="14.5" y="-0.5" width="12" height="12" rx="1" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1"/></svg><b>ゲームを選ぶ</b><span>たくさんの中から</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><rect x="-2.5" y="2" width="5" height="18" rx="1" fill="#a9743f"/><rect x="-20" y="-17" width="40" height="22" rx="2" fill="#c9964f" stroke="#3a3f4a" stroke-width="1.4"/><text x="0" y="-1.5" font-size="11.5" fill="#3a3f4a" text-anchor="middle" font-weight="700">参加</text></g></svg><b>参加を押す</b><span>ロビーへ移動</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 開き方 | 「生活鯖メニュー」の紙を **右クリック**、または `/mgmenu` |
    | 一覧画面 | カテゴリ（ミニゲーム・カジノ）ごとにゲームが並ぶ |
    | 操作 | ゲームを選ぶ → 参加 / 離脱 / 開始ボタンをクリック |
    | 便利ボタン | スポーン移動・倉庫アイテム入手などをメニューから実行 |

## メニューの開き方

メニューは2通りの方法で開けます。

- **メニューアイテムを右クリック** — 入室時に配られる **「生活鯖メニュー」** の紙（既定でホットバー右端のスロット）を右クリックすると一覧GUIが開きます。
- **コマンド** — チャットで `/mgmenu` と入力しても開きます（エイリアス `/menu`・`/mgm`・`/ミニゲーム` も使えます）。

!!! tip "メニューアイテムは捨てられません"
    メニューアイテムは **ドロップやインベントリ外への移動が禁止** されています。誤って失う心配はなく、なくしても入室時に再配布されます。

## 一覧画面（第1画面）の見方

メニューを開くと、ミニゲームの一覧が表示されます。

- **左端の列** … 各 **カテゴリの見出し**（ミニゲーム・カジノ）です。同じ行の右側に、そのカテゴリのゲームが並びます。
- **各ゲームのアイコン** … クリックすると、そのゲームの操作画面（第2画面）が開きます。
- **スポーン地点（2段目の左）** … どのページでも、ゲームの前にベッドと青いボタンがあります。
    - **ベッド（共通スポーン）** … 押すと共通スポーンへ移動します（`/spawn`）。
    - **スポーン地点を開く** … 登録した地点の一覧が開きます。番号のベッドを押すとその地点へ移動します（`/spawn 1` など）。「今いる場所を登録する」を押してから番号を押すと、今いる場所をその番号に登録します（`/spawn set 1` など）。「登録した地点の一覧」でチャットに一覧が出ます。
- **右下の「閉じる」** … バリアブロックのボタンで、メニューを閉じます。

## 参加・離脱・開始の操作

一覧でゲームを選ぶと、そのゲーム専用の **操作画面（第2画面）** が開きます。

- **▶ 参加する** … そのゲームに参加します。
- **◀ 離脱する** … 参加中のゲームから抜けます。
- **⚑ 開始する** … ゲームを開始します。
- **« 戻る** … 一覧画面に戻ります。

ボタンを押すと自動でメニューが閉じ、対応するコマンドが実行されます。

!!! note "ゲームによって出るボタンは変わります"
    ボタンは **設定されている操作だけ** が表示されます。たとえば「開始」コマンドを持たないゲームでは「開始する」ボタンは出ません。カジノ系の多くは「参加（入場）」のみです。

## 収録ミニゲーム

メニューには次のカテゴリ・ゲームが標準で並びます（OPの設定で変更される場合があります）。

??? question "ミニゲームカテゴリ（24種）"
    LOL（MOBA）／かくれんぼ／スプラトゥーン／ドロケイ／残機制PVP／雪合戦／雪鬼／青鬼／色鬼／ベッドウォーズ／PVP（1v1）／TNTラン／アスレタイマー／バトルロイヤル／ボンバーマン／マリカー／人狼／釣りイベント／雪クラフト／2D宝探し／人狼RPG／デドバ／エリトラレース／スナイパー

??? question "カジノ・ギャンブルカテゴリ（8種）"
    ブラックジャック／ポーカー／スロット／宝くじ／チンチロ／クイズ／競馬／育成競馬

## 便利ボタン（ユーティリティ）

一覧画面の下段には、ミニゲーム以外のよく使う操作ボタンも並びます（クリックで即実行）。

- **初期スポーン** … ワールドの初期リスポーン地点へ移動します。
- **スポーン1〜5** … 自分で登録した地点へ移動します（`/spawn set 1` などで登録）。
- **共有倉庫の棒を入手** … グローバルストレージを開く棒を受け取ります。
- **個人倉庫の本を入手** … 個人ストレージを開く本を受け取ります。

## よくある質問

??? question "メニューを開く紙をなくしました"
    再入室すると自動で配り直されます。OPに `/mgmenu give` で配ってもらうこともできます。

??? question "ボタンを押しても反応しないゲームがあります"
    そのゲームに対応する操作（例: 開始）が設定されていない場合、ボタン自体が表示されません。また、対象ゲームが満員・進行中などの場合は、そのゲーム側のメッセージが表示されます。

??? question "コマンドからも開けますか？"
    はい。`/mgmenu`（または `/menu`・`/mgm`・`/ミニゲーム`）で開けます。

---

このメニューの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../index.md){ .md-button }
