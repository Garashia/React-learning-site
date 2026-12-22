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

```js
// count が 0 のレンダーで
setCount(count + 1);
setCount(count + 1);
setCount(count + 1); // 1
// 前の更新結果に依存する場合
setCount(c => c + 1);
setCount(c => c + 1);
setCount(c => c + 1); // 3 増える
```

更新はキューに入り、Reactがまとめて処理することがあります。setterはPromiseではないため await setCount(...) でも現在のスナップショットは変わりません。イベントで直後に新しい値が必要なら next を計算して使う。

## よくある罠
- onClick={add()} はレンダー中に実行。onClick={add} は関数を渡す。
- let count = 0 を増やしてもレンダー要求がなく、次のレンダーで初期化。
- useState は条件分岐やループの中で呼ばない。Hookの呼び出し順を固定する。
- 初期値は初回のstateに採用されるだけ。useState(expensive()) の式自体は再レンダーでも評価されるので、重い初期化は useState(() => expensive())。

## 実験
「値を3回」「関数で3回」「リセット」を押して差を確認。Console のログと表示が何を示すか説明。10の倍数で色を変える機能を追加（ヒント：count % 10 === 0）。
参考：[State as a Snapshot](https://react.dev/learn/state-as-a-snapshot)、[更新のキュー](https://react.dev/learn/queueing-a-series-of-state-updates)、[実際の質問](https://stackoverflow.com/questions/56433875/react-usestate-doesnt-update-value-synchronously/56434013)
