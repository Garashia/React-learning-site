# ローカル開発：Node.js・npm・Vite

## Node.jsとブラウザの区別
ブラウザはDOMと画面を提供する実行環境。Node.jsはPC上でJSを実行する環境で、一般にdocumentはありません。npmはパッケージ管理とスクリプト実行、Viteは開発サーバーとビルドを担い、ReactはUIを構成するライブラリです。Pythonならpip / venv、C++なら依存管理とビルド構成に対応する部分がありますが、それぞれ別の仕組み。

## Viteで新規プロジェクトを作る
現在サポートされるNode.jsのバージョンをVite公式ガイドで確認し、端末で実行します。

```bash
node -v
npm -v
npm create vite@latest my-react -- --template react
cd my-react
npm install
npm run dev
```

表示された localhost のURLをブラウザで開く。package.json は依存ライブラリと scripts を記述、package-lock.json は依存解決結果を記録。既存プロジェクトの lock があれば npm ci で再現。node_modules は通常Git管理しない。

## HTMLはReactをどう呼び出す？

```html
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
```


```jsx
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
createRoot(document.getElementById('root')).render(<App />);
```

ViteがJSX変換とパッケージ解決を担当。開発時の /src/main.jsx はViteが変換して返します。素のWebサーバーにjsxを置くだけでは動きません。npm run build は dist/ に成果物を生成、npm run preview で確認します。GitHub Pagesのサブパス公開は vite.config の base をリポジトリ名に合わせる必要があります。

## この教材の実装について
既存サイトのCreate React App（react-scripts）構成は今回の教材改修では維持します。Reactチームは2025年にCRAを新規アプリ向けに非推奨化し、Viteなどへの移行を案内しています。CRAでは public/index.html がテンプレート、src/index.js がエントリ、ビルドは build/、npm start が開発サーバー。Viteと混同しないこと。

## 自力で問題を切り分ける
- npm: command not found → Node/npmのインストールとPATH確認。
- Cannot resolve / Module not found → パッケージ名、インストール、相対パス、大小文字。
- Unexpected token '<' → JSX未変換か、JS/JSONのURLがHTML（404ページ等）を返していないか確認。
- 真っ白 → Consoleの最初のエラー、Networkの404、root要素のid。
- ポート競合 → 別ポートの表示を確認。ビルド成功とデプロイ成功は別。
- Sandpackでは依存や通信が外部サービスに依存します。動かなければローカルViteで再現。

エディタのApp.js、index.js、public/index.htmlを見比べ、ローカルで同じUIを起動してください。

> [!ANSWER]
>
> Vite では index.html が起点となり、module の script で src/main.jsx を読み込みます。main.jsx は createRoot で App を描画します。新規プロジェクトなら npm create vite@latest で React を選び、npm install・npm run dev で起動します。ビルド後は npm run preview で dist の内容を確認してください。

参考：[Vite Getting Started](https://vite.dev/guide/)、[CRA非推奨化](https://ja.react.dev/blog/2025/02/14/sunsetting-create-react-app)、[React from scratch](https://react.dev/learn/build-a-react-app-from-scratch)
