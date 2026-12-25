/* Διαδρομές και αξιολογήσεις των πεζοπόρων.
   Μένουν στη συσκευή. Μια διαδρομή στέλνεται σε φίλο μέσα στον ίδιο τον σύνδεσμο, χωρίς διακομιστή.
   Αν συμπληρωθεί το data/server.js, στέλνονται και σε κοινή βάση, όπου φαίνονται μόνο όσα έχει εγκρίνει ο διαχειριστής. */
{
const { $, esc, n1, th, nb, C, R, RI, I, RGB, CE, SP, dif, hm, dur, pan, zbtn, scale, once, rockAt, regOf, rockRow, bar, cards, links, nxy, lonlat, GEO, store } = window.MK;
const SRV = window.SERVER && window.SERVER.project && window.SERVER.key ? window.SERVER : null;
const NEED = { nero: 'Νερό', kapelo: 'Καπέλο και αντηλιακό', papoutsia: 'Παπούτσια πεζοπορίας', fagito: 'Φαγητό', mpaton: 'Μπατόν', zaketa: 'Ζεστό ή αντιανεμικό ρούχο', fakos: 'Φακός', magio: 'Μαγιό', sandalia: 'Παπούτσια για νερό', panteloni: 'Μακρύ παντελόνι', xartis: 'Χάρτης χωρίς σήμα', lefta: 'Μετρητά ή εισιτήριο', metafora: 'Μεταφορά για την επιστροφή' };
const FEAT = { nero: 'Βρίσκεις νερό', skia: 'Έχει σκιά', paidia: 'Κάνει για παιδιά', skylos: 'Κάνει για σκύλο', mpanio: 'Κάνεις μπάνιο' };
const SEAS = { a: 'Άνοιξη', k: 'Καλοκαίρι', f: 'Φθινόπωρο', x: 'Χειμώνας' }, COND = ['Καθαρή και εύκολη να τη βρεις', 'Δύσκολη να τη βρεις', 'Χαλασμένη ή κλειστή'], DIFF = { 1: 'Εύκολη', 2: 'Μέτρια', 3: 'Απαιτητική' };
const WHERE = SRV ? 'Μένει στη συσκευή σου. Αν τη στείλεις για δημοσίευση, τη βλέπουν όλοι αφού εγκριθεί.' : 'Μένει μόνο σε αυτή τη συσκευή. Δεν τη βλέπει άλλος, εκτός αν του στείλεις εσύ τον σύνδεσμο.';
const KX = C.kx, KY = C.ky, D2 = (a, b) => Math.hypot((a[0] - b[0]) * KX, (a[1] - b[1]) * KY), uid = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), x => (x % 36).toString(36)).join('');

/* ───────── γραμμές: κωδικοποίηση, μήκος, ανηφόρα ───────── */
const num = v => { v = v < 0 ? ~(v << 1) : v << 1; let s = ''; while (v >= 32) { s += String.fromCharCode((32 | v & 31) + 63); v >>= 5; } return s + String.fromCharCode(v + 63); };
const enc = P => { let a = [0, 0, 0], s = ''; for (const p of P) { const q = [Math.round(p[0] * 1e5), Math.round(p[1] * 1e5), Math.round(p[2] || 0)]; s += num(q[0] - a[0]) + num(q[1] - a[1]) + num(q[2] - a[2]); a = q; } return s; };
function dec(s, o = [0, 0]) {
  const out = [], a = [o[0], o[1], 0]; let i = 0, j = 0;
  while (i < s.length) { let v = 0, h = 0, b; do { b = s.charCodeAt(i++) - 63; if (!(b >= 0 && b < 64) || h > 25) return null; v |= (b & 31) << h; h += 5; } while (b >= 32); a[j] += v & 1 ? ~(v >> 1) : v >> 1; if (++j === 3) { out.push([a[0] / 1e5, a[1] / 1e5, a[2]]); j = 0; } }
  return j ? null : out;
}
const inCrete = p => p[0] > 23.4 && p[0] < 26.4 && p[1] > 34.7 && p[1] < 35.8;
function simp(P, tol) {
  const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1; const st = [[0, P.length - 1]];
  while (st.length) { const [a, b] = st.pop(); let m = 0, k = -1; const ax = P[a][0] * KX, ay = P[a][1] * KY, dx = P[b][0] * KX - ax, dy = P[b][1] * KY - ay, L = dx * dx + dy * dy; for (let i = a + 1; i < b; i++) { const x = P[i][0] * KX - ax, y = P[i][1] * KY - ay, t = L ? Math.max(0, Math.min(1, (x * dx + y * dy) / L)) : 0, d = Math.hypot(x - t * dx, y - t * dy); if (d > m) { m = d; k = i; } } if (m > tol) { keep[k] = 1; st.push([a, k], [k, b]); } }
  return P.filter((p, i) => keep[i]);
}
const slim = (P, n) => { let t = 3, Q = simp(P, t); while (Q.length > n) Q = simp(P, t *= 1.6); return Q; };
/* ώρες και δυσκολία με τον ίδιο κανόνα που έχουν και οι υπόλοιπες διαδρομές */
const hours = (km, up, dn) => { const h = km / 4, v = up / 300 + dn / 500; return Math.max(h, v) + Math.min(h, v) / 2; };
const hard = (hr, up, dn, hi) => hr > 5 || up > 800 || dn > 1100 || hi > 1900 ? 3 : hr <= 2 && up <= 250 && dn <= 300 ? 1 : 2;
/* ανηφόρα όπως στις έτοιμες διαδρομές: το ύψος εξομαλύνεται σε μήκος 68 m, για να μη μετρά ο θόρυβος του GPS ή του αναγλύφου */
function stats(P, e) {
  let L = 0, up = 0, dn = 0; const d = P.map((p, i) => L += i ? D2(p, P[i - 1]) : 0);
  if (e && L > 0) { const n = Math.min(6000, Math.max(8, Math.ceil(L / 25))), h = L / n, z = []; for (let i = 1, j = 0; j <= n; j++) { const x = j * h; while (i < P.length - 1 && d[i] < x) i++; const t = Math.min(1, (x - d[i - 1]) / ((d[i] - d[i - 1]) || 1)); z.push(P[i - 1][2] + (P[i][2] - P[i - 1][2]) * t); } const r = Math.ceil(204 / h), w = Array.from({ length: r + 1 }, (_, k) => Math.exp(-.5 * (k * h / 68) ** 2)); let q = null; for (let j = 0; j <= n; j++) { let a = z[j], c = 1; for (let k = 1; k <= r; k++) { a += w[k] * (z[Math.max(0, j - k)] + z[Math.min(n, j + k)]); c += 2 * w[k]; } a /= c; if (q !== null) a > q ? up += a - q : dn += q - a; q = a; } }
  const z = e ? P.map(p => p[2]) : [0], km = L / 1000, hi = Math.max(...z), lo = Math.min(...z), hr = hours(km, up, dn);
  return { km, up, dn, hi, lo, d, hr, df: hard(hr, up, dn, hi), loop: L > 600 && D2(P[0], P[P.length - 1]) < (L > 3000 ? 450 : 150) };
}

/* ───────── έλεγχος σε ό,τι έρχεται από σύνδεσμο, αντίγραφο ή βάση ───────── */
const str = (v, n) => typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069]/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, n) : '', keys = (a, K) => Array.isArray(a) ? [...new Set(a.map(String))].filter(k => Object.hasOwn(K, k)) : [], when = v => Number.isFinite(v) && v > 16e11 && v < Date.now() + 864e5 ? Math.round(v) : 0, IDR = /^[a-z0-9]{5,16}$/;
function cleanT(o) {
  if (!o || typeof o !== 'object' || !IDR.test(o.id) || RI.has(o.id) || typeof o.ln !== 'string' || o.ln.length > 60000) return null;
  const n = str(o.n, 80).replace(/\n/g, ' '), P = dec(o.ln); if (!n || !P || P.length < 2 || P.length > 4000 || !P.every(inCrete)) return null;
  P.forEach(p => p[2] = Math.max(-10, Math.min(2600, p[2]))); const e = o.e ? 1 : 0, s = stats(P, e); if (s.km < .1 || s.km > 200) return null;
  return { id: o.id, n, t: str(o.t, 800), ln: enc(P), e, need: keys(o.need, NEED), nt: str(o.nt, 200), ac: str(o.ac, 300), ss: keys(o.ss, SEAS), ft: keys(o.ft, FEAT), df: Object.hasOwn(DIFF, o.df) ? +o.df : s.df, hr: o.hr >= .25 && o.hr <= 48 ? +o.hr : s.hr, by: str(o.by, 40).replace(/\n/g, ' '), at: when(o.at) };
}
const cleanR = o => o && typeof o === 'object' && IDR.test(o.id) && IDR.test(o.t) && [1, 2, 3, 4, 5].includes(o.s) ? { id: o.id, t: o.t, s: o.s, c: str(o.c, 600), need: keys(o.need, NEED), cd: [0, 1, 2].includes(o.cd) ? o.cd : null, d: /^20\d\d-(0[1-9]|1[0-2])$/.test(o.d) ? o.d : '', by: str(o.by, 40).replace(/\n/g, ' '), at: when(o.at) } : null;
const cleanDB = o => ({ t: (Array.isArray(o?.t) ? o.t : []).map(cleanT).filter(Boolean), r: (Array.isArray(o?.r) ? o.r : []).map(cleanR).filter(Boolean) });
/* συντεταγμένες ή καρφίτσα χάρτη μέσα σε κείμενο θα έδειχναν ακριβή θέση */
const coord = s => /(^|\D)(3[45]|2[3-6])[.,]\d{4,}|(^|\D)(3[45]|2[3-6])\s?°\s?\d|goo\.gl|maps\.|google\.\w+\/maps|what3words|w3w\.co|\/\/\/\S+\.\S+\.\S+/i.test(s);
const DB = cleanDB(store('monopatia-user')), save = () => { try { localStorage.setItem('monopatia-user', JSON.stringify(DB)); navigator.storage?.persist?.().catch(() => {}); return true; } catch { return false; } };
const me = () => str(store('monopatia-name') || '', 40);

/* ───────── σύνδεσμος που κουβαλά όλη τη διαδρομή ───────── */
const b64 = u => { let s = ''; for (const x of u) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function pipe(u, T, max) { const r = new Blob([u]).stream().pipeThrough(new T('deflate-raw')).getReader(), out = []; let n = 0; for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > max) { r.cancel(); throw Error('μεγάλο'); } out.push(value); } return new Uint8Array(await new Blob(out).arrayBuffer()); }
async function pack(o) { const { id, ...q } = o, P = dec(o.ln); for (const n of [400, 250, 150]) { const u = new TextEncoder().encode(JSON.stringify({ id, ...q, ln: enc(slim(P, n)) })), s = window.CompressionStream ? '1' + b64(await pipe(u, CompressionStream, 2e5)) : '0' + b64(u); if (s.length < 3200 || n === 150) return s; } }
async function unpack(s) { if (s.length > 40000) return null; const u = un64(s.slice(1)); return cleanT(JSON.parse(new TextDecoder().decode(s[0] === '1' ? await pipe(u, DecompressionStream, 2e5) : u))); }
const home = () => location.protocol === 'file:' ? 'https://akavroulakis93-cyber.github.io/monopatia-kritis/' : location.href.split('#')[0];
async function send(o, m) { const u = home() + '#k/' + await pack(o); try { if (navigator.share) { await navigator.share({ title: o.n, text: o.n + ', διαδρομή στην Κρήτη', url: u }); return; } await navigator.clipboard.writeText(u); m.textContent = 'Ο σύνδεσμος αντιγράφηκε. Έχει μέσα όλη τη διαδρομή, γι’ αυτό είναι μακρύς.'; } catch (e) { if (e.name !== 'AbortError') m.innerHTML = `Αντέγραψε τον σύνδεσμο: <input readonly value="${esc(u)}" aria-label="Σύνδεσμος">`; } }
function file(name, text, type) { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([text], { type })); a.href = u; a.download = name.replace(/[\\/:*?"<>|\n]+/g, ' ').trim() || 'monopati'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
const xml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const toGpx = o => `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Monopatia tis Kritis" xmlns="http://www.topografix.com/GPX/1/1">\n<metadata><name>${xml(o.n)}</name></metadata>\n<trk><name>${xml(o.n)}</name><trkseg>\n${dec(o.ln).map(p => `<trkpt lat="${p[1].toFixed(5)}" lon="${p[0].toFixed(5)}">${o.e ? `<ele>${p[2]}</ele>` : ''}</trkpt>`).join('\n')}\n</trkseg></trk>\n</gpx>\n`;

/* ───────── κοινή βάση (Firestore), μόνο αν έχει συμπληρωθεί το data/server.js ───────── */
const URLB = SRV && `${SRV.host || 'https://firestore.googleapis.com'}/v1/projects/${encodeURIComponent(SRV.project)}/databases/(default)/documents`;
async function ask(kind, trail) {
  const w = [{ fieldFilter: { field: { fieldPath: 'ok' }, op: 'EQUAL', value: { booleanValue: true } } }]; if (trail) w.push({ fieldFilter: { field: { fieldPath: 't' }, op: 'EQUAL', value: { stringValue: trail } } });
  const a = await fetch(`${URLB}:runQuery?key=${encodeURIComponent(SRV.key)}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ structuredQuery: { from: [{ collectionId: kind }], where: { compositeFilter: { op: 'AND', filters: w } }, limit: 200 } }) }); if (!a.ok) throw Error(a.status);
  const best = new Map(), L = (await a.json()).map(q => { try { return (kind === 'trails' ? cleanT : cleanR)(JSON.parse(q.document.fields.d.stringValue)); } catch { return null; } }).filter(Boolean);
  for (const o of L) if (!best.has(o.id) || best.get(o.id).at < o.at) best.set(o.id, o); return [...best.values()].sort((x, y) => y.at - x.at);
}
/* κάθε αλλαγή στέλνεται ως νέα εγγραφή, γιατί κανείς δεν μπορεί να αλλάξει όσα υπάρχουν στη βάση. Φαίνεται η πιο πρόσφατη που εγκρίθηκε */
async function post(kind, o) {
  const f = { d: { stringValue: JSON.stringify(o) }, n: { stringValue: (o.n || o.c || '').slice(0, 80) }, t: { stringValue: o.t && kind === 'reviews' ? o.t : '' }, ok: { booleanValue: false } };
  const a = await fetch(`${URLB}/${kind}?documentId=${(o.id.slice(0, 10) + Math.floor(o.at / 1e4).toString(36)).slice(0, 16)}&key=${encodeURIComponent(SRV.key)}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ fields: f }) }); return a.ok ? 'Στάλθηκε. Θα φανεί σε όλους μόλις εγκριθεί.' : a.status === 409 ? 'Την έχεις στείλει ήδη.' : 'Δεν στάλθηκε. Δοκίμασε ξανά αργότερα.';
}
let PUB = []; const RVC = new Map();
if (SRV) { PUB = cleanDB({ t: store('monopatia-pub') }).t; ask('trails').then(t => { PUB = t; store('monopatia-pub', t); house(); }).catch(() => {}); }

/* ───────── δίκτυο μονοπατιών, σε τετράγωνα που φορτώνουν όταν χρειάζονται ───────── */
const NW = new Map(); let NK = null, PL = [], G = null;
const js = s => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = () => { e.remove(); ok(); }; e.onerror = () => { e.remove(); no(Error(s)); }; document.head.append(e); });
let places = null; const names = () => places ??= js('data/places.js').then(() => { NK = new Set(window.PLACES.n); PL = window.PLACES.p.map(q => [...q, nxy([q[2], q[3]])]); }).catch(() => { places = null; });
/* στον χάρτη αυτόν μονάδα είναι το 1/100.000 του πλάτους (2,5 m), γιατί το Safari δεν ζωγραφίζει γραμμές με πολύ μικρές συντεταγμένες και τεράστια μεγέθυνση */
const WK = [1, 1.05, 1.25, 2], UN = 1e5, f6 = v => (v * UN).toFixed(1);
function cell(k) {
  const q = NW.get(k); if (q && !(q.bad && Date.now() - q.bad > 8000)) return q.p; const z = { e: [], d: ['', '', '', ''] }; NW.set(k, z);
  return z.p = names().then(() => { if (!NK) throw 0; return NK.has(k) ? js(`data/n/${k}.js`) : 0; }).then(() => { const N = window.NET && window.NET[k]; if (!N) return; const o = k.split('_').map(q => q * 1e4); N.forEach((s, kind) => { if (!s) return; const D = []; s.split(' ').forEach(t => { const p = dec(t, o); if (!p || p.length < 2) return; const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i - 1] + D2(p[i], p[i - 1])); z.e.push({ k: kind, p, c, b: [Math.min(...p.map(q => q[0])), Math.min(...p.map(q => q[1])), Math.max(...p.map(q => q[0])), Math.max(...p.map(q => q[1]))] }); D.push('M' + p.map(q => { const u = nxy(q); return f6(u[0]) + ' ' + f6(u[1]); }).join('L')); }); z.d[kind] = D.join(''); }); delete window.NET[k]; G = null; z.ok = 1; }).catch(() => { z.bad = Date.now(); }).then(() => { z.done = 1; });
}
const around = (a, b, m = .012) => { const K = []; for (let i = Math.floor((Math.min(a[0], b[0]) - m) * 10); i <= Math.floor((Math.max(a[0], b[0]) + m) * 10); i++) for (let j = Math.floor((Math.min(a[1], b[1]) - m) * 10); j <= Math.floor((Math.max(a[1], b[1]) + m) * 10); j++) K.push(i + '_' + j); return K; };
/* το πιο κοντινό σημείο του δικτύου: ακμή, μέτρα πάνω στην ακμή, απόσταση */
function snap(c, max) {
  const mx = max / KX, my = max / KY; let B = null, best = max;
  for (const z of NW.values()) for (const e of z.e) { if (c[0] < e.b[0] - mx || c[0] > e.b[2] + mx || c[1] < e.b[1] - my || c[1] > e.b[3] + my) continue; for (let i = 1; i < e.p.length; i++) { const a = e.p[i - 1], b = e.p[i], dx = (b[0] - a[0]) * KX, dy = (b[1] - a[1]) * KY, x = (c[0] - a[0]) * KX, y = (c[1] - a[1]) * KY, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, (x * dx + y * dy) / L)) : 0, d = Math.hypot(x - t * dx, y - t * dy); if (d < best) { best = d; B = { e, s: e.c[i - 1] + t * Math.sqrt(L), d, p: a.map((v, j) => v + (b[j] - v) * t) }; } } }
  return B;
}
const part = (e, a, b) => { const at = s => { let i = 1; while (i < e.c.length - 1 && e.c[i] < s) i++; const t = (s - e.c[i - 1]) / ((e.c[i] - e.c[i - 1]) || 1); return e.p[i - 1].map((v, j) => v + (e.p[i][j] - v) * t); }, lo = Math.min(a, b), hi = Math.max(a, b), q = [at(lo), ...e.p.filter((p, i) => e.c[i] > lo + .01 && e.c[i] < hi - .01), at(hi)]; return a <= b ? q : q.reverse(); };
const vk = p => Math.round(p[0] * 1e5) + ',' + Math.round(p[1] * 1e5);
function graph() { if (G) return G; G = new Map(); for (const z of NW.values()) for (const e of z.e) { const n = e.p.length - 1, L = e.c[n], a = vk(e.p[0]), b = vk(e.p[n]); (G.get(a) || G.set(a, []).get(a)).push([b, L, e, 0]); (G.get(b) || G.set(b, []).get(b)).push([a, L, e, 1]); } return G; }
/* συντομότερος δρόμος ανάμεσα σε δύο σημεία του δικτύου, με προτίμηση στα μονοπάτια */
function route(A, B) {
  const g = graph(), lim = 4 * D2(A.p, B.p) + 3000, D = new Map(), V = new Map(), done = new Set(), H = []; let best = lim, end = null, same = null;
  if (A.e === B.e) { best = Math.abs(A.s - B.s) * WK[A.e.k]; same = part(A.e, A.s, B.s); }
  const push = (k, d, v) => { if (d < best && d < (D.get(k) ?? 1e9)) { D.set(k, d); V.set(k, v); let i = H.push([d, k]) - 1; while (i) { const j = i - 1 >> 1; if (H[j][0] <= H[i][0]) break; [H[i], H[j]] = [H[j], H[i]]; i = j; } } };
  const pop = () => { const t = H[0], l = H.pop(); if (H.length) { H[0] = l; let i = 0; for (;;) { let j = 2 * i + 1; if (j >= H.length) break; if (j + 1 < H.length && H[j + 1][0] < H[j][0]) j++; if (H[i][0] <= H[j][0]) break; [H[i], H[j]] = [H[j], H[i]]; i = j; } } return t; };
  const n = A.e.p.length - 1, m = B.e.p.length - 1, b0 = vk(B.e.p[0]), b1 = vk(B.e.p[m]); push(vk(A.e.p[0]), A.s * WK[A.e.k], ['', part(A.e, A.s, 0)]); push(vk(A.e.p[n]), (A.e.c[n] - A.s) * WK[A.e.k], ['', part(A.e, A.s, A.e.c[n])]);
  while (H.length) { const [d, k] = pop(); if (done.has(k)) continue; done.add(k); if (d >= best) break; if (k === b0 && d + B.s * WK[B.e.k] < best) { best = d + B.s * WK[B.e.k]; end = [k, part(B.e, 0, B.s)]; } if (k === b1 && d + (B.e.c[m] - B.s) * WK[B.e.k] < best) { best = d + (B.e.c[m] - B.s) * WK[B.e.k]; end = [k, part(B.e, B.e.c[m], B.s)]; } for (const [to, L, e, r] of g.get(k) || []) if (!done.has(to)) push(to, d + L * WK[e.k], [k, r ? e.p.slice().reverse() : e.p]); }
  if (!end) return same; const out = [end[1]]; let k = end[0]; while (k) { const [f, p] = V.get(k); out.push(p); k = f; } return out.reverse().flatMap((p, i) => i ? p.slice(1) : p);
}
/* υψόμετρα από το δίκτυο, όταν η γραμμή δεν έχει δικά της */
async function heights(P) {
  const K = new Set(P.filter((p, i) => i % 5 === 0 || i === P.length - 1).flatMap(p => around(p, p))); await Promise.all([...K].map(cell)); const z = P.map(p => { const s = snap(p, 45); return s ? s.p[2] : null; }), n = z.filter(q => q !== null).length; if (n < P.length * .7) return false;
  let a = z.findIndex(q => q !== null); z.fill(z[a], 0, a); for (let i = a + 1; i < z.length; i++) if (z[i] !== null) { for (let j = a + 1; j < i; j++) z[j] = z[a] + (z[i] - z[a]) * (j - a) / (i - a); a = i; } z.fill(z[a], a + 1); P.forEach((p, i) => p[2] = Math.round(z[i])); return true;
}

/* ───────── χάρτης με μονοπάτια ───────── */
const COL = ['#a5281f', '#96552f', '#8b9499', '#d79a2b'], LW = [2, 1.7, 1.5, 3], DASH = ['', '6 3', '', ''];
function chart(svg, o) {
  let line = [], pts = [], now = null, shownK = ''; svg.innerHTML = '<rect width="100%" height="100%" fill="#e9ebe0"/><g data-g="b"></g><g data-g="n"></g><g data-g="l"></g><g data-g="o"></g>'; const g = Object.fromEntries([...svg.querySelectorAll('[data-g]')].map(q => [q.dataset.g, q])); g.b.innerHTML = `<image href="img/crete_relief.webp" width="${UN}" height="${C.h * UN}" preserveAspectRatio="none"/>`;
  const poly = P => P.map(p => { const u = nxy(p); return f6(u[0]) + ',' + f6(u[1]); }).join(' ');
  const m = pan(svg, C.h, { max: 700, height: w => Math.round(Math.max(300, Math.min(w * .8, innerHeight * .6))), home: (w, m) => { if (line.length < 2) return { k: w < 700 ? Math.min(w * 2.1, m.H / C.h) : w, x: w < 700 ? .24 : .5, y: C.h / 2 }; const u = line.map(nxy), x = u.map(q => q[0]), y = u.map(q => q[1]), a = Math.min(...x), b = Math.max(...x), c = Math.min(...y), d = Math.max(...y); return { k: Math.min(w * .84 / Math.max(b - a, 2e-3), m.H * .8 / Math.max(d - c, 2e-3)), x: (a + b) / 2, y: (c + d) / 2 }; }, tap: (p, e) => o.tap && o.tap(lonlat(p), C.w / m.v.k), draw: m => {
    const z = C.w / m.v.k, tf = `translate(${m.W / 2 - m.v.x * m.v.k} ${m.H / 2 - m.v.y * m.v.k}) scale(${m.v.k / UN})`, near = z < 26; for (const k of 'bnl') g[k].setAttribute('transform', tf); g.b.style.display = z < 9 ? 'none' : ''; g.b.style.opacity = z < 30 ? .45 : 1; g.n.style.display = near ? '' : 'none';
    if (near) { const a = lonlat([m.v.x - m.W / 2 / m.v.k, m.v.y - m.H / 2 / m.v.k]), b = lonlat([m.v.x + m.W / 2 / m.v.k, m.v.y + m.H / 2 / m.v.k]), K = around(a, b, 0); K.forEach(k => { const q = NW.get(k); if (!q || !q.done || q.bad && Date.now() - q.bad > 8000) cell(k).then(() => m.v && m.draw()); }); const L = K.filter(k => NW.get(k)?.ok), s = L.join(); if (s !== shownK) { shownK = s; g.n.innerHTML = [3, 2, 1, 0].flatMap(i => L.map(k => NW.get(k).d[i]).filter(Boolean).map(d => `<path d="${d}" fill="none" stroke="${COL[i]}" stroke-width="${LW[i]}" stroke-dasharray="${DASH[i]}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`)).join(''); } }
    const used = [[0, m.H - 42, 120, m.H], [m.W - 112, 0, m.W, 62]], lab = PL.filter(q => q[0] <= (z > 220 ? 0 : z > 60 ? 0 : z > 26 ? 1 : z > 12 ? 3 : 5) && q[1]).map(q => { const x = m.X(q[4]), y = m.Y(q[4]); if (x < 0 || y < 0 || x > m.W || y > m.H) return ''; const w = q[1].length * 7.2, b = [x - w / 2 - 3, y - 20, x + w / 2 + 3, y + 5]; if (b[0] < 0 || b[2] > m.W || b[1] < 0 || used.some(u => u[0] < b[2] && u[2] > b[0] && u[1] < b[3] && u[3] > b[1])) return ''; used.push(b); return `<text class="lab${q[0] > 1 ? ' sm' : ''}" x="${x - w / 2}" y="${y - 6}">${esc(q[1])}</text><circle cx="${x}" cy="${y}" r="2.6" fill="${q[0] === 5 ? '#1b7fc4' : q[0] === 3 ? '#7a4a2c' : '#17242b'}"/>`; }).join('');
    g.o.innerHTML = lab + pts.map(p => { const u = nxy(p); return `<circle cx="${m.X(u)}" cy="${m.Y(u)}" r="5.5" fill="#fff" stroke="#17242b" stroke-width="2.5"/>`; }).join('') + (line.length > 1 ? [[line[line.length - 1], '#17242b'], [line[0], '#2f7d46']].map(([p, c]) => { const u = nxy(p); return `<circle cx="${m.X(u)}" cy="${m.Y(u)}" r="7.5" fill="${c}" stroke="#fff" stroke-width="3"/>`; }).join('') : '') + (now ? (u => `<circle cx="${m.X(u)}" cy="${m.Y(u)}" r="8" fill="#1b7fc4" stroke="#fff" stroke-width="3"/>`)(nxy(now)) : '') + scale(m, C.w / 1000);
  } });
  names().then(() => m.v && m.draw());
  m.line = (P, W, fit) => { line = P; pts = W || []; g.l.innerHTML = P.length > 1 ? ['#fff,8', '#d8281e,4.5'].map(s => `<polyline points="${poly(P)}" fill="none" stroke="${s.split(',')[0]}" stroke-width="${s.split(',')[1]}" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`).join('') : ''; if (fit) m.v = null; m.v && !fit ? m.draw() : m.size(); };
  m.now = (p, c) => { now = p; if (c && m.v) { [m.v.x, m.v.y] = nxy(p); if (C.w / m.v.k > 12) m.v.k = C.w / 6; } m.draw(); };
  return m;
}

/* ───────── φόρμα νέας διαδρομής ───────── */
let NM = null, W = 'map', legs = [], raw = null, hasE = 1, gpsLine = 0, editing = null, touched = {}, chain = Promise.resolve(), rec = null, wid = null, lockS = null; const sel = { need: new Set(), ss: new Set(), ft: new Set() };
const chipset = (id, K, S, f) => { $(id).innerHTML = Object.entries(K).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="${S.has(k)}">${v}</button>`).join(''); $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k, on = !S.has(k); on ? S.add(k) : S.delete(k); b.setAttribute('aria-pressed', on); f && f(k); }; };
const drawn = () => legs.flatMap((l, i) => i ? l.pts.slice(1) : l.pts), cur = () => raw || drawn();
function cut(P, m) { const q = stats(P, 0), L = q.km * 1000; if (L < 5 * m) return P; const R = P.filter((p, i) => q.d[i] >= m && q.d[i] <= L - m); return R.length > 1 ? R : P; }
/* τι προτείνουμε να πάρει κανείς, από ώρες, ύψος και κλίση */
const kit = s => ['nero', 'kapelo', 'papoutsia', ...(s.hr > 3 ? ['fagito', 'xartis'] : []), ...(s.up > 700 || s.dn > 700 ? ['mpaton'] : []), ...(s.hi > 1400 ? ['zaketa'] : []), ...(s.hr > 5.5 ? ['fakos'] : []), ...(s.sea ? ['magio'] : []), ...(s.loop ? [] : ['metafora'])];
const HRS = [...Array.from({ length: 16 }, (_, i) => (i + 1) / 4), ...Array.from({ length: 16 }, (_, i) => 4.5 + i / 2), 13, 14, 16, 18, 20, 24, 30, 36, 48], setHr = h => { $('nhr').value = String(HRS.reduce((a, b) => Math.abs(b - h) < Math.abs(a - h) ? b : a)); };
$('nhr').innerHTML = HRS.map(h => `<option value="${h}">${dur(h)}</option>`).join('');
function told() {
  const P = cur(), ok = P.length > 1; $('nu').disabled = legs.length < 1 || W !== 'map'; $('nc').disabled = !P.length; $('ncl').hidden = !gpsLine || !ok;
  if (!ok) { $('ns').textContent = W === 'map' && legs.length ? 'Ωραία, αυτή είναι η αρχή. Πάτα το επόμενο σημείο.' : ''; return; }
  const s = stats(P, hasE); $('ns').textContent = nb(`${n1(s.km)} km${hasE ? `, ανηφόρα ${th(s.up)} m, κατηφόρα ${th(s.dn)} m, ψηλότερο σημείο ${th(s.hi)} m` : ', χωρίς υψόμετρα'}. Περίπου ${dur(s.hr)}.${s.loop ? ' Γυρνάει εκεί που ξεκίνησε.' : ''}`);
  if (!touched.hr) setHr(s.hr); if (!touched.df) $('ndf').value = String(s.df); if (!touched.need) { sel.need.clear(); kit(s).forEach(k => sel.need.add(k)); chipset('nne', NEED, sel.need, () => touched.need = 1); }
}
function redraw(fit) { NM && NM.line(cur(), W === 'map' ? legs.map(l => l.pts[l.pts.length - 1]) : [], fit); told(); }
async function tap(c, mpp) {
  if (W !== 'map' || !inCrete(c)) return; if (mpp > 40) { NM.zoom(4, nxy(c)); $('ns').textContent = 'Μεγέθυνε κι άλλο, ώσπου να δεις τα μονοπάτια, και μετά πάτα την αρχή.'; return; }
  const follow = $('nsn').checked, last = legs.length ? legs[legs.length - 1] : null, a = last ? last.pts[last.pts.length - 1] : c; if (last && D2(a, c) > 15000) { $('ns').textContent = 'Αυτό είναι πολύ μακριά από το προηγούμενο σημείο. Βάλε και ένα ενδιάμεσο.'; return; }
  $('ns').textContent = 'Ψάχνω το μονοπάτι…'; await Promise.all(around(a, c).map(cell)); const s = follow ? snap(c, Math.min(400, Math.max(15, 26 * mpp))) : null, from = last && follow ? last.s || snap(a, 30) : null, near = s || snap(c, 1500), p = s ? s.p : [c[0], c[1], near ? near.p[2] : a[2] || 0];
  if (last && D2(a, p) < 3) { redraw(); $('ns').textContent += ' Αυτό το σημείο υπάρχει ήδη.'; return; }
  if (!last) legs = [{ pts: [p], s }]; else { const g = s && from ? route(from, s) : null; legs.push({ pts: g && g.length > 1 ? g : [a, p], s }); }
  if (!last) { hasE = 1; gpsLine = 0; } raw = null; redraw(); if (last && follow && legs[legs.length - 1].pts.length === 2 && (!s || !from)) $('ns').textContent += ' Το τελευταίο κομμάτι μπήκε ίσιο, γιατί δεν υπάρχει μονοπάτι στον χάρτη εκεί.';
}
const HELP = { map: 'Μεγέθυνε ώσπου να φανούν τα μονοπάτια, πάτα την αρχή και μετά ένα ένα τα σημεία. Η γραμμή ακολουθεί μόνη της το μονοπάτι.', gpx: 'Διάλεξε το αρχείο από το ρολόι ή από άλλη εφαρμογή. Κρατάμε μόνο τη γραμμή και το υψόμετρο, όχι ημερομηνίες και ώρες.', gps: 'Πάτα «Ξεκίνα» στην αρχή του μονοπατιού. Κράτα την οθόνη αναμμένη, γιατί όταν κλειδώνει το κινητό η καταγραφή σταματά.' };
function way(w) {
  if (wid !== null && w !== 'gps') pause(); W = w; if (w === 'map' && raw) { legs = [{ pts: raw.map(p => [p[0], p[1], p[2] || 0]), s: null, base: 1 }]; raw = null; } [...$('nw').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.w === w)); $('nwt').textContent = HELP[w]; $('nmap').hidden = w !== 'map'; $('ngpx').hidden = w !== 'gpx'; $('ngps').hidden = w !== 'gps';
  if (w === 'gps') { rec ??= (store('monopatia-rec') || []).filter(p => Array.isArray(p) && inCrete(p)); if (rec.length > 1) { raw = rec; hasE = 0; gpsLine = 1; $('nrs').textContent = `Υπάρχει καταγραφή ${n1(stats(rec, 0).km)} km που δεν έχει τελειώσει.`; } recb(); } redraw(true);
}
async function readGpx(f) {
  const say = t => { $('ns').textContent = t; }; if (!f) return; if (f.size > 2e7) return say('Το αρχείο είναι πολύ μεγάλο.'); say('Διαβάζω το αρχείο…');
  const X = new DOMParser().parseFromString(await f.text(), 'application/xml'), all = n => [...X.getElementsByTagNameNS('*', n)], pt = e => { const z = e.getElementsByTagNameNS('*', 'ele')[0], h = z ? parseFloat(z.textContent) : NaN; return [parseFloat(e.getAttribute('lon')), parseFloat(e.getAttribute('lat')), Number.isFinite(h) ? h : null]; };
  let S = [...all('trkseg'), ...(all('trkseg').length ? [] : all('rte'))].map(s => [...s.getElementsByTagNameNS('*', 'trkpt'), ...s.getElementsByTagNameNS('*', 'rtept')].map(pt).filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1]))).filter(s => s.length); if (!S.length) return say('Δεν βρήκα γραμμή μέσα σε αυτό το αρχείο. Χρειάζεται αρχείο GPX με διαδρομή, όχι μόνο σημεία.');
  let P = S[0], gap = 0; for (const s of S.slice(1)) if (D2(P[P.length - 1], s[0]) < 1000) P = P.concat(s); else { gap++; if (s.length > P.length) P = s; } if (!P.every(inCrete)) return say('Η γραμμή βγαίνει έξω από την Κρήτη. Η εφαρμογή καλύπτει μόνο το νησί.');
  const zz = P.map(p => p[2]).filter(z => z !== null); let e = zz.length > P.length * .95 && zz.some(z => Math.abs(z - zz[0]) > 1); if (e) { let l = P.find(p => p[2] !== null)[2]; const z = P.map(p => l = p[2] ?? l); P.forEach((p, i) => { let s = 0, n = 0; for (let j = Math.max(0, i - 2); j <= Math.min(P.length - 1, i + 2); j++) { s += z[j]; n++; } p[2] = s / n; }); }
  P = slim(P, 1500); if (P.length < 2 || stats(P, 0).km < .1) return say('Η γραμμή είναι πολύ μικρή.'); if (!e) { P.forEach(p => p[2] = 0); e = await heights(P); } raw = P; hasE = e ? 1 : 0; gpsLine = 1; const tn = ['trk', 'rte', 'metadata'].flatMap(k => all(k)).map(e => [...e.children].find(q => q.localName === 'name')).find(Boolean), n = str(tn?.textContent || '', 80).replace(/\n/g, ' '); if (n && !$('nn').value) $('nn').value = n; redraw(true); if (gap) $('ns').textContent += ' Το αρχείο είχε κενά, κρατήσαμε το μεγαλύτερο κομμάτι.';
}
const recb = () => { const on = wid !== null; $('nr1').textContent = on ? 'Παύση' : rec && rec.length ? 'Συνέχισε' : 'Ξεκίνα'; $('nr1').setAttribute('aria-pressed', on); $('nr2').hidden = !(rec && rec.length > 1); };
function pause() { navigator.geolocation.clearWatch(wid); wid = null; lockS?.release?.().catch(() => {}); lockS = null; store('monopatia-rec', rec); recb(); }
function record() {
  if (wid !== null) return pause(); rec ??= []; $('nrs').textContent = 'Ψάχνω σήμα…'; navigator.wakeLock?.request('screen').then(l => { if (wid === null) l.release(); else lockS = l; }).catch(() => {});
  wid = navigator.geolocation.watchPosition(p => { const c = p.coords, q = [c.longitude, c.latitude, c.altitude === null ? null : Math.round(c.altitude)], l = rec[rec.length - 1]; if (!inCrete(q)) { $('nrs').textContent = 'Είσαι έξω από την Κρήτη. Η εφαρμογή καλύπτει μόνο το νησί.'; return; } $('nrs').textContent = `Σήμα ±${Math.round(c.accuracy)} m, ${rec.length} σημεία.`; NM.now(q, !l); if (c.accuracy > 35 || l && D2(q, l) < Math.max(6, c.accuracy / 3)) return; rec.push(q); if (rec.length % 5 === 0) store('monopatia-rec', rec); raw = rec; hasE = 0; gpsLine = 1; if (rec.length > 1) { redraw(); recb(); } }, e => { if (e.code !== 1) { $('nrs').textContent = `Χάθηκε το σήμα, περιμένω. Έχουν γραφτεί ${rec.length} σημεία.`; return; } $('nrs').textContent = 'Δεν έχεις δώσει άδεια για την τοποθεσία.'; pause(); }, { enableHighAccuracy: true, maximumAge: 2000 }); recb();
}
async function finish() { if (wid !== null) pause(); $('nrs').textContent = 'Υπολογίζω υψόμετρα…'; const P = slim(rec, 1500).map(p => [...p]), z = P.map(p => p[2]); let e = await heights(P); if (!e && z.every(q => q !== null)) { P.forEach((p, i) => { const a = z.slice(Math.max(0, i - 2), i + 3); p[2] = Math.round(a.reduce((x, y) => x + y) / a.length); }); e = true; } if (!e) P.forEach(p => p[2] = 0); raw = P; hasE = e ? 1 : 0; $('nrs').textContent = 'Έτοιμη. Συμπλήρωσε τα υπόλοιπα και αποθήκευσε.'; redraw(true); }
const TXT = ['nn', 'nt', 'nnt', 'nac', 'nby'];
function keep() {
  if (editing || $('nf').dataset.done) return; const P = raw && W !== 'gps' ? raw : drawn(), t = Object.fromEntries(TXT.map(i => [i, $(i).value])); if (P.length < 2 && !['nn', 'nt', 'nnt', 'nac'].some(i => t[i].trim())) return store('monopatia-draft', null);
  store('monopatia-draft', { ln: P.length > 1 ? enc(slim(P, 1500).map(p => [p[0], p[1], p[2] || 0])) : '', e: hasE, g: gpsLine, t, hr: $('nhr').value, df: $('ndf').value, touched, need: [...sel.need], ss: [...sel.ss], ft: [...sel.ft] });
}
addEventListener('visibilitychange', () => { if (document.hidden && !$('v4').hidden) keep(); }); addEventListener('pagehide', () => { if (!$('v4').hidden) keep(); });
function draft() {
  const q = store('monopatia-draft'); if (!q || typeof q !== 'object') return false; try { const P = q.ln ? dec(q.ln) : []; if (P.length > 1 && P.every(inCrete)) { legs = [{ pts: P, s: null, base: 1 }]; hasE = q.e ? 1 : 0; gpsLine = q.g ? 1 : 0; } TXT.forEach(i => { $(i).value = str(q.t?.[i], +$(i).maxLength || 800); }); touched = q.touched && typeof q.touched === 'object' ? q.touched : {}; const ok = (a, K) => new Set((Array.isArray(a) ? a : []).filter(k => k in K)); sel.need = ok(q.need, NEED); sel.ss = ok(q.ss, SEAS); sel.ft = ok(q.ft, FEAT); if (touched.hr) $('nhr').value = q.hr; if (touched.df) $('ndf').value = q.df; return true; } catch { return false; }
}
function form(id) {
  const o = id && DB.t.find(q => q.id === id); editing = o || null; touched = {}; if (o) { const q = stats(dec(o.ln), o.e); touched = { hr: Math.abs(o.hr - q.hr) > .26, df: o.df !== q.df, need: 1 }; } legs = []; raw = null; gpsLine = 0; hasE = o ? o.e : 1; sel.need = new Set(o?.need); sel.ss = new Set(o?.ss); sel.ft = new Set(o?.ft); $('nf').reset(); $('ner').hidden = true; $('nms').textContent = '';
  $('nh').textContent = o ? 'Άλλαξε τη διαδρομή' : 'Πρόσθεσε διαδρομή'; $('nwh').textContent = WHERE; if (o) { $('nn').value = o.n; $('nt').value = o.t; $('nnt').value = o.nt; $('nac').value = o.ac; setHr(o.hr); $('ndf').value = String(o.df); legs = [{ pts: dec(o.ln), s: null, base: 1 }]; } $('nby').value = o ? o.by : me(); delete $('nf').dataset.done; const again = !o && draft(); $('ndr').hidden = !again;
  chipset('nne', NEED, sel.need, () => touched.need = 1); chipset('nss', SEAS, sel.ss); chipset('nft', FEAT, sel.ft); $('nw').querySelector('[data-w=gps]').hidden = !GEO; $('nfi').hidden = !GEO; NM ??= chart($('nm'), { tap: (c, m) => { chain = chain.then(() => tap(c, m)).catch(() => {}); } }); NM.v = null; way(!o && !legs.length && (store('monopatia-rec') || []).length > 1 ? 'gps' : 'map');
}
$('ndx').onclick = () => { store('monopatia-draft', null); form(); $('nn').focus({ preventScroll: true }); };
$('nw').onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.w !== W) way(b.dataset.w); };
$('nu').onclick = () => { if (legs.length === 1 && legs[0].base) { $('ns').textContent = 'Για καινούρια γραμμή πάτα «Από την αρχή».'; return; } legs.pop(); redraw(); };
$('nc').onclick = () => { legs = []; raw = null; gpsLine = 0; hasE = 1; if (W === 'gps') { if (wid !== null) pause(); rec = []; store('monopatia-rec', []); $('nrs').textContent = ''; recb(); } $('ngf').value = ''; redraw(); };
$('ngf').onchange = e => readGpx(e.target.files[0]).catch(() => { $('ns').textContent = 'Δεν μπόρεσα να διαβάσω το αρχείο.'; }); $('nr1').onclick = record; $('nr2').onclick = () => finish().catch(() => { $('nrs').textContent = 'Κάτι πήγε στραβά, δοκίμασε ξανά.'; }); $('nfi').onclick = () => once($('nfi'), c => { if (inCrete(c)) NM.now(c, 1); else $('ns').textContent = 'Είσαι έξω από την Κρήτη.'; });
zbtn('ni', 'no', () => NM, () => { const P = cur(); return P.length ? nxy(P[P.length - 1]) : [NM.v.x, NM.v.y]; }); $('nhr').onchange = () => touched.hr = 1; $('ndf').onchange = () => touched.df = 1;
$('nf').onsubmit = e => {
  e.preventDefault(); if (wid !== null) pause(); let P = cur(); if (gpsLine && $('ncu').checked) P = cut(P, 200); P = P.length > 1 ? slim(P, 1500) : P;
  const v = { n: str($('nn').value, 80), t: str($('nt').value, 800), nt: str($('nnt').value, 200), ac: str($('nac').value, 300), by: str($('nby').value, 40) }, bad = P.length < 2 || stats(P, 0).km < .1 ? ['nm', 'Λείπει η γραμμή. Βάλε τουλάχιστον 100 m στον χάρτη ή διάλεξε αρχείο.'] : !v.n ? ['nn', 'Δώσε ένα όνομα στη διαδρομή.'] : v.t.length < 20 ? ['nt', 'Γράψε μια σύντομη περιγραφή, έστω μία πρόταση.'] : Object.values(v).some(coord) ? ['nt', 'Βγάλε από το κείμενο τις συντεταγμένες και τους συνδέσμους χάρτη. Τα αρχαία, τα απολιθώματα και τα σπάνια φυτά τα αναφέρουμε μόνο γενικά.'] : null;
  const er = $('ner'); if (bad) { er.hidden = false; er.textContent = bad[1]; er.scrollIntoView({ block: 'center' }); if (bad[0] !== 'nm') $(bad[0]).focus({ preventScroll: true }); return; } er.hidden = true;
  const o = cleanT({ id: editing ? editing.id : uid(), ...v, ln: enc(P), e: hasE, need: [...sel.need], ss: [...sel.ss], ft: [...sel.ft], df: +$('ndf').value, hr: +$('nhr').value, at: Date.now() }); if (!o) { er.hidden = false; er.textContent = 'Η γραμμή δεν μπορεί να αποθηκευτεί. Έλεγξε ότι είναι μέσα στην Κρήτη και έως 200 km.'; return; }
  const i = DB.t.findIndex(q => q.id === o.id), old = DB.t[i]; i < 0 ? DB.t.unshift(o) : DB.t[i] = o; if (!save()) { i < 0 ? DB.t.shift() : DB.t[i] = old; er.hidden = false; er.textContent = 'Η συσκευή δεν με άφησε να αποθηκεύσω. Μάλλον είσαι σε ιδιωτική περιήγηση ή γέμισε ο χώρος.'; return; }
  if (v.by) store('monopatia-name', v.by); $('nf').dataset.done = 1; if (!editing) store('monopatia-draft', null); if (W === 'gps') { rec = []; store('monopatia-rec', []); } house(); fresh = o.id; location.hash = 'u/' + o.id;
};

/* ───────── σελίδα διαδρομής ενός πεζοπόρου ───────── */
let UM = null, UO = null, fresh = '';
const chipsOf = (a, K) => `<ul class="tags">${a.map(k => `<li>${K[k]}</li>`).join('')}</ul>`, para = s => esc(s).replace(/\n+/g, '<br>');
function prof(P, s) { const w = 600, h = 110, d = Math.max(150, s.hi - s.lo), L = s.km * 1000, q = P.map((p, i) => `${(s.d[i] / L * w).toFixed(1)} ${(h - 6 - (p[2] - s.lo) / d * (h - 20)).toFixed(1)}`).join('L'); return `<svg class="upr" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="Υψόμετρο από ${Math.round(s.lo)} έως ${Math.round(s.hi)} m"><path d="M0 ${h}L${q}L${w} ${h}Z" fill="var(--soil)" opacity=".75"/><path d="M${q}" fill="none" stroke="var(--ink)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><p class="src">Από ${th(s.lo)} έως ${th(s.hi)} m</p>`; }
function page(o, how) {
  UO = o; const P = dec(o.ln), s = stats(P, o.e), own = DB.t.some(q => q.id === o.id), mid = P[P.length >> 1], reg = C.reg[regOf(mid)]; document.title = o.n + ', Μονοπάτια της Κρήτης'; $('uh').textContent = o.n; $('ub').hidden = false;
  $('up').textContent = `${how === 'link' ? 'Σου την έστειλαν με σύνδεσμο.' : how === 'pub' ? 'Την πρόσθεσε πεζοπόρος.' : 'Δική σου διαδρομή.'}${o.by ? ' Από: ' + o.by + '.' : ''} Δεν την έχουμε ελέγξει εμείς.`;
  $('ufa').innerHTML = [[n1(s.km) + '\u00a0km', 'απόσταση'], [hm(o.hr), 'ώρες περπάτημα'], o.e ? [th(s.up) + '\u00a0m', `ανηφόρα, και ${th(s.dn)}\u00a0m κατηφόρα`] : ['–', 'ανηφόρα, δεν είναι γνωστή'], [dif({ df: o.df }), 'δυσκολία']].map(q => `<div><b>${q[0]}</b><span>${q[1]}</span></div>`).join('');
  $('udo').innerHTML = `${how === 'link' ? `<button data-a="keep">${own ? 'Αντικατάστησε τη δική σου' : 'Κράτησέ τη στη συσκευή'}</button>` : ''}<button data-a="send">Στείλε τη σε φίλο</button><button data-a="gpx">Κατέβασε GPX</button>${how === 'own' ? `${SRV ? '<button data-a="post">Στείλε τη για δημοσίευση</button>' : ''}<button data-a="edit">Άλλαξέ τη</button><button data-a="del">Σβήσε τη</button>` : ''}`; $('um').textContent = fresh === o.id ? 'Αποθηκεύτηκε. ' + WHERE : how === 'own' ? WHERE : ''; fresh = '';
  $('ut').innerHTML = `<h2>Με λίγα λόγια</h2><p style="margin-top:12px">${para(o.t) || 'Δεν έχει περιγραφή.'}</p>${o.ft.length ? chipsOf(o.ft, FEAT) : ''}${o.ss.length ? `<p><b>Καλύτερη εποχή:</b> ${o.ss.map(k => SEAS[k].toLowerCase()).join(', ')}.</p>` : ''}${o.ac ? `<h3>Πώς φτάνεις</h3><p style="margin-top:8px">${para(o.ac)}</p>` : ''}`;
  $('uk').innerHTML = `<h2>Τι χρειάζεται</h2>${o.need.length ? chipsOf(o.need, NEED) : '<p style="margin-top:12px">Δεν έγραψε κάτι.</p>'}${o.nt ? `<p>${para(o.nt)}</p>` : ''}<p class="src">${s.loop ? 'Γυρνάει εκεί που ξεκινάς.' : 'Τελειώνει αλλού από εκεί που ξεκινάς.'} Σε ανάγκη καλείς το 112.</p>${o.e ? prof(P, s) : ''}`;
  /* ό,τι ξέρει ήδη η εφαρμογή για το έδαφος και τη ζωή γύρω από τη γραμμή */
  const N = 60, L = s.km * 1000, rk = {}; let i = 1, n = 0; const cl = new Map(); for (let j = 0; j <= N; j++) { const x = L * j / N; while (i < P.length - 1 && s.d[i] < x) i++; const t = (x - s.d[i - 1]) / ((s.d[i] - s.d[i - 1]) || 1), c = [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t], k = rockAt(c); if (k) { rk[k[0]] = (rk[k[0]] || 0) + 1; n++; } const z = CE.cells[Math.floor(c[0] * 10) + '_' + Math.floor(c[1] * 10)]; if (z) cl.set(z, 1); }
  const T = Object.entries(rk).sort((a, b) => b[1] - a[1]), ix = new Map(); for (const z of cl.keys()) for (let a = 0; a < z.sp.length; a += 2) ix.set(z.sp[a], 1); const cd = cards(ix, 3), en = [...ix.keys()].filter(a => SP[a][3]).length;
  $('ug').innerHTML = `<div class="in"><h2>Τι πατάς και τι ζει γύρω</h2><p style="margin-top:12px">Αυτά τα βρήκε η εφαρμογή από τη γραμμή, με τα ίδια δεδομένα που έχουν και οι άλλες διαδρομές.</p><div class="two" style="margin-top:18px"><div>${T.length ? T.map(([k, v]) => bar(k.split(':')[0], v / T[0][1] * 100, Math.round(v / n * 100) + ' %', RGB[k])).join('') + `<div style="margin-top:14px">${rockRow(0, C.rock[T[0][0]])}</div>` : '<p>Ο γεωλογικός χάρτης δεν δίνει πέτρωμα εδώ.</p>'}</div><div><h3>${reg.t}</h3>${rockRow(0, reg)}<p class="src">${links(reg.s)}</p></div></div>${ix.size ? `<h3 style="margin-top:22px">${ix.size} είδη στη γύρω περιοχή${en ? `, ${en} μόνο στην Κρήτη` : ''}</h3><div class="six">${cd}</div>` : ''}</div>`;
  const nx = R.map(r => [D2(r.a, P[0]) / 1000, r]).sort((a, b) => a[0] - b[0]).slice(0, 3); $('unx').innerHTML = nx.map(([d, r]) => window.MK.row(r, `ξεκινά ${n1(d)} km από εδώ`)).join('');
  opinions($('urv'), o.id); UM ??= chart($('umap'), {}); UM.v = null; UM.line(P, [], true);
}
zbtn('ui', 'uo', () => UM, () => nxy(dec(UO.ln)[0]));
$('udo').onclick = async e => {
  const b = e.target.closest('button'), o = UO, m = $('um'); if (!b) return; const a = b.dataset.a;
  if (a === 'send') return send(o, m); if (a === 'gpx') return file(o.n + '.gpx', toGpx(o), 'application/gpx+xml'); if (a === 'edit') { location.hash = 'nea/' + o.id; return; }
  if (a === 'keep') { const i = DB.t.findIndex(q => q.id === o.id), old = DB.t[i]; i < 0 ? DB.t.unshift(o) : DB.t[i] = o; if (save()) { house(); fresh = o.id; location.hash = 'u/' + o.id; } else { i < 0 ? DB.t.shift() : DB.t[i] = old; m.textContent = 'Η συσκευή δεν με άφησε να αποθηκεύσω.'; } return; }
  if (a === 'post') { b.disabled = true; m.textContent = await post('trails', o).catch(() => 'Δεν στάλθηκε. Δοκίμασε όταν έχεις σήμα.'); b.disabled = false; return; }
  if (a === 'del') { if (b.dataset.y) { DB.t = DB.t.filter(q => q.id !== o.id); save(); house(); location.hash = 'mou'; } else { b.dataset.y = 1; b.textContent = 'Σίγουρα; Πάτα ξανά'; setTimeout(() => { delete b.dataset.y; b.textContent = 'Σβήσε τη'; }, 4000); } }
};
async function openU(h) {
  $('ub').hidden = true; $('uh').textContent = 'Διαδρομή πεζοπόρου'; $('up').textContent = 'Φορτώνω…'; const id = h.slice(2); if (h.startsWith('k/')) { let o = null; try { o = await unpack(id); } catch { /* χαλασμένος σύνδεσμος */ } if (location.hash.slice(1) !== h) return; if (o) return page(o, 'link'); $('up').textContent = 'Ο σύνδεσμος είναι χαλασμένος ή κομμένος. Ζήτησε να σου τον ξαναστείλουν.'; return; }
  const o = DB.t.find(q => q.id === id); if (o) return page(o, 'own'); let p = PUB.find(q => q.id === id); if (!p && SRV) { try { PUB = await ask('trails'); p = PUB.find(q => q.id === id); } catch { /* χωρίς σήμα */ } if (location.hash.slice(1) !== h) return; } if (p) return page(p, 'pub'); $('up').textContent = 'Αυτή η διαδρομή δεν υπάρχει σε αυτή τη συσκευή.';
}

/* ───────── αξιολογήσεις, σε κάθε διαδρομή ───────── */
const stars = n => `<span class="sts" role="img" aria-label="${n1(n, n % 1 ? 1 : 0)} στα 5"><i style="width:${n * 20}%"></i></span>`, mon = d => d ? new Date(d + '-15').toLocaleDateString('el', { month: 'long', year: 'numeric' }) : '';
function opinions(el, id) {
  const draw = open => {
    const mineR = DB.r.find(q => q.t === id), all = [...(mineR ? [mineR] : []), ...(RVC.get(id) || []).filter(q => q.id !== mineR?.id)], av = all.reduce((a, q) => a + q.s, 0) / (all.length || 1), cnt = {}; all.forEach(q => q.need.forEach(k => cnt[k] = (cnt[k] || 0) + 1)); const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 6).map(q => q[0]), bad = all.filter(q => q.cd === 2).sort((a, b) => b.at - a.at)[0];
    el.innerHTML = `<h2>Τι λένε όσοι πήγαν</h2>${all.length ? `<p class="avg">${stars(av)} <b>${n1(av)}</b> από ${all.length === 1 ? 'μία αξιολόγηση' : all.length + ' αξιολογήσεις'}${!SRV ? ', τη δική σου' : ''}</p>${bad ? `<p class="warn">Κάποιος τη βρήκε χαλασμένη ή κλειστή${bad.d ? ', ' + mon(bad.d) : ''}.</p>` : ''}${top.length ? `<p>${mineR && all.length === 1 ? 'Σου' : 'Τους'} χρειάστηκαν: ${top.map(k => NEED[k].toLowerCase()).join(', ')}.</p>` : ''}` : `<p style="margin-top:12px">Δεν υπάρχει ακόμη αξιολόγηση${SRV ? '' : ' σε αυτή τη συσκευή'}. Αν την έχεις περπατήσει, γράψε την πρώτη.</p>`}
    <div class="rvl">${all.map(q => `<article><div>${stars(q.s)} <b>${q === mineR ? 'Εσύ' : esc(q.by) || 'Πεζοπόρος'}</b>${q.d ? ` <small>${mon(q.d)}</small>` : ''}</div>${q.c ? `<p>${para(q.c)}</p>` : ''}${q.cd !== null ? `<p class="src">Κατάσταση: ${COND[q.cd].toLowerCase()}.</p>` : ''}${q === mineR ? `<div class="act"><button data-a="ed">Άλλαξέ τη</button><button data-a="rm">Σβήσε τη</button>${SRV ? '<button data-a="po">Στείλε τη για δημοσίευση</button>' : ''}</div>` : ''}</article>`).join('')}</div>
    ${open || !mineR ? `<details class="rvf"${open ? ' open' : ''}><summary>${mineR ? 'Άλλαξε την αξιολόγησή σου' : 'Γράψε αξιολόγηση'}</summary><form class="frm" novalidate><fieldset class="star"><legend>Πόσο σου άρεσε;</legend>${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="s" value="${n}"${mineR?.s === n ? ' checked' : ''} aria-label="${n} στα 5"><span aria-hidden="true">★</span></label>`).join('')}</fieldset><label>Λίγα λόγια<textarea name="c" rows="3" maxlength="600" placeholder="Τι σου άρεσε, τι να προσέξει κάποιος">${esc(mineR?.c || '')}</textarea></label><div class="two"><label>Πότε πήγες<input type="month" name="d" min="2000-01" max="${new Date().toISOString().slice(0, 7)}" value="${mineR?.d || ''}" placeholder="2026-05"></label><label>Κατάσταση μονοπατιού<select name="cd"><option value="">Δεν ξέρω</option>${COND.map((c, i) => `<option value="${i}"${mineR?.cd === i ? ' selected' : ''}>${c}</option>`).join('')}</select></label></div><div class="lb">Τι σου χρειάστηκε</div><div class="chips" role="group" aria-label="Τι σου χρειάστηκε">${Object.entries(NEED).map(([k, v]) => `<button type="button" data-n="${k}" aria-pressed="${!!mineR?.need.includes(k)}">${v}</button>`).join('')}</div><label>Όνομα ή ψευδώνυμο, αν θέλεις<input name="by" maxlength="40" value="${esc(mineR ? mineR.by : me())}"></label><p class="err" role="alert" hidden></p><button class="btn main">Αποθήκευσε</button><p class="src">${WHERE}</p></form></details>` : ''}<p class="src" role="status" data-m></p>`;
    const f = el.querySelector('form'), er = el.querySelector('.err'), msg = t => { el.querySelector('[data-m]').textContent = t; };
    el.onclick = async e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.n) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); if (b.dataset.a === 'ed') { draw(true); el.querySelector('form input').focus(); } if (b.dataset.a === 'rm') { if (b.dataset.y) { DB.r = DB.r.filter(q => q.t !== id); save(); draw(); } else { b.dataset.y = 1; b.textContent = 'Σίγουρα; Πάτα ξανά'; setTimeout(() => { delete b.dataset.y; b.textContent = 'Σβήσε τη'; }, 4000); } } if (b.dataset.a === 'po') { b.disabled = true; msg(await post('reviews', mineR).catch(() => 'Δεν στάλθηκε. Δοκίμασε όταν έχεις σήμα.')); b.disabled = false; } };
    if (f) f.onsubmit = e => { e.preventDefault(); const v = new FormData(f), s = +v.get('s'), c = str(v.get('c'), 600), no = !s ? 'Διάλεξε από 1 ως 5 αστέρια.' : coord(c) ? 'Βγάλε από το κείμενο τις συντεταγμένες και τους συνδέσμους χάρτη. Τα αρχαία και τα σπάνια φυτά τα αναφέρουμε μόνο γενικά.' : ''; er.hidden = !no; er.textContent = no; if (no) return; const o = cleanR({ id: mineR ? mineR.id : uid(), t: id, s, c, need: [...f.querySelectorAll('[data-n][aria-pressed=true]')].map(b => b.dataset.n), cd: v.get('cd') === '' ? null : +v.get('cd'), d: v.get('d'), by: str(v.get('by'), 40), at: Date.now() }), old = DB.r; DB.r = [o, ...DB.r.filter(q => q.t !== id)]; if (!save()) { DB.r = old; er.hidden = false; er.textContent = 'Η συσκευή δεν με άφησε να αποθηκεύσω.'; return; } if (o.by) store('monopatia-name', o.by); draw(); msg('Αποθηκεύτηκε.'); };
  };
  draw(); if (SRV && !RVC.has(id)) ask('reviews', id).then(a => { RVC.set(id, a); if (el.dataset.t === id && !el.querySelector('details[open]')) draw(); }).catch(() => {}); el.dataset.t = id;
}

/* ───────── αρχική: δικές σου και των άλλων ───────── */
const urow = o => { const P = dec(o.ln), s = stats(P, o.e), N = 24, e = Array.from({ length: N }, (_, j) => { const x = s.km * 1000 * j / (N - 1); let i = s.d.findIndex(d => d >= x); return P[i < 0 ? P.length - 1 : i][2]; }), lo = Math.min(...e), d = Math.max(150, Math.max(...e) - lo); return `<a class="row" href="#u/${o.id}"><svg class="spk" viewBox="0 0 96 32" preserveAspectRatio="none" aria-hidden="true"><path d="M0 32L${e.map((v, i) => `${(i / (N - 1) * 96).toFixed(1)} ${(30 - (v - lo) / d * 26).toFixed(1)}`).join('L')}L96 32Z" fill="#2f7d46"/></svg><span><b>${esc(o.n)}</b><small>${n1(s.km)}\u00a0km, ${dur(o.hr)}${o.by ? ', από ' + esc(o.by) : ''}</small> ${dif({ df: o.df })}</span></a>`; };
/* σελίδα «Δικά μου»: ό,τι σημείωσε και έγραψε ο πεζοπόρος σε αυτή τη συσκευή */
const { LS, seen, SPI, nm } = window.MK, RID = new Map(R.map(r => [r.i, r]));
function house() {
  const P = PUB.filter(q => !DB.t.some(t => t.id === q.id)); $('pb').hidden = !P.length; $('hp').innerHTML = `<div class="rows">${P.map(urow).join('')}</div>`;
  $('hl').innerHTML = DB.t.length ? `<div class="rows">${DB.t.map(urow).join('')}</div>` : ''; $('hw').textContent = DB.t.length ? WHERE : '';
  const E = k => Object.entries(LS).filter(q => q[1][k] && RID.has(q[0])).sort((a, b) => b[1][k] - a[1][k]).map(q => [RID.get(q[0]), q[1][k]]), W = E('w'), D = E('d'), day = t => new Date(t).toLocaleDateString('el', { day: 'numeric', month: 'long', year: 'numeric' }), rows = (L, f) => `<div class="rows">${L.map(q => window.MK.row(q[0], f ? f(q[1]) : '')).join('')}</div>`, last = RID.get(store('monopatia-last'));
  $('mw').innerHTML = W.length ? rows(W) : `<p>Άνοιξε μια διαδρομή και πάτα «Θέλω να πάω». Θα τη βρίσκεις εδώ.</p>${last ? `<p>Η τελευταία που άνοιξες:</p>${rows([[last]])}` : ''}`;
  $('md').innerHTML = D.length ? rows(D, t => 'το σημείωσες ' + day(t)) : '<p>Όταν τελειώσεις μια διαδρομή, πάτα «Την έκανα;». Εδώ θα μαζεύονται τα χιλιόμετρα.</p>';
  const sp = Object.keys(seen).filter(k => SPI.has(k)), st = Object.keys(seen).length - sp.length, S = D.reduce((a, [r]) => [a[0] + r.km, a[1] + r.up], [0, 0]);
  $('mf').innerHTML = [[D.length, D.length === 1 ? 'διαδρομή έκανες' : 'διαδρομές έκανες'], [n1(S[0]) + '\u00a0km', 'συνολικά'], [th(S[1]) + '\u00a0m', 'ανηφόρα'], [sp.length, sp.length === 1 ? 'είδος είδες' : 'είδη είδες']].map(q => `<div><b>${q[0]}</b><span>${q[1]}</span></div>`).join('');
  $('mr').innerHTML = DB.r.length ? DB.r.map(q => { const r = RID.get(q.t), u = DB.t.find(t => t.id === q.t); return `<p><a href="#${r ? 'd/' : 'u/'}${q.t}">${esc(r ? nm(r) : u ? u.n : 'Διαδρομή πεζοπόρου')}</a><br>${stars(q.s)}${q.c ? ` ${esc(q.c.length > 120 ? q.c.slice(0, 118) + '…' : q.c)}` : ''}</p>`; }).join('') : '<p>Δεν έχεις γράψει ακόμη. Η φόρμα είναι στο κάτω μέρος κάθε διαδρομής.</p>';
  $('ms').innerHTML = sp.length || st ? `<p>${[st ? `${st} ${st === 1 ? 'στάση' : 'στάσεις'}` : '', sp.length ? `${sp.length} ${sp.length === 1 ? 'είδος' : 'είδη'}` : ''].filter(Boolean).join(' και ')}.</p>${sp.length ? `<ul class="tags">${sp.sort((a, b) => seen[b] - seen[a]).slice(0, 40).map(k => `<li>${esc(SP[SPI.get(k)][2] || k)}</li>`).join('')}</ul>` : ''}` : '<p>Σε κάθε στάση και σε κάθε είδος υπάρχει κουμπί για να σημειώσεις ότι πέρασες ή ότι το είδες.</p>';
}
$('hbk').onclick = () => { file('monopatia-antigrafo.json', JSON.stringify({ ...DB, list: LS, seen }), 'application/json'); $('hm2').textContent = 'Το αντίγραφο κατέβηκε.'; };
/* σημάδια από αντίγραφο: μόνο γνωστές διαδρομές, γνωστά είδη και κλειδιά στάσεων, με αριθμό για ημερομηνία */
function marksIn(o) {
  let n = 0; const num = v => Number.isFinite(v) && v > 0 && v < 4e12, obj = v => v && typeof v === 'object' && !Array.isArray(v) ? Object.entries(v).slice(0, 20000) : [];
  for (const [k, v] of obj(o.list)) if (RID.has(k) && v && typeof v === 'object') { const q = LS[k] || {}, a = {}; for (const c of ['w', 'd']) { const t = Math.max(num(q[c]) ? q[c] : 0, num(v[c]) ? v[c] : 0); if (t) a[c] = t; } if (a.d) delete a.w; if (JSON.stringify(a) !== JSON.stringify(q) && (a.w || a.d)) { LS[k] = a; n++; } }
  for (const [k, v] of obj(o.seen)) if (!seen[k] && num(v) && (SPI.has(k) || /^s\d{1,2}$/.test(k) || /^[a-z0-9]{4,12}:h?\d{1,2}$/.test(k) && RID.has(k.split(':')[0]))) { seen[k] = v; n++; }
  if (n) { store('monopatia-list', LS); store('monopatia-seen', seen); window.MK.list(); } return n;
}
$('hbf').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { if (f.size > 2e7) throw 0; const raw = JSON.parse(await f.text()), o = cleanDB(raw); let n = 0; for (const k of ['t', 'r']) for (const q of o[k]) { const same = k === 't' ? x => x.id === q.id : x => x.t === q.t, i = DB[k].findIndex(same); if (i < 0) { DB[k].push(q); n++; } else if (q.at > DB[k][i].at) { DB[k][i] = q; n++; } } const ok = save(); n += marksIn(raw || {}); house(); $('hm2').textContent = !ok ? 'Η συσκευή δεν με άφησε να αποθηκεύσω.' : n ? (n === 1 ? 'Μπήκε μία εγγραφή.' : `Μπήκαν ${n} εγγραφές.`) : 'Δεν είχε κάτι καινούριο.'; } catch { $('hm2').textContent = 'Αυτό δεν είναι αντίγραφο της εφαρμογής.'; } e.target.value = ''; };

/* ───────── σύνδεση με την υπόλοιπη εφαρμογή ───────── */
let was = 0;
window.US = {
  view(k, h) { if (k !== 4 && wid !== null) pause(); if (was === 4 && k !== 4) keep(); if (k === 4) form(h.slice(4)); if (k === 5) openU(h); if (k === 6) house(); was = k; },
  size() { if (!$('v4').hidden && NM) NM.size(); if (!$('v5').hidden && !$('ub').hidden && UM) UM.size(); },
  /* για τις έτοιμες διαδρομές: τι να πάρεις μαζί, και οι αξιολογήσεις */
  trail(r, d) { const s = { km: r.km, up: r.up, dn: r.dn, hr: r.hr, hi: r.hi, loop: r.loop, sea: d.wp.some(w => w[2] === 'παραλία') }, l = Math.max(1, Math.ceil(r.hr * .5 * 2) / 2), k = kit(s), why = { nero: `Περίπου ${n1(l, l % 1 ? 1 : 0)} ${l === 1 ? 'λίτρο' : 'λίτρα'} νερό ο καθένας, το καλοκαίρι περισσότερο`, mpaton: `Μπατόν, για ${th(Math.max(r.up, r.dn))}\u00a0m ${r.dn > r.up ? 'κατηφόρα' : 'ανηφόρα'}`, zaketa: `Ζεστό ή αντιανεμικό ρούχο, φτάνεις στα ${th(r.hi)}\u00a0m`, fakos: 'Φακός, γιατί είναι πολλές ώρες', papoutsia: r.surf[2] >= 70 ? 'Παπούτσια για περπάτημα, είναι κυρίως δρόμος' : r.km < 3 && r.up < 150 ? 'Κλειστά παπούτσια' : 'Παπούτσια πεζοπορίας', metafora: 'Μεταφορά για την επιστροφή, αλλιώς υπολόγισε τον ίδιο δρόμο πίσω' }; if (['9634834', 'x684c310', '6590095'].includes(r.i)) k.push('lefta'); $('kt').innerHTML = k.map(q => `<li>${why[q] || NEED[q]}</li>`).join(''); opinions($('rvs'), r.i); }
};
house();
}
