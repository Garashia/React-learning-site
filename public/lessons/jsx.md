# HTMLからReactへ：JSX・コンポーネント・props

## DOMを操作する方式から、UIを記述する方式へ
Web章では output.textContent を自分で書き換えました。Reactでは現在のデータに対し何を表示したいかを関数で記述し、Reactが必要なDOM更新を行います。C++で描画関数を呼ぶ発想に似ますが、Reactは毎フレーム描画するエンジンではありません。


```jsx
import { createRoot } from 'react-dom/client';
import App from './App';
createRoot(document.getElementById('root')).render(<App />);
```

public/index.html の div#root に React が表示を接続します。App はコンポーネント（UIを返す関数）。JSXはHTMLに似たJSの構文で、ビルド時に関数呼び出しへ変換されます。ブラウザは素の JSX を直接解析しません。Sandpackが変換を担当するため script タグが教材から隠れて見える場合があります。

## JSXの読み方

```jsx
function AgentCard({ name, speed }) {
  return <p className="card">{name}: {speed}</p>;
}
export default function App() {
  return <>
    <AgentCard name="Boid A" speed={3} />
    <AgentCard name="Boid B" speed={5} />
  </>;
}
```

大文字のタグは自作コンポーネント、小文字はDOM要素。propsは呼び出し元からの引数に近い読み取り専用データ。JS式は { } 内。文字列属性は引用符、数値は波括弧。className、htmlFor、自己閉じタグ、複数要素は親または Fragment で包む。if や for 文そのものは JSX の式の位置に置けません。

## 関数呼び出しとの違い
`AgentCard({...})` を直接呼ぶのではなく `<AgentCard />` として React に評価を任せます。Reactがコンポーネントの同一性やHookを管理するためです。描画中に外部の状態を書き換えず、同じ入力から同じ出力を返すことを基本にします。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

カードを3枚に増やし、speed を文字列と数値で渡したときに typeof を表示して比較。name と speed を props で受け取るコンポーネントを新設してみましょう。propsなしで外部変数を直接変更する方式との違いを説明できれば合格。

> [!ANSWER]
>
> ```jsx
> function AgentCard({ name, speed }) {
>   return <p>{name}: {speed} ({typeof speed})</p>;
> }
> // App の return 内
> <AgentCard name="Boid C" speed={7} />
> <AgentCard name="Boid D" speed="7" />
> ```
>
> speed={7} は number、speed="7" は string。props で受け取ると、外部の可変変数に依存せずコンポーネントを再利用できます。

参考：[JSX](https://react.dev/learn/writing-markup-with-jsx)、[props](https://react.dev/learn/passing-props-to-a-component)、[Rules of React](https://react.dev/reference/rules)
