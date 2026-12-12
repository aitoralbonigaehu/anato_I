import { expect,test } from 'vitest';
import { matchingQuestions, questionGroups, questionList } from '@/lib/exam-question-list';
import { finalById,extracts } from '@/lib/exam-study';
import { bankById,photosById } from '@/lib/exam-photos';
import { allDrills } from '@/lib/exam-drills';

test('question browser spans all 22 topics and every source with distinct review keys',()=>{
  expect(questionGroups).toHaveLength(22);
  for(const [index,items] of questionGroups.entries()){
    expect(items.length).toBeGreaterThan(0);
    expect(items.every(q=>q.topic===index+1)).toBe(true);
  }
  expect(new Set(questionList.map(q=>q.id)).size).toBe(questionList.length);
  const versions=questionList.flatMap(q=>q.kind==='test'?q.test.group:[]);
  expect(new Set(versions)).toEqual(new Set(finalById.keys()));
  expect(versions).toHaveLength(finalById.size);
  expect(questionList.filter(q=>q.kind==='test')).toHaveLength(103);
  expect(questionList.filter(q=>q.kind==='part')).toHaveLength(extracts.length);
  expect(questionList.filter(q=>q.kind==='photo')).toHaveLength(photosById.size);
  expect(questionList.filter(q=>q.kind==='bank')).toHaveLength(allDrills.length);
  for(const q of questionList){
    expect(q.title.trim().length,q.id).toBeGreaterThan(0);
    if(q.kind==='photo')expect(q.title).not.toContain(q.photo.photo.target);
    if(q.kind==='bank')expect(bankById.get(q.bank.id)?.topic).toBe(q.topic);
    if(q.kind==='test')expect(q.test.group.every(id=>finalById.get(id)?.topic===q.topic),q.id).toBe(true);
  }
});
test('filters do not duplicate or drop marked rows',()=>{
  const marked=questionGroups.map(group=>group[0]);
  expect(matchingQuestions(marked,'','all')).toEqual(marked);
  expect(matchingQuestions(questionList,'','wuolah')).toEqual(questionList.filter(q=>q.kind==='bank'&&q.bank.source.includes('Wuolah')));
  expect(matchingQuestions(questionGroups[13],'MESOGASTRIO','test').length).toBeGreaterThan(0);
  expect(matchingQuestions(questionList,'azzzzz','all')).toEqual([]);
});
