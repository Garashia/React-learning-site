# ブラウザはどうやって JS を実行する？

## まず、誰がプログラムを実行するのか

C++ ではコンパイルした実行ファイルを OS が起動し、Python ではインタプリタにファイルを渡します。Web では、ブラウザがまず HTML を読み、そこから指定された JavaScript を取得・実行します。HTML は構造、CSS は見た目、JS は処理。HTML自体は手続き型プログラムではありません。

HTML → ブラウザのパーサー → DOM（画面の要素を表す木） → JavaScript が DOM に触れる → ブラウザが表示、という流れです。

## 3ファイルで動かす

エディタで index.html、styles.css、index.js の順に開き、どの名前がどこで参照されるか追ってください。次はビルド不要の素の Web ページです。

```html
<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="./styles.css">
  <script defer src="./index.js"></script>
</head>
<body>
  <button id="add">加算</button>
  <p id="output">0</p>
</body>
</html>
```


```js
let count = 0;
const button = document.querySelector('#add');
const output = document.querySelector('#output');
button.addEventListener('click', () => {
  count += 1;
  output.textContent = String(count);
});
```

defer は外部の通常スクリプトを HTML の解析終了後に実行します。src がファイルへの URL、#add は id が add の DOM 要素です。クリックするまではコールバックは実行されません。CSS の #add も同じ id を選べます。

## 読み込み順・モジュール
- 通常の script は解析を止めて実行することがあるので、head に置く DOM 操作には defer を付けます。
- async は取得でき次第実行され、実行順は保証されません。独立したスクリプト向けです。
- type="module" は import/export が使え、通常は defer 相当。相対パスは ./math.js のように書きます。ブラウザは npm のパッケージ名をそのまま解決できません（import map やビルドツールが必要）。

## モジュールの最小例
```js
// math.js（名前付きexport）
export function add(a, b) { return a + b; }

// main.js（importする側。別ファイル）
import { add } from './math.js';
console.log(add(2, 3));
```
HTMLのheadに `<script type="module" src="./main.js"></script>` を置きます。export default と import Foo from './file.js' の組み合わせもよく使います。C++の #include はヘッダ展開、Pythonのimportはモジュール読み込み。JSのimportも依存モジュールを読み込みますがURLやパッケージ解決規則が異なります。

CSSはセレクタ（対象）と宣言（プロパティ: 値）。#output はid、.cardはclass、buttonはタグ名。ReactでもCSSは同じ仕組みです。

## 自分のPCで再現

3ファイルを同じフォルダに置き、そのフォルダで実行します。

```bash
python -m http.server 8000
```

ブラウザで http://localhost:8000 を開く。file:// で直接開くと、モジュールや fetch はオリジン制限などで失敗し得ます。Node.js はこの例には不要です。ブラウザの Console で例外、Network で HTML/JS の取得結果（404、MIMEなど）、Elements で DOM を確認できます。

## 発展・つまずき実験
コード演習タブの課題を終えた後、次の実験にも挑戦できます。


- id を output から result に変えると何が起きるか。querySelector が null になる理由を説明して戻す。
- スクリプトのパスを間違え、エラー箇所を Network で探す。
- 2ずつ加算し、数値を赤くする。HTML を固定したまま JS と CSS を変えて確認する。

> [!ANSWER]
>
> - HTMLの id だけを result に変えると、JS の `querySelector('#output')` は null を返します。クリック時に null.textContent へ代入して例外になります。
> - src のパスを間違えると該当JSファイルの取得が失敗し、イベント登録が行われません。Network でリクエストのURLと結果を確認し、ファイル名を戻します。
> - 2ずつ加算するには `count += 2`。CSS に次を追加します。
>
> ```css
> #output { color: red; }
> ```

参考：[MDN script 要素](https://developer.mozilla.org/ja/docs/Web/HTML/Reference/Elements/script)・[JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
