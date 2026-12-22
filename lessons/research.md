# つまずき調査と教材への反映

## 調べ方
英語圏のRedditとStack Overflowで、Python・C系言語・バックエンド経験からJS/Reactへ移行した人の個別事例を確認し、技術的な説明はReact公式・MDNと照合しました。掲示板は個人の経験であり、全学習者の調査や頻度ランキングではありません。C++からJSへ移行する人の投稿も確認しましたが、React特有の困難についてC++経験者だけを集計した資料は確認できていません。

## 他言語経験者の投稿
- [Reddit: Transitioning to JS from C++ (2024)](https://www.reddit.com/r/learnjavascript/comments/1gdqd6s/) — C++の豊富な経験とPythonの経験がある投稿者がJSと関連フレームワークへの移行方法を質問。→ 既知のプログラミング基礎を繰り返さず、Web固有の仕組みから学ぶ設計。
- [Reddit: Is it normal to find JavaScript harder than C++? (2022)](https://www.reddit.com/r/learnjavascript/comments/ypmsdx/is_it_normal_to_find_javascript_harder_than_c/) — C++中心の経験を持つ投稿者がJSに難しさを感じている例。→ 動的型付け・コールバック・オブジェクトの違い。
- [Reddit: Hi, I just wondering is it hard to learn Java Script? (2020)](https://www.reddit.com/r/learnjavascript/comments/hfiwht/) — Java/C++経験者の質問に型・OOPの仕組みの違いが指摘された例。→ class、this、参照、分割代入を説明。
- [Reddit: Am I the only one to find Reactjs hard? (2024)](https://www.reddit.com/r/learnjavascript/comments/1b98hg1/) — PythonからJSへ移行し、バックエンドは進められるがHook・stateが難しいという相談。→ HTMLからReactへの接続、state、Effectの章。
- [Reddit: Why can't I understand React? (2026)](https://www.reddit.com/r/AskProgramming/comments/1snrhf4/why_cant_i_understand_react/) — 主な経験はPythonとML、JSの基本を理解していてもprops・state・Hookの意味が分からないという相談。→ 動作モデル、比較例、予測実験。
- [Reddit: Anyone else find JavaScript confusing at first? (2026)](https://www.reddit.com/r/learnprogramming/comments/1qjlh5f/anyone_else_find_javascript_confusing_at_first/) — PythonやC等の経験を持つコメント投稿者がJSの挙動への戸惑いを述べる。→ 型変換・参照・真偽値を実例で説明。
- [Stack Overflow: useState does not update synchronously](https://stackoverflow.com/questions/56433875/react-usestate-doesnt-update-value-synchronously/56434013) — setterの直後に古い値を読む例。→ stateスナップショットと関数更新。
- [Stack Overflow: async forEach](https://stackoverflow.com/questions/54153347/how-does-array-foreach-handle-async-functions/54153428) — async callbackの完了待ちの疑問。→ Promiseとループ。

## 仕様の裏付け
掲示板の回答が常に正しいとは限らないため、APIの説明には次の資料を使用しています。例えばsetterはPromiseではないのでawaitで待つ解決策は採用しません。
- [MDN: script](https://developer.mozilla.org/ja/docs/Web/HTML/Reference/Elements/script) — HTMLからJSを読み込む、deferとasync
- [MDN: equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness) — 型変換と等価性
- [MDN: Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — HTTPエラー、Promise、キャンセル
- [React: state as a snapshot](https://react.dev/learn/state-as-a-snapshot) — スナップショット
- [React: updating objects](https://react.dev/learn/updating-objects-in-state) — オブジェクトの不変更新
- [React: rules of hooks](https://react.dev/reference/rules/rules-of-hooks) — Hook呼び出し順
- [React: useEffect](https://react.dev/reference/react/useEffect) — 依存、cleanup、無限ループ
- [React: You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect) — 派生値とイベント
- [React: CRA非推奨化](https://ja.react.dev/blog/2025/02/14/sunsetting-create-react-app) — 新規教材ではViteを案内
- [Sandpack: Usage](https://sandpack.codesandbox.io/docs/getting-started/usage) — ブラウザのコードエディタ

## エラーから逆引き
- document is not defined → Nodeとブラウザの違い（1章・14章）
- Cannot read properties of null → DOMのID、読み込み順（1章）
- 5 + 1 が 51 → 文字列への型変換（2章・6章）
- await しても forEach の完了を待たない → 3章
- Too many re-renders → レンダー中のsetterやonClick={fn()}（5章）
- key の警告 / 別の行に入力が残る → 7章
- Effectが繰り返す / API結果が逆転 → 8章
- Invalid hook call → 呼び出し位置、Reactの重複・バージョン確認（5章・14章）
- 直接URLを開くと404 → 11章
- JSON/JSの代わりにHTMLが返る → 14章

## 無料教材の演習設計を参考にした改善

- [React公式 Learn のチャレンジ](https://react.dev/learn/keeping-components-pure) — 具体的な問題・変更すべき動作・初期コード・ヒント・解答を分離して提示。今回の教材でも演習画面単独で課題が理解できるようにしました。
- [Full Stack Open](https://fullstackopen.com/en/part0/general_info) — プログラミング経験を前提に、アプリを段階的に変更する演習。完成済みのデモを眺めるだけでなく、小さく変更する課題にしました。
- [The Odin Project: DOM Manipulation and Events](https://www.theodinproject.com/lessons/foundations-dom-manipulation-and-events) — 解説、学習項目、課題、知識確認を区別。解説と演習を切り替えても、目的が失われない導線を採用。
- [University of Helsinki Python Programming MOOC](https://programming-25.mooc.fi/part-1/2-information-from-the-user/) — 実行例を明示して期待する出力を具体化。変更前と変更後の表示を比較し、自分で確認できるチェックリストにしました。
- [freeCodeCamp curriculum](https://www.freecodecamp.org/news/freecodecamps-new-javascript-certification-is-now-live/) — 説明、実践、ラボ、確認を分けた構成。ここでは自動採点を導入せず、実行結果を見て手動で確認する方式です。

これらは公開教材の構成を参考にした設計判断で、学習効果を比較測定した結果ではありません。課題とコードは本教材独自の例です。
