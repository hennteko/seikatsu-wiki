<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# LWC（チェスト保護） ― 使い方 { .page-player #lwc-player }

!!! success "このプラグインでできること"
    - チェストを自分専用にロックする
    - フレンドにだけ開けられるようにする
    - パスワードで守る

!!! tip "ここが魅力"
    - チェストは置くだけで自動でロック。何もしなくても守られる
    - 共有したい人だけを選べるので、安心して一緒に遊べる

チェストなどのブロックに **ロック（保護）** をかけて、他のプレイヤーに中身を取られないようにできます。チェストは **置いた瞬間に自動で自分専用にロック** されるので、基本は何もしなくて大丈夫です。フレンドに開けてもらいたいときだけコマンドを使います。

<!-- 図:lwc_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.3)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>チェストを置く</b><span>ふつうに置くだけ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g><g transform="translate(16 2) scale(1)"><path d="M-7 -3V-9Q-7 -16 0 -16Q7 -16 7 -9V-3" fill="none" stroke="#8d95a3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-4" width="22" height="18" rx="3" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4"/><circle cx="0" cy="4" r="2.6" fill="#3a3f4a"/><path d="M0 5V9" fill="none" stroke="#3a3f4a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>自動でロック</b><span>すぐに自分専用</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/><path d="M-13 -13L13 13M13 -13L-13 13" fill="none" stroke="var(--f-r)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>ほかの人は開けない</b><span>壊すこともできない</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-g)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>友だちを追加</b><span>/cmodify 名前</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | できること | チェスト・かまど・ドアなどのロック、フレンド共有、パスワード保護 |
    | 自動保護 | チェストは設置した時点で自動的に自分専用（private）になる |
    | 共有方法 | `/cmodify <フレンド名>` で相手を追加 |
    | 確認方法 | `/cinfo` を実行してからブロックを左クリック |

## 自動ロックのしくみ

チェストを置くと、自動で **自分だけが開けられる状態（private）** になります。看板も道具も不要です。

- 自分のチェストは今まで通り開けられます。他人のチェストは開けられません。
- 保護されたブロックは **本人（と運営）以外は破壊もできません**。
- 自動ロックをやめたい場合は `/cnolock` を実行してから設置します（もう一度実行で元に戻る）。

!!! note "コマンドの使い方"
    LWC のコマンドは、**コマンドを実行 → 対象のブロックをクリック** という流れで使います。例えば `/cinfo` と打ってからチェストを左クリックすると、そのチェストの保護情報が表示されます。

## 保護タイプ

<!-- 図:lwc_図1 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(16 2) scale(1)"><path d="M-7 -3V-9Q-7 -16 0 -16Q7 -16 7 -9V-3" fill="none" stroke="#8d95a3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-4" width="22" height="18" rx="3" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4"/><circle cx="0" cy="4" r="2.6" fill="#3a3f4a"/><path d="M0 5V9" fill="none" stroke="#3a3f4a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>プライベート</b><span>自分と追加した人だけ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-21 2) scale(0.75)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(0 2) scale(0.75)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(21 2) scale(0.75)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-g)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>パブリック</b><span>だれでも使える</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M-7 -3V-9Q-7 -16 0 -16Q7 -16 7 -9V-3" fill="none" stroke="#8d95a3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-4" width="22" height="18" rx="3" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4"/><circle cx="0" cy="4" r="2.6" fill="#3a3f4a"/><path d="M0 5V9" fill="none" stroke="#3a3f4a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><text x="0" y="4.8999999999999995" font-size="14" fill="var(--f-ink)" text-anchor="middle" font-weight="700">＊＊</text></g></svg><b>パスワード</b><span>知っている人だけ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 2) scale(0.9)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-g)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(1 2) scale(0.6)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-sub)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(21 2) scale(0.9)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>寄付</b><span>入れるのは自由。出せるのは自分だけ</span></li></ul>
<!-- /図 -->

| コマンド | タイプ | 説明 |
|---|---|---|
| `/cprivate` | プライベート | 自分（と追加した人）だけが使える。**設置時の自動保護はこれ** |
| `/cpublic` | パブリック | 誰でも使えるが、保護の解除・変更は所有者のみ。「誰にも乗っ取られたくない共用チェスト」に |
| `/cpassword <パスワード>` | パスワード | パスワードを知っている人だけ使える。開けるときは `/cunlock <パスワード>` |
| `/cdonation` | 寄付 | 誰でも入れられるが、取り出せるのは所有者のみ。アイテム回収ボックスに便利 |
| `/cdisplay` | 展示 | 誰でも中身を見られるが、出し入れはできない |

タイプを変えたいときは、一度 `/cremove` で保護を外してから付け直します。

## フレンドと共有する

`/cprivate` のままで、開けられる人を追加できます。

| コマンド | 説明 |
|---|---|
| `/cmodify <名前>` | そのプレイヤーがアクセスできるようになる |
| `/cmodify -<名前>` | アクセス権を取り消す（名前の前に `-`） |
| `/cmodify @<名前>` | 管理者として追加（その人もメンバーの追加・削除ができるようになる） |

- 複数人を一度に指定できます: `/cmodify Alice Bob`
- 保護を作るときに最初から指定もできます: `/cprivate Alice @Bob`

## 保護の管理

| コマンド | 説明 |
|---|---|
| `/cinfo` | 保護の所有者・タイプを確認 |
| `/cremove` | 保護を解除（所有者のみ） |
| `/climits` | 自分が作れる保護の上限と現在数を確認 |
| `/cunlock <パスワード>` | パスワード保護を開錠（ログインごとに必要） |

## 便利なフラグ・モード

### フラグ（保護ごとの設定）

コマンド実行後に対象ブロックをクリックして ON/OFF を切り替えます。

| コマンド | 説明 |
|---|---|
| `/credstone` | レッドストーンでの開閉を許可するか（保護ドア等で使用） |
| `/cmagnet` | 近くのドロップアイテムを自動で吸い込む |
| `/cautoclose` | 保護したドアを数秒後に自動で閉める |
| `/chopper` | ホッパーでの搬入・搬出を許可するか |

### モード（自分ごとの設定）

| コマンド | 説明 |
|---|---|
| `/cpersist` | 連続モード。同じコマンドを連打せずに複数ブロックへ続けて適用できる（もう一度実行で解除） |
| `/cnolock` | 自動ロックを一時停止 |
| `/cnospam` | 保護作成時のメッセージを非表示 |

## FAQ

??? question "チェストを壊したいのに壊せない"
    自分の保護付きチェストなら、先に `/cremove` で保護を外してから壊してください。他人のものは壊せません。

??? question "ダブルチェストにしたら片方だけ保護された？"
    ダブルチェストは 1 つの保護として扱われます。保護済みチェストに連結した場合も保護が引き継がれます。

??? question "ホッパーでアイテムが搬出されない"
    保護されたチェストは既定でホッパー搬出がブロックされます。自動仕分け装置などに使う場合は `/chopper on` を実行して対象チェストをクリックしてください。

??? question "パスワード保護なのに毎回パスワードを聞かれる"
    仕様です。ログインし直すたびに `/cunlock <パスワード>` が必要になります。

??? question "引退した人のチェストが邪魔"
    プレイヤー自身では解除できません。OP・運営に相談してください。
