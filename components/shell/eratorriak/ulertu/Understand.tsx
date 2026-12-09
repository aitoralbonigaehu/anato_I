'use client';

import { useState, type ReactNode } from 'react';
import { RULES12, RULES13, WHY12, WHY13, type Rule, type Why } from '@/content/eratorriak/understand';
import { ArchPredict } from './ArchPredict';
import { ArchPuzzle } from './ArchPuzzle';
import { Bridges } from './Bridges';
import { BloodJourney } from './BloodJourney';
import { VeinPuzzle } from './VeinPuzzle';
import styles from './ulertu.module.css';

/** Topics with an "Ulertu" tab on the Eratorriak page. */
export const hasUnderstand = (week: number) => week === 12 || week === 13;

/** "Apunteak 2.3.2 · 2.4" from notes block ids; another topic's sections carry its number. */
export function refText(refs: string[], week: number): string {
  const seen: string[] = [];
  for (const r of refs) {
    const [w, sec] = r.split('/');
    const n = Number(w.slice(1));
    const t = n === week ? sec : `${n}. gaia ${sec}`;
    if (!seen.includes(t)) seen.push(t);
  }
  return `Apunteak ${seen.join(' · ')}`;
}

export function Section({ id, n, title, lead, children }: { id: string; n: number; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section className={styles.section} id={id} aria-labelledby={`${id}-h`}>
      <header className={styles.head}>
        <h3 id={`${id}-h`}>
          <span>{n}</span>
          {title}
        </h3>
        {lead && <p>{lead}</p>}
      </header>
      {children}
    </section>
  );
}

function Rules({ rules, week, onStep }: { rules: Rule[]; week: number; onStep?: (i: number) => void }) {
  return (
    <ol className={styles.rules}>
      {rules.map((r) => (
        <li key={r.title} className={`${styles.rule}${r.aid ? ` ${styles.isAid}` : ''}`}>
          <h4>{r.title}</h4>
          <p>{r.body}</p>
          <div className={styles.ruleFoot}>
            <span className={styles.refs}>{r.aid ? 'Gogoratzeko laguntza · ' : ''}{refText(r.refs, week)}</span>
            {onStep && r.step !== undefined && (
              <button type="button" className={styles.textBtn} onClick={() => onStep(r.step!)}>
                Ikusi eskeman <span aria-hidden>→</span>
              </button>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

function WhyCards({ items, week }: { items: Why[]; week: number }) {
  return (
    <div className={styles.whyList}>
      {items.map((w) => (
        <details key={w.q} className={styles.whyItem}>
          <summary>{w.q}</summary>
          <div>
            <p>{w.a}</p>
            <span className={styles.refs}>{refText(w.refs, week)}</span>
          </div>
        </details>
      ))}
    </div>
  );
}

function Jump({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav className={styles.jump} aria-label="Ulertu: atalak">
      {items.map((it, i) => (
        <a key={it.id} href={`#${it.id}`} onClick={(e) => {
          e.preventDefault();
          document.getElementById(it.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}>
          <b>{i + 1}</b>
          {it.label}
        </a>
      ))}
    </nav>
  );
}

function Topic12() {
  const [step, setStep] = useState(0);
  const toStep = (i: number) => {
    setStep(i);
    document.getElementById('u12-asmatu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <div className={styles.root}>
      <div className={styles.intro}>
        <p>
          Arterien gaia ez da zerrenda luze bat: arau gutxi batzuk dira, eta haietatik dator dena. Irakurri arauak, gero asmatu pieza bakoitzaren
          patua eskeman bertan, eta amaitzeko margotu heldua jatorriaren arabera.
        </p>
        <Jump
          items={[
            { id: 'u12-gakoa', label: 'Gakoa' },
            { id: 'u12-asmatu', label: 'Asmatu eta ikusi' },
            { id: 'u12-margotu', label: 'Margotu' },
            { id: 'u12-zergatik', label: 'Zergatik?' },
          ]}
        />
      </div>
      <Section id="u12-gakoa" n={1} title="Gakoa: gai osoa arau gutxitan" lead="Arau bakoitzak eskeman non ikusten den: «Ikusi eskeman».">
        <Rules rules={RULES12} week={12} onStep={toStep} />
      </Section>
      <Section
        id="u12-asmatu"
        n={2}
        title="Asmatu eta ikusi"
        lead="Argitutako piezen izenak ezkutuan daude. Aukeratu zer bihurtzen diren; gero eskemak erakusten du, arrazoiarekin. Teklatua: 1–3 erantzuteko, ← → urratsez aldatzeko."
      >
        <ArchPredict step={step} onStep={setStep} />
      </Section>
      <Section
        id="u12-margotu"
        n={3}
        title="Margotu heldua jatorriaren arabera"
        lead="Aukeratu jatorri bat eta sakatu haren piezak eskema helduan. Egiaztatu: okerrak gorriz distiratzen dute."
      >
        <ArchPuzzle />
      </Section>
      <Section id="u12-zergatik" n={4} title="Zergatik?" lead="Saiatu lehenik zeure hitzekin erantzuten, gero ireki.">
        <WhyCards items={WHY12} week={12} />
      </Section>
    </div>
  );
}

function Topic13() {
  return (
    <div className={styles.root}>
      <div className={styles.intro}>
        <p>
          Zainen gaiak arau bakarra du: ezkerreko odola eskuinera. Bikote bakoitzean eskuinekoa geratzen da, eta bi aldeen arteko zubia (anastomosia)
          helduaren ezkerreko zain ezagun bat bihurtzen da. Ikusi sei aldiz errepikatzen den mugimendua, jarraitu odolari fetuan eta jaiotzean, eta
          margotu helduaren zainak.
        </p>
        <Jump
          items={[
            { id: 'u13-gakoa', label: 'Gakoa' },
            { id: 'u13-zubiak', label: 'Zubiak' },
            { id: 'u13-bidaia', label: 'Odolaren bidaia' },
            { id: 'u13-margotu', label: 'Margotu' },
            { id: 'u13-zergatik', label: 'Zergatik?' },
          ]}
        />
      </div>
      <Section id="u13-gakoa" n={1} title="Gakoa: gai osoa arau gutxitan">
        <Rules rules={RULES13} week={13} />
      </Section>
      <Section
        id="u13-zubiak"
        n={2}
        title="Zubiak: mugimendu bera sei aldiz"
        lead="Bikote bakoitza modu berean marraztuta: eskuina ezkerrean (aurretik ikusita), ezkerra eskuinean, eta tartean zubia. Pasatu Heldura: eskuinekoa geratzen da, zubia ezkerreko zain bat da."
      >
        <Bridges />
      </Section>
      <Section
        id="u13-bidaia"
        n={3}
        title="Odolaren bidaia: jaio aurretik, jaiotzean, ondoren"
        lead="Urratsez urrats, odolaren kolorea oxigenoaren arabera. Jaiotzean lau bide labur ixten dira eta lotailu bihurtzen."
      >
        <BloodJourney />
      </Section>
      <Section
        id="u13-margotu"
        n={4}
        title="Margotu helduaren zainak jatorriaren arabera"
        lead="Kaba zainak, azigos sistema, ezkerreko zubiak eta porta sistema. Aukeratu jatorria eta sakatu zainak; grisekoak testuingurua dira."
      >
        <VeinPuzzle />
      </Section>
      <Section id="u13-zergatik" n={5} title="Zergatik?" lead="Saiatu lehenik zeure hitzekin erantzuten, gero ireki.">
        <WhyCards items={WHY13} week={13} />
      </Section>
    </div>
  );
}

export function Understand({ week }: { week: number }) {
  if (week === 12) return <Topic12 />;
  if (week === 13) return <Topic13 />;
  return null;
}
