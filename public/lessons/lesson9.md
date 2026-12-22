# useReducer：状態遷移を設計する

## FSMの知識を活かす
ゲームAIでは現在のstateとイベントから次のstateを求めることがあります。useReducerも似た形で、reducer(state, action) → nextState を記述します。ただしゲームの物理更新ループではなく、UIが受け取るイベントに対する状態更新です。


```js
function reducer(state, action) {
  switch (action.type) {
    case 'seek': return { ...state, mode: 'seek' };
    case 'speed': return { ...state, speed: action.value };
    default: return state;
  }
}
```


```jsx
const [state, dispatch] = useReducer(reducer, { mode: 'wander', speed: 2 });
<button onClick={() => dispatch({ type: 'seek' })}>追跡</button>
```

dispatchは更新要求、reducerは純粋な関数。通信、Date.now、乱数、DOM書き換えなどをreducer内に入れません。IDはイベントハンドラで生成してactionに含める。関数を単体テストする際は初期stateとactionを与えれば戻り値を検証できます。

## つまずき
C++の構造体を書き換えるつもりで state.mode = ... とすると、元のスナップショットまで変更してしまいます。新しいstateを返す。状態が少ないならuseStateで十分です。reducerは万能なグローバル状態ではなく、そのコンポーネントに属します。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

Wander / Seek / Flee / Idle の切り替えと速度を試し、Idle時の表示速度を0にする（保存する速度とは別の派生値）。resetアクションの動作を確認。reducerを直接呼んで元stateが変化していないことを確認。

> [!ANSWER]
>
> Idle のときは保存した speed を上書きせず、表示用の値を導出します。
>
> ```js
> const displaySpeed = state.mode === 'idle' ? 0 : state.speed;
> dispatch({ type: 'reset' }); // reducer 側で初期状態を返す
> ```
>
> reducer のテストでは更新前の state を残し、戻り値が期待どおりで、元の state が変わらないことを確認します。

参考：[reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)、[useReducer](https://react.dev/reference/react/useReducer)
