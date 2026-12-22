import { Children, useState } from 'react';
import { getLessonMarkdown } from '../lessons/courseRelease';
import AnswerDisclosure from './AnswerDisclosure';
import ReactMarkdown from 'react-markdown';

export default function MarkdownView({src,hideFirstHeading=false,showContents=false}) {
  const markdown=getLessonMarkdown(src);
  if(markdown===null)return <p className="markdown">解説が見つかりませんでした。</p>;
  const content=hideFirstHeading?markdown.replace(/^# .*\r?\n/,''):markdown;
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
