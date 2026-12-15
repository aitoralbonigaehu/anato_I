'use client';

import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { drawings, type ExamDrawing } from './ExamDrawings';
import type { rows } from './ExamAnalysis';
import s from './exam-review.module.css';

export type ExamFigure = (typeof rows)[number]['figures'][number];
type QuizProps = { blind: boolean; open: number[]; toggle: (i: number) => void };

function Diagram({ drawing, blind, open, toggle }: QuizProps & { drawing: ExamDrawing }) {
  return <>
    <svg viewBox="0 0 600 432" className={s.svg} aria-label={drawing.title} role="group">
      {drawing.picture}
      {drawing.labels.map(([side,y,x2,y2,name],i) => {
        const left = side==='l';
        const start = left ? 130 : 470;
        const x = left ? 122 : 478;
        const visible = !blind || open.includes(i);
        const lines = name.split('|');
        return <g key={i} className={s.hotspot} onClick={() => toggle(i)} tabIndex={0} role="button"
          aria-label={visible ? name.replaceAll('|',' ') + ' ezkutatu' : i+1 + '. izena erakutsi'}
          onKeyDown={e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle(i);} }}>
          <path d={'M'+start+' '+y+' L'+(start+(left?10:-10))+' '+y+' L'+x2+' '+y2} fill="none" stroke="#525c60" strokeWidth="1.25" />
          <circle cx={x2} cy={y2} r="3.3" fill="#243332" stroke="white" strokeWidth="1.2"/>
          <rect x={left?3:467} y={y-18} width="130" height="36" rx="8" fill="transparent"/>
          {visible ? <text x={x} y={y+5.5-(lines.length-1)*9} textAnchor={left?'end':'start'} fontSize="16.5" fontWeight="550" fill="#1e2827">
            {lines.map((l,j)=><tspan key={j} x={x} dy={j?18:0}>{l}</tspan>)}
          </text> : <g>
            <circle cx={left?110:490} cy={y} r={15} fill="#213c3a"/>
            <text x={left?110:490} y={y+5.6} textAnchor="middle" fill="white" fontSize="16">{i+1}</text>
          </g>}
        </g>;
      })}
    </svg>
    <div className={s.legend} style={{ visibility: blind ? 'hidden' : 'visible' }}>{drawing.legend.map(([color,name])=><span key={name}><i style={{background:color}}/>{name}</span>)}</div>
  </>;
}

export function CourseFigure({ figure, blind, open, toggle, pin, zoom=1 }: QuizProps & { figure: ExamFigure; pin?:{x:number;y:number};zoom?:number }) {
  const clip = useId();
  const [w,h]=figure.size;
  const [l,t,r,b]=figure.crop.length===4?figure.crop:[0,0,1,1];
  const cw=(r-l)*w,ch=(b-t)*h;
  const factor=pin?Math.max(1,zoom):1;
  const centered=(percent:number)=>Math.max(0,Math.min(1-1/factor,percent/100-.5/factor));
  const x0=l*w+cw*centered(pin?.x??50);
  const y0=t*h+ch*centered(pin?.y??50);
  return <svg viewBox={[x0,y0,cw/factor,ch/factor].join(' ')} className={s.svg} role="group"
    style={factor>1?{overflow:'hidden'}:undefined}
    aria-label={blind?(pin?'Identifikatu geziak seinalatzen duena':'Identifikatu estalitako egiturak'):figure.title}>
    <defs><clipPath id={clip}><rect x={x0} y={y0} width={cw/factor} height={ch/factor}/></clipPath></defs>
    <g clipPath={'url(#'+clip+')'}>
      <image href={figure.id===figure.page?'/belortzioak-irudiak/'+figure.id+'.webp':'/irudiak-pdf/'+figure.page+'.jpg'} width={w} height={h}/>
      {figure.id.endsWith('-xixkua')&&<>
        <rect x={l*w+.748*cw} y={t*h} width={.252*cw} height={.355*ch} fill="white"/>
        <rect x={l*w+.608*cw} y={t*h+.749*ch} width={.392*cw} height={.251*ch} fill="white"/>
      </>}
      {figure.id.endsWith('-kopa')&&<rect x={l*w} y={t*h+.693*ch} width={.278*cw} height={.2*ch} fill="white"/>}
      {blind && pin && figure.parts.map(([x,y,a,d],i)=>a>0 && d>0 &&
        <rect key={i} x={l*w+x*cw} y={t*h+y*ch} width={a*cw} height={d*ch} fill="white"/>)}
      {blind && !pin && figure.parts.map(([x,y,a,d],i)=> a>0 && d>0 && !open.includes(i) &&
        <g key={i} role="button" className={s.hotspot} tabIndex={0} aria-label={i+1+'. izena erakutsi'}
          onClick={()=>toggle(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle(i);}}}>
          <rect x={l*w+x*cw} y={t*h+y*ch} width={a*cw} height={d*ch} rx={2} fill="#224845" stroke="white"/>
          <text x={l*w+(x+a/2)*cw} y={t*h+(y+d/2)*ch} dominantBaseline="central" textAnchor="middle" fill="white"
            fontSize={Math.min(.8*d*ch,a*cw*.63,.033*cw)} fontWeight="bold">{i+1}</text>
        </g>)}
      {pin&&<g transform={'translate('+(l*w+pin.x*cw/100)+' '+(t*h+pin.y*ch/100)+') scale('+Math.min(cw,ch)/(300*factor)+') rotate('+(pin.x<50?pin.y<50?90:0:pin.y<50?180:270)+')'}
        aria-hidden="true" fill="#db174b" stroke="white" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M1.5 -1.5 L8 -18 L11 -13.6 L27 -29.6 L30.2 -26.4 L14 -10.4 L18 -8 Z"/>
        <circle r="2.1" strokeWidth=".85"/>
      </g>}
    </g>
  </svg>;
}

export function ExamBoard({ topic, figure, hidden }: { topic: number; figure: ExamFigure; hidden: boolean }) {
  const drawing = drawings[topic];
  const [view, switchTo] = useState(0);
  const [blind, cover] = useState(hidden);
  const [open, mark] = useState<number[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const zoom = useRef<HTMLDivElement>(null);
  function enlarge(){
    dialog.current?.showModal();
    const pane=zoom.current;
    if(pane)pane.scrollLeft=(pane.scrollWidth-pane.clientWidth)/2;
  }
  const stages = drawing?.next ? [drawing, drawing.next] : drawing ? [drawing] : [];
  const art = stages[view];
  const total = art?.labels.length ?? figure.parts.filter(p=>p[2]>0 && p[3]>0).length;
  function flip() {
    cover(!blind);
    mark([]);
  }
  function toggle(i: number) {
    if(!blind) {
      cover(true);
      mark(Array.from({length:total},(_,k)=>k).filter(k=>k!==i));
    } else mark(open.includes(i)?open.filter(v=>v!==i):[...open,i]);
  }
  const props = { blind, open, toggle };
  const display = () => art ? <Diagram {...props} drawing={art}/> : <CourseFigure figure={figure} {...props}/>;
  const action = () => <button onClick={flip}>{blind?'Izenak erakutsi':'Izenak ezkutatu'}</button>;
  const picker = <div className={s.duo}>
    {stages.map((stage, i) => <button key={i} onClick={()=>{switchTo(i);mark([]);}} aria-pressed={view===i}
      title={blind ? undefined : stage.title}>{stages.length === 1 ? 'Eskema' : stage.step}</button>)}
    <button onClick={()=>{switchTo(stages.length);mark([]);}} aria-pressed={!art}>Apuntea</button>
  </div>;
  return <div className={s.board}>
    <div className={s.boardHead}>
      {drawing ? picker : <b>Apuntea · {figure.code}</b>}
      <div>{total>0&&action()}<button onClick={enlarge} aria-label="Irudia handitu" title="Handitu">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg>
      </button></div>
    </div>
    <div className={s.art}>{display()}</div>
    <div className={s.caption}>{blind && total>0 ? <span>Esan izena eta sakatu zenbakia. · {open.length}/{total}</span> :
      <span>{art?.caption || figure.title}</span>}
      <Link prefetch={false} href={'/irudiak/azterketa?irudia='+figure.code}>Irudia landu ↗</Link></div>
    <dialog ref={dialog} className={s.dialog} aria-label="Irudi handitua">
      <div className={s.boardHead}>{drawing?.next ? picker : <b>{blind?figure.code:art?.title || figure.title}</b>}<div>{total>0&&action()}<button onClick={()=>dialog.current?.close()}>Itxi ×</button></div></div>
      <div className={s.panHint}>← Mugitu irudia alboetara →</div>
      <div ref={zoom} tabIndex={0} role="region" aria-label="Irudi handitua" className={s.big}>{display()}</div>
      {drawing?.next && !blind && <div className={s.caption}>{art?.caption || figure.title}</div>}
    </dialog>
  </div>;
}
