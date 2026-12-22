export const lesson8 = {
  "files": {
    "/App.js": {
      "code": "import React, { useState, useMemo, useCallback, memo } from 'react';\nconst agents = Array.from({length:100},(_,i)=>({id:i,name:'NPC '+i}));\nconst List = memo(function List({items,onSelect}) {\n  console.log('List render');\n  return <ul>{items.map(a => <li key={a.id}><button onClick={() => onSelect(a.id)}>{a.name}</button></li>)}</ul>;\n});\nexport default function App() {\n  const [q,setQ] = useState('');\n  const [count,setCount] = useState(0);\n  const [selected,setSelected] = useState(null);\n  const visible = useMemo(() => agents.filter(a => a.name.includes(q)),[q]);\n  const select = useCallback(id => setSelected(id),[]);\n  return <>\n    <h1>再レンダーの観察</h1>\n    <label>検索 <input value={q} onChange={e => setQ(e.target.value)} /></label>\n    <button onClick={() => setCount(c=>c+1)}>無関係なstate: {count}</button>\n    <p>選択: {selected ?? 'なし'}</p>\n    <List items={visible} onSelect={select} />\n  </>;\n}"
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
export default lesson8;
