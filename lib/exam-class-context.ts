'use client';
import { createContext, useContext, useMemo } from 'react';
import { buildHints } from './exam-hint-photos';
import type { ClassClue } from './exam-class-study';
import type topics from '@/content/azterketa/class-topics.json';

export type ClassMaterial = {
  emphasis: {topic:number;items:{code:string;label:string;kind:string;session:number;time:string;why:string}[]}[];
  transfer: {topic:number;items:{code:string;label:string;why:string;tests:string[];parts:string[];bank:number[]}[]}[];
  signals: AudioTopic[];
  clues: ClassClue[];
  topics: typeof topics;
  highlights: Record<string,string>;
};
export type AudioTopic = {
  topic:number;
  blocks:number;
  signals:{label:string;hits:number;sessions:number[];moments:string[];codes:string[];
    peak:number[];tests:string[];parts:string[]}[];
};
export const ClassMaterialContext=createContext<ClassMaterial>({
  clues:[],topics:[],highlights:{},signals:[],emphasis:[],transfer:[],
});
export const useClassMaterial=()=>useContext(ClassMaterialContext);
export function useHintPhotos(){
  const {clues,highlights}=useClassMaterial();
  return useMemo(()=>buildHints(clues,highlights),[clues,highlights]);
}
export function useHintCount(){
  const hints=useHintPhotos();
  return (topic:number)=>hints.filter(q=>!topic||q.topic===topic).length;
}
