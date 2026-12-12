import type { ReactNode } from 'react';
import Link from 'next/link';
import { appearances, structures } from '@/content/registry';
import { categoryColor } from '@/lib/sim/palette';
import { LandFoot, LandNav } from './LandNav';
import { GuideButton } from './tour/TourHost';
import { MigrationMap } from './MigrationMap';
import { MarkChip } from './eratorriak/MarkChip';
import { EARLY as ROOT, LAYERS, type LNode } from '@/content/lineage';

/** The page starts the early tree at the blastocyst (cleavage is shown in the simulator). */
const EARLY: N[] = [findNode(ROOT, 'blastozistoa') ?? ROOT];

function findNode(node: LNode, id: string): LNode | null {
  if (node.id === id) return node;
  for (const k of node.kids ?? []) {
    const f = findNode(k, id);
    if (f) return f;
  }
  return null;
}

type N = LNode;

function Chip({ node }: { node: N }) {
  const s = node.id ? structures.get(node.id) : undefined;
  const label = s?.name ?? node.label ?? node.id;
  const color = s ? (s.color ?? categoryColor[s.category]) : 'var(--faint)';
  const first = node.id ? appearances.get(node.id)?.[0] : undefined;
  const body: ReactNode = (
    <>
      <i style={{ background: color }} />
      <span>{label}</span>
      {node.note && <em>{node.note}</em>}
    </>
  );
  return (
    <MarkChip
      week={0}
      tree="ernetze-orriak"
      item={{ id: node.id, label: node.label }}
      href={first ? `/astea/${first.week.week}?etapa=${first.stage.id}&egitura=${node.id}` : null}
      className={first ? 'ln-chip' : 'ln-chip is-plain'}
      title={s?.definition}
    >
      {body}
    </MarkChip>
  );
}

/** Opens the same tree in the "Bisualak" tab, one step at a time on the simulator's pictures. */
function ToVisual({ flow }: { flow: string }) {
  return (
    <a className="ln-to-visual" href={`#orriak-bisualak/orriak-${flow}`}>
      Ikusi irudietan <span aria-hidden>→</span>
    </a>
  );
}

function Tree({ nodes }: { nodes: N[] }) {
  return (
    <ul className="ln-tree">
      {nodes.map((node, i) => (
        <li key={(node.id ?? node.label ?? '') + i}>
          <Chip node={node} />
          {node.kids && <Tree nodes={node.kids} />}
        </li>
      ))}
    </ul>
  );
}

/** Topics 1–6: blastocyst to the bilaminar disc, then the three germ layers and their derivatives. */
function EarlyLayers() {
  return (
    <>
      <section className="ln-early">
        <div className="section-head">
          <p className="eyebrow">1.–2. asteak</p>
          <h2>Blastozistotik bi orriko diskora</h2>
          <p>Sakatu lauki bat gorriz markatzeko, berriro laranjaz eta hirugarrenez marka kentzeko.</p>
        </div>
        <div className="ln-card">
          <Chip node={EARLY[0]} />
          <div className="ln-split">
            {EARLY[0].kids!.map((k) => (
              <div key={k.id}>
                <Tree nodes={[k]} />
                {k.id && <ToVisual flow={k.id} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="land-section">
        <div className="section-head">
          <p className="eyebrow">3.–4. asteak</p>
          <h2>Hiru ernetze orriak eta haien eratorriak</h2>
          <p>Gastrulazioan epiblastoko zelulek lerro primitibotik inbaginatzen dute: endodermoa eta mesodermoa sortzen dira, eta gainazalean geratzen direnak ektodermo bihurtzen dira.</p>
        </div>
        <div className="ln-layers">
          {LAYERS.map((l) => (
            <article key={l.id} className="ln-layer" style={{ ['--hue' as string]: categoryColor[structures.get(l.id)?.category ?? 'prozesua'] }}>
              <header>
                <Chip node={{ id: l.id }} />
              </header>
              <Tree nodes={l.kids} />
              <ToVisual flow={l.id} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function Lineage() {
  return (
    <div className="landing ln-page">
      <LandNav current="eratorriak" help={<GuideButton tour="era" />} />
      <header className="ln-hero ln-head-hero">
        <p className="eyebrow">Eratorriak · gai bakoitzaren funtsezkoa</p>
        <h1>Nondik datoz, zer bihurtzen dira</h1>
        <Link className="btn small" href="/azterketa">Azterketa · Zer jakin behar dut? →</Link>
        <p className="hero-lead">Taula laburretan eta eskemetan: jatorria → eratorria. Garrantzitsuenak lehenengo, kolorez markatuta; «Proba modua»-rekin eratorriak ezkutatu eta asmatu.</p>
      </header>

      <section className="land-section ln-migrations" id="migrazioak">
        <MigrationMap layers={<EarlyLayers />} />
      </section>
      <LandFoot />
    </div>
  );
}
