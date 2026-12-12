'use client';
import { useState } from 'react';
import { samePanel, type ExamPin } from '@/lib/exam-locations';
import { PinImage } from './ExamPinImage';
import s from './exam-drills.module.css';

export function ExamPinReview({pin,context,hint,expanded}:{pin:ExamPin;context:string;hint:string;expanded?:boolean}){
  const [active,show]=useState(pin);
  const [answer,reveal]=useState(false);
  const others=samePanel(active);
  return <details className={s.visual} open={expanded||undefined}>
    <summary>Lotutako irudia · Zer seinalatzen du geziak?</summary>
    <div className={s.visualBody}>
      <PinImage pin={active} blind={!answer}/>
      <div>
        <small>{active===pin?context+' · Ikasteko gezia':'Lamina bera · beste egitura bat'}</small>
        <h4>{answer?active.name:'Esan izena begiratu aurretik.'}</h4>
        {answer&&active===pin&&<p>{hint}</p>}
        <div className={s.tabs}>
          <button type="button" onClick={()=>reveal(!answer)}>{answer?'Ezkutatu':'Egiaztatu'}</button>
          {others.length>1&&<button type="button" onClick={()=>{
            show(others[(others.indexOf(active)+1)%others.length]);reveal(false);
          }}>Mugitu gezia →</button>}
        </div>
      </div>
    </div>
  </details>;
}
