import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { listLessons, loadLessonBySlug } from './lessons/db';
jest.mock('@codesandbox/sandpack-react',()=>({Sandpack:()=>null}));
jest.mock('./components/MarkdownView',()=>()=>null);
test('15章とHTMLから始める導線', () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  expect(screen.getByRole('heading',{name:/コードは書ける/})).toBeInTheDocument();
  expect(screen.getByRole('link',{name:/最初の章を始める/})).toHaveAttribute('href','/lesson/web');
  fireEvent.change(screen.getByRole('searchbox'),{target:{value:'DOM'}});
  expect(screen.getByText('ブラウザはどうやって JS を実行する？')).toBeInTheDocument();
});
test('すべての章が正しい実行ファイルを持つ',()=>{
  const lessons=listLessons();
  expect(lessons).toHaveLength(15);
  expect(new Set(lessons.map(l=>l.slug)).size).toBe(15);
  for(const l of lessons){
    const lesson=loadLessonBySlug(l.slug);
    expect(lesson.sandboxFiles[l.template==='react'?'/public/index.html':'/index.html'].code).toContain('<body>');
    expect(lesson.sandboxFiles[l.template==='react'?'/App.js':'/index.js'].code.length).toBeGreaterThan(0);
  }
  expect(loadLessonBySlug('missing')).toBeNull();
});
test('不明な章を表示',()=>{
  render(<MemoryRouter initialEntries={['/lesson/missing']}><App /></MemoryRouter>);
  expect(screen.getByRole('heading',{name:'章が見つかりません'})).toBeInTheDocument();
});
