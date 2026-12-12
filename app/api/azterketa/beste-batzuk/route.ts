import { timingSafeEqual } from 'node:crypto';
import { isIP } from 'node:net';
import clues from '@/content/azterketa/class-clues.json';
import topics from '@/content/azterketa/class-topics.json';
import highlights from '@/content/azterketa/class-highlights.json';
import signals from '@/content/azterketa/class-signals.json';
import emphasis from '@/content/azterketa/class-emphasis.json';
import transfer from '@/content/azterketa/visual-transfer.json';
import type { ClassMaterial } from '@/lib/exam-class-context';
import { isSameOriginNarrationRequest as isSameOrigin, NarrationError, readBoundedBody } from '@/lib/narration/server-utils';

export const runtime = 'nodejs';

const headers = { 'Cache-Control': 'private, no-store' };
const reject = (status: number) => new Response(null, { status, headers });
const pinFormat = /^[0-9]{4}$/;

// Best effort per warm instance. Only trust client IPs from the deployment proxy.
const failures = new Map<string, { count: number; until: number }>();
function clientKey(request: Request) {
  const ip = process.env.VERCEL === '1' && request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim();
  return ip && isIP(ip) ? ip : 'local';
}

export async function POST(request: Request) {
  const site = request.headers.get('sec-fetch-site');
  if ((site && site !== 'same-origin') || !isSameOrigin(request)) return reject(403);
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return reject(415);
  }
  const expected = process.env.EXAM_CLASS_PIN?.trim();
  if (!expected || !pinFormat.test(expected)) return reject(503);

  let data: unknown;
  try {
    data = JSON.parse(await readBoundedBody(request, 128));
  } catch (error) {
    return reject(error instanceof NarrationError ? error.status : 400);
  }
  if (!data || typeof data !== 'object' || !('pin' in data) || Object.keys(data).length !== 1 ||
      typeof data.pin !== 'string' || !pinFormat.test(data.pin)) return reject(400);

  const key = clientKey(request);
  const now = Date.now();
  // Entries are inserted in expiry order and never extended.
  for (const [id, entry] of failures) {
    if (entry.until > now) break;
    failures.delete(id);
  }
  const attempts = failures.get(key) ?? { count: 0, until: now + 60_000 };
  if (attempts.count >= 5 || (!attempts.count && failures.size >= 4096)) {
    const retry = Math.ceil((attempts.until - now) / 1000);
    return new Response(null, { status: 429, headers: { ...headers, 'Retry-After': String(retry) } });
  }
  if (!timingSafeEqual(Buffer.from(data.pin), Buffer.from(expected))) {
    attempts.count++;
    failures.set(key, attempts);
    return reject(401);
  }
  failures.delete(key);
  return Response.json({ clues, topics, highlights, signals, emphasis, transfer } satisfies ClassMaterial, { headers });
}
