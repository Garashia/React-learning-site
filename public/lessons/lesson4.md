# 配列・key・イミュータブル更新

## 配列を画面にする
Pythonのリスト内包表記のように map で要素を作ります。key は表示順ではなく、同じ項目を識別する安定したID。keyは子のpropsとして渡らないので、必要なら id も明示的に渡します。


```jsx
{agents.map(a => <li key={a.id}>{a.name}</li>)}
```

配列の添字を key にすると、削除や並べ替え時に別の項目の入力欄やstateが残る場合があります。Math.random()をレンダーごとにkeyにするのもNG。IDは追加イベントで生成し保存する。

## C++ / Python の破壊的更新と異なる点

```js
// 悪い例: 同じオブジェクトを変更
items[0].done = true;
setItems(items);
// 良い例: 変更した道筋に沿ってコピー
setItems(prev => prev.map(item =>
  item.id === id ? { ...item, done: !item.done } : item));
```

Reactは同一性の比較を使うため、同じ参照をsetterに渡すだけでは更新がスキップされ得ます。push / sort は元配列を変更。追加は [...prev, item]、削除は filter、ソートは [...prev].sort(...)。スプレッドは浅いコピーなので入れ子も必要な階層をコピーする。

## 条件表示と派生値

```jsx
const remaining = items.filter(x => !x.done).length;
return <p>{remaining > 0 ? remaining + '件' : '完了'}</p>;
```

0 && <Component /> は 0 を描画し得るため items.length > 0 && ... と書く。remaining は items から計算できるので別のstateやEffectにしない。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

追加・完了・削除・フィルターを試す。keyを一時的にindexに変え、先頭を消す（入力のある子で差を調べる）。元に戻したら並べ替えを追加する。

> [!ANSWER]
>
> 要素のIDを key にすると、並べ替えや削除後も各項目の同一性が保たれます。index を key にすると、同じ位置に別項目が入ったとき、子のローカル状態が別項目に引き継がれることがあります。並べ替えは元配列を変更しないようにします。
>
> ```js
> setItems(prev => [...prev].reverse());
> ```

参考：[リスト](https://react.dev/learn/rendering-lists)、[配列更新](https://react.dev/learn/updating-arrays-in-state)、[オブジェクト更新](https://react.dev/learn/updating-objects-in-state)
