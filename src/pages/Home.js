import { useState } from 'react';
import { Link } from 'react-router-dom';
import { listLessons } from '../lessons/db';

export default function Home() {
  const lessons = listLessons();
  const [query, setQuery] = useState('');
  const [done] = useState(() => {
    try { const data = JSON.parse(localStorage.getItem('react-course-progress-v2') || '[]'); return Array.isArray(data) ? data : []; }
    catch {return [];}
  });
  const groups = [...new Set(lessons.map(l => l.group))];
  const visible = lessons.filter(l => (l.title+' '+l.description+' '+l.group).toLowerCase().includes(query.toLowerCase()));
  return <main className="container home">
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">C++ / Python → JavaScript → React</p>
        <h1>コードは書ける。<br />次は、Webの実行モデルを理解する。</h1>
        <p>他の言語の経験を活かしながら、HTMLがJSを読み込む仕組みからReactの状態管理まで。動かす・予測する・壊して直す、15章の実践講座。</p>
        <Link className="primary" to="/lesson/web">最初の章を始める →</Link>
      </div>
      <div className="hero-code" aria-label="プログラムの実行の比較">
        <span>実行の起点</span>
        <pre>{'C++      OS → main()\nPython   interpreter → file.py\nWeb      HTML → script → DOM\nReact    state → render → commit'}</pre>
        <div className="progress-label">学習済み {lessons.filter(l=>done.includes(l.slug)).length} / {lessons.length}章</div>
        <progress max={lessons.length} value={lessons.filter(l=>done.includes(l.slug)).length} />
      </div>
    </section>
    <section className="guide-strip"><strong>使い方</strong><span>解説を読む → 結果を予測 → エディタで試す → 自分で変更 → 学習済みにする</span></section>
    <div className="course-heading"><h2>カリキュラム</h2><label className="search">章を検索 <input type="search" placeholder="例: state、DOM、非同期" value={query} onChange={e=>setQuery(e.target.value)} /></label></div>
    {!visible.length && <p role="status">一致する章がありません。</p>}
    {groups.map(group=> {
      const rows = visible.filter(l=>l.group===group);
      return rows.length ? <section className="course-group" key={group}>
        <h3>{group}</h3>
        <div className="chapter-grid">{rows.map(l=><Link key={l.slug} className="chapter-card" to={'/lesson/'+l.slug}>
          <span className="chapter-index">{String(lessons.indexOf(l)+1).padStart(2,'0')}{done.includes(l.slug)?' · 学習済み':''}</span>
          <strong>{l.title}</strong><span>{l.description}</span><span className="chapter-action">解説と演習 →</span>
        </Link>)}</div>
      </section> : null;
    })}
    <p className="research-link"><Link to="/research">調査元とつまずき対策を見る →</Link></p>
  </main>;
}
