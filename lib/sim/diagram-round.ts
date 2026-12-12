export type Point = { id: string; name: string };
export type Round = {
  key: string;
  points: Point[];
  order: string[];
  index: number;
  picked: string | null;
  ready: boolean;
  solved: string[];
  missed: string[];
  done: boolean;
  lap: number;
  review?: string[];
};

export function blank(key: string): Round {
  return {
    key, points: [], order: [], index: 0, picked: null, ready: false,
    solved: [], missed: [], done: false, lap: 0,
  };
}

export function reconcile(r: Round, visible: ReadonlyMap<string, string>, preferred: readonly string[]): Round {
  const kept = r.points.filter(p => visible.get(p.id) === p.name);
  const points: Point[] = [];
  // A returning review target takes priority over a replacement distractor.
  const returning = r.review?.some(id => visible.has(id) && !kept.some(p => p.id === id));
  const priority = r.review && returning ? r.review : [];
  for (const id of [...priority, ...kept.map(p => p.id), ...preferred, ...visible.keys()]) {
    if (points.length === 5) break;
    const name = visible.get(id);
    if (!name || points.some(p => p.id === id || p.name === name)) continue;
    points.push(kept.find(p => p.id === id) ?? { id, name });
  }
  if (r.ready && points.length === r.points.length && points.every((p, i) => p === r.points[i])) return r;

  const ids = points.map(p => p.id);
  const order = r.review
    ? r.review.filter(id => ids.includes(id))
    : [...r.order.filter(id => ids.includes(id)), ...ids.filter(id => !r.order.includes(id))];
  // Only the visible questions change on rotation. A review keeps its full score.
  const retained = (id: string) => kept.some(p => p.id === id) && order.includes(id);
  const solved = r.review ? r.solved : r.solved.filter(retained);
  const missed = r.review ? r.missed : r.missed.filter(retained);
  const current = r.order[r.index];
  let index = order.indexOf(current);
  if (index < 0) index = r.review ? order.findIndex(id => !solved.includes(id)) : 0;
  const samePick = retained(current) && points.some(p => p.id === r.picked && kept.includes(p));
  const picked = solved.includes(order[index]) ? order[index] : samePick ? r.picked : null;
  const done = r.review
    ? r.done || (index < 0 && solved.length === r.review.length)
    : r.done && order.length > 0 && solved.length === order.length;
  return { ...r, points, order, index, picked, solved, missed, done, ready: true };
}

export function choose(r: Round, id: string, reveal = false): Round {
  const target = r.order[r.index];
  if (r.review && r.points.length < 2) return r;
  if (r.done || !target || r.solved.includes(target) || !r.points.some(p => p.id === id)) return r;
  const correct = id === target;
  return {
    ...r, picked: reveal ? target : id,
    missed: (reveal || !correct) && !r.missed.includes(target) ? [...r.missed, target] : r.missed,
    solved: correct || reveal ? [...r.solved, target] : r.solved,
  };
}

export function move(r: Round, delta: 1 | -1): Round {
  const { order, solved } = r;
  if (r.done || !order.length || r.index < 0) return r;
  if (delta === 1 && solved.length === (r.review ?? order).length) return { ...r, done: true };
  // No visible question remains. Reconcile selects the next one when it returns.
  if (delta === 1 && r.review && order.every(id => solved.includes(id))) {
    return { ...r, index: -1, picked: null };
  }
  let index = (r.index + delta + order.length) % order.length;
  if (delta === 1 && index === 0) index = order.findIndex(id => !solved.includes(id));
  if (index === r.index) return r;
  return { ...r, index, picked: solved.includes(order[index]) ? order[index] : null };
}

function rotate<T>(items: T[], offset: number): T[] {
  if (!items.length) return [];
  const start = offset % items.length;
  return [...items.slice(start), ...items.slice(0, start)];
}

export function restart(r: Round, onlyMissed: boolean): Round {
  const lap = r.lap + 1;
  const order = onlyMissed
    ? rotate((r.review ?? r.order).filter(id => r.missed.includes(id)), 1)
    : rotate(r.points.map(p => p.id), lap);
  if (!order.length && (onlyMissed || !r.review)) return r;
  return {
    ...blank(r.key), points: r.points, ready: r.ready, lap,
    order: onlyMissed ? order.filter(id => r.points.some(p => p.id === id)) : order,
    review: onlyMissed ? order : undefined,
  };
}

export function numbersFor(r: Round): Point[] {
  return rotate([...r.points].sort((a, b) => a.id.localeCompare(b.id)), r.lap);
}
