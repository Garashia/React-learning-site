import { fireEvent, render, screen } from '@testing-library/react';
import AnswerDisclosure from './AnswerDisclosure';

test('解答は初期状態で非表示、ボタンを押したときだけ表示される',()=>{
  render(<AnswerDisclosure><p>サンプル解答</p></AnswerDisclosure>);
  const button=screen.getByRole('button',{name:'解答を見る'});
  const answer=screen.getByText('サンプル解答');
  expect(answer).not.toBeVisible();
  expect(button).toHaveAttribute('aria-expanded','false');
  expect(answer.parentElement).toHaveAttribute('hidden');
  fireEvent.click(button);
  expect(answer).toBeVisible();
  expect(button).toHaveAttribute('aria-expanded','true');
  expect(button).toHaveAccessibleName('解答を隠す');
  fireEvent.click(button);
  expect(answer).not.toBeVisible();
});

test('複数の解答は個別に開閉する',()=>{
  render(<><AnswerDisclosure>解答A</AnswerDisclosure><AnswerDisclosure>解答B</AnswerDisclosure></>);
  fireEvent.click(screen.getAllByRole('button',{name:'解答を見る'})[0]);
  expect(screen.getByText('解答A')).toBeVisible();
  expect(screen.getByText('解答B')).not.toBeVisible();
});
