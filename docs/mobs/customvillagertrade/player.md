<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# 村人取引 ― 遊び方 { .page-player #customvillagertrade-player }

!!! success "このプラグインでできること"
    - 金色の名前の村人から、特別な取引で買い物をする
    - 同じ取引を何度でもくり返す

!!! tip "ここが魅力"
    - ふつうの村人には無い、このサーバーだけの取引がある
    - 在庫切れが無いので、必要な分だけ買える

サーバー上に配置された **カスタム村人** から、運営が独自に設定した取引内容で買い物ができるシステムです。バニラの村人と同じように **右クリック** で取引画面を開けます。

<!-- 図:customvillagertrade_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 4) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/></g><text x="0" y="-20" font-size="10" fill="var(--f-y)" text-anchor="middle" font-weight="700">金色の名前</text></svg><b>見つける</b><span>動かない村人</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.2)"><path d="M-6 -12L-6 8L-1 4L3 12L7 10L3 2L10 1Z" fill="var(--f-bg)" stroke="var(--f-ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>右クリック</b><span>取引の画面が開く</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-20 2) scale(0.9)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(1 2) scale(0.6)"><path d="M-11 0H11M4 -7L11 0L4 7" fill="none" stroke="var(--f-sub)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(21 2) scale(0.9)"><g transform="translate(0 0) scale(1)"><g transform="rotate(45)"><rect x="-2.5" y="-17" width="5" height="22" rx="1" fill="#b9c3d0" stroke="#3a3f4a" stroke-width="1"/><rect x="-7" y="5" width="14" height="3.5" rx="1" fill="#3a3f4a"/><rect x="-2" y="8" width="4" height="8" rx="1" fill="#a9743f"/></g></g></g></svg><b>交換する</b><span>ここだけの取引</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><path d="M12 -8A14 14 0 1 0 14 4M15 -16V-6H5" fill="none" stroke="var(--f-g)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>何度でも</b><span>売り切れなし</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | 取引方法 | カスタム村人を **右クリック** |
    | 見分け方 | 名前が **金色** で表示され、その場から動かない |
    | 必要権限 | `customvillagertrade.use`（既定で全員に許可） |
    | 取引画面 | 通常のMinecraftの取引画面（バニラと同じUI） |
    | 統合版（Bedrock/Geyser） | 対応（取引画面はクライアントが自動で開きます） |

## カスタム村人とは

CustomVillagerTrade で登録された村人は、運営が **取引内容・職業・レベル** を自由に設定したNPCです。次のような特徴があります。

- 名前が **金色（§6）** で表示される。
- その場から **動かない**（AIが無効化されています）。
- 取引内容は運営が決めたもの。バニラの「在庫切れ」ロック挙動は無効化され、何度でも取引できる設定です。

## カスタム村人との取引方法

1. カスタム村人に近づき、**右クリック** します。
2. 通常の村人取引画面が開きます。
3. 左側に必要な材料（材料1・材料2）を置き、右側の結果アイテムを受け取ります。
4. 必要な材料がインベントリにあれば、何度でも繰り返し取引できます。

!!! tip "材料2について"
    取引によっては材料1だけのもの（例: 小麦20個 → エメラルド1個）と、材料1＋材料2の両方が必要なもの（例: エメラルド＋本 → エンチャント本）があります。画面に表示された材料スロットに従って素材を投入してください。

!!! note "CasinoPlugin 連携時の支払い"
    サーバーで CasinoPlugin が稼働している場合、運営の設定によっては **エメラルド残高（EmeraldAPI）** から自動で支払いが行われる取引が用意されていることがあります。残高が不足していると取引に失敗するメッセージが表示されます。詳細はサーバー運営にご確認ください。

## よくある質問

??? question "普通の村人とどう違うの？"
    名前が **金色** で表示され、その場から **動かない** 村人がカスタム村人です。取引内容は運営が手動で設定したもので、バニラの職業ごとの自動取引とは異なります。

??? question "取引画面が開きません"
    通常の村人と同じく **右クリック** で開きます。統合版（Bedrock/Geyser）ではクライアントが自動的に取引画面を開く設計のため、サーバーラグなどで遅延することがあります。一度離れて再度試してみてください。

??? question "取引回数に上限はありますか？"
    カスタム村人の取引は **取引ごとの最大回数（既定 999 回）** が設定されています。実用上はほぼ無制限と考えて問題ありませんが、運営が制限している場合は途中で取引できなくなることがあります。

??? question "エメラルド残高で支払う取引があると聞きました"
    CasinoPlugin が導入されている場合に限り、運営の設定で **エメラルド残高（EmeraldAPI）** を使った取引が利用可能になることがあります。残高が足りないと「エメラルドバンクの残高が不足しています。」と表示されます。

??? question "カスタム村人を倒したり連れて行ったりできますか？"
    カスタム村人は運営が登録した重要なNPCです。ダメージを与えたり連れ去ったりはせず、取引の利用のみに使ってください（仕様や保護設定はサーバーによって異なります）。

---

設定・配置は OP向けページを参照してください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
