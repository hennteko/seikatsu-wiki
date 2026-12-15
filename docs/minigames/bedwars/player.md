<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や導入は <a href="op.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# ベッドウォーズ ― 遊び方 { .page-player #bedwars-player }

!!! success "このゲームでできること"
    - チームで自分のベッドを守り、敵のベッドを壊す
    - 集めた資源で装備やチームを強化する
    - 1人用のソロ防衛、2〜4人の協力防衛で遊ぶ

!!! tip "ここが魅力"
    - ベッドがある限り何度でも復活できるので、思い切り攻められる
    - 攻める人・守る人・集める人と、得意な役割で活躍できる

Minecraftで **ベッドウォーズ** を再現したチーム対戦です。色ごとのチームに分かれ、自分の **ベッド** を守りながら、湧いてくる資源で装備とチームを強化し、敵チームのベッドを壊して全滅させれば勝利です。

<!-- 図:bed_steps -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-14 4) scale(1)"><path d="M-10 6L-6 -5H6L10 6Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(14 -4) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-c)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>集める</b><span>わいた資源を拾う</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-12 0) scale(1)"><g transform="translate(0 0) scale(1)"><g transform="rotate(45)"><rect x="-2.5" y="-17" width="5" height="22" rx="1" fill="#b9c3d0" stroke="#3a3f4a" stroke-width="1"/><rect x="-7" y="5" width="14" height="3.5" rx="1" fill="#3a3f4a"/><rect x="-2" y="8" width="4" height="8" rx="1" fill="#a9743f"/></g></g></g><g transform="translate(15 0) scale(1)"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><path d="M-13 -2H13" fill="none" stroke="#3a3f4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-3" y="-5" width="6" height="7" rx="1" fill="#e8b22e"/></g></svg><b>買う</b><span>武器・ブロック・強化</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 4) scale(1.3)"><rect x="-16" y="-4" width="32" height="11" rx="2" fill="var(--f-r)"/><rect x="-16" y="-4" width="10" height="11" rx="2" fill="#ffffff"/><rect x="-15" y="7" width="4" height="4" rx="0" fill="#a9743f"/><rect x="11" y="7" width="4" height="4" rx="0" fill="#a9743f"/></g><rect x="-30" y="-13" width="60" height="7" rx="1" fill="#8d95a3"/><rect x="-30" y="-13" width="7" height="31" rx="1" fill="#8d95a3"/><rect x="23" y="-13" width="7" height="31" rx="1" fill="#8d95a3"/></svg><b>守る</b><span>ベッドをブロックで囲む</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-18 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(14 6) scale(1)"><rect x="-16" y="-4" width="32" height="11" rx="2" fill="var(--f-b)"/><rect x="-16" y="-4" width="10" height="11" rx="2" fill="#ffffff"/><rect x="-15" y="7" width="4" height="4" rx="0" fill="#a9743f"/><rect x="11" y="7" width="4" height="4" rx="0" fill="#a9743f"/></g><path d="M2 -14L26 12M26 -14L2 12" fill="none" stroke="var(--f-r)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>攻める</b><span>敵のベッドをこわす</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | 項目 | 内容 |
    |---|---|
    | チーム | 2〜8チーム（有効な色ぶん・参加時に自動振り分け） |
    | 勝利条件 | 敵チームのベッドを壊し、全チームを全滅させる |
    | 復活 | 自分のベッドがある間は復活可（既定5秒後）／ベッド破壊後は次にやられると脱落 |
    | 資源 | 鉄・金（拠点）／ダイヤ・エメラルド（中央） |
    | 通貨 | 鉄・金・ダイヤ・エメラルド（ショップで使用） |

## どんなゲーム？

<!-- 図:bed_map -->
<figure class="fig"><svg viewBox="0 0 360 292" role="img" aria-label="ベッドウォーズの会場の見取り図"><rect x="20" y="38" width="84" height="50" rx="10" fill="var(--f-pan)" stroke="var(--f-b)" stroke-width="2.5"/><g transform="translate(42 64) scale(0.8)"><rect x="-16" y="-4" width="32" height="11" rx="2" fill="var(--f-b)"/><rect x="-16" y="-4" width="10" height="11" rx="2" fill="#ffffff"/><rect x="-15" y="7" width="4" height="4" rx="0" fill="#a9743f"/><rect x="11" y="7" width="4" height="4" rx="0" fill="#a9743f"/></g><g transform="translate(82 66) scale(0.8)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><text x="62" y="33" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">敵チーム</text><rect x="256" y="38" width="84" height="50" rx="10" fill="var(--f-pan)" stroke="var(--f-g)" stroke-width="2.5"/><g transform="translate(278 64) scale(0.8)"><rect x="-16" y="-4" width="32" height="11" rx="2" fill="var(--f-g)"/><rect x="-16" y="-4" width="10" height="11" rx="2" fill="#ffffff"/><rect x="-15" y="7" width="4" height="4" rx="0" fill="#a9743f"/><rect x="11" y="7" width="4" height="4" rx="0" fill="#a9743f"/></g><g transform="translate(318 66) scale(0.8)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-g)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-g)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><text x="298" y="33" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">敵チーム</text><rect x="256" y="208" width="84" height="50" rx="10" fill="var(--f-pan)" stroke="var(--f-y)" stroke-width="2.5"/><g transform="translate(278 234) scale(0.8)"><rect x="-16" y="-4" width="32" height="11" rx="2" fill="var(--f-y)"/><rect x="-16" y="-4" width="10" height="11" rx="2" fill="#ffffff"/><rect x="-15" y="7" width="4" height="4" rx="0" fill="#a9743f"/><rect x="11" y="7" width="4" height="4" rx="0" fill="#a9743f"/></g><g transform="translate(318 236) scale(0.8)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-y)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-y)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-y)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><text x="298" y="203" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">敵チーム</text><rect x="20" y="208" width="84" height="50" rx="10" fill="var(--f-pan)" stroke="var(--f-r)" stroke-width="2.5"/><g transform="translate(42 234) scale(0.8)"><rect x="-16" y="-4" width="32" height="11" rx="2" fill="var(--f-r)"/><rect x="-16" y="-4" width="10" height="11" rx="2" fill="#ffffff"/><rect x="-15" y="7" width="4" height="4" rx="0" fill="#a9743f"/><rect x="11" y="7" width="4" height="4" rx="0" fill="#a9743f"/></g><g transform="translate(82 236) scale(0.8)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><text x="62" y="203" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">自分の島</text><rect x="133" y="112" width="94" height="68" rx="12" fill="var(--f-pan)" stroke="var(--f-sub)" stroke-width="2"/><g transform="translate(160 140) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-c)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(200 140) scale(1)"><path d="M0 -10L9 -2L0 11L-9 -2Z" fill="var(--f-g)" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -2H9" fill="none" stroke="#3a3f4a" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/></g><text x="180" y="170" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">中央の島</text><text x="180" y="101" font-size="11.5" fill="var(--f-sub)" text-anchor="middle">ダイヤ・エメラルド</text><path d="M90 200L130 168" fill="none" stroke="var(--f-r)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 5"/><path d="M122.1 169.4L130 168L126.9 175.4" fill="none" stroke="var(--f-r)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 188L62 98" fill="none" stroke="var(--f-r)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 5"/><path d="M58.2 105.0L62 98L65.8 105.0" fill="none" stroke="var(--f-r)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="70" y="146" font-size="11.5" fill="var(--f-r)" text-anchor="start" font-weight="700">橋をかけて</text><text x="70" y="160" font-size="11.5" fill="var(--f-r)" text-anchor="start" font-weight="700">攻める</text><g transform="translate(122 236) scale(0.75)"><path d="M-10 6L-6 -5H6L10 6Z" fill="#cfd6df" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(140 236) scale(0.75)"><path d="M-10 6L-6 -5H6L10 6Z" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g><text x="112" y="256" font-size="11" fill="var(--f-ink)" text-anchor="start">鉄・金がわく</text><text x="112" y="271" font-size="11" fill="var(--f-ink)" text-anchor="start">ショップもここ</text></svg><figcaption>自分の島で集めて強くなり、橋をかけて敵のベッドをこわしに行きます</figcaption></figure>
<!-- /図 -->

各チームには **拠点・スポーン地点・ベッド** があります。拠点の **ジェネレーター** から鉄と金が、フィールド中央の **ダイヤ／エメラルドジェネレーター** から上位資源が自動で湧き続けます。これらを集めて **ショップ** で装備やブロック、チーム強化を買いそろえ、敵チームを攻めます。

勝敗の鍵は **ベッド** です。自分のチームのベッドが残っている間は、やられても何度でも復活できます。しかし敵にベッドを壊されると、次にやられたときに **復活できず脱落（ファイナルキル）** します。全メンバーが脱落したチームから敗退し、**最後に生き残ったチームの勝ち** です。

## ゲームの流れ

1. **参加する** — ロビーの参加看板を右クリック（または `/bedwars join`）。退出は離脱看板／`/bedwars leave`。
2. **開始** — 運営またはプレイヤーが開始看板（または `/bedwars start`）で試合開始。チームへ自動で振り分けられ、各スポーンへ飛ばされます。
3. **資源を集める** — 拠点のジェネレーターから鉄・金、中央からダイヤ・エメラルドが湧きます。拾って集めます。
4. **装備を整える** — 自陣の **アイテムショップ**（村人）で剣・防具・ブロック・弓・消耗品などを購入。**アップグレードショップ** ではダイヤでチーム全体を強化します。
5. **ベッドを守り、攻める** — 自陣ベッドの周りをブロックで固めて防衛しつつ、敵陣へ橋を架けて攻め込み、敵のベッドを破壊します。
6. **決着** — 全チームが全滅するか、時間経過イベントで決着。最後に残ったチームが勝ちです。

!!! warning "自分のベッドは絶対に壊されないように！"
    ベッドを壊されると **復活できなくなり**、次にやられたら脱落です。ブロック（羊毛・テラコッタ・エンドストーン・黒曜石など）でベッドの周囲を固めて守りましょう。

## チームと復活

<!-- 図:bed_life -->
<figure class="fig"><svg viewBox="0 0 360 184" role="img" aria-label="ベッドがあると復活でき、無いと脱落する"><rect x="4" y="4" width="352" height="84" rx="10" fill="var(--f-pan)" stroke="var(--f-g)" stroke-width="2"/><g transform="translate(46 52) scale(1)"><rect x="-16" y="-4" width="32" height="11" rx="2" fill="var(--f-r)"/><rect x="-16" y="-4" width="10" height="11" rx="2" fill="#ffffff"/><rect x="-15" y="7" width="4" height="4" rx="0" fill="#a9743f"/><rect x="11" y="7" width="4" height="4" rx="0" fill="#a9743f"/></g><text x="46" y="26" font-size="12" fill="var(--f-g)" text-anchor="middle" font-weight="700">ベッドあり</text><g transform="translate(124 44) scale(0.95)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><text x="124" y="77" font-size="11" fill="var(--f-ink)" text-anchor="middle">やられる</text><path d="M146 42L178 42" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M171.0 38.2L178 42L171.0 45.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="204" cy="42" r="20" fill="var(--f-bg)" stroke="var(--f-line)" stroke-width="1.5"/><text x="204" y="46" font-size="13" fill="var(--f-ink)" text-anchor="middle" font-weight="700">5秒</text><path d="M230 42L262 42" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M255.0 38.2L262 42L255.0 45.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(292 44) scale(0.95)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><circle cx="316" cy="28" r="8" fill="var(--f-g)"/><path d="M312.4 28L315 31L320 25" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="292" y="77" font-size="11.5" fill="var(--f-g)" text-anchor="middle" font-weight="700">何度でも復活</text><rect x="4" y="96" width="352" height="84" rx="10" fill="var(--f-pan)" stroke="var(--f-r)" stroke-width="2"/><g transform="translate(46 144) scale(1)"><rect x="-16" y="-4" width="32" height="11" rx="2" fill="#9aa1ad"/><rect x="-16" y="-4" width="10" height="11" rx="2" fill="#ffffff"/><rect x="-15" y="7" width="4" height="4" rx="0" fill="#a9743f"/><rect x="11" y="7" width="4" height="4" rx="0" fill="#a9743f"/></g><path d="M30 130L62 156M62 130L30 156" fill="none" stroke="var(--f-r)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="46" y="118" font-size="12" fill="var(--f-r)" text-anchor="middle" font-weight="700">ベッドなし</text><g transform="translate(124 136) scale(0.95)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-r)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-r)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><text x="124" y="169" font-size="11" fill="var(--f-ink)" text-anchor="middle">やられる</text><path d="M146 134L262 134" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M255.0 130.2L262 134L255.0 137.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(292 136) scale(0.95)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#9aa1ad"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#9aa1ad"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#9aa1ad"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><circle cx="316" cy="120" r="8" fill="var(--f-r)"/><path d="M313 117L319 123M319 117L313 123" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="292" y="169" font-size="11.5" fill="var(--f-r)" text-anchor="middle" font-weight="700">脱落（復活なし）</text></svg></figure>
<!-- /図 -->

- 参加者はシャッフルされ、有効な各チーム（赤・青・緑・黄・水色・白・桃・灰のうち運営が設定した色）へ **均等に自動振り分け** されます。
- 同じチームの味方には **攻撃が当たりません**（同士討ち無効）。
- やられると一時的に観戦状態になり、**ベッドが残っていれば既定5秒後に自チームスポーンへ復活** します。復活時は木の剣・防具など基本装備が再支給されます。
- **ベッドが破壊された後にやられると脱落（ファイナルキル）** で、以降は復活できません。
- 落下ダメージや空腹はありません。**奈落（フィールド下）に落ちると死亡** 扱いになります。

!!! note "死亡時のペナルティ"
    やられると **所持している資源（鉄・金・ダイヤ・エメラルド）はその場に落ちます**。また購入した **ツルハシ・斧は1段階ダウン** します（防具・ハサミ・チーム強化は維持）。装備（剣・防具）は復活時に再構成されます。

## 資源とジェネレーター

| 資源 | 湧く場所 | 用途 |
|---|---|---|
| 🪙 鉄 | 自陣拠点のジェネレーター | ブロック・剣・ツール・防具など基本の通貨 |
| 🥇 金 | 自陣拠点のジェネレーター | 中位の装備・消耗品 |
| 💎 ダイヤ | フィールド中央のダイヤジェネレーター | 高級装備・**チームアップグレード** の通貨 |
| 💚 エメラルド | フィールド中央のエメラルドジェネレーター | 最高級装備・消耗品 |

中央のダイヤ／エメラルドは時間経過で **Tierが上がり、湧きが速く** なります（既定: ダイヤTierII=3分・III=9分、エメラルドTierII=6分・III=12分）。ジェネレーター付近に資源が溜まりすぎると一時的に湧きが止まります（拾って場所を空けましょう）。

## ショップ

自陣付近の村人NPCに **右クリック** でショップGUIが開きます。2種類あります。

### アイテムショップ（青いNPC）

所持している **鉄・金・ダイヤ・エメラルド** で購入します。上部のタブでカテゴリを切り替えます。

=== "ブロック"

    | 商品 | 価格 |
    |---|---|
    | チーム色羊毛 x16 | 鉄 x4 |
    | テラコッタ x16 | 鉄 x12 |
    | 板材 x16 | 金 x4 |
    | エンドストーン x12 | 鉄 x24 |
    | 黒曜石 x4 | エメラルド x4 |
    | はしご x8 | 鉄 x4 |

=== "近接・遠距離"

    | 商品 | 価格 |
    |---|---|
    | 石の剣 | 鉄 x10 |
    | 鉄の剣 | 金 x7 |
    | ダイヤの剣 | エメラルド x4 |
    | ノックバック棒 | 金 x5 |
    | 弓 | 金 x12 |
    | 弓（パワーI） | 金 x24 |
    | 矢 x8 | 金 x2 |

=== "防具・ツール"

    | 商品 | 価格・備考 |
    |---|---|
    | チェーン防具（脚・靴） | 鉄 x40（永続） |
    | 鉄防具（脚・靴） | 金 x12（永続） |
    | ダイヤ防具（脚・靴） | エメラルド x6（永続） |
    | ツルハシ（段階式） | 鉄/金（買うほど強化。死亡で1段階ダウン） |
    | 斧（段階式） | 鉄/金（同上） |
    | ハサミ（永続） | 鉄 x20 |

=== "消耗品"

    | 商品 | 価格 |
    |---|---|
    | 金リンゴ | 金 x3 |
    | ファイヤーボール | 鉄 x40 |
    | TNT（設置で即着火） | 金 x4 |
    | エンダーパール | エメラルド x4 |
    | 水バケツ | 金 x3 |
    | スポンジ x4 | 金 x2 |
    | 透明ポーション(30秒) | エメラルド x2 |
    | スピードポーション(45秒) | エメラルド x1 |
    | 跳躍ポーション(45秒) | エメラルド x1 |
    | 橋の卵 | エメラルド x2 |

!!! tip "防具・ハサミ・チーム強化は永続"
    防具（脚・靴）とハサミ、そして後述のチームアップグレードは **死んでも失われません**。ブロックや剣・消耗品は死亡時にドロップ／再構成されます。

### アップグレードショップ（紫のNPC）― ダイヤで購入・チーム全員に適用

**ダイヤ** を使い、チーム全体に永続効果を付与します。

| 強化 | 効果 | 価格（ダイヤ） |
|---|---|---|
| 鋭い刃 | チーム全員の剣に鋭さI | 8 |
| 防具強化 I〜IV | 防具にプロテクション（最大IV） | 5 / 10 / 20 / 30 |
| 迅速な採掘 I〜II | チーム全員にヘイスト | 4 / 6 |
| 鍛冶場強化 I〜IV | 拠点の湧き速度アップ（Lv4でエメラルドも湧く） | 4 / 8 / 12 / 16 |
| 回復プール | 自陣スポーン周辺で再生効果 | 3 |
| トラップ（4種） | 敵がベッド付近に侵入すると自動発動（最大3個をキュー） | 1 / 2 / 4（購入数で変動） |

!!! note "トラップは4種・先入れ先出し"
    トラップは **盲目トラップ**（侵入者に盲目＋鈍足）／**反撃トラップ**（自陣の味方にスピード＋跳躍）／**警報トラップ**（侵入者を通知＋透明化解除）／**採掘疲労トラップ** の4種。購入した順に3個までキューされ、敵がベッド付近（半径約10ブロック）へ侵入すると **先頭から1つ発動**します。発動後は約2秒のクールダウンがあります。

## 特殊アイテムの使い方

- **ファイヤーボール** … 右クリックで発射。爆発でプレイヤーを吹き飛ばし、**設置ブロックを破壊** します（ベッド・マップ地形は壊れません）。
- **橋の卵** … 右クリックで投げると、卵の軌跡の下に **自チーム色の羊毛の橋（幅1・長さ最大12ブロック）** が架かります。使ったあと **30秒** は次を投げられません。
- **TNT** … 設置すると即着火します。設置ブロックの破壊に使えます。

## ルール（建築・破壊）

- 設置できるのは **フィールド範囲内** のみ。ロビー待機中は設置できません。
- **自分（や誰か）が設置したブロックだけ破壊可能**。マップの元々の地形は壊せません。
- **敵チームのベッドだけ破壊可能**。自分のベッドや不参加チームのベッドは壊せません。ベッドは爆発では壊れません（プレイヤーの手作業のみ）。
- 味方への攻撃は無効（同士討ち禁止）。
- **ボート・トロッコは置けず、クラフトもできません**（板材や鉄から作れてしまうため）。フィールド内では敵 Mob などプレイヤー以外は乗り物に乗れません。

## 時間経過イベント

<!-- 図:bed_time -->
<figure class="fig"><svg viewBox="0 0 360 108" role="img" aria-label="時間とともに起きること"><rect x="22" y="54" width="316" height="8" rx="4" fill="var(--f-line)"/><circle cx="65.1" cy="58" r="6.5" fill="var(--f-c)" stroke="var(--f-bg)" stroke-width="2"/><text x="65.1" y="26" font-size="11" fill="var(--f-sub)" text-anchor="middle">3分</text><text x="65.1" y="41" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ダイヤ増</text><circle cx="108.2" cy="58" r="6.5" fill="var(--f-g)" stroke="var(--f-bg)" stroke-width="2"/><text x="108.2" y="84" font-size="11" fill="var(--f-sub)" text-anchor="middle">6分</text><text x="108.2" y="99" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">エメラルド増</text><circle cx="151.3" cy="58" r="6.5" fill="var(--f-c)" stroke="var(--f-bg)" stroke-width="2"/><text x="151.3" y="26" font-size="11" fill="var(--f-sub)" text-anchor="middle">9分</text><text x="151.3" y="41" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ダイヤ増</text><circle cx="194.4" cy="58" r="6.5" fill="var(--f-g)" stroke="var(--f-bg)" stroke-width="2"/><text x="194.4" y="84" font-size="11" fill="var(--f-sub)" text-anchor="middle">12分</text><text x="194.4" y="99" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">エメラルド増</text><circle cx="237.5" cy="58" r="6.5" fill="var(--f-r)" stroke="var(--f-bg)" stroke-width="2"/><text x="237.5" y="26" font-size="11" fill="var(--f-sub)" text-anchor="middle">15分</text><text x="237.5" y="41" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ベッド崩壊</text><circle cx="280.5" cy="58" r="6.5" fill="var(--f-p)" stroke="var(--f-bg)" stroke-width="2"/><text x="280.5" y="84" font-size="11" fill="var(--f-sub)" text-anchor="middle">18分</text><text x="280.5" y="99" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">ドラゴン</text><circle cx="338.0" cy="58" r="6.5" fill="var(--f-sub)" stroke="var(--f-bg)" stroke-width="2"/><text x="322" y="26" font-size="11" fill="var(--f-sub)" text-anchor="middle">22分</text><text x="322" y="41" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">終了</text></svg><figcaption>15分で全員のベッドが無くなり、18分でドラゴンが出ます</figcaption></figure>
<!-- /図 -->

試合が長引くと、次の順でイベントが進行します（既定値）。

1. **3分** … ダイヤジェネレーター Tier II
2. **6分** … エメラルドジェネレーター Tier II
3. **9分** … ダイヤジェネレーター Tier III
4. **12分** … エメラルドジェネレーター Tier III
5. **15分** … **全チームのベッドが自動崩壊**（以降リスポーンなし）
6. **18分** … **サドンデス**（フィールド中央にエンダードラゴンが出現）
7. **22分（試合時間）** … 時間切れ（決着していなければ引き分け）

## ソロ防衛（1人で遊ぶ）

1人で **自分のベッドを Mob の波から守る** モードです。ベッドには **耐久（既定100）** があり、**30ウェーブ目を全滅させるとクリア** です。クリアしたらクリアタイム、クリアできなかったらベッドの耐久が0になるまでの時間が記録になります。難易度ごとに自己ベストとランキングが残ります。

### 始め方

1. ソロ看板を右クリック、または `/bedwars solo` → **ソロロビー** に入り、**ソロメニュー** が開きます。
2. メニューで難易度（かんたん／ふつう／むずかしい）を押すと、3秒後に始まります。
3. 終わるとソロロビーに戻り、数秒後にまたソロメニューが開きます。続けて挑戦できます。

```text title="ソロメニューを開く"
/bedwars solo
```
```text title="メニューを通さずすぐ始める（難易度は省略するとふつう）"
/bedwars solo defense hard
```
```text title="ランキングを見る（難易度は省略するとふつう）"
/bedwars ranking solo hard
```

- メニューを閉じてもロビーにいるままです。ホットバーの **ネザースター（ソロメニュー）** を右クリックすると開き直せます。統合版は **ネザースターを持って空中をタップ** するか、**持ってスニーク** でも開きます。
- メニューの「ロビー退出」か `/bedwars leave` で抜けると、持ち物が元に戻ります。
- ソロ・協力は **ソロ専用ステージ** で遊びます。通常戦の試合中でも始められます。ステージは1つなので、誰かがソロ・協力で遊んでいる間は始められません（メニューに「使用中」と出て、空くと表示が変わります）。
- ソロ専用ステージがまだ用意されていないサーバーでは、ソロ・協力は始められません（メニューの難易度ボタンに「ソロ専用ステージが未完成です」と出ます）。
- ソロで入った人は通常の試合（`/bedwars start`）には参加しません。通常戦に出たいときは `/bedwars join` で切り替えます。

### ルール

- 開始時の装備・ショップ・拠点のジェネレーター・チーム強化は通常戦と同じです。資源を集めて、ブロックでベッドを守りましょう。
- 最初の **20秒** は準備時間です。その後 **約40秒ごと** に敵の波が来ます。前の波が残っていても次の波は来ます。**全滅させると次の波が早まり、ダイヤ2個のボーナス** がもらえます。
- やられても、ベッドが残っていれば通常どおり復活できます。
- **30ウェーブ目（と残っている敵）を全滅させるとクリア**。30ウェーブ目は隊長が来る最後の波で、それより後の波は来ません。ウェーブ数はサイドバーに「12/30」のように出ます。
- **ベッドの耐久が0になった瞬間に終了**（クリアならず）。上限時間（既定60分）に達した場合も終了します。
- 途中で `leave`・切断した場合は **中断** で、記録は残りません。
- **ベッド修理キット**（ソロだけの商品）：アイテムショップの「消耗品」タブで **金8** で買えます。ベッドの近く（5ブロック以内）で右クリックすると **耐久が25回復** します（最大値は超えません）。使ったあと **10秒** は次を使えません。統合版は **キットを持ってスニーク** でも使えます。
- **水バケツは使い捨て** です。置くとバケツが無くなり、すくい直せません。置いた水は **5秒で消えます**。掘り屋・破城兵は近くの水を埋めてきます。落下の受け身や、一時的に敵を押し返すのに使いましょう。
- **敵の湧き地点のまわり（横2ブロック・高さ3ブロック）にはブロック・水を置けません**。湧き地点を埋めて敵を閉じ込めることはできません（置いてあったブロックは、敵が湧くときに壊れます）。

### 敵の種類

| 敵 | 出始める波 | 特徴 | 倒すと |
|---|---|---|---|
| 突撃兵（ゾンビ） | 1 | ベッドへ向かい、隣に着くとベッドを殴る。近くのプレイヤーも狙う | 鉄6 |
| 射手（スケルトン） | 3 | 遠くからプレイヤーを撃つ | 鉄6 |
| 掘り屋（ツルハシのゾンビ） | 4 | 道をふさぐ **設置ブロックを壊す**（黒曜石は壊せない） | 鉄4・金3 |
| 建築兵（丸石を持ったハスク） | 5 | ベッドへの道が無いと **丸石で橋を架け、壁は足元に積んで登る**（1体24個・6段まで。同時に3体まで）。隣に着くとベッドを殴る。空腹効果は付かない | 鉄4・金2 |
| 隊長（ラヴェジャー） | 5, 10, 15… | 体力が多い。設置ブロック（黒曜石以外）を踏み壊して進む | ダイヤ4・エメラルド2 |
| 爆弾兵（クリーパー） | 6 | ベッドの近くで爆発。ベッドの耐久と設置ブロックをまとめて削る | 金3 |
| 破城兵（ウィザースケルトン） | 8 | **黒曜石も含めて** 設置ブロックを壊す（同時に2体まで）。ウィザー効果は付かない | 金6・ダイヤ1 |

- 倒した敵の報酬は、その場に落ちます。波が進むほど敵の体力と攻撃力が少しずつ上がります。
- 敵が壊すのはプレイヤーが置いたブロックだけです。マップの地形は壊しません。
- 床の無い **2マスまでの溝は、敵が跳び越えてきます**。それより広い溝は建築兵が橋を架けます。
- 建築兵が置いた丸石は、プレイヤーの設置ブロックと同じく **壊せます**（ツルハシがあると早い）。橋を壊して落とすこともできます。掘り屋・隊長は建築兵の丸石を壊しません。試合が終わると消えます。
- 敵はソロに挑戦している本人とベッドだけを狙います。ほかのプレイヤーには何もしません。
- チームアップグレードのトラップは、拠点（ベッドから約12ブロック）に敵が入ると発動します（盲目トラップ＝敵に鈍足、反撃トラップ＝自分にスピード・跳躍、警報トラップ＝知らせのみ、採掘疲労トラップ＝掘る速さが半分）。

### 表示と記録

- ベッドの耐久は画面上の **ボスバー**（緑→黄→赤）、経過時間・ウェーブ・残りの敵・撃破数・自己ベストは右の **サイドバー** に出ます。
- ベッドが攻撃されるとアクションバーと音で知らせます。耐久が25%を切ると警告が出ます。
- 記録は **プレイヤー × 難易度ごとの自己ベスト** です。ランキングは **クリアした記録が上（クリアタイムの短い順）**、その下にクリアできなかった記録（生存時間の長い順 → 到達ウェーブの多い順）が並びます。どちらも同じなら先に出したほうが上です。ランキングでは、クリアした記録に「クリア」と付きます。
- 一度クリアすると、クリアできなかった挑戦では自己ベストは変わりません（クリアタイムを縮めると更新）。
- 結果はサーバー全体に1行で流れます（自己ベスト・1位のときはそう添えます）。

!!! note "統合版での見え方"
    ソロメニュー（チェスト画面）・ボスバー・サイドバー・敵の頭上の名前（❤の数）は統合版でも表示されます。統合版では、ロビーへ移った直後などにメニューが少し遅れて（0.2〜1.5秒ほど）開きます（すぐ開くと画面が閉じてしまうための待ち時間です）。掘り屋・破城兵がブロックを壊すときの **ひびの表示** は、統合版では出ない場合があります（壊す動作は同じです）。

## 協力防衛（2〜4人で遊ぶ）

ソロ防衛を **みんなで協力して** 遊ぶモードです。ルール・敵・アイテムはソロ防衛と同じで、1つのベッドをみんなで守ります。人数が多いほど敵が増え、記録は **人数（2〜4人）× 難易度** ごとに分かれます。

### 始め方（協力ロビー）

1. 協力の参加看板を右クリック、`/bedwars coop join`、またはソロメニューの **「協力で遊ぶ」** → **協力ロビー** に入ります（ベッドウォーズ に入っていなければ、ここで入場します）。
2. 2人以上そろったら、だれかが **開始** を押します（協力の開始看板・協力メニューの難易度ボタン・`/bedwars coop start`）。
3. **5秒** のカウントダウンのあと、協力ロビーにいる **全員** で出撃します。カウントダウン中に入ってきた人も一緒に出撃します。
4. 終わると全員が協力ロビーに戻り、協力メニューが開きます。そのまま続けて開始できます。

```text title="協力ロビーに入る"
/bedwars coop join
```
```text title="協力ロビーの全員で開始（難易度は省略するとふつう）"
/bedwars coop start hard
```
```text title="協力ロビーを抜けてソロロビーへ（ベッドウォーズ には残ります）"
/bedwars coop leave
```

- 定員は **4人** です。5人以上いるときは **協力ロビーに入った順** に4人が出撃します。出撃できなかった人はロビーで待ち、**次の試合で優先** されます。
- 開始できるのは協力ロビーにいる人です（だれが押してもかまいません）。1人のときは開始できません（1人ならソロロビーから遊べます）。
- 協力ロビーではネザースターで **協力メニュー** が開きます（難易度＝開始ボタン、ロビーにいる人の一覧、ランキング、ソロロビーへ戻る、ベッドウォーズ を抜ける）。
- 試合中に協力ロビーに入った人は、次の試合から一緒に遊べます（観戦はしません）。

### ルール（ソロ防衛との違い）

- メンバー全員が同じチームで出撃します。拠点のジェネレーター・ショップ・チーム強化は共有です（資源は拾った人のもの）。
- 敵は **いちばん近いメンバー** を狙います。爆弾兵の爆発は近くのメンバー全員に当たります。
- 敵の数と体力は開始時の人数で増えます（2人：数×1.6・体力×1.15／3人：数×2.2・体力×1.3／4人：数×2.8・体力×1.45）。ベッドの耐久・ベッドへのダメージは変わりません。
- 撃破報酬は倒した場所に落ちます（メンバーならだれが倒しても落ちます）。**波を全滅させたボーナス（ダイヤ2個）はメンバー全員の手元に** 入ります（復活待ちの人には、復活してから渡します）。
- **ベッド修理キット** はだれでも買えて使えます。使ったあとの **10秒の待ち時間はチームで共有** です。
- 反撃トラップはメンバー全員にスピード・跳躍が付きます。

### 途中で抜けた場合

| 状況 | 扱い |
|---|---|
| 1人が leave・切断 | その人だけ試合と ベッドウォーズ から抜けます（持ち物が戻ります）。残った人で続行 |
| 残りが1人になった | 続行します（敵の数は開始時の人数のまま） |
| 全員が抜けた | 中断。記録は残りません |
| OP が stop | 中断。記録は残りません。全員協力ロビーへ戻り、協力メニューが開きます |

- 抜けた人はその試合の記録に入りません（結果に名前が出ません）。記録は **開始時の人数の部門** に、最後まで残った人の名前で入ります。

### 表示と記録

- サイドバーに経過時間・ウェーブ・残りの敵・チームの撃破数・ベストに加えて、**メンバーの名前・撃破数・状態**（●＝戦闘中、↻5＝復活まであと5秒）が出ます。
- 波の開始・ベッドへの攻撃・警告はメンバー全員に出ます。修理キットを使うと「○○がベッドを修理した 72→97」と全員に出ます。
- 記録は **パーティ単位**（メンバー全員の名前を並べて1件）です。同じメンバーの組（並び順は問わない）は1件だけ残り、より良い記録が出たら書き換えます。並びはソロと同じ（クリアした記録がクリアタイムの短い順で上、その下にクリアできなかった記録が生存時間の長い順）。
- 「協力の自己ベスト」は、あなたが入っているパーティのうち、いちばん良い記録です。

```text title="協力のランキングを見る（人数は必須・難易度は省略するとふつう）"
/bedwars ranking coop 3 hard
```

!!! note "統合版での遊び方"
    協力ロビーへの参加・開始は、看板とネザースターの協力メニュー（チェスト画面）だけでできるので、コマンドを打たずに遊べます。メニューのプレイヤーの頭はスキンが出ない場合がありますが、名前で見分けられます。

## 3つのロビーと通常戦との同時プレイ

ベッドウォーズ には待つ場所が3つあり、どこから入っても持ち物の預け方は同じです（抜けると元に戻ります）。

| ロビー | 入り方 | ここで始まる試合 |
|---|---|---|
| 通常ロビー | 参加看板・`/bedwars join` | 通常戦（チーム対戦） |
| ソロロビー | ソロ看板・`/bedwars solo` | ソロ防衛（1人） |
| 協力ロビー | 協力の参加看板・`/bedwars coop join` | 協力防衛（ロビー全員） |

- ロビーで待っている間は、別のロビーの入り方を使うとそのロビーへ移れます（試合中・カウントダウン中は移れません）。
- 通常戦と、ソロ・協力（ソロ専用ステージ）は **同時に** 遊べます。お互いの攻撃・敵・表示は届きません。
- 試合が終わると、参加していた人は元のロビーへ戻ります。

## 参加方法

参加・退出・開始は **看板** でも **コマンド** でも行えます。

- 参加看板を右クリック／`/bedwars join` → ロビー参加。参加・離脱・開始の看板は複数の場所に設置できるので、どの看板からでも操作できます。
- 離脱看板を右クリック／`/bedwars leave` → 退出。
- 開始看板を右クリック／`/bedwars start` → 試合開始（全員可）。
- `/bedwars status` → 設定・進行状況を確認。
- ソロ看板を右クリック／`/bedwars solo` → ソロ防衛のメニュー（上の「ソロ防衛」）。
- ソロの難易度看板を右クリック → 自分のソロの難易度を切り替え（押すたびに かんたん → ふつう → むずかしい …）。ソロの開始看板を右クリック → その難易度ですぐソロ防衛を始めます（選んでいなければ ふつう）。
- 協力の参加看板を右クリック／`/bedwars coop join` → 協力ロビー（上の「協力防衛」）。協力の開始看板／`/bedwars coop start` → 協力ロビーの全員で開始。

!!! note "join / leave / start / status は全員が使えます"
    これらのコマンドは権限不要で全プレイヤーが使えます（看板と同等）。自動開始はなく、開始看板か `start` で始まります。

## よくある質問

??? question "ベッドを壊されるとどうなりますか？"
    復活できなくなります。ベッドが残っている間は何度やられても復活しますが、破壊された後にやられると **脱落（ファイナルキル）** です。チーム全員が脱落すると敗退します。

??? question "資源はどこで湧きますか？"
    鉄と金は **自陣の拠点ジェネレーター**、ダイヤとエメラルドは **フィールド中央のジェネレーター** から自動で湧きます。拾って集めてショップで使います。

??? question "死んだら持ち物はどうなりますか？"
    所持している資源（鉄・金・ダイヤ・エメラルド）はその場に落ちます。ツルハシ・斧は1段階ダウンします。防具・ハサミ・チーム強化は維持され、剣などは復活時に再支給されます。

??? question "チームアップグレードは自分だけの効果ですか？"
    いいえ、**チーム全員に適用** されます。ダイヤで購入し、鋭い刃・防具強化・迅速な採掘・鍛冶場強化・回復プール・トラップから選べます。

??? question "ソロ防衛で黒曜石で囲んだら安全ですか？"
    8波目から出る **破城兵** は黒曜石も壊します。囲むだけでなく、敵を倒して数を減らすことも大切です。

??? question "ソロ防衛の記録を消したい"
    記録の削除は OP にお願いしてください（`/bedwars ranking reset`）。

??? question "協力防衛で、友だちと一緒に出撃したい"
    同じ協力ロビーに入ってから、だれかが開始を押せば一緒に出撃します。定員（4人）を超えると入った順になるので、先に入っておきましょう。

??? question "通常戦の試合中に、ソロ・協力で遊べますか？"
    はい。ソロ・協力はソロ専用ステージで動くので、通常戦と同時に遊べます（サーバーにソロ専用ステージが用意されていない間は、通常戦が終わるまで待ちます）。

??? question "協力防衛で3人で始めて1人抜けたら、2人の記録になりますか？"
    いいえ、**開始時の人数（3人）の部門** に、残った2人の名前で入ります。敵の数も開始時の人数のままです。

??? question "味方を攻撃できますか？"
    できません。同じチームのメンバーには攻撃が当たりません（同士討ち無効）。

---

このゲームの設定・導入については OP向けページをご覧ください。

[🛠️ OP・運営向けページへ](op.md){ .md-button }
[🏠 ホームへ戻る](../../index.md){ .md-button }
