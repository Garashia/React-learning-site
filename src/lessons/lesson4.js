export const lesson4 = {
  "files": {
    "/App.js": {
      "code": "import React, { useState } from 'react';\nexport default function App() {\n  const [items, setItems] = useState([{id:'a',title:'Seek',done:false},{id:'b',title:'Wander',done:true}]);\n  const [text, setText] = useState('');\n  const [onlyOpen, setOnlyOpen] = useState(false);\n  function add(e) {\n    e.preventDefault();\n    if (!text.trim()) return;\n    const item = { id: crypto.randomUUID(), title: text.trim(), done: false };\n    setItems(prev => [...prev, item]);\n    setText('');\n  }\n  const toggle = id => setItems(prev => prev.map(x => x.id === id ? {...x,done:!x.done} : x));\n  const remove = id => setItems(prev => prev.filter(x => x.id !== id));\n  const visible = onlyOpen ? items.filter(x => !x.done) : items;\n  return <>\n    <h1>行動リスト</h1>\n    <form onSubmit={add}><label>名前 <input value={text} onChange={e => setText(e.target.value)} /></label><button>追加</button></form>\n    <label><input type=\"checkbox\" checked={onlyOpen} onChange={e => setOnlyOpen(e.target.checked)} />未完了のみ</label>\n    <p>未完了: {items.filter(x => !x.done).length}件</p>\n    <ul>{visible.map(x => <li key={x.id}>\n      <label><input type=\"checkbox\" checked={x.done} onChange={() => toggle(x.id)} />{x.title}</label>\n      <input aria-label={x.title + 'の一時メモ'} defaultValue=\"\" placeholder=\"一時メモ\" />\n      <button onClick={() => remove(x.id)}>削除</button>\n    </li>)}</ul>\n  </>;\n}"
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
export default lesson4;
