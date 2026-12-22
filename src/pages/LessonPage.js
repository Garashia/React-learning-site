import { Link, useParams } from 'react-router-dom';
import { SandpackProvider, SandpackLayout, SandpackCodeEditor, SandpackPreview, SandpackConsole, useSandpack } from '@codesandbox/sandpack-react';
import { useEffect, useRef, useState } from 'react';
import { listLessons, loadLessonBySlug } from '../lessons/db';
import { readProgress, writeProgress, writeLast } from '../lessons/progress';
import MarkdownView from '../components/MarkdownView';
import ExerciseGuide from '../components/ExerciseGuide';
import { exercises } from '../lessons/exercises';

const all = listLessons();
const groups = [...new Set(all.map(x=>x.group))];

function CourseNavigation({lesson,done}) {
  return <nav aria-label="章一覧">
    {groups.map(g=><section key={g}><h3>{g}</h3>{all.filter(x=>x.group===g).map(x=><Link aria-current={x.slug===lesson.slug?'page':undefined} key={x.slug} to={'/lesson/'+x.slug}>
      <span className={'sidebar-number'+(done.includes(x.slug)?' is-done':'')}>{done.includes(x.slug)?'✓':String(all.indexOf(x)+1).padStart(2,'0')}</span><span>{x.title}{done.includes(x.slug)&&<span className="sr-only">（学習済み）</span>}</span></Link>)}</section>)}
  </nav>;
}

function PracticePanels({lesson}) {
  const [panel,setPanel]=useState('code');
  const [consoleOpen,setConsoleOpen]=useState(false);
  const {sandpack}=useSandpack();
  const editorRef=useRef(null);
  const resultRef=useRef(null);
  const guideRef=useRef(null);
  function jumpTo(next,file) {
    if(file)sandpack.setActiveFile(file);
    setPanel(next);
    requestAnimationFrame(()=> (next==='code'?editorRef:resultRef).current?.scrollIntoView?.({block:'start'}));
  }
  return <ExerciseGuide guideRef={guideRef} exercise={exercises[lesson.slug]} onOpenFile={file=>jumpTo('code',file)} onShowResult={()=>jumpTo('result')}>
    <div className="phone-work-switch" role="group" aria-label="演習の表示">
      <button aria-pressed={panel==='code'} onClick={()=>setPanel('code')}>コード編集</button>
      <button aria-pressed={panel==='result'} onClick={()=>setPanel('result')}>実行結果・Console</button>
    </div>
    <div className={'practice-grid phone-panel-'+panel}>
      <section className="practice-editor" ref={editorRef}>
        <h3 className="work-label">コード <span>編集できます</span></h3>
        <label className="phone-file-select">ファイル
          <select value={sandpack.activeFile} onChange={e=>sandpack.setActiveFile(e.target.value)}>
            {Object.keys(lesson.sandboxFiles).map(file=><option key={file} value={file}>{file}</option>)}
          </select>
        </label>
        <SandpackLayout><SandpackCodeEditor showTabs showLineNumbers showInlineErrors wrapContent style={{height:360}} /></SandpackLayout>
      </section>
      <section className="practice-result" ref={resultRef}>
        <h3 className="work-label">実行結果 <span>自動更新</span></h3>
        <SandpackLayout><SandpackPreview showNavigator={false} showOpenInCodeSandbox={false} style={{height:280}} /></SandpackLayout>
        <button className="console-toggle" aria-expanded={consoleOpen} onClick={()=>setConsoleOpen(v=>!v)}>Console <span>{consoleOpen?'−':'+'}</span></button>
        <div hidden={!consoleOpen}><SandpackLayout><SandpackConsole style={{height:160}} /></SandpackLayout></div>
      </section>
    </div>
    <div className="exercise-return"><button className="btn" onClick={()=>guideRef.current?.scrollIntoView?.({block:'start'})}>↑ 課題の指示へ戻る</button></div>
  </ExerciseGuide>;
}

function Practice({lesson,revision}) {
  return <SandpackProvider key={revision} theme="dark" template={lesson.template==='vanilla'?'static':lesson.template} files={lesson.sandboxFiles}
    customSetup={lesson.template==='react'?{dependencies:{react:'19.2.0','react-dom':'19.2.0',...(lesson.slug==='lesson6'?{'react-router-dom':'^7.9.5'}:{})}}:undefined}
    options={{activeFile:exercises[lesson.slug].file,visibleFiles:Object.keys(lesson.sandboxFiles),autorun:true,initMode:'immediate'}}>
    <PracticePanels lesson={lesson}/>
  </SandpackProvider>;
}

function LessonContent({lesson}) {
  const [mode,setMode]=useState('read');
  const [practiceReady,setPracticeReady]=useState(false);
  const [revision,setRevision]=useState(0);
  const [done,setDone]=useState(readProgress);
  const [notice,setNotice]=useState('');
  const [navOpen,setNavOpen]=useState(false);
  const readingScroll=useRef(0);
  const pendingScroll=useRef(null);
  const index=all.findIndex(l=>l.slug===lesson.slug);
  const complete=done.includes(lesson.slug);
  const completed=all.filter(l=>done.includes(l.slug)).length;
  useEffect(()=>{writeLast(lesson.slug);},[lesson.slug]);
  useEffect(()=>{
    if(pendingScroll.current!==null){
      window.scrollTo(0,pendingScroll.current);
      pendingScroll.current=null;
    }
  },[mode]);
  function changeMode(next) {
    if(next===mode)return;
    if(mode==='read'||mode==='both')readingScroll.current=window.scrollY;
    if(next==='practice')pendingScroll.current=0;
    else if(mode==='practice')pendingScroll.current=readingScroll.current;
    if(next!=='read')setPracticeReady(true);
    setMode(next);
  }
  function toggleDone() {
    const next=complete?done.filter(x=>x!==lesson.slug):[...done,lesson.slug];
    setDone(next);
    setNotice(writeProgress(next)?'':'学習状況はこの画面のみで保持しています。');
  }
  return <main className="learning-layout">
    <aside className="lesson-sidebar">
      <div className="sidebar-top"><Link to="/">← カリキュラム</Link><button className="btn mobile-nav" aria-expanded={navOpen} onClick={()=>setNavOpen(v=>!v)}>{navOpen?'章一覧を閉じる':'章一覧を開く'}</button></div>
      <div className={'sidebar-content'+(navOpen?' nav-open':'')}>
        <div className="sidebar-progress"><div><strong>学習の進捗</strong><span>{completed}/{all.length}</span></div><progress aria-label="学習済みの章" max={all.length} value={completed}/></div>
        <CourseNavigation lesson={lesson} done={done}/>
      </div>
    </aside>
    <div className="lesson-main">
      <header className="lesson-title"><div className="lesson-heading"><p className="eyebrow">{lesson.group} <span> / </span> 第{index+1}章</p><h1>{lesson.title}</h1><p>{lesson.description}</p></div><button className={'btn complete-button'+(complete?' completed':'')} aria-pressed={complete} onClick={toggleDone}><span aria-hidden="true">{complete?'✓':'○'}</span> {complete?'学習済み':'学習済みにする'}</button><p role="status" className="save-notice">{notice}</p></header>
      <div className="lesson-toolbar">
        <div className="view-switch" role="group" aria-label="学習画面の表示">
          {[['read','解説を読む'],['practice','コード演習'],['both','両方表示']].map(([value,label])=><button key={value} aria-pressed={mode===value} onClick={()=>changeMode(value)}>{label}</button>)}
        </div>
        <span className="view-hint">{mode==='both'?'解説とコードを見比べる':mode==='practice'?'コード・実行結果・Console':'章の内容を理解する'}</span>
      </div>
      {mode==='read'&&<section className="exercise-start"><div><p className="exercise-kicker">この章で作るもの・試すこと</p><h2>{exercises[lesson.slug].title}</h2><p>{exercises[lesson.slug].why}</p></div><button className="btn primary" onClick={()=>changeMode('practice')}>コード演習を始める →</button></section>}
      {mode==='both'&&<div className="stack-jumps"><button className="btn" onClick={()=>document.getElementById('lesson-reading')?.scrollIntoView()}>解説へ ↑</button><button className="btn" onClick={()=>document.getElementById('lesson-practice')?.scrollIntoView()}>演習へ ↓</button></div>}
      <div className={'workspace mode-'+mode}>
        <section id="lesson-reading" className="pane doc-pane" hidden={mode==='practice'} aria-label="解説"><MarkdownView src={lesson.markdownUrl} hideFirstHeading showContents/></section>
        <section id="lesson-practice" className="pane code-pane" hidden={mode==='read'} aria-label="コード演習">
          <div className="editor-head"><div><h2>コード演習</h2><p>変更前の動作 → 編集 → 実行結果で確認</p></div><button className="btn reset-button" onClick={()=>{if(window.confirm('編集した演習コードを初期状態に戻しますか？'))setRevision(v=>v+1);}}>初期化</button></div>
          {practiceReady&&<Practice key={revision} lesson={lesson} revision={revision}/>}
          <p className="editor-note">表示切替では編集内容を保持します。章を移動・再読み込み・初期化すると元に戻ります。</p>
        </section>
      </div>
      <footer className="lesson-footer">
        {index>0?<Link className="chapter-nav-link" to={'/lesson/'+all[index-1].slug}><small>← 前の章</small><strong>{all[index-1].title}</strong></Link>:<Link className="chapter-nav-link" to="/">← カリキュラム</Link>}
        {index<all.length-1?<Link className="chapter-nav-link next" to={'/lesson/'+all[index+1].slug}><small>次の章 →</small><strong>{all[index+1].title}</strong></Link>:<Link className="chapter-nav-link next" to="/">全章を見る →</Link>}
      </footer>
    </div>
  </main>;
}
export default function LessonPage() {
  const {lessonId}=useParams();
  const lesson=loadLessonBySlug(lessonId);
  return lesson?<LessonContent key={lesson.slug} lesson={lesson}/>:<main className="container"><h1>章が見つかりません</h1><Link to="/">一覧に戻る</Link></main>;
}
