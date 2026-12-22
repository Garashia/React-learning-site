import { Children, useEffect, useState } from 'react';
import AnswerDisclosure from './AnswerDisclosure';
import ReactMarkdown from 'react-markdown';

export default function MarkdownView({src,hideFirstHeading=false,showContents=false}) {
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
  let inFence=false;
  const headings=content.split(/\r?\n/).flatMap((line,i)=>{
    if(/^\s*(```|~~~)/.test(line)){inFence=!inFence;return [];}
    const match=!inFence&&line.match(/^## (.+)$/);
    return match?[{id:'section-'+(i+1),title:match[1]}]:[];
  });
  return <article className="markdown">
    {showContents && headings.length>0 && <details className="contents" open><summary>この章の目次</summary><ol>{headings.map(h=><li key={h.id}><button onClick={()=>document.getElementById(h.id)?.scrollIntoView({block:'start'})}>{h.title}</button></li>)}</ol></details>}
    <ReactMarkdown components={{
    h2({node,children}){return <h2 id={'section-'+node.position.start.line}>{children}</h2>;},
    pre({children}){return <CodeBlock>{children}</CodeBlock>;},
    blockquote({node,children}){
      const first=node?.children?.find(child=>child.type==='element');
      const marker=first?.tagName==='p' && first.children?.length===1 &&
        first.children[0].type==='text' && first.children[0].value==='[!ANSWER]';
      if(!marker)return <blockquote>{children}</blockquote>;
      const blocks=Children.toArray(children).filter(child=>typeof child!=='string'||child.trim());
      return <AnswerDisclosure>{blocks.slice(1)}</AnswerDisclosure>;
    }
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
