export const lesson9 = {
  "files": {
    "/App.js": {
      "code": "import React, { useReducer } from 'react';\nconst initial = { mode:'wander', speed:2 };\nfunction reducer(state, action) {\n  switch (action.type) {\n    case 'mode': return {...state,mode:action.value};\n    case 'speed': return {...state,speed:action.value};\n    case 'reset': return initial;\n    default: return state;\n  }\n}\nexport default function App() {\n  const [state, dispatch] = useReducer(reducer, initial);\n  return <>\n    <h1>NPCの状態遷移</h1>\n    {['wander','seek','flee','idle'].map(mode =>\n      <button key={mode} onClick={() => dispatch({type:'mode',value:mode})}>{mode}</button>)}\n    <label>速度 <input type=\"range\" min=\"0\" max=\"10\" value={state.speed}\n      onChange={e => dispatch({type:'speed',value:Number(e.target.value)})} /></label>\n    <button onClick={() => dispatch({type:'reset'})}>初期化</button>\n    <pre>{JSON.stringify(state,null,2)}</pre>\n  </>;\n}"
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
export default lesson9;
