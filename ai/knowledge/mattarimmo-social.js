/**
 * MattariMMO - ソーシャル機能（パーティ／ギルド／マーケット／メール／称号／ランキング）
 * PartyCommand / GuildCommand / MarketManager / MailCommand と照合
 */

const MATTARIMMO_SOCIAL = `
## パーティシステム
最大6人でパーティを組んで冒険できます。

参加の流れ（申請制）:
1. /party create [名前] … パーティ作成（作成と同時に募集中になります）
2. /party list … 募集中パーティを確認 → /party join <パーティ名> … 参加申請
3. リーダーが /party approve <名前> で承認（/party reject <名前> で拒否、/party requests で申請一覧）

その他のコマンド:
- /party leave … 脱退 / /party kick <プレイヤー> … キック
- /party leader <プレイヤー> … リーダー委譲
- /party disband … 解散（リーダー）
- /party info … 情報表示（引数なしの /party はパーティGUIを開きます）
- /party recruit … 募集開始/停止の切り替え
- /party settings <loot|exp|ff> <値> … ドロップルール・経験値分配・フレンドリーファイアの設定
- /party give <プレイヤー> … アイテム分配（リーダー分配ルール時）
- 別名: /pt / /パーティ

パーティチャット: /p <メッセージ>（別名: /pc / /partychat）

経験値分配モード:
- EQUAL（均等分配）… 全員に同量
- CONTRIBUTION（貢献度分配）… 与ダメージ量に比例

ドロップ分配ルール:
- FREE（早い者勝ち）/ ROUND_ROBIN（順番制）/ DICE（ダイス抽選）/ LEADER（リーダー分配）

パーティボーナス:
- タンク・ヒーラー・DPSのロールが揃うと追加経験値ボーナスがあります
- ボス戦では貢献度がパーティ単位でも集計されます

## ギルドシステム
プレイヤー同士でギルドを結成できます。作成費用は1000Eです。

基本コマンド（加入は招待制）:
- /guild create <ギルド名> … ギルド作成（1000E）
- /guild invite <プレイヤー> … 招待 / /guild accept / deny … 招待の承諾・拒否
- /guild leave … 脱退 / /guild kick <プレイヤー> … キック
- /guild rank <プレイヤー> <ランク> … ランク変更 / /guild transfer <プレイヤー> … マスター譲渡
- /guild motd <文> / description <文> / tag <タグ> … MOTD・説明・タグ設定
- /guild recruit <on|off> … 募集設定 / /guild search … ギルド検索
- /guild info … 情報 / /guild members … メンバー一覧 / /guild online … オンラインメンバー
- /guild top … ギルドランキング
- /guild disband … 解散
- 別名: /ギルド・/g（引数なしの /guild で自ギルド情報を表示）。

ギルドチャット: /gc <メッセージ>（別名: /guildchat / /ギルチャ）

ギルドランク（4段階）:
- マスター（金）… 全権限。解散・幹部任命・設定変更
- 副マスター（黄）… ランク変更・設定変更
- 幹部（緑）… 招待・キック
- メンバー（白）… 一般メンバー
ギルドにはレベル・経験値があり、活動でギルドEXPが貯まります。
メンバー上限は基本20人で、ギルドレベルが1上がるごとに+5人されます。

## ギルドアトリエ
ギルド専用の拠点区画です。解放は運営（管理者）が行い、プレイヤーの支払いは不要です。
拡張（Tier2〜4）・ギルド家具16種・植樹・装飾の詳細は「ギルドアトリエ詳細」セクションを参照してください。

## マーケット（取引所）
プレイヤー間でアイテムを売買できます。
- /market list [絞り込み] … 出品一覧
- /market sell <価格> … 手に持ったアイテムを出品
- /market buy <出品ID> … 購入 / /market info <出品ID> … 出品詳細
- /market search <キーワード> … 検索
- /market my … 自分の出品一覧 / /market cancel <出品ID> … 出品取消
- /market collect … 売上金の受け取り
- 別名: /マーケット / /auction / /オークション / /取引
- 販売手数料は5%です（受取額 = 販売価格 - 手数料5%）

## メールシステム
オフラインのプレイヤーにもメッセージ・アイテム・エメラルドを送れます。
- /mail send <プレイヤー> <本文> … 送信
- /mail attach … 送信前に添付追加 → /mail confirm … 送信確定 / /mail cancel … 取りやめ
- /mail read <ID> … 閲覧
- /mail claim <ID> … 添付受け取り / /mail claimall … 一括受け取り
- /mail delete <ID> … 削除 / /mail clear … 全削除
- 別名: /メール / /手紙

## 称号・ランキング・実績
- 称号: /title list / equip <ID> / unequip / info <ID>（別名: /称号 / /titles）
- ランキング: /mmoranking list / top <カテゴリ> [ページ] / me [カテゴリ] / player <名前>（別名: /ランキング）。カテゴリはレベル・所持金・総獲得金・討伐数・ボス討伐・ダンジョン・アリーナ勝利/キル・実績・釣り回数・採掘回数・プレイ時間。/money top で所持金ランキングも見られます
- 実績: /achievement list / info / progress / category（別名: /実績 / /ach / /achievements）
- 詳細は「実績・称号・ランキング」セクションを参照してください。

## ホーム / ワープ / TPA
- /home … 自宅へ帰還 / /sethome … 現在地を自宅に設定（1人1箇所）/ /delhome … 削除
- /warp <ID> / /warps … 運営が設置したワープポイントへ移動
- 拠点メニューワープ（5箇所）と個人ワープ（/pwarp・ワープストーン）は「ワープシステム」セクションを参照
- /tpa <プレイヤー> … テレポート申請 / /tpaccept / /tpdeny … 承認・拒否
`;

module.exports = { MATTARIMMO_SOCIAL };
