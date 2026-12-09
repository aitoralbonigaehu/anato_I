import { describe, expect, it } from 'vitest';
import { getWeek, structures } from '@/content/registry';
import { allLiveSchemes, nodeMap, schemeStateAt, stageIndexOf, orderOf } from '@/content/sim-scheme';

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
    if (def.rule) point('rule', def.rule.at);
    for (const g of def.groups) point(`group ${g.id}`, g.at);
    for (const n of def.nodes) {
      point(n.id, n.at);
      n.alsoAt?.forEach((p) => point(`${n.id} alsoAt`, p));
      if (n.late) point(`${n.id} late`, n.late.at);
    }
    for (const r of def.recaps) {
      expect(stageIds, r.id).toContain(r.afterStage);
      for (const b of r.blocks) {
        if (b.stageId) expect(stageIds, `${r.id}/${b.title}`).toContain(b.stageId);
        b.chains?.forEach((c) => c.steps.forEach((s) => s.stageId && expect(stageIds, s.label).toContain(s.stageId)));
        b.bridges?.forEach((x) => x.stageId && expect(stageIds, x.level).toContain(x.stageId));
      }
    }
  });

  it('names real structures', () => {
    const ids = new Set<string>();
    for (const n of def.nodes) [n.structureId, ...(n.match ?? [])].forEach((id) => id && ids.add(id));
    for (const a of def.assemblies ?? []) [a.structureId, ...a.parts.map((p) => p.structureId)].forEach((id) => id && ids.add(id));
    for (const r of def.recaps)
      for (const b of r.blocks) {
        b.chains?.forEach((c) => c.steps.forEach((s) => s.structureId && ids.add(s.structureId)));
        b.bridges?.forEach((x) => x.structureId && ids.add(x.structureId));
      }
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
    for (const a of def.assemblies ?? []) for (const p of a.parts) expect(byId.has(p.node), `${a.id}/${p.node}`).toBe(true);
  });

  it('grows as the topic plays: every node is shown by the last beat', () => {
    const last = week.stages.at(-1)!;
    const st = schemeStateAt(def, idx, { stage: last.id, beat: last.beats.length - 1 });
    expect(st.visible.size).toBe(def.nodes.length);
    const first = schemeStateAt(def, idx, { stage: stageIds[0], beat: 0 });
    expect(first.visible.size).toBeLessThan(def.nodes.length);
  });

  it('pauses only on stages that exist, once each, in topic order', () => {
    const order = def.recaps.map((r) => stageIds.indexOf(r.afterStage));
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(new Set(order).size).toBe(order.length);
  });
});
