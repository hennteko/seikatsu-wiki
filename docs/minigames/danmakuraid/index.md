# DanmakuRaid <span class="badge done">公開中</span>

ボスが撃ってくる **弾幕** を避けながら、みんなで協力してボスを倒す **協力弾幕シューティング** です。モードは **ボスレイド**（ボスの5フェーズを突破）と **耐久サバイバル**（30秒ごとに激しくなる弾幕をどこまで生き残れるか）の2つ。1人でも最大8人でも遊べます。被弾しても残機が減るだけで、避け・ボム・グレイズを使いこなしてハイスコアを狙います。

<div class="quick-grid">
  <div class="quick-card"><span class="label">カテゴリ</span><span class="value">🎆 協力弾幕シューティング（1〜8人）</span></div>
  <div class="quick-card"><span class="label">モード</span><span class="value">ボスレイド（5フェーズ）／耐久サバイバル</span></div>
  <div class="quick-card"><span class="label">勝利条件</span><span class="value">レイド＝全フェーズ突破／耐久＝長く生き残る</span></div>
  <div class="quick-card"><span class="label">対象バージョン</span><span class="value">Paper 1.26.x（api-version 26.1.2）</span></div>
  <div class="quick-card"><span class="label">統合版</span><span class="value">対応（Floodgate / Geyser-Spigot）</span></div>
</div>

!!! note "ゲームの特徴"
    アリーナは1つで、試合はサーバー全体で同時に1つだけ進みます。当たり判定は **体の中心の細い柱** だけなので、弾のすき間をすり抜けられます。攻撃は **自動**（ボスへ向けて撃ち続ける）。**ボム**（周りの弾を消して無敵）と **グレイズ**（かすり）でスコアとボムを稼ぎます。ボスレイドは難易度（Easy／Normal／Hard／Lunatic）と参加人数でボスHPが変わり、スペルカードをノーミス・ノーボムで倒すと「取得」ボーナス。耐久サバイバルはボスなしで、30秒ごとにレベルが上がって弾幕が濃くなります。ランキングはレイド＝クリアタイム、耐久＝スコアで競います。

## ページを選ぶ

[👤 プレイヤー向けページ](player.md){ .md-button .md-button--primary }
[🛠️ OP・運営向けページ](op.md){ .md-button }

- **プレイヤー向け** … 遊び方、動き、自動攻撃、ボム、グレイズ、残機と被弾、ボスレイドのフェーズ、耐久サバイバル、スコア、ランキング、画面の見かた、観戦、コマンド。
- **OP・運営向け** … 導入、ロビー・アリーナ・開始地点・看板の設定、弾幕パターン（patterns.yml）・ボス（bosses）・耐久（endurance.yml）・ランキング・config、権限、管理コマンド。
