# Google Apps Script 連携手順

1. Apps Scriptで新規プロジェクトを作成
2. `gas/Code.gs` の内容を `コード.gs` に貼り付け
3. 左メニュー「デプロイ」→「新しいデプロイ」
4. 種類「ウェブアプリ」
5. 実行ユーザー「自分」、アクセスできるユーザー「全員」または組織内
6. デプロイして発行されたURLを取得
7. `index.html` の `GAS_WEB_APP_URL` にそのURLを設定

## 保存先

入力データはGoogle Apps Scriptのスクリプトプロパティに保存されます。
ブラウザのlocalStorageはオフライン時のバックアップとしてのみ使用します。
