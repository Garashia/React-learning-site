import { NavLink, Link } from 'react-router-dom';

export default function NavBar() {
  return <header className="navbar">
    <div className="navbar-inner">
      <Link to="/" className="brand"><span className="brand-mark" aria-hidden="true"> &lt;/&gt; </span><span>React<span className="brand-secondary"> / 入門コース</span></span></Link>
      <nav aria-label="メインナビゲーション" className="nav-links">
        <NavLink to="/" end>カリキュラム</NavLink>
        <NavLink to="/research">調査・出典</NavLink>
      </nav>
    </div>
  </header>;
}
