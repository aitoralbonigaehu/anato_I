'use client';
import { useRef, useState } from 'react';
import { CourseFigure } from './ExamBoard';
import type { ExamPin } from '@/lib/exam-locations';
import s from './exam-links.module.css';

export function PinImage({pin,blind=false}:{pin:ExamPin;blind?:boolean}) {
  const box=useRef<HTMLDialogElement>(null);
  const [detail,choose]=useState({uid:pin.uid,factor:1});
  const factor=detail.uid===pin.uid?detail.factor:1;
  const art=()=><CourseFigure figure={pin.board.figure} pin={pin} zoom={factor} blind={blind} open={[]} toggle={()=>{}}/>;
  const levels=()=><div role="group" aria-label="Geziaren xehetasuna" className={s.levels}>
    {[1,2,4].map(f=><button key={f} type="button" aria-pressed={factor===f} onClick={()=>choose({uid:pin.uid,factor:f})}>{f}×</button>)}
  </div>;
  return <div className={s.image}>
    <div>{art()}</div>
    {levels()}
    <button className={s.expand} aria-label="Gezia handitu" onClick={()=>box.current?.showModal()}>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4"/>
      </svg>
    </button>
    <dialog ref={box} className={s.zoom} aria-label="Gezia handituta">
      <div><b>{blind?'Zer seinalatzen du geziak?':pin.name}</b>
        {levels()}
        <button onClick={()=>box.current?.close()}>Itxi ×</button></div>
      <div>{art()}</div>
    </dialog>
  </div>;
}
