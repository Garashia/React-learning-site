import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function MarkdownView({src,hideFirstHeading=false}) {
  const [content,setContent] = useState(null);
  const [error,setError] = useState(false);
  useEffect(()=>{
    const controller = new AbortController();
    let active = true;
    fetch(process.env.PUBLIC_URL+src,{signal:controller.signal})
      .then(r=>{if(!r.ok)throw Error(r.status);return r.text();})
      .then(t=>{if(active){setContent(hideFirstHeading?t.replace(/^# .*\r?\n/,''):t);setError(false);}})
      .catch(e=>{if(active&&e.name!=='AbortError')setError(true);});
    return ()=>{active=false;controller.abort();};
  },[src,hideFirstHeading]);
  if(error)return <p className="markdown">解説を読み込めませんでした。ページを再読み込みしてください。</p>;
  if(content===null)return <p className="markdown" role="status">解説を読み込み中…</p>;
  return <article className="markdown"><ReactMarkdown components={{
    pre({children}){return <CodeBlock>{children}</CodeBlock>;}
  }}>{content}</ReactMarkdown></article>;
}
function CodeBlock({children}) {
  const [status,setStatus] = useState('');
  async function copy() {
    try {await navigator.clipboard.writeText(String(children?.props?.children ?? '').replace(/\n$/,''));setStatus('コピー済み');}
    catch {setStatus('コピーできません');}
  }
  return <div className="codeblock"><button className="copy-btn" onClick={copy} aria-label="コードをコピー">{status||'コピー'}</button><pre>{children}</pre></div>;
}
