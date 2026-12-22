import { useId, useState } from 'react';

export default function AnswerDisclosure({children}) {
  const [open,setOpen] = useState(false);
  const id = useId();
  return <div className="answer-disclosure">
    <button type="button" className="answer-toggle" aria-expanded={open} aria-controls={id}
      onClick={()=>setOpen(value=>!value)}>
      <span>{open?'解答を隠す':'解答を見る'}</span>
      <span aria-hidden="true">{open?'−':'＋'}</span>
    </button>
    <div id={id} className="answer-body" hidden={!open}>{children}</div>
  </div>;
}
