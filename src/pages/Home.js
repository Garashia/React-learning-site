import { useState } from 'react';
import { Link } from 'react-router-dom';
import { listLessons } from '../lessons/db';
import { readProgress, readLast } from '../lessons/progress';

const lessons = listLessons();
const groups = [...new Set(lessons.map(l => l.group))];
const groupNotes = ['ブラウザと JavaScript の実行モデル', 'コンポーネント・状態・副作用', '複数画面と状態を持つアプリ', '開発環境から総合演習へ'];

export default function Home() {
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState('');
  const [unfinishedOnly, setUnfinishedOnly] = useState(false);
  const [done] = useState(readProgress);
  const completed = lessons.filter(l => done.includes(l.slug)).length;
  const last = lessons.find(l => l.slug === readLast());
  const next = (last && !done.includes(last.slug) ? last : null) || lessons.find(l => !done.includes(l.slug)) || lessons[0];
  const started = Boolean(last || completed);
  const visible = lessons.filter(l => (!groupFilter || l.group === groupFilter) &&
    (!unfinishedOnly || !done.includes(l.slug)) &&
    (l.title + ' ' + l.description + ' ' + l.group).toLowerCase().includes(query.trim().toLowerCase()));
  return <main className="container home">
    <section className="dashboard-intro">
      <div className="intro-copy">
        <p className="eyebrow">C++・Python 経験者向け</p>
        <h1>Reactを、<br className="desktop-break"/>実行の仕組みから。</h1>
        <p>HTML が JavaScript を呼び出すところから、状態を持つアプリの設計まで。知っている言語と比較しながら、コードを書き換えて確かめる15章。</p>
        <Link className="primary" to={'/lesson/'+next.slug}>{!started?'最初の章を始める':completed===lessons.length?'最初の章を復習する':'学習を再開する'} <span aria-hidden="true">→</span></Link>
      </div>
      <div className="next-card">
        <div className="progress-head"><span>学習の進捗</span><strong>{completed}<small> / {lessons.length} 章</small></strong></div>
        <progress aria-label="学習済みの章" max={lessons.length} value={completed}/>
        <div className="progress-groups">{groups.map(g=>{
          const rows=lessons.filter(l=>l.group===g);
          return <div key={g}><span>{g}</span><div className="segments" aria-label={g+'の進捗'}>{rows.map(l=><span key={l.slug} className={done.includes(l.slug)?'complete':''}/>)}</div><span>{rows.filter(l=>done.includes(l.slug)).length}/{rows.length}</span></div>;
        })}</div>
        <Link className="next-link" to={'/lesson/'+next.slug}><div><small>{completed===lessons.length?'復習する章':started?'次に学ぶ章':'最初に学ぶ章'}</small><strong>{next.title}</strong></div><span aria-hidden="true">→</span></Link>
      </div>
    </section>
    <section className="course-section" aria-labelledby="course-title">
      <div className="course-heading"><div><h2 id="course-title">カリキュラム</h2><p>解説を読み、演習で予測と実行結果を比べてみましょう。</p></div><label className="search"><span className="sr-only">章を検索</span><span aria-hidden="true">⌕</span><input type="search" placeholder="章を検索：state、DOM…" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
      <div className="course-filters">
        <div role="group" aria-label="学習分野" className="filter-buttons">{['',...groups].map(g=><button key={g} aria-pressed={groupFilter===g} onClick={()=>setGroupFilter(g)}>{g||'すべて'}</button>)}</div>
        <label className="unfinished"><input type="checkbox" checked={unfinishedOnly} onChange={e=>setUnfinishedOnly(e.target.checked)}/> 未学習のみ</label>
      </div>
      {!visible.length && <div className="empty-state" role="status"><p>条件に一致する章がありません。</p><button className="btn" onClick={()=>{setQuery('');setGroupFilter('');setUnfinishedOnly(false);}}>絞り込みを解除</button></div>}
      {groups.map((group,gi)=> {
        const rows=visible.filter(l=>l.group===group);
        const entireGroup=lessons.filter(l=>l.group===group);
        return rows.length ? <section className="course-group" key={group}>
          <header className="group-head"><div><h3>{group}</h3><p>{groupNotes[gi]}</p></div><span>{entireGroup.filter(l=>done.includes(l.slug)).length} / {entireGroup.length} 章 完了</span></header>
          <div className="chapter-rows">{rows.map(l=><Link key={l.slug} className="chapter-row" to={'/lesson/'+l.slug}>
            <span className={'chapter-number'+(done.includes(l.slug)?' is-done':'')}>{done.includes(l.slug)?'✓':String(lessons.indexOf(l)+1).padStart(2,'0')}<span className="sr-only">{done.includes(l.slug)?' 学習済み':''}</span></span>
            <div className="chapter-text"><strong>{l.title}</strong><span>{l.description}</span></div>
            <span className="chapter-type">{l.template==='vanilla'?'HTML / JS':'React'}</span><span className="chapter-arrow" aria-hidden="true">→</span>
          </Link>)}</div>
        </section>:null;
      })}
    </section>
    <footer className="home-footer"><Link to="/research">つまずきの調査・参考資料 →</Link><span>進捗はこのブラウザに保存されます。</span></footer>
  </main>;
}
