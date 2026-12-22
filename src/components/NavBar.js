import { Link } from 'react-router-dom';
export default function NavBar() {
  return <header className="navbar"><div className="container navbar-inner">
    <Link to="/" className="brand"><span className="brand-mark">R</span> React 入門</Link>
    <nav aria-label="メインナビゲーション" className="nav-links"><Link to="/">全15章</Link><Link to="/research">調査と出典</Link></nav>
  </div></header>;
}
