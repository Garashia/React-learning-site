export const lesson2 = {
  "files": {
    "/App.js": {
      "code": "import React, { useState } from 'react';\nexport default function App() {\n  const [speed, setSpeed] = useState('');\n  const [saved, setSaved] = useState(null);\n  const [error, setError] = useState('');\n  function submit(e) {\n    e.preventDefault();\n    const n = Number(speed);\n    if (!speed.trim() || !Number.isFinite(n) || n < 0) {\n      setError('0以上の数値を入力してください');\n      return;\n    }\n    setError('');\n    setSaved(n);\n  }\n  return <form onSubmit={submit} noValidate>\n    <h1>最大速度を設定</h1>\n    <label>速度 <input type=\"number\" step=\"any\" value={speed}\n      onChange={e => setSpeed(e.target.value)} /></label>\n    <button>保存</button>\n    <button type=\"button\" onClick={() => setSpeed('')}>クリア</button>\n    <p>入力: {JSON.stringify(speed)}（{typeof speed}）</p>\n    {error && <p role=\"alert\">{error}</p>}\n    {saved !== null && <p>保存値: {saved}（{typeof saved}）</p>}\n  </form>;\n}"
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
export default lesson2;
