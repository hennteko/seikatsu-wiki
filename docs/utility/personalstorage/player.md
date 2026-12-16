<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# 個人ストレージ ― 使い方 { .page-player #personalstorage-player }

!!! success "このプラグインでできること"
    - 自分だけの倉庫に、アイテムを預ける
    - 本を右クリックするだけで、いつでも倉庫を開く

!!! tip "ここが魅力"
    - 中身はほかの人から見えないので、大事な物も安心
    - 1種類あたりの数に上限が無く、たくさん入る

自分専用の大容量倉庫です。配布された **「個人ストレージ」の本** から開き、アイテムを種類ごとに上限なく保管できます。

<!-- 図:personalstorage_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><rect x="-13" y="-16" width="26" height="32" rx="2" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9" y="-16" width="2.5" height="32" rx="0" fill="#3a3f4a" opacity=".35"/><rect x="-3" y="-9" width="12" height="3" rx="1" fill="#ffffff"/><rect x="-3" y="-3" width="9" height="3" rx="1" fill="#ffffff"/></g></svg><b>本を持つ</b><span>運営からもらう</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-6 -12L-6 8L-1 4L3 12L7 10L3 2L10 1Z" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>右クリック</b><span>自分の倉庫が開く</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 2) scale(0.9)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(1 2) scale(0.6)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-sub)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(21 2) scale(0.9)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>しまう</b><span>Shift＋クリック</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M-7 -3V-9Q-7 -16 0 -16Q7 -16 7 -9V-3" fill="none" stroke="#8d95a3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-4" width="22" height="18" rx="3" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.4"/><circle cx="0" cy="4" r="2.6" fill="#3a3f4a"/><path d="M0 5V9" fill="none" stroke="#3a3f4a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>自分だけ</b><span>ほかの人は見られない</span></li></ol>
<!-- /図 -->

!!! info "グローバルストレージとの違い"
    [グローバルストレージ](../globalstorage/player.md) はサーバーの全員で共有する倉庫、個人ストレージは **自分だけの倉庫** です。中身はほかのプレイヤーから見えません。できることは収納と取り出しだけの、シンプルな倉庫です。

## 倉庫の開き方

運営から配布された **「個人ストレージ」という名前の本**（紫色の表示名・ロア「右クリックで自分専用の倉庫を開く」）を手に持ち、**右クリック** すると倉庫GUIが開きます。中身は **自分だけ** のもので、他のプレイヤーには見えません。

!!! note "開けるのは本だけ"
    倉庫は **本の右クリック** で開きます（本を無くした場合は運営に再配布を依頼してください）。一部のワールドでは運営設定により本が使えないことがあります（「このワールドでは使用できません。」と表示）。

## 画面の見方

倉庫GUIは6段（54マス）です。

- **上段（45マス）** … 保管中のアイテム一覧。種類ごとに並び、各アイテムのロアに「数量: N」が表示されます。
- **左下（前のページ）** … 2ページ目以降で表示。前のページへ戻ります。
- **中央下（本のアイコン）** … 保管種類数・現在のページ／総ページ・操作説明を表示します。
- **右下（次のページ）** … 次のページがある場合に表示。次のページへ進みます。

1ページに **45種類** まで表示され、種類が増えると自動でページが追加されます。**1種類あたりの数量は実質無制限**（通常のスタック上限を超えて保管できます）。

## 預け入れ（収納）

次のいずれかの方法で収納できます。

- 自分のインベントリのアイテムを **Shift＋クリック** で倉庫へ収納。
- カーソルにアイテムを持った状態で、倉庫の上段スロットを **クリック**（統合版・スマホ向けの操作）。

収納に成功すると「✓ 収納: 数量x アイテム名」と表示され、音が鳴ります。なお **「個人ストレージ」の本そのものは収納できません**。

## 取り出し

<!-- 図:personalstorage_図1 -->
<ul class="fig-cards"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-13" y="-16" width="26" height="32" rx="2" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9" y="-16" width="2.5" height="32" rx="0" fill="#3a3f4a" opacity=".35"/><rect x="-3" y="-9" width="12" height="3" rx="1" fill="#ffffff"/><rect x="-3" y="-3" width="9" height="3" rx="1" fill="#ffffff"/></g><g transform="translate(16 2) scale(1)"><text x="0" y="5.6" font-size="16" fill="var(--f-ink)" text-anchor="middle" font-weight="700">64</text></g></svg><b>左クリック</b><span>1スタック取り出す</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-13" y="-16" width="26" height="32" rx="2" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9" y="-16" width="2.5" height="32" rx="0" fill="#3a3f4a" opacity=".35"/><rect x="-3" y="-9" width="12" height="3" rx="1" fill="#ffffff"/><rect x="-3" y="-3" width="9" height="3" rx="1" fill="#ffffff"/></g><g transform="translate(16 2) scale(1)"><text x="0" y="6.3" font-size="18" fill="var(--f-ink)" text-anchor="middle" font-weight="700">1</text></g></svg><b>右クリック</b><span>1個だけ取り出す</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-13" y="-16" width="26" height="32" rx="2" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9" y="-16" width="2.5" height="32" rx="0" fill="#3a3f4a" opacity=".35"/><rect x="-3" y="-9" width="12" height="3" rx="1" fill="#ffffff"/><rect x="-3" y="-3" width="9" height="3" rx="1" fill="#ffffff"/></g><g transform="translate(16 2) scale(1)"><text x="0" y="4.55" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">全部</text></g></svg><b>Shift＋クリック</b><span>持てるだけ取り出す</span></li></ul>
<!-- /図 -->

倉庫の上段にあるアイテムをクリックすると取り出せます。取り出す数は、画面の下の **「取り出す数」ボタン** で切り替えます。

| ボタンの表示 | クリックしたとき |
|---|---|
| 取り出す数: 1スタック | 1スタック取り出す（最初はこれ） |
| 取り出す数: 1個 | 1個だけ取り出す |
| 取り出す数: 持てるだけ | 持ち物がいっぱいになるまで取り出す |

Java版は、ボタンを切り替えなくても **右クリックで1個、Shift＋クリックで持てるだけ** 取り出せます。

インベントリに空きが無いと取り出せません。数量が0になった種類は一覧から消えます。

## よくある質問

??? question "倉庫はどうやって開きますか？"
    運営から配られる「個人ストレージ」の本を手に持って右クリックしてください。

??? question "他の人に中身を見られますか？"
    見られません。倉庫はプレイヤーごとに完全に分かれており、自分専用です。

??? question "どれくらい貯められますか？"
    1種類あたり事実上無制限に貯められます（通常のスタック上限を超えて保管できます）。種類が多いときはページ送りで切り替えます。

??? question "本を無くしました"
    運営に再配布を依頼してください。本は何度でも配布できます。

---

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
