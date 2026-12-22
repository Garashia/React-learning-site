# JavaScript：知っている言語との違い

## C++・Pythonと似ている部分、違う部分

条件・ループ・関数は既知として、Reactで頻出する差だけ押さえます。JSの型は値にあり、変数宣言に型を固定しません。Number は基本的に IEEE 754 倍精度浮動小数点（整数の安全範囲に注意）、整数専用の BigInt とは混ぜて演算できません。

let はブロックスコープの再代入可能な束縛、const は再代入不可の束縛。C++ の const オブジェクトと異なり、中身は変更可能です。Python のリスト名を別名に代入する感覚に近いです。


```js
const a = { hp: 10 };
const b = a;
b.hp = 5;       // a.hp も 5
const c = { ...a, hp: 9 }; // 新しいオブジェクト
console.log(a === b, a === c); // true false
console.log('5' + 1, Number('5') + 1); // "51", 6
console.log('5' == 5, '5' === 5); // true false
console.log(Boolean([]), Boolean({})); // true true
```

Python の空リストは偽ですが JS の空配列・空オブジェクトは真。存在しないプロパティは undefined。null は明示的な空値。基本は === と !== を使い、入力値は明示的に数値へ変換します。Number('') は 0 なので空欄は先に確認。Number.isFinite で NaN / Infinity を除外します。

## クラス、this、メモリ
JSのclassは構文上C++と似ていますが、プロトタイプに基づく仕組みの上にあります。C++の値コピーやデストラクタによるRAIIと同じではありません。通常、オブジェクトは到達可能性に基づくGCで回収されます。タイマーやイベント購読はGCに任せず明示的に後始末します。

通常の関数のthisは呼び出し方によって決まり、obj.method()とconst f = obj.method; f()では異なります。アロー関数は自身のthisを持たず、外側のthisを参照します。Pythonのselfは明示的な引数ですが、JSのthisはそうではありません。React入門では関数コンポーネントを使い、thisの束縛を必要としない設計にします。エラー境界の章でclassを扱います。

## Reactで頻出する記法

```js
const agents = [{ id: 1, speed: 2 }, { id: 2, speed: 5 }];
const speeds = agents.map(a => a.speed); // [2, 5]
const fast = agents.filter(a => a.speed > 3); // 新しい配列
const [first, second] = speeds; // 配列の分割代入
const { speed } = agents[0]; // オブジェクトの分割代入
const updated = agents.map(a => a.id === 1 ? { ...a, speed: 8 } : a);
const makeAdder = x => y => x + y;
const add2 = makeAdder(2);
console.log(add2(3)); // 5
```

map は Python のリスト内包表記に近い。filter は選別、forEach は戻り値を集めません。アロー関数の式本体は暗黙 return、波括弧の本体は return が必要。({ hp: 10 }) はオブジェクトを返す式。スプレッドは浅いコピーで、ネストしたオブジェクトは参照を共有します。

## 関数を渡す vs 呼ぶ

f は関数という値、f() は今すぐ実行した結果。コールバックは C++ のラムダや Python の関数オブジェクトにも似ています。クロージャは作成されたレキシカル環境の変数へアクセスします。Reactではレンダーごとに別の環境ができる点が重要です。

## 発展・追加実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。

予測してからエディタの実行結果を見ましょう。
1. '5' + 1 を計算。
2. const a の中身を書き換え、別名 b も変わるか確認。
3. map のアローに波括弧を付け、return を忘れるとどうなるか。
4. const copy = {...nested} で内部プロパティを書き換えて、浅いコピーを確かめる。

> [!ANSWER]
>
> 1. `'5' + 1` は文字列 '51' です。数値加算なら `Number('5') + 1`。
> 2. a と b は同じオブジェクトを参照するため、a のプロパティを変更すると b からも同じ変更が見えます。const は再代入を制限するだけです。
> 3. `map(a => { a.speed })` は明示的な return がないため、各要素が undefined になります。
> 4. スプレッドは浅いコピーなので、ネストされたオブジェクトは同じ参照です。必要な階層もコピーします。

参考：[MDN 等価比較](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness)、[Truthy](https://developer.mozilla.org/en-US/docs/Glossary/Truthy)
