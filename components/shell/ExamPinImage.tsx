'use client';
import { useRef } from 'react';
import { CourseFigure } from './ExamBoard';
import type { ExamPin } from '@/lib/exam-locations';
import s from './exam-links.module.css';

export function PinImage({pin,blind=false}:{pin:ExamPin;blind?:boolean}) {
  const box=useRef<HTMLDialogElement>(null);
  const art=()=><CourseFigure figure={pin.board.figure} pin={pin} blind={blind} open={[]} toggle={()=>{}}/>;
  return <div className={s.image}>
    <div>{art()}</div>
    <button className={s.expand} aria-label="Gezia handitu" onClick={()=>box.current?.showModal()}>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4"/>
      </svg>
    </button>
    <dialog ref={box} className={s.zoom} aria-label="Gezia handituta">
      <div><b>{blind?'Zer seinalatzen du geziak?':pin.name}</b>
        <button onClick={()=>box.current?.close()}>Itxi ×</button></div>
      <div>{art()}</div>
    </dialog>
  </div>;
}
