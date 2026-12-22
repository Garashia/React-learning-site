# エラー処理とError Boundary

## try/catchとReactツリーの例外
通常のtry/catchはその実行スタック内の例外を捕捉します。Reactの子コンポーネントは、親がJSXを返した後にReactが描画します。失敗した子の代替UIを表示するにはError Boundaryをその祖先に配置します。


```jsx
class Boundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed ? <p>表示不能</p> : this.props.children;
  }
}
```

React本体のError BoundaryにはクラスAPIを利用します。通常の関数コンポーネントとは違う記法だが、JavaScriptのclassとthisの例として理解できれば十分。componentDidCatchでログを取れます。

## 捕捉されないもの
イベントハンドラ、一般的な非同期コールバック、サーバー側レンダー、境界自身のエラーは同じBoundaryで自動捕捉できません。イベントはtry/catch、Promiseはawaitとtry/catchまたはcatch。HTTPエラーはresponse.okを確認。Boundaryの範囲を小さく分け、失敗しても他のUIを残します。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

エラー発生ボタンで子の描画を失敗させ、親の見出しが残ることを確認。復帰ボタンでkeyを変えて境界と子を再生成。別のイベントエラーはハンドラで捕捉することを確認。BoundaryをApp全体に置いたら何が変わるか。

> [!ANSWER]
>
> 子の描画エラーは祖先の Boundary が代替UIに切り替えます。key の変更で境界と子が再マウントされ、失敗stateも初期状態に戻ります。イベントのエラーは Boundary に捕捉されないので、ハンドラ内で処理します。App 全体を囲む場合は、エラーの影響範囲が広がり得ます。

参考：[Component / Error Boundary](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
