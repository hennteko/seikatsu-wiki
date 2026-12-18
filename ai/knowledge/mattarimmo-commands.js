/**
 * MattariMMO - プレイヤー向けコマンド一覧（plugin.yml / 各Command.javaの権限と照合）
 * 全プレイヤーが使えるコマンドのみ掲載（管理者専用は除外）
 */

const MATTARIMMO_COMMANDS = `
※MattariMMO（ミニゲームサーバー内）のコマンドです。お金はエメラルド（E）。
## 基本（プレイヤー情報）
- /status [プレイヤー名] … ステータス表示（別名: /st, /ステータス）
- /statpoint <str|vit|int|mnd|agi|luk> [量] … ステータス振り分け（別名: /sp, /stat）。引数なしでGUI（+1/+5/+任意ボタン）
- /job list / change <職業> / info … 職業一覧・転職・情報（別名: /職業, /class）
- /skill list / info / learn / upgrade / slot <1-9> <ID> / slots / cast … スキル管理（別名: /sk, /スキル）
- /equip gui / info <スロット> / list / remove <スロット> / stats … 装備管理（別名: /eq, /装備）
- /hud on / off / toggle / status / style <スタイル> / list … アクションバーHUD（別名: /actionbar）
- /bag … 冒険者のバッグを開く（素材自動収納）（別名: /バッグ, /adventurerbag）
- /storage open / info / expand / cost … 倉庫（拡張はG消費）（別名: /倉庫, /warehouse, /bank）
- /mmo help / info / version / vip … 基本情報・VIP情報の確認

## 経済
- /mmoshop list / info <ID> / open [ID] / buy <ID> [数] / sell <ID> [数] / history … MMOのショップ（別名: /ショップ, /store）
  ※ショップ売却額は買値の25%が目安です

## 装備の強化・特性
- /enhance … 強化GUI / /enhance info / combine / help … 装備強化（別名: /強化, /upgrade）
- /mmotrait info / synth … 品質・特性の確認と合成（別名: /特性, /trait, /quality）

## クエスト
- /quest list … 受注可能一覧 / /quest accept <ID> / acceptall … 受注
- /quest progress [ID] … 進捗 / /quest claim <ID> … 報酬受取 / /quest abandon <ID> … 放棄
  （メインクエスト以外は放棄可能・ペナルティなし・すぐ再受注可）
- /quest info <ID> … 詳細 / /quest daily / weekly … デイリー・ウィークリー確認
- 別名: /q, /クエスト（同時受注は10件まで）

## パーティ・ギルド
- /party create [名前] … 作成（作成と同時に募集開始）/ /party list … 募集中パーティ一覧
- /party join <パーティ名> … 参加申請 / /party approve <名前> / reject <名前> / requests … 申請の承認・拒否・一覧（リーダー）
- /party leave / kick <名前> / leader <名前> / disband … 離脱・キック・リーダー委譲・解散
- /party settings <loot|exp|ff> <値> … ドロップ/経験値分配/FFの設定
- /party info / recruit / give <名前> … 情報・募集切替・アイテム分配（別名: /pt, /パーティ。引数なしでGUI）
- /p <メッセージ> … パーティチャット（別名: /pc, /partychat）
- /guild create <名前> … 作成（1000E）/ /guild invite <名前> / accept / deny … 招待と承諾・拒否
- /guild leave / kick <名前> / rank <名前> <ランク> / transfer <名前> / disband … 脱退・キック・ランク変更・マスター譲渡・解散
- /guild info / members / online / search / top … 情報・メンバー・オンライン・検索・ランキング
- /guild motd / description / tag / recruit <on|off> … MOTD・説明・タグ・募集設定（別名: /ギルド）
- /gc <メッセージ> … ギルドチャット（別名: /guildchat, /ギルチャ）

## 生産・採集
- /fishing status / collection / list [レアリティ] / daily / milestone / mat / process / autosell / top … 釣り（別名: /釣り, /fish）
- /mining status / list [レアリティ] / info … 採掘（info は見ているノードの情報）（別名: /採掘, /mine）
- /logging list / info … 伐採（info は見ているノードの情報）（別名: /伐採, /log, /woodcutting）
- /farming status / list [レアリティ] / info（見ているノードの情報） … 農業（別名: /農業, /farm）
- /archaeo status / list [レアリティ] / info（見ているノードの情報） … 考古学（別名: /考古学, /archaeology, /arch）
- /craft list [カテゴリ] / categories / make <レシピ> / info <ID> / cancel … クラフト（別名: /クラフト, /crafting, /製作）
- /cook list / make <レシピ> / info <ID> … 料理（別名: /料理, /cooking）

## コンテンツ
- /dungeon list / info <ID> / enter <ID> / leave / status / record … ダンジョン（別名: /dg, /ダンジョン）
- /arena list / info / join <ID> / leave / status / stats / ranking … PvPアリーナ（別名: /pvp, /アリーナ）
- /daily status / rewards / calendar … デイリーログインボーナス（別名: /ログボ, /デイリー, /dailylogin）
- /npc list / info <ID> / talk <ID> … NPC会話（別名: /エヌピーシー）

## ソーシャル・記録
- /title list / equip <ID> / unequip / info <ID> … 称号（別名: /称号, /titles）
- /achievement list / info / progress / category … 実績（別名: /ach, /実績, /achievements）
- /mmoranking list / top <種別> [ページ] / me <種別> / player <名前> … MMOのランキング（別名: /ランキング）
- /market list / sell <価格> / buy <ID> / info <ID> / search <語> / my / cancel <ID> / collect … マーケット（別名: /マーケット, /auction, /取引）
- /mail send / attach / confirm / cancel / read / claim / claimall / delete / clear … メール（別名: /メール, /手紙）

## ワープ・ホーム・TPA
- /warp <ID> … 拠点ワープへ移動（別名: /wp）
- /warps … ワープ一覧（別名: /warplist）
- /home … 自宅へ帰還 / /sethome … 自宅設定 / /delhome … 自宅削除
- /tpa <プレイヤー> … テレポート申請（別名: /tprequest）
- /tpaccept / /tpdeny … TP申請の承認・拒否（別名: /tpyes, /tpno）
- /pwarp … 個人ワープポイント一覧GUI（別名: /pw, /mywarp）
- /pwarp list … 一覧をチャット表示 / /pwarp <番号|名前> … その地点へワープ
- /pwarp rename <番号|名前> <新しい名前> … 名前変更（16文字以内）
- /pwarp delete <番号|名前> … 遠隔で撤去してワープストーンを回収

## チュートリアル
- /tutorialkit sword / bow / staff / knife … 初期武器の受け取り / /tutorialkit list … 配布一覧（別名: /tkit, /初期武器）
  ※初期武器の受け取りは1人1回まで。武器を失った場合は運営にお問い合わせください

## 日本語エイリアス
多くのコマンドに日本語別名があります:
/職業 /スキル /装備 /クエスト /パーティ /ギルド /お金 /ショップ /倉庫 /強化 /特性 /釣り /採掘 /伐採
/クラフト /料理 /ダンジョン /アリーナ /称号 /実績 /ランキング /マーケット /メール /デイリー /ログボ /バッグ など

## 補足
- ほとんどのコマンドは help サブコマンド（例: /quest help）でヘルプを表示できます
- 各機能はメニューブックやNPCのGUIからも操作できます
- 管理者専用コマンドはここには掲載していません
`;

module.exports = { MATTARIMMO_COMMANDS };
