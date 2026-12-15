'use client';
import { useState } from 'react';
import type { NotesBlock } from '@/content/notes-text';
import s from './exam-drills.module.css';

// Fetch only the chapters requested by a student. The class reader's "u" flag is
// the course convention for a passage excluded from this year's teaching.
const notes:Record<number,()=>Promise<NotesBlock[]>> = {
  1:()=>import('@/content/notes-text/w1').then(m=>m.w1),
  2:()=>import('@/content/notes-text/w2').then(m=>m.w2),
  3:()=>import('@/content/notes-text/w3').then(m=>m.w3),
  4:()=>import('@/content/notes-text/w4').then(m=>m.w4),
  5:()=>import('@/content/notes-text/w5').then(m=>m.w5),
  6:()=>import('@/content/notes-text/w6').then(m=>m.w6),
  7:()=>import('@/content/notes-text/w7').then(m=>m.w7),
  8:()=>import('@/content/notes-text/w8').then(m=>m.w8),
  9:()=>import('@/content/notes-text/w9').then(m=>m.w9),
  10:()=>import('@/content/notes-text/w10').then(m=>m.w10),
  11:()=>import('@/content/notes-text/w11').then(m=>m.w11),
  12:()=>import('@/content/notes-text/w12').then(m=>m.w12),
  13:()=>import('@/content/notes-text/w13').then(m=>m.w13),
  14:()=>import('@/content/notes-text/w14').then(m=>m.w14),
  15:()=>import('@/content/notes-text/w15').then(m=>m.w15),
  16:()=>import('@/content/notes-text/w16').then(m=>m.w16),
  17:()=>import('@/content/notes-text/w17').then(m=>m.w17),
  18:()=>import('@/content/notes-text/w18').then(m=>m.w18),
  19:()=>import('@/content/notes-text/w19').then(m=>m.w19),
  20:()=>import('@/content/notes-text/w20').then(m=>m.w20),
  21:()=>import('@/content/notes-text/w21').then(m=>m.w21),
  22:()=>import('@/content/notes-text/w22').then(m=>m.w22),
  23:()=>import('@/content/notes-text/w23').then(m=>m.w23),
  24:()=>import('@/content/notes-text/w24').then(m=>m.w24),
};
function chapter(id:string) {
  const num=Number(id.split('/')[0].slice(1));
  return num>=21?num-2:num;
}
export function NoteEvidence({anchors}:{anchors:string[]}) {
  const [blocks,show]=useState<NotesBlock[]>();
  const [unavailable,fail]=useState(false);
  async function load() {
    if(blocks)return;
    try {
      const ids=[...new Set(anchors.map(id=>Number(id.split('/')[0].slice(1))))];
      const chapters=(await Promise.all(ids.map(n=>notes[n]()))).flat();
      const found=anchors.flatMap(id=>chapters.filter(b=>b.id===id));
      show(found);
      fail(!found.length);
    } catch { fail(true); }
  }
  return <details className={s.evidence} onToggle={e=>{if(e.currentTarget.open)void load();}}>
    <summary>Apunteetan ikusi · {[...new Set(anchors.map(id=>chapter(id)+'. gaia · '+id.split('/')[1]))].join(' / ')}</summary>
    {unavailable?<p>Ezin izan da pasartea kargatu. Itxi eta ireki berriro.</p>:!blocks?<p>Apunteak kargatzen…</p>:
      blocks.map(block=><div key={block.id}>
        <b>{chapter(block.id)}. gaia · {block.section} · {block.id.split('/').at(-1)}</b>
        <p>{block.sentences.map(t=><span key={t.id}>{t.parts.map((a,i)=><span key={i} data-extra={a.u||undefined}>{a.text}</span>)}{' '}</span>)}</p>
        {block.sentences.some(t=>t.parts.some(p=>p.u))&&<small>Urdinez, aurten eman gabeko zatia.</small>}
      </div>)}
  </details>;
}
