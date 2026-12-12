import { afterEach, beforeEach, expect, it, vi } from 'vitest';

// Exercise the external store in node without requiring a DOM renderer.
const hooks = vi.hoisted(() => ({ subscribe: (_notify: () => void) => () => {}, server: false }));
vi.mock('react', () => ({
  useSyncExternalStore(subscribe: typeof hooks.subscribe, read: () => unknown, server: () => unknown) {
    hooks.subscribe = subscribe;
    return hooks.server ? server() : read();
  },
}));

const data = new Map<string, string>();
const key = 'enbrioatlas:azterketa:galdera-markak:v1';
beforeEach(() => {
  vi.resetModules();
  data.clear();
  hooks.server = false;
  vi.stubGlobal('window', Object.assign(new EventTarget(), { localStorage: {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, value: string) => data.set(k, value),
  } }));
});
afterEach(() => vi.unstubAllGlobals());

it('hydrates, notifies, and saves only IDs across reloads and owner changes', async () => {
  const { useQuestionMarks: read } = await import('@/lib/exam-question-marks');
  hooks.server = true;
  expect(read().ready).toBe(false);
  hooks.server = false;
  expect(read().ready).toBe(true);
  const notify = vi.fn();
  const unsubscribe = hooks.subscribe(notify);
  read().toggle('test:A1');
  expect(notify).toHaveBeenCalledOnce();
  expect(data.get(key)).toBe('["test:A1"]');
  unsubscribe();
  vi.resetModules();
  const { useQuestionMarks: reload } = await import('@/lib/exam-question-marks');
  const { initializeStudyOwner } = await import('@/lib/study/storage-scope');
  expect(reload().marked.has('test:A1')).toBe(true);
  initializeStudyOwner('42');
  expect(reload().marked.size).toBe(0);
  reload().toggle('photo:D12');
  expect(data.get('enbrioatlas:account:42:' + key)).toBe('["photo:D12"]');
  initializeStudyOwner(null);
  reload().toggle('test:A1');
  expect(reload().marked.size).toBe(0);
  expect(notify).toHaveBeenCalledOnce();
});

it('reads the latest tab state on every edit and tolerates invalid records', async () => {
  data.set(key, '{');
  const { useQuestionMarks: read } = await import('@/lib/exam-question-marks');
  const first = read();
  expect(first.marked.size).toBe(0);
  const notify = vi.fn();
  const unsubscribe = hooks.subscribe(notify);
  data.set(key, '["a",null,3,"","a"]');
  window.dispatchEvent(Object.assign(new Event('storage'), { key }));
  expect(notify).toHaveBeenCalledOnce();
  first.toggle('b');
  expect([...read().marked]).toEqual(['a', 'b']);
  data.clear();
  window.dispatchEvent(Object.assign(new Event('storage'), { key: null }));
  expect(read().marked.size).toBe(0);
  unsubscribe();
});

it('keeps unsaved marks in memory without touching unreadable accounts', async () => {
  const { useQuestionMarks: read } = await import('@/lib/exam-question-marks');
  const { initializeStudyOwner } = await import('@/lib/study/storage-scope');
  data.set(key, '["saved"]');
  window.localStorage.setItem = () => { throw new Error('full'); };
  read().toggle('added');
  expect(read().temporary).toBe(true);
  expect([...read().marked]).toEqual(['saved', 'added']);
  read().toggle('added');
  expect([...read().marked]).toEqual(['saved']);
  initializeStudyOwner('other');
  window.localStorage.getItem = () => { throw new Error('blocked'); };
  const write = vi.fn();
  window.localStorage.setItem = write;
  expect(read().temporary).toBe(true);
  read().toggle('new');
  expect([...read().marked]).toEqual(['new']);
  expect(write).not.toHaveBeenCalled();
});
