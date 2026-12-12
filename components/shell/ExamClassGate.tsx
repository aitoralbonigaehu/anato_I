'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ClassMaterialContext, type ClassMaterial } from '@/lib/exam-class-context';
import study from './exam-study.module.css';
import styles from './exam-class-gate.module.css';

export function ExamClassGate({ children, onExit }: { children: ReactNode; onExit: () => void }) {
  const [material, setMaterial] = useState<ClassMaterial | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const pending = useRef<AbortController | null>(null);

  useEffect(() => {
    function lock() {
      pending.current?.abort();
      pending.current = null;
      if (field.current) field.current.value = '';
      setMaterial(null);
      setBusy(false);
      setError('');
    }
    window.addEventListener('pagehide', lock);
    return () => {
      window.removeEventListener('pagehide', lock);
      pending.current?.abort();
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!field.current || pending.current) return;
    const body = JSON.stringify({ pin: field.current.value });
    field.current.value = '';
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/azterketa/beste-batzuk', {
        method: 'POST', mode: 'same-origin', credentials: 'omit', cache: 'no-store', redirect: 'error',
        headers: { 'Content-Type': 'application/json' }, body, signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      if (response.status === 401) {
        setError('Kodea ez da zuzena. Saiatu berriro.');
      } else if (response.status === 429) {
        setError('Saiakera gehiegi egin dituzu. Itxaron minutu bat.');
      } else if (!response.ok) {
        setError('Ezin da orain sartu. Saiatu berriro geroago.');
      } else {
        const result: ClassMaterial = await response.json();
        if (!Array.isArray(result?.clues) || !Array.isArray(result.topics) ||
            !Array.isArray(result.signals) || !result.highlights) {
          throw new Error('Invalid response');
        }
        if (!controller.signal.aborted) setMaterial(result);
      }
    } catch {
      if (!controller.signal.aborted) setError('Ezin izan da edukia kargatu. Saiatu berriro.');
    } finally {
      if (!controller.signal.aborted) {
        pending.current = null;
        setBusy(false);
        field.current?.focus();
      }
    }
  }

  if (material) return <ClassMaterialContext.Provider value={material}>{children}</ClassMaterialContext.Provider>;

  return <main className={`landing ${study.study}`} aria-labelledby="class-gate-title">
    <div className={styles.wrap}>
      <button type="button" className={styles.back} onClick={onExit}>← Ikasgelara</button>
      <form className={styles.card} method="post" autoComplete="off" onSubmit={submit}>
        <h1 id="class-gate-title">Beste batzuk</h1>
        <p>Sartu lau digituko kodea azterketak, irudiak eta klaseko transkripzioak ikusteko.</p>
        <label htmlFor="class-gate-code">Sarbide-kodea</label>
        <input ref={field} id="class-gate-code" type="password" autoComplete="off" inputMode="numeric"
          pattern="[0-9]{4}" required maxLength={4} readOnly={busy} aria-describedby="class-gate-error" />
        <p role="alert" id="class-gate-error">{error}</p>
        <button type="submit" disabled={busy}>{busy ? 'Egiaztatzen…' : 'Sartu'}</button>
      </form>
    </div>
  </main>;
}
