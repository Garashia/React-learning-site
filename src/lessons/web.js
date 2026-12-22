export const web = {
  "files": {
    "/index.html": {
      "code": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>演習</title><link rel=\"stylesheet\" href=\"./styles.css\"><script defer src=\"./index.js\"></script></head><body><h1>HTMLからJSを実行</h1><button id=\"add\">加算</button><p id=\"output\">0</p></body></html>"
    },
    "/index.js": {
      "code": "let count = 0;\nconst button = document.querySelector('#add');\nconst output = document.querySelector('#output');\nbutton.addEventListener('click', () => {\n  count += 1;\n  output.textContent = String(count);\n});"
    },
    "/styles.css": {
      "code": "body { font: 16px/1.7 system-ui, sans-serif; padding: 16px; color: #213047; } button,input,select { font: inherit; margin: 4px; } button { cursor: pointer; } pre { white-space: pre-wrap; }"
    }
  }
};
export default web;
