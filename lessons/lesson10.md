# 総合演習：NPC行動設定エディタ

## 総合課題：NPC行動設定エディタ
C++でゲームロジックを書く人にも馴染みやすい題材です。NPCの名前、モード（Wander / Seek / Flee）、最大速度を設定し、検索・削除・プレビュー・保存を実装。ここでのNPCは設定データであり、実際のSteering Behaviors計算やゲームエンジンではありません。

## 設計を分ける
- AgentForm：入力state・検証・追加イベント。
- App：agents配列を保持（信頼できるデータの源）、検索語・選択。
- リスト：propsを受け取り、keyで識別、編集と削除を親へ通知。
- プレビュー：選択されたIDから表示データを計算。別のstateにコピーしない。
- 保存：localStorageという外部システムにEffectで同期。JSONの壊れたデータや保存失敗に対処。


```js
const visible = agents.filter(a => a.name.includes(query));
const selected = agents.find(a => a.id === selectedId);
setAgents(prev => prev.map(a => a.id === id ? {...a, mode: 'seek'} : a));
```

状態から導出できる値はレンダー中に計算します。IDは追加時生成、安定したkeyを使います。

## 合格条件
1. 空白の名前、負数・不正な速度を追加しない。
2. 追加、検索、モード変更、削除が一貫して動く。
3. 選択項目の削除後にプレビューが壊れない。
4. 再読み込み後は保存データから復元（同じオリジンでブラウザがストレージを許可する場合）。Sandpackの再生成は別オリジンになり得ます。
5. JSONをコピーし、ゲーム側の設定データとして読めることを確認。

## 発展問題（自分で実装）
速度編集、ソート、状態遷移をreducerへ移す、JSONインポート、重複IDや異常値検証、ストレージ制限へのメッセージ。サンドボックスから本物のファイル書き込みやC++実行はしていません。

## 学習後の確認
- HTMLからJSへ、JSからReactへどう制御が渡るか説明できるか。
- setter直後の古い値、keyの誤り、Effectの無限ループ、HTTPエラーの理由を説明できるか。
- 既存言語の設計知識は活かしつつ、React固有の実行モデルと混同していないか。

> [!ANSWER]
>
> 発展問題の実装例：速度を変更する際は変更対象の ID だけを更新します。数値が有限で0以上であることを事前に検証します。
>
> ```js
> setAgents(prev => prev.map(a =>
>   a.id === id ? { ...a, speed: validatedSpeed } : a
> ));
> ```
>
> ソートは `[...agents].sort(...)` のようにコピーして行います。JSON インポートでは parse の例外、配列かどうか、各項目の型・値・ID重複を検査します。状態と表示・外部ファイル形式を分けて設計しましょう。

参考：[Thinking in React](https://react.dev/learn/thinking-in-react)、[localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
