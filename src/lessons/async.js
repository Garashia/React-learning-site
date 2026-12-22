export const asyncLesson = {
  "files": {
    "/index.html": {
      "code": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>演習</title><link rel=\"stylesheet\" href=\"./styles.css\"><script defer src=\"./index.js\"></script></head><body><h1>イベントループ実験</h1><button id=\"ok\">成功する通信</button><button id=\"fail\">失敗する通信</button><button id=\"ping\">待機中も押せる</button><pre id=\"log\" aria-live=\"polite\"></pre></body></html>"
    },
    "/index.js": {
      "code": "const log = text => {\n  document.querySelector('#log').textContent += text + '\\n';\n};\nfunction mockRequest(fail) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => fail ? reject(new Error('模擬エラー')) : resolve('データ取得'), 700);\n  });\n}\nasync function run(fail) {\n  log('通信開始');\n  try { log(await mockRequest(fail)); }\n  catch (e) { log(e.message); }\n  finally { log('終了'); }\n}\ndocument.querySelector('#ok').addEventListener('click', () => run(false));\ndocument.querySelector('#fail').addEventListener('click', () => run(true));\ndocument.querySelector('#ping').addEventListener('click', () => log('クリックを受信'));\nlog('A');\nsetTimeout(() => log('C'), 0);\nPromise.resolve().then(() => log('B'));\nlog('D');"
    },
    "/styles.css": {
      "code": "body { font: 16px/1.7 system-ui, sans-serif; padding: 16px; color: #213047; } button,input,select { font: inherit; margin: 4px; } button { cursor: pointer; } pre { white-space: pre-wrap; }"
    }
  }
};
export default asyncLesson;
