# props・Context・カスタムHook

## 状態をどこに置くか
兄弟間で状態を共有するなら、まず共通の親にstateを置き、propsとコールバックを渡す（lifting state up）。C++で共有オブジェクトを参照するのとは違い、子は受け取った値を直接変更しません。


```jsx
function Parent() {
  const [speed, setSpeed] = useState(2);
  return <>
    <Editor speed={speed} onChange={setSpeed} />
    <Preview speed={speed} />
  </>;
}
```

深いツリーの複数の子へ値を渡すならContextも使えます。Contextは必ずしもグローバル変数ではなく、最寄りのProviderの値。Providerが新しい値を提供すると購読している子が更新されます。


```jsx
const ThemeContext = createContext('light');
<ThemeContext.Provider value={theme}><Card /></ThemeContext.Provider>
// Card の内部: const theme = useContext(ThemeContext);
```

React 19では `<ThemeContext value={theme}>` も書けますが、教材は旧版と互換のProvider構文で統一。

## カスタムHookは何を共有する？
useLocalStorageのように状態を使う処理を関数に分離できます。普通の関数と違い、Hookはコンポーネント／別のHookのトップレベルから呼ぶ。2つのコンポーネントが同じHookを呼んでも自動的に同じstateを共有しない。共有するには親やContextが必要。localStorageは文字列のみで、JSONの変換には失敗する可能性があるのでtry/catchを用いる。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

テーマを切替え、カード2枚が同じテーマになること、各カードのローカルメモは独立していることを確認。Hookの戻り値にリセット関数を足す。Contextを使わずpropsで渡す場合も考えてみよう。

> [!ANSWER]
>
> 2枚のカードは同じ Context のテーマを参照しますが、各カードのカスタムHook呼び出しは別々の state を持ちます。Hook の返り値を例えば `[value, setValue, () => setValue(initialValue)]` にすれば初期値へ戻す操作を追加できます。

参考：[状態の共有](https://react.dev/learn/sharing-state-between-components)、[Context](https://react.dev/learn/passing-data-deeply-with-context)、[カスタムHook](https://react.dev/learn/reusing-logic-with-custom-hooks)
