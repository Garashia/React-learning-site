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

従来の lesson1〜lesson10 のURLは維持しています。学習の順序を変更し、Web/JS/非同期/JSX/ツールチェーンの5章を追加しました。進捗はブラウザのlocalStorageに保存します（他デバイスへは同期しません）。演習の編集内容は表示切替では保持されますが、章移動・再読み込み・初期化で失われます。Sandpackの動作には外部リソースへのアクセスが必要です。

## 学習画面
- トップで分野別進捗、再開、検索、未学習の絞り込みが使えます。
- 章では解説・コード演習・両方表示を切り替えられます。広い画面では解説と演習を左右に配置し、狭い画面では縦に並べます。
- HTMLの章は最初にHTMLファイルを開きます。演習に入るまではSandpackを起動しません。

スマートフォンでは、演習のコード編集と実行結果を切り替える操作ボタンとファイル選択を表示します。編集内容は表示切替で保持されます。

演習の解答は各章の Markdown に `> [!ANSWER]` で始まる引用ブロックとして記載し、画面上は初期状態非表示・ボタンによる開閉としています。

## キャッシュ対策
- `npm start` / `npm run build` / `npm test` 前に教材本文とリビジョン番号を自動生成します。開発中に Markdown を編集した場合は npm start を再起動してください。
- Markdown はアプリと同じハッシュ付き JS に含め、古い Markdown と新しいアプリが混在する問題を防ぎます。
- 公開版は起動時・フォーカス復帰時・60秒ごとに版を確認し、更新があれば通知します。自動再読み込みはせず、学習進捗を保持します。
- [最新版を開く](https://garashia.github.io/React-learning-site/latest.html) は毎回キャッシュ回避用のURLへ案内します。既にキャッシュされた旧版はこの仕組みを持たないため、まずこのURLを使ってください。
- GitHub Pages 側の配信・CDNキャッシュを即時に消すことはできません。
