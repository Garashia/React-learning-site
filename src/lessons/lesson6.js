export const lesson6 = {
  "files": {
    "/App.js": {
      "code": "import React from 'react';\nimport { HashRouter, Routes, Route, Link, useParams } from 'react-router-dom';\nfunction Detail() {\n  const { id } = useParams();\n  return <p>URLのID: {id}（{typeof id}）</p>;\n}\nexport default function App() {\n  return <HashRouter>\n    <h1>ルーティング</h1>\n    <nav><Link to=\"/\">一覧</Link> | <Link to=\"/agent/42\">NPC 42</Link> | <Link to=\"/missing\">存在しないURL</Link></nav>\n    <Routes>\n      <Route path=\"/\" element={<p>NPC一覧</p>} />\n      <Route path=\"/agent/:id\" element={<Detail />} />\n      <Route path=\"*\" element={<p>ページがありません</p>} />\n    </Routes>\n  </HashRouter>;\n}"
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
export default lesson6;
