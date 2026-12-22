import { Link, useParams } from 'react-router-dom';
import { Sandpack } from '@codesandbox/sandpack-react';
import { useState } from 'react';
import { listLessons, loadLessonBySlug } from '../lessons/db';
import MarkdownView from '../components/MarkdownView';

const all = listLessons();
function LessonContent({lesson}) {
  const [ide,setIde] = useState(false);
  const [revision,setRevision] = useState(0);
  const [done,setDone] = useState(() => {
    try {const a=JSON.parse(localStorage.getItem('react-course-progress-v2')||'[]');return Array.isArray(a)&&a.includes(lesson.slug);}
    catch{return false;}
  });
  const [notice,setNotice] = useState('');
  const index = all.findIndex(l=>l.slug===lesson.slug);
  function toggleDone() {
    const next = !done;
    setDone(next);
    try {
      const raw=JSON.parse(localStorage.getItem('react-course-progress-v2')||'[]');
      const data=Array.isArray(raw)?raw:[];
      localStorage.setItem('react-course-progress-v2', JSON.stringify(next?[...new Set([...data,lesson.slug])]:data.filter(x=>x!==lesson.slug)));
      setNotice('');
    } catch {setNotice('学習状況はこの画面のみで保持しています。');}
  }
  return <main className="container learning-layout">
    <aside className="lesson-sidebar"><Link to="/">← 全章</Link><nav aria-label="章一覧">
      {[...new Set(all.map(x=>x.group))].map(g=><section key={g}><h3>{g}</h3>{all.filter(x=>x.group===g).map(x=><Link aria-current={x.slug===lesson.slug?'page':undefined} key={x.slug} to={'/lesson/'+x.slug}>{String(all.indexOf(x)+1).padStart(2,'0')} {x.title}</Link>)}</section>)}
    </nav></aside>
    <div className="lesson-main">
      <header className="lesson-title"><p className="eyebrow">{lesson.group} / {index+1} of {all.length}</p><h1>{lesson.title}</h1><p>{lesson.description}</p><div className="lesson-actions"><a className="btn" href="#practice" onClick={e=>{e.preventDefault();document.getElementById('practice')?.scrollIntoView({behavior:'smooth'});}}>演習へ ↓</a><button className="btn" aria-pressed={done} onClick={toggleDone}>{done?'✓ 学習済み':'学習済みにする'}</button></div><p role="status">{notice}</p></header>
      <section className="pane doc-pane"><div className="pane-header">解説・比較・練習問題</div><MarkdownView key={lesson.slug} src={lesson.markdownUrl} hideFirstHeading /></section>
      <section className="pane code-pane" id="practice">
        <div className="pane-header editor-head"><strong>実践エディタ</strong><div><button className="btn" onClick={()=>setIde(v=>!v)} aria-pressed={ide}>{ide?'標準表示':'広く表示'}</button><button className="btn" onClick={()=>{if(window.confirm('編集した演習コードを初期状態に戻しますか？'))setRevision(v=>v+1);}}>初期コードに戻す</button></div></div>
        <p className="editor-note">上の解説の実験を試してください。ファイルタブで切り替え、Consoleでログを確認できます。編集内容は章移動や初期化で失われます。</p>
        <Sandpack key={lesson.slug+'-'+revision} template={lesson.template} files={lesson.sandboxFiles}
          customSetup={lesson.template==='react'?{dependencies:{react:'19.2.0','react-dom':'19.2.0',...(lesson.slug==='lesson6'?{'react-router-dom':'^7.9.5'}:{})}}:undefined}
          options={{activeFile:lesson.template==='vanilla'?'/index.js':'/App.js',visibleFiles:Object.keys(lesson.sandboxFiles),showTabs:true,showLineNumbers:true,showConsole:true,showNavigator:ide,editorHeight:ide?560:420,autorun:true}} />
      </section>
      <footer className="lesson-footer">{index>0?<Link className="btn" to={'/lesson/'+all[index-1].slug}>← 前の章</Link>:<Link className="btn" to="/">← 一覧</Link>}{index<all.length-1?<Link className="primary" to={'/lesson/'+all[index+1].slug}>次の章 →</Link>:<Link className="primary" to="/">全章を見る →</Link>}</footer>
    </div>
  </main>;
}
export default function LessonPage() {
  const {lessonId} = useParams();
  const lesson = loadLessonBySlug(lessonId);
  return lesson?<LessonContent key={lesson.slug} lesson={lesson}/>:<main className="container"><h1>章が見つかりません</h1><Link to="/">一覧に戻る</Link></main>;
}
