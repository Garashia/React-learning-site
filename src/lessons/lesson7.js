export const lesson7 = {
  "files": {
    "/App.js": {
      "code": "import React, { useState } from 'react';\nclass Boundary extends React.Component {\n  state = {failed:false};\n  static getDerivedStateFromError() { return {failed:true}; }\n  componentDidCatch(e) { console.error(e); }\n  render() {\n    return this.state.failed ? <p role=\"alert\">子の描画に失敗しました</p> : this.props.children;\n  }\n}\nfunction Danger() {\n  const [fail,setFail] = useState(false);\n  if (fail) throw new Error('描画エラーの実験');\n  return <button onClick={() => setFail(true)}>描画エラー</button>;\n}\nexport default function App() {\n  const [version,setVersion] = useState(0);\n  const [message,setMessage] = useState('');\n  function eventError() {\n    try { throw new Error('イベントのエラー'); }\n    catch (e) { setMessage(e.message); }\n  }\n  return <>\n    <h1>親のUIは残る</h1>\n    <Boundary key={version}><Danger /></Boundary>\n    <button onClick={() => setVersion(v => v+1)}>復帰</button>\n    <button onClick={eventError}>イベントエラー</button>\n    <p role=\"status\">{message}</p>\n  </>;\n}"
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
export default lesson7;
