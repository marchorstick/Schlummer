// Schlummer – Datenabgleich zwischen den iPhones über Netlify Blobs.
// Keine Konfiguration nötig: Netlify stellt den Speicher automatisch bereit.
import { getStore } from '@netlify/blobs';

const CODE = /^MOND-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
});

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'nur POST' }, 405);
  let body;
  try { body = await req.json(); } catch { return json({ error: 'ungültige Daten' }, 400); }
  const { code, since = 0, events = [], profile } = body || {};
  if (!CODE.test(code || '')) return json({ error: 'ungültiger Code' }, 400);
  if (!Array.isArray(events) || events.length > 5000) return json({ error: 'zu viele Einträge' }, 400);

  const store = getStore({ name: 'schlummer', consistency: 'strong' });
  const key = 'fam/' + code;

  // Lesen – zusammenführen – bedingt schreiben (bei gleichzeitigen Zugriffen neu versuchen)
  for (let attempt = 0; attempt < 5; attempt++) {
    const got = await store.getWithMetadata(key, { type: 'json' });
    const data = got?.data || { events: {}, profile: null };
    const now = Date.now();
    let changed = false;

    for (const e of events) {
      if (!e || typeof e.id !== 'string' || typeof e.updated !== 'number') continue;
      const old = data.events[e.id];
      if (!old || e.updated > old.updated) {
        data.events[e.id] = {
          id: e.id, kind: e.kind === 'night' ? 'night' : 'nap',
          start: Number(e.start), end: e.end == null ? null : Number(e.end),
          deleted: !!e.deleted, updated: e.updated, srv: now
        };
        changed = true;
      }
    }
    if (profile && typeof profile.updated === 'number' && (!data.profile || profile.updated > data.profile.updated)) {
      data.profile = {
        name: String(profile.name || '').slice(0, 60), birth: String(profile.birth || '').slice(0, 10),
        bedtime: String(profile.bedtime || '19:00').slice(0, 5), updated: profile.updated
      };
      changed = true;
    }

    if (changed) {
      const opts = got?.etag ? { onlyIfMatch: got.etag } : { onlyIfNew: true };
      const res = await store.setJSON(key, data, opts);
      if (res && res.modified === false) continue; // jemand anderes war schneller → nochmals
    }

    const out = Object.values(data.events).filter(e => e.srv > since);
    return json({ now, events: out, profile: data.profile });
  }
  return json({ error: 'Bitte nochmals versuchen' }, 409);
};

export const config = { path: '/api/sync' };
