# ai/ — AI回答Bot（Discord）の手書きの知識

このフォルダは WIKI のサイトには出ません。AI回答Bot が1時間ごとに GitHub から読み、サーバーPCの ai-answer に写します。

- knowledge/*.js … 手書きの知識（サーバー構成・接続方法・お金・ルール・よくある質問・MMO の細かいデータ）
- personality.txt … AI の口調と答え方の決まり
- server-info.js … 知識の並び（どの定数を使うか）
- routing.txt … 質問の振り分けのキーワード
- minigames-common.md … ミニゲームの共通の遊び方（ミニゲーム一覧の前半）
- manifest.txt … Bot が受け取るファイルの一覧（ここに無いファイルは写さない）

WIKI のプレイヤー向けページ（docs/）は Bot が自動で AI 用の文章に変換するので、ここに置く必要はありません。
本文にバッククォートと「ドル記号＋波かっこ」は書かないこと（JavaScript の書式が壊れるため）。
