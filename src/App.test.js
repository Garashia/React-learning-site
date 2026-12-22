import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { listLessons, loadLessonBySlug } from './lessons/db';
jest.mock('@codesandbox/sandpack-react',()=>({SandpackProvider:({children,template})=><div data-testid="sandpack-provider" data-template={template}>{children}</div>,SandpackLayout:({children})=>children,SandpackCodeEditor:()=> <textarea aria-label="テスト用コード"/>,SandpackPreview:()=>null,SandpackConsole:()=>null,useSandpack:()=>({sandpack:{activeFile:'/index.html',setActiveFile:jest.fn()}})}));
jest.mock('./components/MarkdownView',()=>()=>null);
test('15章とHTMLから始める導線', () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  expect(screen.getByRole('heading',{name:/Reactを、/})).toBeInTheDocument();
  expect(screen.getByRole('link',{name:/最初の章を始める/})).toHaveAttribute('href','/lesson/web');
  fireEvent.change(screen.getByRole('searchbox'),{target:{value:'DOM'}});
  expect(screen.getAllByText('ブラウザはどうやって JS を実行する？').length).toBeGreaterThan(0);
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

test('学習分野・未学習フィルターと再開',()=>{
  localStorage.setItem('react-course-progress-v2',JSON.stringify(['web']));
  localStorage.setItem('react-course-last-v2','lesson1');
  render(<MemoryRouter><App/></MemoryRouter>);
  expect(screen.getByRole('link',{name:/学習を再開/})).toHaveAttribute('href','/lesson/lesson1');
  fireEvent.click(screen.getByRole('button',{name:'Reactの基礎'}));
  expect(screen.queryByRole('link',{name:/イベントループ/})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'すべて'}));
  fireEvent.click(screen.getByRole('checkbox',{name:'未学習のみ'}));
  expect(screen.queryByRole('link',{name:/ブラウザはどうやって/})).not.toBeInTheDocument();
  localStorage.clear();
});
test('表示を切り替えてもエディタの編集は保持され、進捗は保存される',()=>{
  const spy=jest.spyOn(window,'scrollTo').mockImplementation(()=>{});
  render(<MemoryRouter initialEntries={['/lesson/web']}><App/></MemoryRouter>);
  expect(screen.queryByRole('textbox',{name:'テスト用コード'})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'コード演習'}));
  const editor=screen.getByRole('textbox',{name:'テスト用コード'});
  fireEvent.change(editor,{target:{value:'edited'}});
  fireEvent.click(screen.getByRole('button',{name:'解説を読む'}));
  fireEvent.click(screen.getByRole('button',{name:'両方表示'}));
  expect(screen.getByRole('textbox',{name:'テスト用コード'})).toHaveValue('edited');
  fireEvent.click(screen.getByRole('button',{name:'学習済みにする'}));
  expect(JSON.parse(localStorage.getItem('react-course-progress-v2'))).toContain('web');
  localStorage.clear();
  spy.mockRestore();
});

test('モバイル演習でコードと結果を切り替える',()=>{
  const spy=jest.spyOn(window,'scrollTo').mockImplementation(()=>{});
  render(<MemoryRouter initialEntries={['/lesson/web']}><App/></MemoryRouter>);
  fireEvent.click(screen.getByRole('button',{name:'コード演習'}));
  expect(screen.getByRole('combobox',{name:'ファイル'})).toHaveValue('/index.html');
  expect(screen.getByTestId('sandpack-provider')).toHaveAttribute('data-template','static');
  const editor=screen.getByRole('textbox',{name:'テスト用コード'});
  fireEvent.change(editor,{target:{value:'mobile edit'}});
  fireEvent.click(screen.getByRole('button',{name:'実行結果・Console'}));
  expect(screen.getByRole('button',{name:'実行結果・Console'})).toHaveAttribute('aria-pressed','true');
  expect(document.querySelector('.practice-grid')).toHaveClass('phone-panel-result');
  fireEvent.click(screen.getByRole('button',{name:'コード編集'}));
  expect(editor).toHaveValue('mobile edit');
  spy.mockRestore();
});
