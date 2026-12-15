'use client';

import { useState, type CSSProperties } from 'react';
import { partStateAt, type LiveSchemeDef, type PlatePart, type StagePlate } from '@/content/sim-scheme';
import { EskemaPlate } from '@/components/shell/scheme/EskemaPlate';
import styles from './StudyPlate.module.css';

interface Props {
  def: LiveSchemeDef;
  plate: StagePlate;
  beat: number;
  lit: ReadonlySet<string>;
  said: ReadonlySet<string>;
  saidParts: ReadonlySet<string>;
  onHoverNode: (id: string | null) => void;
  quiz: boolean;
  definitions: Record<string, { name: string; definition: string; fate?: string }>;
}

/** Use the course's own descriptions. A plate can also name a lineage without a registry entry. */
function detailFor(p: PlatePart, { def, definitions, beat }: Props) {
  const state = partStateAt(p, beat);
  const node = def.nodes.find((n) => n.id === p.node);
  const group = def.groups.find((g) => g.id === (p.group ?? node?.group));
  const id = p.structureId ?? node?.structureId;
  const entry = id ? definitions[id] : undefined;
  const name = state.label ?? node?.label ?? entry?.name;
  if (!name) return null;

  const prior = p.renamed && beat >= p.renamed.at ? p.label : def.nodes.find((n) => n.id === node?.parentId)?.label;
  const context = prior && prior !== name ? prior : group?.title;
  const description = entry?.definition ?? node?.sub ?? state.sub ?? group?.originNote;
  const fate = entry?.fate ?? node?.late?.label;
  if (!description && !fate && (!context || context === name)) return null;
  return { name, context, description, fate, color: p.color ?? group?.color };
}

export function StudyPlate(props: Props) {
  const { plate, beat, quiz } = props;
  return <PlateFrame key={`${plate.stage}/${beat}/${quiz}`} {...props} />;
}

function PlateFrame(props: Props) {
  const { def, plate, beat, quiz, lit, onHoverNode, said, saidParts } = props;
  const [picked, setPicked] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(new Set());
  const visible = plate.parts.filter((p) => partStateAt(p, beat).shown);
  const names = visible.filter((p) => p.labelAt && partStateAt(p, beat).label);
  const complete = revealed.size === names.length;
  const actions = new Map<string, { label: string; pick: () => void }>();
  const selected = visible.find((p) => p.id === picked);
  const detail = selected && detailFor(selected, props);

  const toggle = (id: string) => setRevealed((previous) => {
    const next = new Set(previous);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  });
  if (quiz) {
    names.forEach((p, index) => {
      const label = revealed.has(p.id) ? `Ezkutatu izena: ${partStateAt(p, beat).label}` : `Erakutsi ${index + 1}. izena`;
      actions.set(p.id, { label, pick: () => toggle(p.id) });
    });
  } else {
    for (const p of visible) {
      const info = detailFor(p, props);
      if (!info) continue;
      actions.set(p.id, {
        label: `${info.name} · ${picked === p.id ? 'Itxi' : 'Azalpena'}`,
        pick: () => setPicked(picked === p.id ? null : p.id),
      });
    }
  }

  return (
    <>
      <EskemaPlate
        def={def}
        plate={quiz ? { ...plate, notes: [] } : plate}
        beat={beat}
        lit={selected?.node && !lit.size ? new Set([selected.node]) : lit}
        said={!selected && !quiz ? said : undefined}
        saidParts={selected ? new Set([selected.id]) : quiz ? undefined : saidParts}
        onHoverNode={onHoverNode}
        partActions={actions}
        quiz={quiz ? { revealed, onReveal: toggle } : null}
      />
      {quiz && (
        <div className={styles.practice}>
          {names.length ? (
            <>
              <span aria-live="polite">{revealed.size}/{names.length} izen</span>
              <span>{complete ? 'Izen guztiak ikusgai' : 'Esan izena eta sakatu ?'}</span>
              <button type="button" onClick={() => setRevealed(new Set(complete ? [] : names.map((p) => p.id)))}>
                {complete ? 'Berriro' : 'Erakutsi denak'}
              </button>
            </>
          ) : <span>Urrats honetan ez dago izenik. Joan beste urrats batera.</span>}
        </div>
      )}
      {detail && (
        <aside className={styles.detail} style={{ '--part': detail.color ?? 'var(--signal)' } as CSSProperties}>
          <div aria-live="polite">
            {detail.context && detail.context !== detail.name && <span>{detail.context} · </span>}
            <strong>{detail.name}</strong>
            {detail.description && <p>{detail.description}</p>}
            {detail.fate && detail.fate !== detail.name && <p><b>Bilakaera</b> · {detail.fate}</p>}
          </div>
          <button type="button" aria-label="Itxi azalpena" onClick={() => setPicked(null)}>×</button>
        </aside>
      )}
    </>
  );
}
