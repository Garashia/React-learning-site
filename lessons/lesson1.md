# state と再レンダー：カウンター

## ローカル変数とstateは何が違う？
普通の関数なら呼ぶたびにローカル変数は作り直されます。Reactのコンポーネントも関数ですが、Reactがツリー上の位置・型・keyに対応してstateを保持します。stateはそのレンダーのスナップショット。setCount は現在の変数に代入する関数ではなく、次のレンダーを要求する関数です。


```jsx
const [count, setCount] = useState(0);
function add() {
  setCount(count + 1);
  console.log(count); // このレンダーの古い値
}
return <button onClick={add}>{count}</button>;
```

クリック → handler → 更新要求 → Reactがコンポーネントを再実行（render） → 必要なDOM更新（commit）。レンダーと実際のDOM変更は同じ意味ではありません。

## +3 を予測する

count が 0 の状態で、それぞれを別々に実行した場合のカウントを予測してください。

```js
// count が 0 のレンダーで
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);
// 前の更新結果に依存する場合
setCount(c => c + 1);
setCount(c => c + 1);
setCount(c => c + 1);
```

> [!ANSWER]
>
> 値で3回更新は 1、関数型更新で3回更新は 3。前者は同じレンダーの count が 0 なので、3回とも 1 を要求します。後者はキュー内の前の値を受け取り、順に加算します。更新はキューに入り、React がまとめて処理することがあります。setter は Promise ではなく await しても現在のスナップショットは変わりません。

## よくある罠
- onClick={add()} はレンダー中に実行。onClick={add} は関数を渡す。
- let count = 0 を増やしてもレンダー要求がなく、次のレンダーで初期化。
- useState は条件分岐やループの中で呼ばない。Hookの呼び出し順を固定する。
- 初期値は初回のstateに採用されるだけ。useState(expensive()) の式自体は再レンダーでも評価されるので、重い初期化は useState(() => expensive())。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

「値を3回」「関数で3回」「リセット」を押して差を確認。Console のログと表示が何を示すか説明。10の倍数で色を変える機能を追加。

> [!ANSWER]
>
> Console に表示される count はイベントを開始したレンダーの値です。10の倍数で色を変えるなら、例えば見出しに次を設定します。
>
> ```jsx
> <h1 style={{ color: count % 10 === 0 ? 'red' : 'inherit' }}>
>   カウント: {count}
> </h1>
> ```

参考：[State as a Snapshot](https://react.dev/learn/state-as-a-snapshot)、[更新のキュー](https://react.dev/learn/queueing-a-series-of-state-updates)、[実際の質問](https://stackoverflow.com/questions/56433875/react-usestate-doesnt-update-value-synchronously/56434013)
