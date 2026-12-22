# レンダー・参照・パフォーマンス

## Reactのレンダーはゲームの60fpsループではない
コンポーネント関数の再実行とDOM更新は別です。Reactは更新要求ごとにUIを計算し必要なDOMに反映。まず正しい動作を作り、Profilerなどでボトルネックを測る。通常の小さなfilterはそのままで十分です。


```jsx
const filtered = useMemo(() => items.filter(x => x.name.includes(q)), [items, q]);
const select = useCallback(id => setSelected(id), []);
const List = memo(function List({ items, onSelect }) { /* ... */ });
```

useMemoは計算結果、useCallbackは関数参照をキャッシュ。memoはpropsが同じと判断できる時に子の再レンダーを省ける最適化であり、保証ではありません。JSの {} や []、() => {} は毎回新しい参照なのでmemoの効果を打ち消すことがあります。依存配列に利用するリアクティブな値を列挙する。

## useRef：表示と内部の値を切り分ける
```jsx
const inputRef = useRef(null);
<input ref={inputRef} />
<button onClick={() => inputRef.current?.focus()}>入力へ移動</button>
```
refはレンダー間で同じオブジェクトを保持し、.currentを書き換えても再レンダーを要求しません。DOMへのフォーカスやタイマーID、外部シミュレーションのインスタンスに使えます。表示すべき値はstateに置きます。レンダー中にrefを読み書きするのは原則避けます。C++のポインタと似た見た目でも、参照先のライフサイクルはReactやブラウザが管理します。

## つまずき
useMemoは副作用を実行するためのHookではない。キャッシュに依存して正しく動くUIを設計しない。Reactの状態を毎フレーム更新するとUI計算が増えます。物理エンジン等を組み合わせる場合はrefや外部シミュレーションと表示状態を明確に分ける。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

エディタで検索とUIに無関係なカウンターを押し、ConsoleのList renderログを比較。useMemoを通常のfilterに置き換えた場合、毎回新しく配列ができることを確認。useCallbackを外して同様に比較。StrictModeの開発時ログは実運用の計測と区別する。

> [!ANSWER]
>
> memo 化した List に同じ props が渡れば、親の無関係な state 更新時に List の再レンダーを省けることがあります。通常の filter は配列を毎レンダー作り、useCallback を外した関数も通常は新しい参照になるため、memo の効果が損なわれます。まず Console を比較してから必要な箇所だけ最適化します。

参考：[memo](https://react.dev/reference/react/memo)、[useMemo](https://react.dev/reference/react/useMemo)、[useCallback](https://react.dev/reference/react/useCallback)
