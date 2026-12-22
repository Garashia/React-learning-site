# ルーティングとURL

## URLとコンポーネントの切り替え
サーバーでルートごとにHTMLを生成する方式と、単一HTMLからJSで画面を切り替えるSPAは異なります。React RouterはURLに合うコンポーネントを表示する別ライブラリ（React本体ではありません）。npm install react-router-dom が必要。


```jsx
<HashRouter>
  <nav><Link to="/">一覧</Link><Link to="/agent/42">詳細</Link></nav>
  <Routes>
    <Route path="/" element={<List />} />
    <Route path="/agent/:id" element={<Detail />} />
    <Route path="*" element={<p>ページがありません</p>} />
  </Routes>
</HashRouter>
```

useParamsはURLの文字列パラメータを返すため、数値IDとは型を合わせて比較する。Linkは通常SPA内の遷移、a hrefは通常ブラウザのナビゲーション（外部サイトなど）。

## HashRouterとBrowserRouter
BrowserRouterは通常のURLを変更しますが、直接そのURLを開いた時にサーバーがindex.htmlを返す設定が必要です。GitHub Pages のような静的ホストでは HashRouter が扱いやすい場合があります。# 以降は通常サーバーに送られません（ルート用に利用）。この教材もHashRouterです。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

詳細と存在しないURLへのリンクを押し、戻る操作を試す。/agent/abc のときにエラーを表示するページを追加（ID検証）。外部リンクなら a を使用。

> [!ANSWER]
>
> Detail で useParams() の id は文字列です。例えば数値IDだけを許可するには、Detail の返り値より前で `if (!/^\d+$/.test(id ?? '')) return <p>IDが不正です</p>;` と判定します。存在しないルートは path="*" で処理します。

参考：[React Router](https://reactrouter.com/)、[HashRouter](https://reactrouter.com/api/declarative-routers/HashRouter)
