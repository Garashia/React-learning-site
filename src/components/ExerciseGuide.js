import { useState } from 'react';
import AnswerDisclosure from './AnswerDisclosure';

export default function ExerciseGuide({exercise,onOpenFile,onShowResult,guideRef,children}) {
  const [checked,setChecked]=useState([]);
  const finished=checked.length===exercise.checks.length;
  return <>
  <section ref={guideRef} className="exercise-guide exercise-guide-wrap" aria-label="今回の課題">
    <div className="exercise-intro">
      <p className="exercise-kicker">今回の課題</p>
      <h3>{exercise.title}</h3>
      <p>{exercise.why}</p>
    </div>
    <div className="exercise-baseline">
      <h4>1. 変更前の動作を見る</h4><p>{exercise.before}</p>
      <button className="btn exercise-action" onClick={onShowResult}>実行結果を確認する ↓</button>
    </div>
    <div className="exercise-instructions">
      <h4>2. コードを変更する</h4>
      <div className="exercise-target"><div><span>編集ファイル</span><code>{exercise.file}</code></div><div><span>探す箇所</span><code>{exercise.anchor}</code></div></div>
      <ol>{exercise.steps.map(step=><li key={step}>{step}</li>)}</ol>
      <button className="btn primary exercise-action" onClick={()=>onOpenFile(exercise.file)}>編集するファイルを開く ↓</button>
    </div>
    <details className="exercise-hint"><summary>ヒントを見る</summary><p>{exercise.hint}</p></details>
  </section>
  {children}
  <section className="exercise-guide exercise-guide-wrap exercise-review" aria-label="演習の確認と解答">
    <div className="exercise-checks">
      <h4>3. 動作を確認する <span>{checked.length}/{exercise.checks.length}</span></h4>
      <p>実行結果を見て、条件を満たしたら自分でチェックしてください（自動採点ではありません）。</p>
      {exercise.checks.map((check,i)=><label key={check}><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(old=>e.target.checked?[...old,i]:old.filter(n=>n!==i))}/><span>{check}</span></label>)}
      {finished&&<p role="status" className="exercise-finished">✓ すべての確認項目にチェックしました。</p>}
      <button className="btn exercise-action" onClick={onShowResult}>実行結果へ ↑</button>
    </div>
    <AnswerDisclosure><p>変更する部分の例（ファイル全体ではありません）。</p><pre className="exercise-solution"><code>{exercise.solution}</code></pre><p>{exercise.explanation}</p></AnswerDisclosure>
  </section>
  </>;
}
