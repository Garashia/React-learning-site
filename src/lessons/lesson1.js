export const lesson1 = {
  "files": {
    "/App.js": {
      "code": "import React, { useState } from 'react';\nexport default function App() {\n  const [count, setCount] = useState(0);\n  function valueThree() {\n    setCount(count + 1);\n    setCount(count + 1);\n    setCount(count + 1);\n    console.log('現在のスナップショット:', count);\n  }\n  function functionThree() {\n    setCount(c => c + 1);\n    setCount(c => c + 1);\n    setCount(c => c + 1);\n    console.log('現在のスナップショット:', count);\n  }\n  return <>\n    <h1>カウント: {count}</h1>\n    <button onClick={valueThree}>値で3回更新</button>\n    <button onClick={functionThree}>関数で3回更新</button>\n    <button onClick={() => setCount(0)}>リセット</button>\n  </>;\n}"
    },
    "/index.js": {
      "code": "import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport App from './App';\nimport './styles.css';\ncreateRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);"
    },
    "/public/index.html": {
      "code": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>演習</title></head><body><div id=\"root\"></div></body></html>"
    },
    "/styles.css": {
      "code": "body { font: 16px/1.7 system-ui, sans-serif; padding: 16px; color: #213047; } button,input,select { font: inherit; margin: 4px; } button { cursor: pointer; } pre { white-space: pre-wrap; }"
    }
  }
};
export default lesson1;
