<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# あだ名 ― 使い方 { .page-player #nickname-player }

!!! success "このプラグインでできること"
    - 自分の好きなあだ名を付ける
    - あだ名に色を付ける
    - いつでも元の名前に戻す

!!! tip "ここが魅力"
    - チャットも頭の上の名前も変わり、覚えてもらいやすくなる
    - 最初の1回は無料で試せる

`/nick` で **あだ名** を付けると、チャット・Tab リスト・頭の上の名前があだ名になります。

<!-- 図:nickname_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.1)"><rect x="-27.0" y="-12" width="54" height="21" rx="6" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5"/><path d="M-4 8L-7 16L4 9" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-5" y="6" width="10" height="3" rx="0" fill="var(--f-bg)"/><text x="0" y="3" font-size="9.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">/nick 名前</text></g></svg><b>チャットに打つ</b><span>10文字まで</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1)"><circle cx="0" cy="0" r="10" fill="var(--f-g)"/><path d="M-3.6 0L-1 3L4 -3" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>確かめる</b><span>最初の1回は無料</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 8) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(0 -19) scale(0.9)"><rect x="-22" y="-9" width="44" height="18" rx="4" fill="#3a3f4a"/><text x="0" y="4.5" font-size="11.5" fill="#ffffff" text-anchor="middle" font-weight="700">まったり</text></g></svg><b>名前が変わる</b><span>チャットも頭の上も</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1)"><rect x="-22" y="-9" width="44" height="18" rx="4" fill="#3a3f4a"/><text x="0" y="4.5" font-size="11.5" fill="#ffffff" text-anchor="middle" font-weight="700">色つき</text></g></svg><b>色もつけられる</b><span>/nick reset で戻る</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 付け方 | チャットに `/nick あだ名` |
    | 文字数 | **10文字まで**（色コードは数えません） |
    | 色 | 使える（例: `/nick &bまったり`） |
    | 費用 | **最初の1回は無料**、2回目からは **500E** |
    | 戻し方 | `/nick reset`（無料） |

## あだ名の付け方

1. チャットに **`/nick あだ名`** と入力します（統合版も日本語で入力できます）。
2. 2回目以降は費用の確認が出るので、**`/nick confirm`** で確定します（やめるときは `/nick cancel`）。
3. チャット・Tab・頭の上の名前が、あだ名に変わります。

## 色の付け方

`&` と英数字1文字で色を付けられます。途中で色を変えることもできます。

| コード | 色 | コード | 色 |
|---|---|---|---|
| `&0` | 黒 | `&8` | 濃い灰色 |
| `&1` | 紺 | `&9` | 青 |
| `&2` | 緑 | `&a` | 黄緑 |
| `&3` | 青緑 | `&b` | 水色 |
| `&4` | 赤 | `&c` | 明るい赤 |
| `&5` | 紫 | `&d` | ピンク |
| `&6` | 金 | `&e` | 黄 |
| `&7` | 灰色 | `&f` | 白 |
| `&l` | **太字** | `&o` | *斜め* |
| `&n` | 下線 | `&m` | 取り消し線 |

例: `/nick &bまったり` → 水色の「まったり」、`/nick &6&lへんりー` → 金色の太字

## 守ること

- **10文字まで**（色コードは数えません）。スペースは使えません。
- **ほかの人の ID と同じあだ名は使えません**（なりすまし防止）。あだ名同士が同じなのは OK です。
- 誰か分からなくなったときは、`/nick list` で **あだ名と ID の一覧** を見られます。Java 版は、チャットの名前にカーソルを合わせると ID が出ます。

## コマンド一覧

| コマンド | できること |
|---|---|
| `/nick あだ名` | あだ名を変える |
| `/nick confirm` | 有料の変更を確定する |
| `/nick cancel` | 変更をやめる |
| `/nick reset` | あだ名を外して ID に戻す（無料） |
| `/nick info` | 今のあだ名と、次の変更の費用を見る |
| `/nick list` | 今いる人のあだ名と ID の一覧 |

## よくある質問

??? question "名前の前に【MMO】が付いた"
    MMO にいる間だけ付く目印です。ロビーへ戻ると外れます。あだ名はそのまま使えます。MMO の称号を付けていると、頭の上は「【MMO】称号 あだ名」になります。

??? question "ミニゲーム中に ID に戻った"
    ほぼすべてのミニゲーム（50種類以上）で、ゲーム中もチャット・Tab・お知らせの名前があだ名になります。頭の上の名前だけはゲーム中は ID です。未対応のゲームでは、ゲーム中は ID で表示されます。ゲーム中にあだ名を変えた場合は、次にゲームに参加したときから反映されます。

??? question "コマンドで人を指定するときは？"
    `/msg` などのコマンドでは **ID** を使います（あだ名では指定できません）。ID は `/nick list` で確認できます。

??? question "ID に戻すのにお金はかかる？"
    かかりません。`/nick reset` は無料です。ただし、そのあとにもう一度あだ名を付けるときは 500E かかります。

---

このプラグインの導入・設定については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
