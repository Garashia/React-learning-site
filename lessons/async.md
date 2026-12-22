# イベントループ・非同期処理・fetch

## main やゲームループを自分で回さない

Webページではブラウザがイベントループを管理し、JSの関数を呼び出します。while(true) で待機するとメインスレッドを占有して描画やイベント処理を妨げます。クリック、タイマー、通信の完了などを受け取ります。ゲームの update に似た処理には requestAnimationFrame を使えますが、Reactのレンダーを固定周期の物理更新に使うわけではありません。


```js
console.log('A');
setTimeout(() => console.log('C'), 0);
Promise.resolve().then(() => console.log('B'));
console.log('D');
// A D B C
```

まず同期処理、その後マイクロタスク、次にタイマーのタスク。0ms は即実行の意味ではありません。

## Promise / async / await
Promise は将来の成功値または失敗を表すオブジェクト。async 関数は常に Promise を返す。await はその async 関数の続きだけを一時停止し、スレッド全体は待ちません。Python asyncio と似る部分はありますが、JSのイベントループやタスクの細部は別です。


```js
async function load() {
  const response = await fetch('./data.json');
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return await response.json();
}
load().then(data => console.log(data)).catch(console.error);
```

fetch は 404/500 を受けても通常は Promise を reject しません。response.ok を必ず確認します。CORS はブラウザの制約で、任意の外部APIにアクセスできるとは限りません。秘密鍵をフロントエンドに入れない。

## 並列と順番の罠

```js
for (const id of ids) {
  await loadItem(id); // 一つずつ
}
const results = await Promise.all(ids.map(id => loadItem(id)));
```

forEach(async ...) はコールバックのPromiseを待たず終了します。順番が必要なら for...of、全件を待つなら Promise.all（失敗時はreject、他の処理自体を自動キャンセルしない）。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

エディタは外部API不要の模擬通信です。成功・失敗・実行中のログを確認。待ち時間中も別ボタンを押せることを観察してください。実際の fetch と区別し、上記 load をローカル HTTP サーバーで試すには data.json を用意します。

> [!ANSWER]
>
> 模擬通信は開始 → 成功時はデータ取得、失敗時は模擬エラー → 終了となります。待ち時間中もクリックのイベントは処理できます。A・D・B・C の順になるのは、同期処理を終えた後に Promise のマイクロタスク、続いてタイマーのタスクが処理されるためです。

参考：[MDN Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)、[Stack Overflow: async forEach の質問](https://stackoverflow.com/questions/54153347/how-does-array-foreach-handle-async-functions/54153428)
