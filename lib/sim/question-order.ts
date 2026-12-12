/** Original option indices in display order. Never reorder the answers or their reasons. */
export function order(n: number, seed: string): number[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const idx = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i -= 1) {
    // murmur3's finaliser: every bit of the seed reaches the pick
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
    h ^= h >>> 16;
    const j = (h >>> 0) % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

export function microQuestionOrder(n: number, question: string, retry = false): number[] {
  const shown = order(n, question);
  if (!retry || n < 2) return shown;
  // After studying the model, every choice should have a different letter.
  const shift = 1 + order(n - 1, `retry:${question}`)[0];
  return shown.slice(shift).concat(shown.slice(0, shift));
}
