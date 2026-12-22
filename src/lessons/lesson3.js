export const lesson3 = {
  "files": {
    "/App.js": {
      "code": "import React, { useEffect, useState } from 'react';\nexport default function App() {\n  const [request, setRequest] = useState({name:'A', seq:0});\n  const [result, setResult] = useState({status:'loading', text:''});\n  const choose = name => setRequest(r => ({name,seq:r.seq+1}));\n  useEffect(() => {\n    let active = true;\n    setResult({status:'loading',text:''});\n    console.log('setup', request.name);\n    const timer = setTimeout(() => {\n      if (!active) return;\n      setResult(request.name === '失敗'\n        ? {status:'error',text:'模擬通信に失敗'}\n        : {status:'success',text:request.name+' のデータ'});\n    }, request.name === 'A' ? 1600 : 300);\n    return () => {\n      active = false;\n      clearTimeout(timer);\n      console.log('cleanup',request.name);\n    };\n  }, [request]);\n  return <>\n    <h1>競合とキャンセル</h1>\n    {['A','B','失敗'].map(x => <button key={x} onClick={() => choose(x)}>{x}</button>)}\n    <button onClick={() => choose(request.name)}>再試行</button>\n    <p>要求: {request.name}</p>\n    <p role=\"status\">{result.status === 'loading' ? '読み込み中…' : result.text}</p>\n  </>;\n}"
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
export default lesson3;
