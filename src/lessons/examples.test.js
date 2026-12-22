import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { transformSync } from '@babel/core';
import { loadLessonBySlug } from './db';

function component(slug) {
  const source = loadLessonBySlug(slug).sandboxFiles['/App.js'].code;
  const compiled = transformSync(source, {
    babelrc:false, configFile:false,
    presets:[['@babel/preset-react',{runtime:'classic'}]],
    plugins:['@babel/plugin-transform-modules-commonjs']
  }).code;
  const mod = {exports:{}};
  // Only checked-in lesson code is executed; no learner/user input.
  new Function('require','module','exports',compiled)(require,mod,mod.exports);
  return mod.exports.default;
}
test('counter: value and updater queues behave differently',()=>{
  const Counter=component('lesson1');
  render(<Counter />);
  fireEvent.click(screen.getByRole('button',{name:'値で3回更新'}));
  expect(screen.getByRole('heading',{name:'カウント: 1'})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'関数で3回更新'}));
  expect(screen.getByRole('heading',{name:'カウント: 4'})).toBeInTheDocument();
});
test('form rejects empty values and accepts zero',()=>{
  const Form=component('lesson2');
  render(<Form />);
  fireEvent.click(screen.getByRole('button',{name:'保存'}));
  expect(screen.getByRole('alert')).toBeInTheDocument();
  fireEvent.change(screen.getByRole('spinbutton'),{target:{value:'0'}});
  fireEvent.click(screen.getByRole('button',{name:'保存'}));
  expect(screen.getByText('保存値: 0（number）')).toBeInTheDocument();
});
test('effect cleans up outdated requests',()=>{
  jest.useFakeTimers();
  try {
    const Effect=component('lesson3');
    const view=render(<Effect />);
    fireEvent.click(screen.getByRole('button',{name:'B'}));
    act(()=>jest.advanceTimersByTime(1800));
    expect(screen.getByRole('status')).toHaveTextContent('B のデータ');
    view.unmount();
  } finally {jest.useRealTimers();}
});
test('reducer changes action without overwriting speed',()=>{
  const Reducer=component('lesson9');
  render(<Reducer />);
  fireEvent.click(screen.getByRole('button',{name:'seek'}));
  expect(screen.getByText(/"mode": "seek"/)).toBeInTheDocument();
  expect(screen.getByText(/"speed": 2/)).toBeInTheDocument();
});
