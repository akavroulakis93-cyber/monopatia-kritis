/* Η μέρα της διαδρομής: πόσο φως μένει, τι καιρό θα κάνει, τι να προσέξεις σήμερα. */
{
const { $, esc, n1, th, dur, store, gorge, I } = window.MK, TZ = 'Europe/Athens', H = 36e5, DAY = 864e5;
const hm = t => new Date(t).toLocaleTimeString('el', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ }), key = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }), hour = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', hourCycle: 'h23' });

/* ανατολή και δύση, υπολογισμένες στη συσκευή χωρίς σύνδεση (ίδιοι τύποι με το suncalc) */
function sun(t, lon, lat) {
  const { sin, cos, asin, acos, PI, round } = Math, R = PI / 180, lw = -lon * R, f = lat * R, noon = Date.parse(key.format(t) + 'T10:00:00Z'), n = round(noon / DAY - .5 + 2440588 - 2451545 - .0009 - lw / (2 * PI));
  const ap = w => 2451545 + .0009 + (w + lw) / (2 * PI) + n, ds = ap(0) - 2451545, M = R * (357.5291 + .98560028 * ds), L = M + R * (1.9148 * sin(M) + .02 * sin(2 * M) + .0003 * sin(3 * M)) + R * 102.9372 + PI, dc = asin(sin(L) * sin(R * 23.4397)), tr = j => j + .0053 * sin(M) - .0069 * sin(2 * L), w = acos((sin(-.833 * R) - sin(f) * sin(dc)) / (cos(f) * cos(dc))), set = tr(ap(w)), mid = tr(ap(0)), ms = j => (j + .5 - 2440588) * DAY;
  return [ms(2 * mid - set), ms(set)];
}
/* ώρες με στάσεις: ένα τέταρτο παραπάνω από το καθαρό περπάτημα, στρογγυλά προς τα πάνω στο τέταρτο της ώρας */
const need = r => Math.ceil(r.hr * 1.25 * 4) / 4 * H, five = t => Math.floor(t / 3e5) * 3e5;
function light(r, t = Date.now()) {
  const w = need(r), [a, b] = sun(t, ...r.a), [a2, b2] = sun(t + DAY, ...r.a), one = r.loop ? '' : ' Μετράμε μόνο τη μία κατεύθυνση.', T = dur(w / H);
  if (b - a < w) return `Αυτή την εποχή δεν χωρά σε μία μέρα. Το φως κρατά ${dur((b - a) / H)}, και με στάσεις θέλεις περίπου ${T}. Κόψε τη σε δύο μέρες ή άφησέ τη για την άνοιξη.${one}`;
  if (t < b - w) return `Σήμερα ο ήλιος ανατέλλει στις ${hm(a)} και δύει στις ${hm(b)}. Με στάσεις θέλεις περίπου ${T}, οπότε ξεκίνα το αργότερο στις <b>${hm(five(b - w))}</b>.${one}`;
  return `Για σήμερα είναι αργά, ο ήλιος ${t < b ? 'δύει' : 'έδυσε'} στις ${hm(b)}. Αύριο ανατέλλει στις ${hm(a2)}. Με στάσεις θέλεις περίπου ${T}, οπότε ξεκίνα το αργότερο στις <b>${hm(five(b2 - w))}</b>.${one}`;
}

/* πρόγνωση για το ψηλότερο σημείο, μόνο όταν το ζητήσει ο πεζοπόρος */
const BF = [.3, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7], bf = v => { const i = BF.findIndex(q => v < q); return i < 0 ? 12 : i; };
let cur = null, WX = store('monopatia-wx') || {};
function digest(ts) {
  const G = {}, all = {}; for (const q of ts) {
    const t = Date.parse(q.time), k = key.format(t), h = +hour.format(t), p = q.data.next_1_hours || q.data.next_6_hours, mm = p?.details?.precipitation_amount || 0; all[k] = (all[k] || 0) + mm; if (h < 7 || h > 20) continue;
    const i = q.data.instant.details, g = G[k] ||= { k, lo: 99, hi: -99, w: 0, p: 0, n: 0, cl: 0, s: '' }; g.lo = Math.min(g.lo, i.air_temperature); g.hi = Math.max(g.hi, i.air_temperature); g.w = Math.max(g.w, i.wind_speed); g.cl += i.cloud_area_fraction || 0; g.p += mm; g.n++; const c = p?.summary?.symbol_code || ''; if (/thunder/.test(c)) g.s = 't'; else if (/snow|sleet/.test(c) && g.s !== 't') g.s = 's';
  }
  return Object.values(G).filter((g, i) => i || g.n > 2).slice(0, 3).map(g => { const y = key.format(Date.parse(g.k + 'T10:00:00Z') - DAY); return { k: g.k, lo: Math.round(g.lo), hi: Math.round(g.hi), w: bf(g.w), p: Math.round(g.p * 10) / 10, wet: (all[g.k] || 0) + (all[y] || 0), cl: g.cl / g.n, s: g.p < .2 ? '' : g.s || 'r' }; });
}
const SKY = q => q.s === 't' ? ['rain', 'Καταιγίδα'] : q.s === 's' ? ['snow', 'Χιόνι'] : q.s === 'r' ? ['rain', q.p < 2 ? 'Λίγη βροχή' : 'Βροχή'] : q.cl < 30 ? ['sun', 'Ήλιος'] : q.cl < 75 ? ['part', 'Ήλιος και σύννεφα'] : ['cloud', 'Συννεφιά'];
const care = (r, q) => [q.s === 't' && 'Καταιγίδα: μην ανέβεις σε κορυφή ή ράχη.', gorge(r) && q.wet >= 4 && (q.p >= 1 ? 'Μην μπεις στο φαράγγι όσο βρέχει, ούτε την επόμενη μέρα.' : 'Θα έχει βρέξει από πριν. Το νερό στο φαράγγι μπορεί να είναι ακόμη ψηλά, ρώτα πριν μπεις.'), q.w >= 7 && 'Πολύ δυνατός άνεμος.', q.hi >= 32 && 'Ζέστη: ξεκίνα με το πρώτο φως και πάρε περισσότερο νερό.', q.lo <= 0 && r.hi > 900 && 'Παγωνιά: μπορεί να έχει πάγο ή χιόνι στο μονοπάτι.'].filter(Boolean);
function draw(r, o, old) {
  const td = key.format(Date.now()), tm = key.format(Date.now() + DAY), days = o.d.filter(q => q.k >= td); if (!days.length) return false;
  $('wxo').innerHTML = `<div class="wx">${days.map(q => { const [i, n] = SKY(q), w = care(r, q); return `<article>${I(i)}<b>${q.k === td ? 'Σήμερα' : q.k === tm ? 'Αύριο' : new Date(q.k + 'T10:00:00Z').toLocaleDateString('el', { weekday: 'long', timeZone: TZ }).replace(/^./, c => c.toUpperCase())}: ${n.toLowerCase()}</b><span>${q.lo === q.hi ? q.hi : `${q.lo} έως ${q.hi}`}\u00a0°C, άνεμος έως ${q.w}\u00a0μποφόρ${q.p >= .2 ? `, ${/s/.test(q.s) ? 'χιόνι ή βροχή' : 'βροχή'} ${n1(q.p)}\u00a0mm` : ''}</span>${w.length ? `<p class="warn">${w.join(' ')}</p>` : ''}</article>`; }).join('')}</div><p class="src">Για το ψηλότερο σημείο, στα ${th(o.z)}\u00a0m, από τις 7 το πρωί ως τις 8 το βράδυ. ${old ? `Δεν έχεις σήμα, οπότε βλέπεις την πρόγνωση που είχες πάρει ${key.format(o.at) === td ? 'σήμερα' : 'πριν από σήμερα'} στις ${hm(o.at)}. ` : ''}Πρόγνωση: <a href="https://www.met.no">MET Norway</a>, CC BY 4.0. Δεν στέλνουμε τη δική σου θέση.</p>`; return true;
}
$('wxb').onclick = async () => {
  const c = cur; if (!c) return; const b = $('wxb'); b.disabled = true; $('wxo').textContent = 'Φέρνω την πρόγνωση…'; const stop = new AbortController(), tid = setTimeout(() => stop.abort(), 15000);
  try {
    if (navigator.onLine === false) throw 0; const top = c.d.prof.reduce((a, q) => q[1] > a[1] ? q : a), z = Math.max(0, Math.round(top[1])), a = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${top[5].toFixed(3)}&lon=${top[4].toFixed(3)}&altitude=${z}`, { signal: stop.signal }); if (!a.ok) throw Error(a.status);
    const o = { at: Date.now(), z, d: digest((await a.json()).properties.timeseries) }; WX[c.r.i] = o; WX = Object.fromEntries(Object.entries(WX).sort((a, b) => b[1].at - a[1].at).slice(0, 12)); store('monopatia-wx', WX); if (cur === c) draw(c.r, o);
  } catch { if (cur === c && !(WX[c.r.i] && draw(c.r, WX[c.r.i], 1))) $('wxo').textContent = 'Δεν ήρθε η πρόγνωση. Δοκίμασε ξανά όταν έχεις σήμα.'; }
  clearTimeout(tid); b.disabled = false;
};

/* χωριά όπου δεν φτάνει δρόμος */
const SEA = [['Αγία Ρουμέλη', 23.9609, 35.2306], ['Λουτρό', 24.0805, 35.1985]], close = (a, b) => Math.hypot((a[0] - b[1]) * 90852, (a[1] - b[2]) * 110950) < 1300;
window.DAY = {
  sun, light, digest, draw,
  show(r, d) {
    const m = +key.format(Date.now()).slice(5, 7), shut = (m < 5 || m > 10) && r.gor.some(g => /Σαμαρ/.test(g)); cur = { r, d }; $('sun').innerHTML = (shut ? '<b class="warn">Αυτή την εποχή το φαράγγι της Σαμαριάς είναι συνήθως κλειστό. Ανοίγει τον Μάιο και κλείνει στο τέλος του Οκτωβρίου.</b><br>' : '') + light(r); $('wxo').innerHTML = ''; const o = WX[r.i]; if (o && Date.now() - o.at < 3 * H) draw(r, o);
    $('fire').hidden = m < 5 || m > 10; $('fire').innerHTML = 'Είναι η εποχή των πυρκαγιών. Κάθε μεσημέρι βγαίνει ο <a href="https://civilprotection.gov.gr/arxeio-imerision-xartwn">χάρτης κινδύνου της Πολιτικής Προστασίας</a> για την επόμενη μέρα. Με πολύ υψηλό κίνδυνο δάση και φαράγγια μπορεί να κλείσουν.';
    const e = d.prof[d.prof.length - 1], s = SEA.find(q => close(r.a, q)), t = SEA.find(q => close([e[4], e[5]], q)), n = [...new Set([s, t].filter(Boolean).map(q => q[0]))]; $('boat').hidden = !n.length || /δρόμος/.test(d.bf || ''); $('boat').textContent = n.length ? `${n.length > 1 ? 'Στην Αγία Ρουμέλη και στο Λουτρό' : n[0] === 'Λουτρό' ? 'Στο Λουτρό' : 'Στην Αγία Ρουμέλη'} δεν φτάνει δρόμος, μόνο πλοίο και μονοπάτι. Κοίτα τα δρομολόγια πριν ξεκινήσεις.` : '';
  }
};
}
