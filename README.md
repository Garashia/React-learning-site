# React入門 — C++・Python経験者向け
HTMLがJavaScriptを読み込む仕組みから、Reactの宣言的UI・状態管理・実践までを学ぶ日本語教材です。全15章。各章に解説、動作するSandpack演習、実験課題、公式資料へのリンクがあります。

公開サイト（masterのデプロイ状況に依存）：https://garashia.github.io/React-learning-site/

## ローカル起動
- Node.js と npm を用意
- npm ci（package-lock.json が存在する場合）
- npm start
- npm run build
- npm test -- --watchAll=false

現在のサイトは既存の Create React App (react-scripts 5) / React 19 / HashRouter / Sandpack 構成を維持しています。新規の学習用プロジェクトはViteを使う手順を「ローカル開発」章に掲載。CRAは新規プロジェクトでは非推奨です。

## 教材の構造
- src/lessons/db.json：目次・順序・テンプレート
- src/lessons/*.js：各章の実行用サンプル
- public/lessons/*.md：章ごとの解説、演習、参考資料
- public/lessons/research.md：掲示板事例と公式資料の照合
- src/pages：学習画面、一覧、進捗

従来の lesson1〜lesson10 のURLは維持しています。学習の順序を変更し、Web/JS/非同期/JSX/ツールチェーンの5章を追加しました。進捗はブラウザのlocalStorageに保存します（他デバイスへは同期しません）。演習の編集内容は章移動・初期化で失われます。Sandpackの動作には外部リソースへのアクセスが必要です。
