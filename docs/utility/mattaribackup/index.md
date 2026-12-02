# MattariBackup（定時バックアップ） <span class="badge done">公開中</span>

**サーバーを止めずに**、決まった時刻にワールドとプラグインのデータを **zip で保存** するバックアッププラグインです。古いものは自動で消し、別ドライブへのコピーもできます。プレイヤーが操作することはありません（OP向けのプラグインです）。

<div class="quick-grid">
  <div class="quick-card"><span class="label">カテゴリ</span><span class="value">🛠️ サーバー管理</span></div>
  <div class="quick-card"><span class="label">既定の時刻</span><span class="value">毎日 5:00（複数可）</span></div>
  <div class="quick-card"><span class="label">残す数</span><span class="value">7個（古いものから自動で削除）</span></div>
  <div class="quick-card"><span class="label">メインコマンド</span><span class="value">/mbackup（OP専用）</span></div>
</div>

!!! note "プレイヤーへの影響"
    バックアップ中は少し重くなることがあります。開始・完了のお知らせは、既定では OP にだけ届きます。

## ページ

[🛠️ OP・運営向けページ](op.md){ .md-button .md-button--primary }

- **OP・運営向け** … 導入、時刻・保存先・残す数の設定、バックアップの中身、LuckPerms の書き出し、管理メニュー、戻し方、権限。
