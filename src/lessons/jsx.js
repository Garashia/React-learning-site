export const jsx = {
  "files": {
    "/App.js": {
      "code": "import React from 'react';\nfunction AgentCard({ name, speed }) {\n  return <p className=\"card\">{name}: {speed} ({typeof speed})</p>;\n}\nexport default function App() {\n  return <>\n    <h1>コンポーネントとprops</h1>\n    <AgentCard name=\"Boid A\" speed={3} />\n    <AgentCard name=\"Boid B\" speed={5} />\n  </>;\n}"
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
export default jsx;
