export const lesson5 = {
  "files": {
    "/App.js": {
      "code": "import React, { createContext, useContext, useState, useEffect } from 'react';\nconst ThemeContext = createContext('light');\nfunction useLocalStorage(key, initialValue) {\n  const [value, setValue] = useState(() => {\n    try {\n      const raw = localStorage.getItem(key);\n      const parsed = raw === null ? initialValue : JSON.parse(raw);\n      return typeof parsed === 'string' ? parsed : initialValue;\n    } catch { return initialValue; }\n  });\n  useEffect(() => {\n    try { localStorage.setItem(key, JSON.stringify(value)); }\n    catch(e) { console.warn('保存できません',e); }\n  },[key,value]);\n  return [value,setValue];\n}\nfunction Card({name}) {\n  const theme = useContext(ThemeContext);\n  const [memo, setMemo] = useLocalStorage('react-course-card-'+name,'');\n  return <section style={{padding:12,background:theme==='dark'?'#222':'#eee',color:theme==='dark'?'white':'black'}}>\n    <label>{name} <input value={memo} onChange={e => setMemo(e.target.value)} /></label>\n  </section>;\n}\nexport default function App() {\n  const [theme,setTheme] = useState('light');\n  return <ThemeContext.Provider value={theme}>\n    <h1>共通テーマ・個別のメモ</h1>\n    <button onClick={() => setTheme(t => t==='light'?'dark':'light')}>テーマ切替</button>\n    <Card name=\"A\" /><Card name=\"B\" />\n  </ThemeContext.Provider>;\n}"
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
export default lesson5;
