<div class="audience-banner player">👤 プレイヤー向けページ — サーバーで遊ぶ全員向けの内容です。設定や配布は <a href="terraintools.html">🛠️ OP・運営向けページ</a> をご覧ください。</div>

# 整地ツール ― 使い方 { .page-player #terraintools-player }

!!! success "このプラグインでできること"
    - `/spawn` でスポーンや登録した場所へ移動する
    - 木や鉱石を、しゃがみながらまとめて壊す
    - いらないアイテムを経験値に変える
    - モブをボールに入れて運ぶ・スポーンブロックから湧かせる

!!! tip "ここが魅力"
    - 時間のかかる伐採や採掘が、ぐっと短くなる
    - 壊すブロックは自分で選べるので、自分の遊び方に合わせられる
    - 村人をボートで運ぶ苦労がなくなり、好きなモブのスポーンブロックも作れる

スポーンへの移動（`/spawn`）、木や鉱石の一括破壊（連鎖破壊）、スポナーの回収、ゴミ箱、モブを運ぶ **モブボール** など、サバイバルの作業を楽にする機能をまとめたプラグインです。

<!-- 図:terraintools-player_流れ -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><rect x="-11" y="-18" width="22" height="36" rx="2" fill="#a9743f" stroke="#3a3f4a" stroke-width="1.5"/><rect x="-7" y="-14" width="14" height="12" rx="1" fill="#c99a63"/><circle cx="6" cy="4" r="2" fill="#e8b22e"/></g><g transform="translate(16 2) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>/spawn</b><span>スポーンへ戻る</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-4 0) scale(1.1)"><g transform="rotate(40)"><rect x="-2" y="-8" width="4" height="25" rx="1" fill="#a9743f"/><path d="M-15 -6Q0 -20 15 -6Q0 -12 -15 -6Z" fill="#cfd6df" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(18 8) scale(0.6)"><rect x="-12.0" y="-12.0" width="24" height="24" rx="2" fill="#8d95a3" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-9.5" y="-9.5" width="19" height="4" rx="1" fill="#ffffff" opacity=".35"/></g></svg><b>しゃがんで壊す</b><span>つながった分をまとめて</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><rect x="-11" y="-10" width="22" height="26" rx="2" fill="#6b7482" stroke="#3a3f4a" stroke-width="1.4"/><rect x="-14" y="-16" width="28" height="6" rx="2" fill="#6b7482" stroke="#3a3f4a" stroke-width="1.4"/></svg><b>ゴミ箱</b><span>いらない物は経験値に</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-16 2) scale(1)"><g transform="rotate(40)"><rect x="-2" y="-8" width="4" height="25" rx="1" fill="#a9743f"/><path d="M-15 -6Q0 -20 15 -6Q0 -12 -15 -6Z" fill="var(--f-c)" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(16 2) scale(1)"><rect x="-13" y="-13" width="26" height="26" rx="1" fill="#39424f" stroke="#3a3f4a" stroke-width="1.4"/><path d="M-13 -4H13M-13 5H13M-4 -13V13M5 -13V13" fill="none" stroke="#8d95a3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>スポナー回収</b><span>シルクタッチで持ち帰る</span></li></ol>
<!-- /図 -->

!!! abstract "クイック情報"
    | やりたいこと | 方法 |
    |---|---|
    | スポーンへ戻る | `/spawn` |
    | 好きな場所を登録してワープする | `/spawn set 1` → `/spawn 1` |
    | 木・鉱石・砂などをまとめて壊す | **しゃがみながら** 道具で壊す |
    | まとめて壊すブロックを選ぶ | 1行目に `[整地設定]` と書いた看板を置いて、右クリック・タップ |
    | いらないアイテムを拾わずに消す | 1行目に `[ゴミ箱]` と書いた看板を置いて、右クリック・タップ |
    | スポナーを持ち帰る | シルクタッチのツルハシで壊す |
    | モブを運ぶ | 空の捕獲ボールでモブを右クリック → 中身入りボールを右クリックで出す |
    | 好きなモブのスポーンブロックを作る | 中身入りの捕獲ボールを、置いてある空のスポーンブロックに右クリック |
    | スポーンブロックを空にする | 空の捕獲ボールを、モブの入ったスポーンブロックに右クリック |

!!! note "ミニゲーム中は使えません"
    ミニゲームに参加している間は、`/spawn` 以外の機能は使えません（モブボールは、持ち物を預けているので手元にありません）。`/spawn` は、ミニゲームで困ったときに戻れるよう、参加中でも使えます。

## /spawn（スポーン・個人ワープ）

| コマンド | 内容 |
|---|---|
| `/spawn` | 今いるワールドのスポーン地点へ移動（MMO のワールドからはロビーへ戻ります） |
| `/spawn set <番号>` | 今いる場所を登録（登録できる数は `/spawn list` で表示されます） |
| `/spawn <番号>` | 登録した場所へワープ |
| `/spawn del <番号>` | 登録を削除 |
| `/spawn list` | 登録した場所の一覧 |
| `/spawn help` | 使い方を表示 |

- 同じ番号でもう一度 `set` すると、新しい場所に上書きされます。

## 連鎖破壊（まとめて壊す）

<!-- 図:terraintools-player_図1 -->
<figure class="fig"><svg viewBox="0 0 360 112" role="img" aria-label="連鎖破壊のしくみ"><rect x="30" y="10" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="30" y="30" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="30" y="50" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="30" y="70" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="50" y="10" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="50" y="30" width="20" height="20" rx="1" fill="#5b4a3a" stroke="#3a3f4a" stroke-width="1"/><rect x="50" y="50" width="20" height="20" rx="1" fill="#5b4a3a" stroke="#3a3f4a" stroke-width="1"/><rect x="50" y="70" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="70" y="10" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="70" y="30" width="20" height="20" rx="1" fill="#5b4a3a" stroke="#3a3f4a" stroke-width="1"/><rect x="70" y="50" width="20" height="20" rx="1" fill="#5b4a3a" stroke="#3a3f4a" stroke-width="1"/><rect x="70" y="70" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="90" y="10" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="90" y="30" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="90" y="50" width="20" height="20" rx="1" fill="#5b4a3a" stroke="#3a3f4a" stroke-width="1"/><rect x="90" y="70" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="110" y="10" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="110" y="30" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="110" y="50" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="110" y="70" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><g transform="translate(142 50) scale(0.9)"><g transform="rotate(40)"><rect x="-2" y="-8" width="4" height="25" rx="1" fill="#a9743f"/><path d="M-15 -6Q0 -20 15 -6Q0 -12 -15 -6Z" fill="#cfd6df" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g></g><path d="M170 50L206 50" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M199.0 46.2L206 50L199.0 53.8" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="222" y="10" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="222" y="30" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="222" y="50" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="222" y="70" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="242" y="10" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="242" y="30" width="20" height="20" rx="1" fill="var(--f-bg)" stroke="#3a3f4a" stroke-width="1"/><rect x="242" y="50" width="20" height="20" rx="1" fill="var(--f-bg)" stroke="#3a3f4a" stroke-width="1"/><rect x="242" y="70" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="262" y="10" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="262" y="30" width="20" height="20" rx="1" fill="var(--f-bg)" stroke="#3a3f4a" stroke-width="1"/><rect x="262" y="50" width="20" height="20" rx="1" fill="var(--f-bg)" stroke="#3a3f4a" stroke-width="1"/><rect x="262" y="70" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="282" y="10" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="282" y="30" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="282" y="50" width="20" height="20" rx="1" fill="var(--f-bg)" stroke="#3a3f4a" stroke-width="1"/><rect x="282" y="70" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="302" y="10" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="302" y="30" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="302" y="50" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><rect x="302" y="70" width="20" height="20" rx="1" fill="#9aa1ad" stroke="#3a3f4a" stroke-width="1"/><text x="80" y="106" font-size="12" fill="var(--f-ink)" text-anchor="middle" font-weight="700">1つ壊すと…</text><text x="272" y="106" font-size="11.5" fill="var(--f-g)" text-anchor="middle" font-weight="700">つながった鉱石が全部取れる</text></svg><figcaption>まとめて壊すブロックは「整地設定」の看板で選べます</figcaption></figure>
<!-- /図 -->

**しゃがみながら** 道具でブロックを壊すと、つながっている同じブロックをまとめて壊します。

| 道具 | まとめて壊せるもの |
|---|---|
| ツルハシ | 各種鉱石・ネザークォーツ鉱石・古代の残骸 |
| 斧 | 原木 |
| シャベル | 砂利・砂・赤い砂・粘土・雪ブロック |
| クワ | 葉・ネザーウォートブロック・歪んだウォートブロック |

- 一度にまとめて壊せるのは、最初の1個のほかに最大64個です。壊した分だけ道具の耐久が減ります。
- 壊したものは足元に集まります。
- クリエイティブでは発動しません。

### 自分用に ON/OFF する

1. 看板を置き、1行目に `[整地設定]`（または `[Seiti]`）と書く。
2. その看板を右クリック・タップする。
3. 道具を選び、ブロックを押して「■ON／□OFF」を切り替える。左上のボタンで、連鎖破壊そのものを止めることもできます。

設定は自分だけに反映されます。誰かが置いた看板でも、自分の設定が開きます。

## スマートゴミ箱

登録したアイテムは、拾った瞬間に消えて経験値に変わります（1個につき1）。

1. 1行目に `[ゴミ箱]`（または `[Trash]`）と書いた看板を置き、右クリック・タップする。
2. 下の自分の持ち物から、いらないアイテムを押すと登録（アイテムは減りません）。
3. 上に並んだ見本を押すと、登録が外れます（最大27種類）。

!!! warning "登録したままにしないように"
    登録中のアイテムは、必要になっても拾えず消えます。いらなくなったら登録を外してください。

## スポナーの回収

シルクタッチ付きのツルハシでスポナーを壊すと、スポナーがアイテムになります。置き直すと、同じモブが湧きます。クリエイティブでは回収できません。

## モブボール（モブを運ぶ）

<!-- 図:mb_steps -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.5)"><circle cx="0" cy="0" r="12" fill="#2f8f7a" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-6 -5Q-3 -9 1 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>空のボール</b><span>手に持つ</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-18 4) scale(0.9)"><circle cx="0" cy="0" r="12" fill="#2f8f7a" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-6 -5Q-3 -9 1 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(16 2) scale(1.1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/></g><path d="M-4 2H2" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>右クリック</b><span>捕まえたいモブに</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.5)"><circle cx="0" cy="0" r="12" fill="#2f8f7a" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-6 -5Q-3 -9 1 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="1" r="4.5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>中身入り</b><span>そのまま持ち運べる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-19 6) scale(0.9)"><circle cx="0" cy="0" r="12" fill="#2f8f7a" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-6 -5Q-3 -9 1 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(14 0) scale(1.1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/></g><path d="M-28 22H30" fill="none" stroke="var(--f-g)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>右クリック</b><span>置きたい場所に出す</span></li></ol>
<!-- /図 -->

**捕獲ボール** で、モブを捕まえて好きな場所に出せます。ボールはクラフトでは作れません。運営から受け取ってください。

| ボール | 名前 | できること |
|---|---|---|
| 空ボール | 捕獲ボール (空) | モブを右クリックで捕まえる・スポーンブロックの中身を取り出す |
| 中身入りボール | 捕獲ボール: 〈モブ名〉 | 右クリックで出す・スポーンブロックに入れる |

見た目はどちらもエンダーパールですが、投げてもテレポートはしません。

### 捕まえる

<!-- 図:mb_ok -->
<figure class="fig"><svg viewBox="0 0 360 148" role="img" aria-label="捕まえられるものと捕まえられないもの"><rect x="4" y="4" width="172" height="140" rx="10" fill="var(--f-pan)" stroke="var(--f-g)" stroke-width="2"/><circle cx="24" cy="24" r="10" fill="var(--f-g)"/><path d="M20.4 24L23 27L28 21" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="42" y="29" font-size="12.5" fill="var(--f-g)" text-anchor="start" font-weight="700">捕まえられる</text><g transform="translate(38 74) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/></g><g transform="translate(90 74) scale(1)"><rect x="-15" y="-8" width="24" height="14" rx="2" fill="#f0f0f0" stroke="#3a3f4a" stroke-width="1.2"/><rect x="7" y="-14" width="11" height="11" rx="2" fill="#e7c9b5" stroke="#3a3f4a" stroke-width="1.2"/><rect x="-12" y="6" width="5" height="9" rx="0" fill="#3a3f4a"/><rect x="2" y="6" width="5" height="9" rx="0" fill="#3a3f4a"/></g><g transform="translate(142 74) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#6ba35c"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#2f8f93"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><text x="38" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">村人</text><text x="90" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">動物</text><text x="142" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">モンスター</text><text x="90" y="132" font-size="11.5" fill="var(--f-ink)" text-anchor="middle" font-weight="700">取引・装備・名前もそのまま</text><rect x="184" y="4" width="172" height="140" rx="10" fill="var(--f-pan)" stroke="var(--f-r)" stroke-width="2"/><circle cx="204" cy="24" r="10" fill="var(--f-r)"/><path d="M201 21L207 27M207 21L201 27" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="222" y="29" font-size="12.5" fill="var(--f-r)" text-anchor="start" font-weight="700">捕まえられない</text><g transform="translate(218 74) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="var(--f-b)"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="var(--f-b)"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(270 74) scale(1)"><path d="M-18 6L-8 -12L0 -4L8 -12L18 6L8 2L0 12L-8 2Z" fill="var(--f-p)" stroke="#3a3f4a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><rect x="-5" y="-5" width="3" height="3" rx="0" fill="#ffffff"/><rect x="2" y="-5" width="3" height="3" rx="0" fill="#ffffff"/></g><g transform="translate(322 74) scale(1)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#e0ac86"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#7d5a3c"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#7d5a3c"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="-2" y="-12" width="4" height="7" rx="1" fill="#c98f68"/><g transform="translate(0 -32) scale(0.55)"><rect x="-16" y="-9" width="32" height="18" rx="5" fill="var(--f-bg)" stroke="#3a3f4a" stroke-width="2"/><text x="0" y="6" font-size="16" fill="var(--f-ink)" text-anchor="middle" font-weight="700">…</text></g></g><text x="218" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">プレイヤー</text><text x="270" y="108" font-size="11.5" fill="var(--f-ink)" text-anchor="middle">ボス</text><text x="319" y="108" font-size="10.5" fill="var(--f-ink)" text-anchor="middle">取引中の村人</text></svg></figure>
<!-- /図 -->

1. 空の捕獲ボールを利き手に持つ。
2. 捕まえたいモブを右クリック・タップする。
3. モブが消えて、中身入りボールが手に入る。

- プレイヤー・防具立て・トロッコなど、モブではないものは捕まえられません。
- ボス（エンダードラゴン・ウィザーなど）と、取引画面を開いている村人も捕まえられません。

### 出す

中身入りボールで、地面や空中を右クリック・タップします。ボールは空になって手元に戻ります。捕まえた直後に出すときは、いったん指を離して、一呼吸おいてから押してください（押しっぱなしでは出ません）。

村人の取引・職業・レベル、装備、体力、名前、子どもか大人かなどは、捕まえたときのまま出てきます。

### スポーンブロックに入れる

<!-- 図:mb_spawner -->
<ol class="fig-steps"><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.5)"><circle cx="0" cy="0" r="12" fill="#2f8f7a" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-6 -5Q-3 -9 1 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="1" r="4.5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1"/></g></svg><b>中身入り</b><span>湧かせたいモブを捕まえる</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-19 0) scale(0.9)"><circle cx="0" cy="0" r="12" fill="#2f8f7a" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-6 -5Q-3 -9 1 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="1" r="4.5" fill="#e8b22e" stroke="#3a3f4a" stroke-width="1"/></g><path d="M-5 0H1" fill="none" stroke="var(--f-sub)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(17 0) scale(1.05)"><rect x="-13" y="-13" width="26" height="26" rx="1" fill="#39424f" stroke="#3a3f4a" stroke-width="1.4"/><path d="M-13 -4H13M-13 5H13M-4 -13V13M5 -13V13" fill="none" stroke="#8d95a3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>右クリック</b><span>空のスポーンブロックに</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(0 0) scale(1.4)"><rect x="-13" y="-13" width="26" height="26" rx="1" fill="#39424f" stroke="#3a3f4a" stroke-width="1.4"/><g transform="translate(0 3) scale(0.5)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#6ba35c"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#2f8f93"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><path d="M-13 -4H13M-13 5H13M-4 -13V13M5 -13V13" fill="none" stroke="#8d95a3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b>モブが入る</b><span>ボールは空になって戻る</span></li><li><svg viewBox="-34 -28 68 56" aria-hidden="true"><g transform="translate(-19 0) scale(0.8)"><rect x="-13" y="-13" width="26" height="26" rx="1" fill="#39424f" stroke="#3a3f4a" stroke-width="1.4"/><g transform="translate(0 3) scale(0.5)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#6ba35c"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#2f8f93"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><path d="M-13 -4H13M-13 5H13M-4 -13V13M5 -13V13" fill="none" stroke="#8d95a3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(4 3) scale(0.75)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#6ba35c"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#2f8f93"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g><g transform="translate(22 3) scale(0.75)"><rect x="-7" y="-21" width="14" height="13" rx="1.5" fill="#6ba35c"/><rect x="-4.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="1.5" y="-15" width="3" height="3" rx="0" fill="#3a3f4a"/><rect x="-8" y="-8" width="16" height="15" rx="1.5" fill="#2f8f93"/><rect x="-12.5" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="8" y="-8" width="4.5" height="13" rx="1.5" fill="#2f8f93"/><rect x="-7" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/><rect x="0.5" y="7" width="6.5" height="12" rx="1" fill="#3a3f4a"/></g></svg><b>湧く</b><span>近くにいると湧き続ける</span></li></ol>
<!-- /図 -->

1. 空のスポーンブロック（スポナー）を置く。
2. 湧かせたいモブが入った捕獲ボールで、そのスポーンブロックを右クリック・タップする。
3. ボールが空になって戻り、そのモブが湧くスポーンブロックになる。

- 入れられるのは、**何も入っていない** スポーンブロックだけです。もうモブが入っているものは、先に [空にして](#empty-spawner) ください。
- 引き継がれるのはモブの **種類だけ** です。名前・装備・村人の取引は引き継がれません。ボールの中のモブは戻ってこないので、大事なモブは使わないでください。
- 湧く条件は、ふつうのスポナーと同じです。16ブロック以内に人がいるときに湧きます。モンスターは暗い場所、牛や羊などの動物は明るい草ブロックの上、魚やイカは水の中でないと湧きません。
- できたスポーンブロックも、シルクタッチのツルハシで持ち帰れます。

### スポーンブロックを空にする { #empty-spawner }

**空の捕獲ボール** で、モブが入っているスポーンブロックを右クリック・タップします。中のモブがボールに移り、スポーンブロックは空になります。

- 入れるモブをまちがえたときや、別のモブに変えたいときに使えます。
- ダンジョンなどで見つけたスポーンブロックも空にできます。
- 取り出したモブは、名前や装備のない、ふつうのモブです。

??? question "中身入りボールを右クリックしても出てきません"
    ほかのモブに向けて右クリックしていませんか？ 地面か空中に向けて右クリックしてください。

??? question "スポーンブロックに入れたのに湧きません"
    明るさ・足元のブロック・まわりの空きを確かめてください。難易度がピースフルのときは、モンスターは湧きません。

## 範囲消去の杖・範囲採掘ツルハシ

運営から受け取った人だけが使える道具です。

### 範囲消去の杖（木の斧）

1. 消したい範囲の角を右クリック・タップ（A点）→ 反対の角を右クリック・タップ（B点）。
2. B点をもう一度タップするか、空中で右クリックするとメニューが開く。
3. 「範囲を消去」を **2回** 押すと実行。

- 64ブロックにつきダイヤモンド1個を使います。途中でやめると、残りの分のダイヤが戻ります。
- 1辺は64ブロックまで、1回に消せるのは32,768ブロックまでです。
- チェストなど中身のあるブロック、看板、スポナー、岩盤は消えません。

### 範囲採掘ツルハシ

| 道具 | 範囲 |
|---|---|
| Bedrock Breaker（ダイヤ） | 1×1・3×3・5×5・7×7 |
| ✦ Mega Breaker ✦（ネザライト・イベント報酬） | 9×9 〜 21×21 |

- 右クリック・タップで範囲を切り替えます。
- しゃがんでいる間は1ブロックだけ掘ります。

!!! note "数値について"
    個数や範囲は、サーバーの設定で変わることがあります。

[🛠️ OP・運営向けページへ](terraintools.md){ .md-button }
