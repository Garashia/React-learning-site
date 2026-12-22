export const js = {
  "files": {
    "/index.html": {
      "code": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>演習</title><link rel=\"stylesheet\" href=\"./styles.css\"><script defer src=\"./index.js\"></script></head><body><h1>JavaScriptの実験</h1><pre id=\"output\"></pre></body></html>"
    },
    "/index.js": {
      "code": "const lines = [];\nconst print = (label, value) => lines.push(label + ': ' + JSON.stringify(value));\nconst a = { hp: 10 };\nconst b = a;\nb.hp = 5;\nconst c = { ...a, hp: 9 };\nprint('a.hp', a.hp);\nprint('a === b', a === b);\nprint('a === c', a === c);\nprint('\"5\" + 1', '5' + 1);\nprint('Number(\"5\") + 1', Number('5') + 1);\nprint('\"5\" === 5', '5' === 5);\nprint('Boolean([])', Boolean([]));\nconst agents = [{ id: 1, speed: 2 }, { id: 2, speed: 5 }];\nprint('map', agents.map(a => a.speed));\nprint('filter', agents.filter(a => a.speed > 3));\nconst makeAdder = x => y => x + y;\nprint('closure', makeAdder(2)(3));\ndocument.querySelector('#output').textContent = lines.join('\\n');"
    },
    "/styles.css": {
      "code": "body { font: 16px/1.7 system-ui, sans-serif; padding: 16px; color: #213047; } button,input,select { font: inherit; margin: 4px; } button { cursor: pointer; } pre { white-space: pre-wrap; }"
    }
  }
};
export default js;
