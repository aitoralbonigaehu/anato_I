'use client';
import { useQuestionMarks } from '@/lib/exam-question-marks';
import c from './exam-question-desk.module.css';

export function QuestionStar({id}:{id:string}){
  const {marked,toggle,ready}=useQuestionMarks();
  const active=marked.has(id);
  return <button type="button" className={c.star} disabled={!ready} aria-pressed={active}
    aria-label={active?'Kendu berrikuspenetik':'Markatu berrikusteko'} onClick={()=>toggle(id)}>
    <span aria-hidden>{active?'★':'☆'}</span>{active?'Markatuta':'Markatu'}
  </button>;
}
