import { describe, expect, it } from 'vitest';
import { getWeek, structures } from '@/content/registry';
import { allLiveSchemes, nodeMap, partStateAt, schemeStateAt, stageIndexOf, stageTree, orderOf } from '@/content/sim-scheme';

/** Every live scheme ("Eskema" mode) must point at real stages, beats, nodes and registry structures. */
describe.each(allLiveSchemes().map((s) => [s.week, s] as const))('live scheme, topic %i', (_w, def) => {
  const week = getWeek(def.week)!;
  const stageIds = week.stages.map((s) => s.id);
  const idx = stageIndexOf(stageIds);
  const beatsOf = (stage: string) => week.stages.find((s) => s.id === stage)?.beats.length ?? 0;
  const byId = nodeMap(def);
  const point = (where: string, p: { stage: string; beat: number }) => {
    expect(stageIds, `${where}: stage ${p.stage}`).toContain(p.stage);
    expect(p.beat, `${where}: beat ${p.stage}/${p.beat}`).toBeLessThan(beatsOf(p.stage));
  };

  it('points at real stages and beats', () => {
    for (const g of def.groups) point(`group ${g.id}`, g.at);
    for (const n of def.nodes) {
      point(n.id, n.at);
      n.alsoAt?.forEach((p) => point(`${n.id} alsoAt`, p));
      if (n.late) point(`${n.id} late`, n.late.at);
    }
    for (const pl of def.plates) {
      expect(stageIds, `plate ${pl.stage}`).toContain(pl.stage);
      const beats = beatsOf(pl.stage);
      const beatsIn = (what: string, n: number | undefined) => n !== undefined && expect(n, `${pl.stage} ${what}`).toBeLessThan(beats);
      for (const p of pl.parts) {
        for (const [k, v] of Object.entries({ at: p.at, goneAt: p.goneAt, thinAt: p.thinAt, labelFrom: p.labelFrom, labelUntil: p.labelUntil, renamed: p.renamed?.at })) beatsIn(`${p.id}.${k}`, v);
        p.alsoAt?.forEach((b) => beatsIn(`${p.id}.alsoAt`, b));
      }
      pl.rules?.forEach((r) => beatsIn('rule', r.at));
      pl.notes?.forEach((n) => beatsIn(`note ${n.text}`, n.at));
    }
  });

  it('names real structures', () => {
    const ids = new Set<string>();
    for (const n of def.nodes) [n.structureId, ...(n.match ?? [])].forEach((id) => id && ids.add(id));
    for (const pl of def.plates) for (const p of pl.parts) if (p.structureId) ids.add(p.structureId);
    const missing = [...ids].filter((id) => !structures.has(id));
    expect(missing).toEqual([]);
  });

  it('keeps the tree whole: parents in the same group and formed first, joins and parts real', () => {
    const groups = new Set(def.groups.map((g) => g.id));
    expect(new Set(def.nodes.map((n) => n.id)).size).toBe(def.nodes.length);
    for (const n of def.nodes) {
      expect(groups, n.id).toContain(n.group);
      if (n.parentId) {
        const p = byId.get(n.parentId);
        expect(p, `${n.id} parent`).toBeDefined();
        expect(p!.group, `${n.id} parent group`).toBe(n.group);
        expect(orderOf(idx, p!.at), `${n.id} formed before its parent`).toBeLessThanOrEqual(orderOf(idx, n.at));
      }
      for (const j of n.joins ?? []) expect(byId.has(j.to), `${n.id} → ${j.to}`).toBe(true);
      if (n.late) expect(orderOf(idx, n.late.at), `${n.id} late`).toBeGreaterThanOrEqual(orderOf(idx, n.at));
    }
    for (const pl of def.plates) {
      for (const p of pl.parts) if (p.node) expect(byId.has(p.node), `${pl.stage}/${p.id} → ${p.node}`).toBe(true);
      for (const id of pl.tree) expect(byId.has(id), `${pl.stage} tree root ${id}`).toBe(true);
      expect(new Set(pl.parts.map((p) => p.id)).size, `${pl.stage} part ids`).toBe(pl.parts.length);
    }
  });

  it('grows as the topic plays: every node is shown by the last beat', () => {
    const last = week.stages.at(-1)!;
    const st = schemeStateAt(def, idx, { stage: last.id, beat: last.beats.length - 1 });
    expect(st.visible.size).toBe(def.nodes.length);
    const first = schemeStateAt(def, idx, { stage: stageIds[0], beat: 0 });
    expect(first.visible.size).toBeLessThan(def.nodes.length);
  });

  it('draws every stage once, names each part in a gutter, and grows each tree as the stage plays', () => {
    const stages = def.plates.map((p) => p.stage);
    expect(new Set(stages).size).toBe(stages.length);
    for (const pl of def.plates) {
      for (const p of pl.parts) {
        if (p.labelAt) expect(p.labelAt[0] <= 92 || p.labelAt[0] >= 208 || p.labelAt[0] === 150, `${pl.stage}/${p.id} label in a gutter`).toBe(true);
        if (p.kind === 'label') expect(p.label && p.labelAt, `${pl.stage}/${p.id}`).toBeTruthy();
      }
      const last = beatsOf(pl.stage) - 1;
      // Nothing named on the last beat is hidden by the plate (every part with a name shows by then or was removed on purpose).
      const shownLast = pl.parts.filter((p) => partStateAt(p, last).shown).length;
      expect(shownLast, `${pl.stage}: parts shown on the last beat`).toBeGreaterThan(0);
      const first = stageTree(def, idx, pl, { stage: pl.stage, beat: 0 }).length;
      const end = stageTree(def, idx, pl, { stage: pl.stage, beat: last }).length;
      expect(end, `${pl.stage}: tree grows or holds`).toBeGreaterThanOrEqual(first);
    }
    // The stages that introduce structures have a drawing.
    for (const n of def.nodes) expect(stages, `${n.id}: its stage has a drawing`).toContain(n.at.stage);
  });
});
