# イベント・フォーム・入力値

## イベントからデータへ
C++のGUIのシグナルやコールバックに似ています。ブラウザの input は文字列を返し、Reactの制御コンポーネントでは state を value に渡し、onChangeでstateを更新します。


```jsx
const [speed, setSpeed] = useState('');
<input type="number" value={speed}
  onChange={e => setSpeed(e.target.value)} />
```

type="number" でも value は文字列。編集中は空欄を許し、送信時に Number(speed) と Number.isFinite で検証します。空文字の Number は0なので先に trim で確認。

## 送信の意味

```js
function submit(e) {
  e.preventDefault();
  if (!speed.trim()) return;
  const n = Number(speed);
  if (!Number.isFinite(n) || n < 0) return;
  setSaved(n);
}
```

HTMLのformは既定で送信・ページ遷移します。JSで処理するなら preventDefault。フォームで送信以外のボタンは type="button" と明示する。label は入力欄を識別できるように結びます。

## つまずき
- value だけ渡すと入力が変わらない。onChange と対で使う。
- defaultValue は非制御の初期値。value と途中で混在させない（undefined → 文字列警告）。
- setSaved の後に saved を読んでも旧値。送信時に計算した n を使う。
- 数値の + と文字列の結合、チェックボックスは value ではなく checked。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

空欄、負数、0、正の小数で送信。上限10を追加し、送信後に入力をクリアする。Enterキーで送信できることも確かめる。

> [!ANSWER]
>
> 空欄・負数は拒否、0・正の小数は有効です。既存の判定に `n > 10` を追加し、保存が成功したときにだけ `setSpeed('')` を呼びます。form の onSubmit を使うので、Enterキーでも同じ処理が実行されます。

参考：[React input](https://react.dev/reference/react-dom/components/input)、[フォーム](https://react.dev/reference/react-dom/components/form)
