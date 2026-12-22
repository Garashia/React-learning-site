# useEffect：外部との同期

## useEffectは「更新処理のメインループ」ではない
ReactのuseEffectは通信・タイマー・イベント購読など外部システムと同期するために使います。レンダーは純粋な計算、クリックに対応する処理はイベントハンドラ、外部状態との同期がEffect。計算できる値やクリックによる処理を何でもEffectに入れない。


```jsx
useEffect(() => {
  const timer = setInterval(() => setCount(c => c + 1), 1000);
  return () => clearInterval(timer);
}, []);
```

依存配列なしはコミット後ごと、[] は通常マウント時、[id] はidの変化時（初回含む）。設定の前に前回をcleanupし、アンマウント時もcleanup。開発時StrictModeでは最初に追加のsetup→cleanup→setupがあり、壊れた後始末を発見する。「[] は絶対に一度だけ」ではありません。

## 非同期通信と競合

```jsx
useEffect(() => {
  const controller = new AbortController();
  let active = true;
  async function load() {
    try {
      const r = await fetch(url, { signal: controller.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const data = await r.json();
      if (active) setData(data);
    } catch (e) {
      if (active) setError(e.message);
    }
  }
  load();
  return () => { active = false; controller.abort(); };
}, [url]);
```

Effect関数そのものを async にするとPromiseを返し、cleanupの契約に合いません。内部関数をasyncにする。古い通信の結果が後から到着する競合を防ぐ。エディタでは通信の代わりにキャンセル可能なタイマーで再現するので外部API不要。

## つまずき
Effectの中で毎回新しいオブジェクトをsetし、そのオブジェクトを依存にするとループ。ESLintが指摘する依存を黙って削除するのではなく、Effectの責務を分ける。クロージャはそのレンダーの値を参照するため、タイマーで古いstateを読む場合は関数型更新を検討。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

Aを押しすぐBを押す。Bの結果のみ残ることを確認。失敗ボタン→再試行。cleanupの clearTimeout を一時的に外して違いを考える。StrictModeでログを観察。

> [!ANSWER]
>
> A を開始して B を次に開始すると、前の Effect の cleanup が実行され、B の結果だけが画面に反映されます。clearTimeout を外しても active フラグが残っていれば古い結果の反映を防げますが、双方を外すと遅い A が後から B を上書きし得ます。StrictMode の開発時には setup と cleanup が追加で実行される場合があります。

参考：[useEffect](https://react.dev/reference/react/useEffect)、[Effectは不要かも](https://react.dev/learn/you-might-not-need-an-effect)、[StrictMode](https://react.dev/reference/react/StrictMode)
