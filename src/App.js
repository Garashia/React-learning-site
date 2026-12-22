import './App.css';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Home from './pages/Home';
import LessonPage from './pages/LessonPage';
import NavBar from './components/NavBar';
import MarkdownView from './components/MarkdownView';
import ReleaseStatus from './components/ReleaseStatus';

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(()=>{window.scrollTo(0,0);},[pathname]);
  return null;
}
function App() {
  return <><NavBar /><ScrollReset /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/lesson/:lessonId" element={<LessonPage />} />
    <Route path="/research" element={<main className="container research"><MarkdownView src="/lessons/research.md" /></main>} />
    <Route path="*" element={<main className="container"><h1>ページが見つかりません</h1><Link to="/">一覧へ</Link></main>} />
  </Routes><ReleaseStatus /></>;
}
export default App;
