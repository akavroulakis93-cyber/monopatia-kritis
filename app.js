{
const $ = i => document.getElementById(i), D = window.CHA01, C = window.CRETE, NS = 'http://www.w3.org/2000/svg';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), n1 = (x, d = 1) => x.toFixed(d).replace('.', ',');
const PH = window.PHOTOS || {}, pic = (k, t) => PH[k] ? `<figure><img src="img/${k}.webp" width="${PH[k].w}" height="${PH[k].h}" loading="lazy" alt="${esc(t)}"><figcaption>${t} <a href="${encodeURI(decodeURI(PH[k].u))}">${esc(PH[k].a)}</a>, ${esc(PH[k].l)}.</figcaption></figure>` : '';
/* ό,τι σημειώνει ο πεζοπόρος μένει μόνο στη δική του συσκευή */
let seen = {}; try { seen = JSON.parse(localStorage.getItem('monopatia-seen') || '{}'); } catch {}
const mark = k => { if (seen[k]) delete seen[k]; else seen[k] = Date.now(); try { localStorage.setItem('monopatia-seen', JSON.stringify(seen)); } catch {} prog(); return !!seen[k]; };
const K = { r: 'Πέτρωμα', f: 'Απολιθώματα', l: 'Φύση', p: 'Άνθρωποι' };
const U = {
  man: ['Manoutsoglou 2025', 'https://www.mdpi.com/2571-9408/8/7/242'], defc7: ['Βάση DEFC, σπήλαιο Λερά', 'https://defc.acdh.oeaw.ac.at/publicrecords/site/detail/7'], defc6: ['Βάση DEFC, σπήλαιο Ερημίτη', 'https://defc.acdh.oeaw.ac.at/publicrecords/site/detail/6'],
  lera: ['Chania Tourism, Λερά', 'https://www.chaniatourism.gr/gorge-cave/lera-cave/'], john: ['Chania Tourism, σπήλαιο Αγίου Ιωάννη', 'https://www.chaniatourism.gr/gorge-cave/saint-john-cave-or-katholiko-cave/'], osm: ['OpenStreetMap', 'https://www.openstreetmap.org/relation/19168412'],
  gbif: ['GBIF', 'https://www.gbif.org'], pbdb: ['Paleobiology Database', 'https://paleobiodb.org'], kath: ['My Crete Guide, Καθολικό', 'https://www.mycreteguide.com/en/religious-monuments-on-crete/inactive-monasteries-and-hermitages/monasterial-monuments-of-kydonia-province/katholiko-monastery-at-akrotiri-gouverneto'],
  wkath: ['Βικιπαίδεια, Καθολικό', 'https://el.wikipedia.org/wiki/Ιερά_Μονή_Αγίου_Ιωάννη_του_Ερημίτη_(Χανιά)'], ark: ['My Crete Guide, Αρκουδόσπηλιος', 'https://www.mycreteguide.com/en/caves/arkoudospilios-cave'], wark: ['Wikipedia, Arkoudiotissa', 'https://en.wikipedia.org/wiki/Arkoudiotissa_Cave'],
  gouv: ['Βικιπαίδεια, Μονή Γουβερνέτου', 'https://el.wikipedia.org/wiki/Μονή_Γουβερνέτου'], wgouv: ['Wikipedia, Gouverneto', 'https://en.wikipedia.org/wiki/Gouverneto_Monastery'], egdi: ['EGDI μέσω Macrostrat', 'https://macrostrat.org']
};
const S = [
  { km: 0, g: [['stavros', 'Ο Σταυρός από ψηλά, με τον λόφο της διαδρομής στα δεξιά.']], n: 'Σταυρός', lab: 1, t: 'Ρίζες που έγιναν πέτρα', x: {
    r: 'Ο χαμηλός βράχος στην ακτή ήταν κάποτε αμμόλοφοι. Σε παγετώδη περίοδο ο άνεμος μάζεψε άμμο με σπασμένα κοχύλια, και το ανθρακικό ασβέστιο την κόλλησε σε πέτρα.',
    f: 'Μέσα στις αμμοθίνες σώζονται ριζόλιθοι, δηλαδή ρίζες, κορμοί και κλαδιά που το σχήμα τους γέμισε με ασβεστίτη. Κάποιοι ξεπερνούν το ένα μέτρο. Ακριβής χρονολόγηση δεν υπάρχει ακόμη.',
    p: 'Από τον ίδιο βράχο έκοβαν πέτρα, στο λεγόμενο ενετικό λατομείο. Η περιοχή είναι προστατευόμενος αρχαιολογικός χώρος, γι’ αυτό δεν πατάμε πάνω στους ριζόλιθους και δεν μαζεύουμε κομμάτια.' }, s: ['man'] },
  { km: D.pos.lera.km, p: D.pos.lera.p, n: 'Σπήλαιο Λερά', lab: 0, t: 'Η σπηλιά πάνω από τον όρμο', away: 'Στην πλαγιά, έξω από το μονοπάτι.', x: {
    r: 'Το νερό της βροχής παίρνει διοξείδιο του άνθρακα από τον αέρα και το χώμα, γίνεται ελαφρά όξινο και διαλύει τον ασβεστόλιθο από τις ρωγμές προς τα μέσα. Έτσι ανοίγουν οι σπηλιές όλης της διαδρομής.',
    p: 'Βρέθηκαν κεραμική και οψιανός, με χρήση από τη Νεολιθική ως την Πρώιμη Εποχή του Χαλκού. Ο οψιανός είναι ηφαιστειακό γυαλί που δεν υπάρχει στην Κρήτη, άρα ήρθε με βάρκα. Αργότερα, τον 5ο και 4ο αιώνα π.Χ., εδώ λάτρευαν τις Νύμφες και τον Πάνα.' }, s: ['defc7', 'lera', 'man'] },
  { km: 1.7, n: 'Η ανηφόρα στον ασβεστόλιθο', lab: 0, t: 'Βυθός που έγινε βουνό', x: {
    r: 'Ο γκρίζος βράχος είναι ασβεστόλιθος του Μεσοζωικού, από ασβεστολιθική λάσπη και κοχύλια θάλασσας πριν από 66 έως 252 εκατομμύρια χρόνια. Οι γεωλόγοι δεν συμφωνούν σε ποια ενότητα ανήκουν οι λόφοι κοντά στον Σταυρό: ο χάρτης 1:50.000 λέει ζώνη Τρίπολης, νεότερη δημοσίευση βλέπει ενότητα Τρυπαλίου.',
    l: 'Ο ασβεστόλιθος στραγγίζει γρήγορα και το χώμα μένει λίγο και ξερό. Γι’ αυτό βλέπεις χαμηλούς θάμνους με μικρά φύλλα ή αγκάθια, όπως θυμάρι, αστοιβίδα και λαδανιά, που χάνουν λιγότερο νερό το καλοκαίρι.' }, s: ['egdi', 'man', 'gbif'] },
  { km: D.pos.george.km, p: D.pos.george.p, n: 'Άγιος Γεώργιος Απιδιώτης', lab: 1, t: 'Εκκλησάκι μέσα στον βράχο', away: 'Περίπου 70 m από το μονοπάτι.', x: {
    r: 'Η φυσική κοιλότητα έδωσε έτοιμο θόλο, σκιά και σταθερή θερμοκρασία.',
    p: 'Το εκκλησάκι είναι χτισμένο μέσα σε σπηλιά. Χρονολογία του δεν έχουμε βρει.' }, s: ['osm'] },
  { km: 3.33, n: 'Το ψηλό πέρασμα', lab: 0, t: 'Θέα στο Κρητικό πέλαγος', x: {
    l: 'Στις ανοιχτές πλαγιές έχουν καταγραφεί νησοπέρδικα, γαλαζοκότσυφας, ασπροκωλίνα και κοράκι. Στις ζεστές πέτρες κοίτα για την κρητική σαύρα, που ζει μόνο στην Κρήτη και τα γύρω νησάκια.',
    r: 'Εδώ είσαι περίπου στα 270 m. Οι κορυφές στα δεξιά σου φτάνουν τα 400 m, από τον ίδιο ασβεστόλιθο.' }, s: ['gbif', 'osm'] },
  { km: D.pos.antonios.km, p: D.pos.antonios.p, n: 'Άγιος Αντώνιος', lab: 0, t: 'Ερείπια μικρής μονής', away: 'Περίπου 240 m από το μονοπάτι.', x: {
    p: 'Σώζονται ερείπια εκκλησίας και κτισμάτων. Δεν βρήκαμε δημοσιευμένη χρονολογία, οπότε το αφήνουμε ανοιχτό.' }, s: ['osm'] },
  { km: D.pos.katholiko.km, p: D.pos.katholiko.p, g: [['kath_a', 'Η γέφυρα πάνω από το φαράγγι.'], ['pashley', 'Το Καθολικό σε χαρακτικό του 1837, από το βιβλίο Travels in Crete.']], n: 'Μονή Καθολικού', lab: 1, t: 'Μια γέφυρα που έγινε αυλή', x: {
    r: 'Ο χείμαρρος ακολούθησε τις ρωγμές του ασβεστόλιθου και έκοψε το φαράγγι Αυλάκι ως τη θάλασσα.',
    p: 'Η εκκλησία είναι λαξεμένη στον βράχο, και η μεγάλη γέφυρα ενώνει τις δύο πλευρές και κάνει χώρο εκεί όπου δεν υπήρχε. Την αποδίδουν στον Ιερεμία Τζαγκαρόλο, γύρω στο 1600. Για την ίδρυση οι πηγές διαφωνούν, από τον 5ο ως τον 11ο αιώνα, και τα κτίρια που βλέπεις είναι του 17ου.',
    l: 'Στις ρωγμές και στους τοίχους φυτρώνει το πετρομάρουλο, που υπάρχει μόνο στην Κρήτη. Η δρακοντιά είναι το φυτό με τις περισσότερες καταγραφές γύρω από τη διαδρομή. Μυρίζει σάπιο κρέας και έτσι τραβά τα έντομα που την επικονιάζουν.' }, s: ['wkath', 'kath', 'wark', 'gbif'] },
  { km: D.pos.john.km, p: D.pos.john.p, g: [['kath_d', 'Σπηλιές ερημιτών στα τοιχώματα του φαραγγιού.']], n: 'Σπήλαιο Αγίου Ιωάννη του Ερημίτη', lab: 0, t: '135 m μέσα στο βουνό', x: {
    r: 'Μια στοά περίπου 135 m, σκαμμένη από νερό. Άλλη πηγή γράφει 151 m.',
    p: 'Η παράδοση θέλει εδώ την άσκηση και τον θάνατο του αγίου. Μια βάση δεδομένων δίνει νεολιθικά ευρήματα σε «σπήλαιο Ερημίτη», αλλά οι συντεταγμένες της πέφτουν αλλού, προς την Κίσσαμο, οπότε δεν τα αποδίδουμε εδώ.' }, s: ['john', 'defc6'] },
  { km: D.pos.bear.km, p: D.pos.bear.p, g: [['bear', 'Ο σταλαγμίτης που μοιάζει με αρκούδα.'], ['bear2', 'Η είσοδος με το εκκλησάκι.']], n: 'Σπήλαιο Αρκουδιώτισσα', lab: 0, t: 'Η αρκούδα από σταγόνες', x: {
    r: 'Κάθε σταγόνα που πέφτει από την οροφή αφήνει λίγο ασβεστίτη. Σταγόνα τη σταγόνα χτίστηκε ένας σταλαγμίτης που μοιάζει με αρκούδα σκυμμένη πάνω από νερό.',
    f: 'Αληθινές αρκούδες δεν υπάρχουν στα καταγεγραμμένα απολιθώματα της Κρήτης. Η αρκούδα εδώ είναι μόνο πέτρα και μύθος.',
    p: 'Στην αρχαιότητα λάτρευαν εδώ την Άρτεμη, που οι Έλληνες τη συνέδεαν με την αρκούδα. Σήμερα μέσα στη σπηλιά υπάρχει εκκλησάκι της Παναγίας Αρκουδιώτισσας, που γιορτάζει στις 2 Φεβρουαρίου.' }, s: ['ark', 'wark', 'pbdb'] },
  { km: D.pos.gouv.km, p: D.pos.gouv.p, g: [['gouv', 'Η μονή από τα δυτικά.']], n: 'Μονή Γουβερνέτου', lab: 1, t: 'Μοναστήρι σαν φρούριο', x: {
    p: 'Χτίστηκε ανάμεσα στο 1537 και το 1548, περίπου 40 επί 50 m, με πύργους στις γωνίες. Κάηκε στην επανάσταση του 1821 και κατοικήθηκε ξανά. Δίπλα της ένα μνημείο θυμίζει τους κατοίκους του Ακρωτηρίου που εκτελέστηκαν το 1941 με 1944.' }, s: ['gouv', 'wgouv', 'osm'] }
];
S.forEach((s, i) => { s.i = i; if (!s.p) s.p = at(s.km).slice(2, 4); });
function at(km) { const P = D.prof, k = Math.max(0, Math.min(P.length - 1.001, km / P[P.length - 1][0] * (P.length - 1))), i = Math.floor(k), f = k - i; return P[i].map((v, j) => v + (P[i + 1][j] - v) * f); }

/* στάσεις */
$('stops').innerHTML = S.map(s => `<article class="stop" id="s${s.i}"><b>${n1(s.km)} km</b><div><h3>${s.n}</h3><small>${s.t}${s.away ? '. ' + s.away : ''}</small>${(s.g || []).slice(0, 1).map(q => pic(...q)).join('')}<div class="act"><button data-say="${s.i}" hidden>Άκου τη στάση</button><button data-seen="s${s.i}" aria-pressed="${!!seen['s' + s.i]}">${seen['s' + s.i] ? 'Πέρασα από εδώ' : 'Σημείωσε ότι πέρασες'}</button></div><dl>${Object.keys(K).filter(k => s.x[k]).map(k => `<div data-k="${k}"><dt>${K[k]}</dt><dd>${s.x[k]}</dd></div>`).join('')}</dl>${(s.g || []).slice(1).map(q => pic(...q)).join('')}<div class="src" style="margin-top:10px">${s.s.map(u => `<a href="${encodeURI(U[u][1])}">${U[u][0]}</a>`).join(', ')}</div></div></article>`).join('');
const chips = [...$('chips').children], filt = f => { $('stops').dataset.f = f; chips.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f)); S.forEach(s => $('s' + s.i).hidden = !!f && !s.x[f]); };
chips.forEach(b => b.onclick = () => filt(b.dataset.f)); filt('');
$('near').innerHTML = [
  ['Ιπποπόταμος και γιγάντιος ποντικός', 'Σε σπηλιά κοντά στον Σταυρό βρέθηκαν ιπποπόταμος της Κρήτης, ελάφι, νυχτερίδες και ο γιγάντιος ποντικός Kritimys, από το Μέσο Πλειστόκαινο, 129.000 έως 774.000 χρόνια πριν.'],
  ['Μια μυγαλή που επέζησε', 'Στην ίδια σπηλιά βρέθηκε και η κρητική μυγαλή, Crocidura zimmermanni. Οι γίγαντες και οι νάνοι του νησιού χάθηκαν, αλλά αυτή ζει ακόμη στην Κρήτη.'],
  ['Γιατί δεν δείχνουμε σημεία', 'Τα απολιθώματα και τα ευαίσθητα είδη υπάρχουν γενικά στην περιοχή της διαδρομής. Τις ακριβείς θέσεις τις κρατάμε έξω από τον χάρτη, για να μείνουν στη θέση τους.']
].map(a => `<div><h3>${a[0]}</h3><p style="margin-top:8px">${a[1]}</p></div>`).join('');

function prog() { const a = S.filter(s => seen['s' + s.i]).length, b = D.sp.filter(s => seen[s[1]]).length; $('prog').textContent = a + b ? `Έχεις σημειώσει ${a} από ${S.length} στάσεις και ${b} ${b === 1 ? 'είδος' : 'είδη'}. Μένουν μόνο σε αυτή τη συσκευή.` : ''; }
/* εκφώνηση, αν η συσκευή έχει ελληνική φωνή */
const TS = window.speechSynthesis; let voice = null, saying = -1;
const voices = () => { voice = TS && TS.getVoices().find(q => /^el/i.test(q.lang)) || null; document.querySelectorAll('[data-say]').forEach(b => b.hidden = !voice); };
if (TS) { voices(); TS.onvoiceschanged = voices; }
const hush = () => { if (TS) TS.cancel(); saying = -1; document.querySelectorAll('[data-say]').forEach(b => { b.textContent = 'Άκου τη στάση'; b.setAttribute('aria-pressed', false); }); };
function say(i, b) { const was = saying; hush(); if (was === i) return; saying = i; const s = S[i], T = [s.n + '. ' + s.t + '.', ...Object.keys(K).filter(k => s.x[k]).map(k => K[k] + '. ' + s.x[k].replace(/(\d) km/g, '$1 χιλιόμετρα').replace(/(\d) m\b/g, '$1 μέτρα').replace(/π\.Χ\./g, 'προ Χριστού').replace(/1:50\.000/g, 'ένα προς πενήντα χιλιάδες'))]; b.textContent = 'Σταμάτα'; b.setAttribute('aria-pressed', true); T.forEach((t, j) => { const u = new SpeechSynthesisUtterance(t); u.voice = voice; u.lang = 'el-GR'; if (j === T.length - 1) u.onend = () => { if (saying === i) hush(); }; TS.speak(u); }); }
$('stops').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.say) say(+b.dataset.say, b); if (b.dataset.seen) { const on = mark(b.dataset.seen); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Πέρασα από εδώ' : 'Σημείωσε ότι πέρασες'; } }); prog();

/* χρόνος, λογαριθμικά από 300 εκατ. χρόνια έως 300 χρόνια */
const lx = y => (Math.log10(3e8) - Math.log10(Math.max(y, 300))) / 6 * 100;
$('tl').innerHTML = [['Ασβεστόλιθος στον βυθό', '66 έως 252 εκατ. χρόνια', 252e6, 66e6, 'var(--mut)'], ['Θάλασσα στον κάμπο του Ακρωτηρίου', 'Νεογενές, 2,6 έως 23 εκατ. χρόνια', 23e6, 2.6e6, '#2b87ab'], ['Νάνος μαμούθ', 'πιθανότατα 0,8 έως 2,6 εκατ. χρόνια', 2.6e6, .8e6], ['Ιπποπόταμος και γιγάντιος ποντικός', '129.000 έως 774.000 χρόνια', 774e3, 129e3], ['Αμμοθίνες με ρίζες στον Σταυρό', 'τελευταία παγετώδης περίοδος, χωρίς ακριβή χρονολόγηση', 115e3, 12e3], ['Πρώτη χρήση του σπηλαίου Λερά', 'Νεολιθική ως Πρώιμη Εποχή του Χαλκού', 9e3, 4e3, 'var(--red)'], ['Λατρεία των Νυμφών', '5ος και 4ος αιώνας π.Χ.', 2525, 2325, 'var(--red)'], ['Γέφυρα και μοναστήρια', '1537 ως τον 17ο αιώνα', 489, 330, 'var(--red)']]
  .map(r => `<div><span><b>${r[0]}</b> <em>${r[1]}</em></span><i style="--a:${lx(r[2])}%;--w:${lx(r[3]) - lx(r[2])}%;--c:${r[4] || 'var(--soil)'}"></i></div>`).join('');

/* είδη */
const gs = [...new Set(D.sp.map(s => s[0]))], fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ς/g, 'σ');
$('g').innerHTML = '<option value="">Όλες οι ομάδες</option><option value="*">Μόνο στην Κρήτη</option>' + gs.map(g => `<option>${esc(g)}</option>`).join('');
const MN = ['Ιανουάριος', 'Φεβρουάριος', 'Μάρτιος', 'Απρίλιος', 'Μάιος', 'Ιούνιος', 'Ιούλιος', 'Αύγουστος', 'Σεπτέμβριος', 'Οκτώβριος', 'Νοέμβριος', 'Δεκέμβριος'], NOW = new Date().getMonth();
const strip = m => { const x = Math.max(...m), t = m.reduce((a, b) => a + b, 0); return t < 10 ? '' : `<span class="mo" title="${m.map((v, i) => MN[i] + ' ' + v).join(', ')}">${m.map((v, i) => `<u${i === NOW ? ' class="t"' : ''} style="height:${v / x * 100}%"></u>`).join('')}</span>`; };
$('mn').innerHTML = `<option value="">Όλοι οι μήνες</option><option value="${NOW}">Τώρα, ${MN[NOW]}</option>` + MN.map((m, i) => `<option value="${i}">${m}</option>`).join('');
$('six').innerHTML = [['dracunculus', 'Dracunculus vulgaris', 'Δρακοντιά', 'Σκούρο μοβ «φύλλο» έως μισό μέτρο με μαύρη ράβδο στη μέση και μυρωδιά σάπιου κρέατος.'], ['petromarula', 'Petromarula pinnata', 'Πετρομάρουλο', 'Γαλάζια λουλούδια σε όρθιο στάχυ, σε κάθετους βράχους και παλιούς τοίχους. Μόνο στην Κρήτη.'], ['ebenus', 'Ebenus cretica', 'Έβενος ο κρητικός', 'Θάμνος με ροζ, χνουδωτά στάχυα που βάφει ολόκληρες πλαγιές. Μόνο στην Κρήτη.'], ['thymbra', 'Thymbra capitata', 'Θυμάρι', 'Χαμηλός, στρογγυλός θάμνος. Ανθίζει όταν όλα γύρω έχουν ξεραθεί και τρέφει τις μέλισσες.'], ['podarcis', 'Podarcis cretensis', 'Κρητική σαύρα', 'Ζεσταίνεται πάνω στις πέτρες το πρωί. Στη δυτική Κρήτη και σε κοντινά νησάκια, πουθενά αλλού.'], ['hipparchia', 'Hipparchia cretica', 'Ιππαρχία της Κρήτης', 'Κλείνει τα φτερά και χάνεται πάνω στον γκρίζο ασβεστόλιθο. Μόνο στην Κρήτη.']]
  .map(a => { const s = D.sp.find(q => q[1] === a[1]); return `<article>${pic(a[0], a[2] + '.')}<h3>${a[2]}</h3><p><i>${a[1]}</i></p><p>${a[3]}</p>${strip(s[5]) ? strip(s[5]) + '<div class="mlab"><span>Ιαν</span><span>Ιούν</span><span>Δεκ</span></div>' : ''}</article>`; }).join('');
const spd = () => { const mo = $('mn').value; const q = fold($('q').value.trim()), g = $('g').value, L = D.sp.filter(s => (mo === '' || s[5][+mo] > 0) && (!g || (g === '*' ? s[4] : s[0] === g)) && (!q || fold(s[1] + ' ' + s[2]).includes(q))).sort((a, b) => !!b[2] - !!a[2] || b[3] - a[3]), all = q || g || mo !== '' || spd.all, V = all ? L : L.slice(0, 36);
  $('sp').innerHTML = V.map(s => `<li><span>${s[2] ? esc(s[2]) + ' ' : ''}<i>${esc(s[1])}</i>${s[1] === 'Asphodelus aestivus' ? ' (αμφίβολη αναγνώριση)' : ''}${s[4] ? ' <mark>μόνο Κρήτη</mark>' : ''}</span>${strip(s[5])}<button class="tick" data-seen="${esc(s[1])}" aria-label="Το είδα: ${esc(s[2] || s[1])}" aria-pressed="${!!seen[s[1]]}">✓</button></li>`).join('');
  $('spn').innerHTML = !L.length ? 'Κανένα είδος δεν ταιριάζει.' : V.length < L.length ? `<button class="gps" id="more" style="border:1.5px solid var(--line)">Δείξε και τα ${L.length}</button>` : `${L.length} είδη`; if ($('more')) $('more').onclick = () => { spd.all = 1; spd(); }; };
$('q').oninput = $('g').onchange = $('mn').onchange = spd; spd(); $('sp').onclick = e => { const b = e.target.closest('.tick'); if (b) b.setAttribute('aria-pressed', mark(b.dataset.seen)); };

/* χάρτης */
const M = $('map'), mb = $('mb'); let km = 0, v = null, W = 0, Hh = 0;
const relief = `<image href="img/relief.webp" width="1" height="${D.h}" preserveAspectRatio="none"/><path d="${D.land}" fill="none" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke"/>` + D.con.map(c => `<polyline points="${c[1]}" fill="none" stroke="#5a4636" stroke-opacity="${c[0] % 100 ? .22 : .42}" stroke-width="1" vector-effect="non-scaling-stroke"/>`).join('');
M.innerHTML = `<g id="mg">${relief}<polyline points="${D.line.map(p => p.join()).join(' ')}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><polyline points="${D.line.map(p => p.join()).join(' ')}" fill="none" stroke="#d8281e" stroke-width="4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></g><g id="mo"></g>`;
const X = p => (p[0] - v.x) * v.k + W / 2, Y = p => (p[1] - v.y) * v.k + Hh / 2;
function clamp() { v.k = Math.max(W, Math.min(W * 9, v.k)); const hx = W / 2 / v.k, hy = Hh / 2 / v.k; v.x = Math.max(hx, Math.min(1 - hx, v.x)); v.y = D.h < 2 * hy ? D.h - hy : Math.max(hy, Math.min(D.h - hy, v.y)); }
function draw() {
  if (!v) return; clamp(); $('mg').setAttribute('transform', `translate(${W / 2 - v.x * v.k} ${Hh / 2 - v.y * v.k}) scale(${v.k})`);
  const z = v.k / W, big = v.k > 2100, cur = near(), h = at(km), used = [];
  const fits = (x, y, w) => { const b = [x - 4, y - 15, x + w + 4, y + 5]; if (b[0] < 0 || b[2] > W || b[1] < 0 || used.some(u => u[0] < b[2] && u[2] > b[0] && u[1] < b[3] && u[3] > b[1])) return false; used.push(b); return true; };
  let o = z > 1.8 || W > 700 ? D.peaks.filter(p => p.z >= 300).map(p => { const x = X(p.p), y = Y(p.p); return `<path d="M${x - 4} ${y + 3}l4-7 4 7z" fill="#4a505c"/>`; }).join('') : '';
  o += S.map(s => `<circle class="dot" data-s="${s.i}" cx="${X(s.p)}" cy="${Y(s.p)}" r="${s === cur ? 8 : 6}" fill="${s === cur ? '#17242b' : '#fff'}" stroke="#17242b" stroke-width="2.5"/>`).join('');
  const hx = X([h[2], h[3]]), hy = Y([h[2], h[3]]); used.push([hx - 11, hy - 11, hx + 11, hy + 11], [W - 112, 0, W, 48]); S.forEach(s => { if (s !== cur) used.push([X(s.p) - 6, Y(s.p) - 6, X(s.p) + 6, Y(s.p) + 6]); });
  o += [...S].sort((a, b) => (b === cur) - (a === cur) || b.lab - a.lab).filter(s => s.lab || s === cur || big).map(s => { const x = X(s.p), y = Y(s.p), w = s.n.length * 7.6; for (const [a, b] of [[16, 5], [-w - 16, 5], [-w / 2, -17], [-w / 2, 29], [10, -17], [-w - 4, -17], [-w + 10, -22], [10, 29], [-w - 4, 29], [-w + 10, -36]]) if (fits(x + a, y + b, w)) return `<text class="lab" x="${x + a}" y="${y + b}">${s.n}</text>`; return ''; }).join('');
  o += `<circle cx="${hx}" cy="${hy}" r="10" fill="#d8281e" stroke="#fff" stroke-width="3.5"/>`;
  const m = [1, .5, .25, .2, .1].find(q => q * v.k / 5.98 < W * .3) || .1, bw = m * v.k / 5.98; o += `<path d="M16 ${Hh - 16}h${bw}" stroke="#fff" stroke-width="7"/><path d="M16 ${Hh - 16}h${bw}" stroke="#17242b" stroke-width="3"/><text class="lab" x="16" y="${Hh - 24}">${m >= 1 ? m + ' km' : m * 1000 + ' m'}</text>`;
  $('mo').innerHTML = o;
}
const near = () => S.reduce((a, b) => Math.abs(b.km - km) < Math.abs(a.km - km) ? b : a);
const zoom = f => { v.k *= f; if (f > 1) { const h = at(km); v.x += (h[2] - v.x) * .6; v.y += (h[3] - v.y) * .6; } draw(); }; $('zi').onclick = () => zoom(1.6); $('zo').onclick = () => zoom(1 / 1.6);
const pt = new Map(); let mv = 0;
M.onpointerdown = e => { pt.set(e.pointerId, [e.clientX, e.clientY]); mv = 0; };
M.onpointermove = e => { const a = pt.get(e.pointerId); if (!a) return; const b = [e.clientX, e.clientY]; if (pt.size === 1) { v.x -= (b[0] - a[0]) / v.k; v.y -= (b[1] - a[1]) / v.k; mv += Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); if (mv > 6 && e.pointerType === 'mouse') M.setPointerCapture(e.pointerId); } else { const o = [...pt].find(q => q[0] !== e.pointerId)[1], d = q => Math.hypot(q[0] - o[0], q[1] - o[1]) || 1; v.k *= d(b) / d(a); mv = 99; } pt.set(e.pointerId, b); draw(); };
M.onpointerup = M.onpointercancel = M.onpointerleave = e => pt.delete(e.pointerId);
M.onclick = e => { const s = e.target.dataset.s; if (s && mv < 8) go(+s); };
const go = i => { filt(''); set(S[i].km); lock = Date.now() + 900; $('s' + i).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };

/* προφίλ */
const PR = $('pr'), E = D.prof, T = E[E.length - 1][0], top = 300; let pw = 0, ph = 0;
function prof() {
  const x = k => k / T * pw, y = z => ph - 14 - z / top * (ph - 30), L = E.map(p => `${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`).join('L'), h = at(km);
  PR.innerHTML = `<path d="M0 ${ph}L${L}L${pw} ${ph}Z" fill="var(--soil)" opacity=".3"/><path d="M${L}" fill="none" stroke="var(--soil)" stroke-width="2.5"/>` + S.map(s => `<circle cx="${Math.max(5, x(s.km))}" cy="${y(at(s.km)[1])}" r="4" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`).join('') + `<path d="M${x(h[0])} 0V${ph}" stroke="var(--red)" stroke-width="2"/><circle cx="${Math.max(8, Math.min(pw - 8, x(h[0])))}" cy="${y(h[1])}" r="7.5" fill="var(--red)" stroke="#fff" stroke-width="2.5"/>`;
}
let lock = 0;
function set(k) {
  km = Math.max(0, Math.min(T, k)); $('km').value = km; const h = at(km), s = near(), nx = S.find(q => q.km > km + .03);
  $('now').innerHTML = `<b>${n1(km)} km</b><span>υψόμετρο ${Math.round(h[1])} m</span><a href="#" data-go="${s.i}">${s.n}</a>${nx && nx !== s ? `<span>επόμενη στάση σε ${n1(nx.km - km)} km</span>` : ''}`;
  S.forEach(q => $('s' + q.i).classList.toggle('on', q === s)); prof(); draw();
}
$('now').onclick = e => { const g = e.target.dataset.go; if (g !== undefined) { e.preventDefault(); go(+g); } };
$('km').oninput = e => { lock = Date.now() + 600; set(+e.target.value); };
const drag = e => { if (e.buttons || e.type === 'pointerdown') { const r = PR.getBoundingClientRect(); lock = Date.now() + 600; set((e.clientX - r.left) / r.width * T); } }; PR.onpointerdown = e => { PR.setPointerCapture(e.pointerId); drag(e); }; PR.onpointermove = drag;
/* η κύλιση των στάσεων μετακινεί τον πεζοπόρο */
let tick = 0; addEventListener('scroll', () => { if (tick || Date.now() < lock || $('v1').hidden) return; tick = 1; requestAnimationFrame(() => { tick = 0; const y = innerHeight * .42, b = $('stops').getBoundingClientRect(); if (b.top > y || b.bottom < 0) return; let c = null; S.forEach(s => { const r = $('s' + s.i); if (!r.hidden && r.getBoundingClientRect().top < y) c = s; }); if (c && c !== near()) set(c.km); }); }, { passive: true });

/* GPS: μόνο όταν η εφαρμογή τρέχει μόνη της, όχι μέσα σε πλαίσιο άλλης σελίδας */
const framed = window.top !== window.self;
if (!framed && navigator.geolocation && isSecureContext) {
  $('gps').hidden = false; let w = null;
  $('gps').onclick = () => { if (w !== null) { navigator.geolocation.clearWatch(w); w = null; lock = 0; $('gps').textContent = 'Βρες με'; return; } $('gps').textContent = 'Ψάχνω σήμα…';
    w = navigator.geolocation.watchPosition(p => { let b = 1e9, k = 0; for (const q of E) { const d = Math.hypot((q[4] - p.coords.longitude) * 90530, (q[5] - p.coords.latitude) * 110950); if (d < b) { b = d; k = q[0]; } } if (b < 300) { lock = Date.now() + 1e9; set(k); } $('gps').textContent = b < 300 ? `±${Math.round(p.coords.accuracy)} m, διακοπή` : `${b > 1000 ? n1(b / 1000) + ' km' : Math.round(b) + ' m'} μακριά, διακοπή`; }, () => { $('gps').textContent = 'Χωρίς άδεια GPS'; w = null; }, { enableHighAccuracy: true, maximumAge: 5000 }); };
}
if (!framed && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});

/* όλη η Κρήτη */
const R = [...C.routes].sort((a, b) => a.n.localeCompare(b.n, 'el')), nm = r => (r.ref && !r.n.includes(r.ref) ? r.ref + ', ' : '') + r.n; let sel = R.find(r => r.i === '19131792') || R[0];
const F = new Set(), TF = { f: r => r.fs > 0, h: r => r.hs.some(q => q[1] !== 'σπήλαιο'), c: r => r.hs.some(q => q[1] === 'σπήλαιο'), s: r => r.km <= 5, b: r => r.ns > 100 };
const ok = r => { const q = fold($('rq').value.trim()); return [...F].every(k => TF[k](r)) && (!q || fold(nm(r) + ' ' + r.hs.map(x => x[0]).join(' ')).includes(q)); };
function pickl() { const L = R.filter(ok); $('rn').textContent = L.length ? `${L.length} από ${R.length} διαδρομές.` : 'Καμία διαδρομή δεν ταιριάζει. Βγάλε κάποιο φίλτρο.'; $('rs').innerHTML = L.map(r => `<option value="${r.i}">${esc(nm(r))}</option>`).join(''); if (L.length && !L.includes(sel)) sel = L[0]; if (!$('v2').hidden) card(); }
[...$('rf').children].forEach(b => { b.setAttribute('aria-pressed', false); b.onclick = () => { const k = b.dataset.k, on = !F.has(k); on ? F.add(k) : F.delete(k); b.setAttribute('aria-pressed', on); pickl(); }; }); $('rq').oninput = pickl;
const RC = { 'Ασβεστόλιθος': 'το νερό τον διαλύει, γι’ αυτό έχει φαράγγια και σπηλιές και λίγο νερό στην επιφάνεια', 'Μάρμαρο': 'ασβεστόλιθος που ξαναψήθηκε από πίεση και θερμότητα βαθιά στη γη', 'Σχιστόλιθος': 'παλιά λάσπη που πιέστηκε σε φύλλα και κρατά το νερό, οπότε έχει πηγές και πιο πυκνή βλάστηση', 'Μάργες και ψαμμίτες': 'λάσπη και άμμος σχετικά νέας θάλασσας, εδώ βρίσκονται τα πιο πολλά κοχύλια', 'Φλύσχης: ψαμμίτες και άργιλοι': 'υλικό που κατέβηκε στη θάλασσα ενώ σηκώνονταν τα βουνά', 'Χαλαρά ιζήματα': 'χώμα και άμμος που ακόμη δεν έγιναν πέτρα', 'Χαλίκια και άμμος': 'υλικό που φέρνουν οι χείμαρροι', 'Ηφαιστειακό πέτρωμα': 'παλιά λάβα από ωκεάνιο βυθό' };
const RGB = { 'Ασβεστόλιθος': '#8fb8c8', 'Μάρμαρο': '#788cbe', 'Σχιστόλιθος': '#8ca56e', 'Μάργες και ψαμμίτες': '#e6bf58', 'Φλύσχης: ψαμμίτες και άργιλοι': '#c89664', 'Χαλαρά ιζήματα': '#cfc08c', 'Χαλίκια και άμμος': '#b9ae90', 'Ηφαιστειακό πέτρωμα': '#be5a5a' };
const bar = (n, p, t, c) => `<div class="bar"><span>${n}</span><b>${t}</b><i style="--w:${p}%${c ? ';--c:' + c : ''}"></i></div>`, ma = x => x >= 1 ? n1(x, x < 10 && x % 1 ? 1 : 0) + ' εκατ.' : Math.round(x * 1e3) + ' χιλιάδες';
const rest = r => r.rk.length ? 100 - r.rk.reduce((a, k) => a + k[4], 0) : 0;
function card() {
  const r = sel, G = ['φυτά', 'πουλιά', 'έντομα', 'ερπετά', 'θηλαστικά'], gx = Math.max(1, ...r.g), hs = [...new Set(r.hs.map(h => h[0]))]; $('rs').value = r.i;
  $('rc').innerHTML = `<h2>${esc(nm(r))}</h2><div class="facts"><div><b>${n1(r.km)} km</b>μήκος</div>${r.pr.e ? `<div><b>${r.pr.up} m</b>ανάβαση, περίπου</div><div><b>${r.pr.dn} m</b>κατάβαση, περίπου</div>` : ''}<div><b>${r.pr.hi} m</b>ψηλότερο σημείο</div><div><b>${r.pr.lo} m</b>χαμηλότερο</div></div>${r.pr.e ? `<svg id="rp" height="120" style="display:block;width:100%" role="img" aria-label="Προφίλ υψομέτρου"></svg>` : '<p class="src">Η διαδρομή έχει διακλαδώσεις ή κενά στον χάρτη, οπότε δεν βγάζουμε προφίλ.</p>'}<div class="two" style="margin-top:18px"><div><h3>Πετρώματα</h3>${r.rk.map(k => bar(`${k[0]}, ${k[1]}`, k[4], k[4] + ' %', RGB[k[0]])).join('') || '<p>Ο χάρτης δεν δίνει πέτρωμα εδώ.</p>'}${r.rk[0] ? `<p style="margin-top:8px">${r.rk[0][0].split(':')[0]}: ${RC[r.rk[0][0]]}.</p>` : ''}
${rest(r) > 2 ? `<p>Το υπόλοιπο ${rest(r)} % πέφτει έξω από τα πολύγωνα του χάρτη, συνήθως δίπλα στην ακτή.</p>` : ''}<h3 style="margin-top:24px">Απολιθώματα έως 5 km</h3><p style="margin-top:8px">${r.fs ? `${r.fs === 1 ? 'Μία θέση' : r.fs + ' θέσεις ή στρώματα'}, από ${ma(r.age[1] || .012)} έως ${ma(r.age[0])} χρόνια πριν. ${r.fm.length ? 'Ζώα: ' + r.fm.join(', ') + '. ' : ''}${r.sea ? 'Και θαλάσσια απολιθώματα, όπως κοχύλια, κοράλλια ή ψάρια.' : ''}` : 'Δεν υπάρχει δημοσιευμένη θέση στη βάση. Αυτό δεν σημαίνει ότι δεν υπάρχουν απολιθώματα.'}</p></div>
<div><h3>Είδη έως 1 km</h3><p style="margin-top:8px">${r.ns ? `${r.ns} είδη από ${r.nr} καταγραφές.` : 'Καμία καταγραφή που να έχει και ελεύθερη άδεια και ακριβή θέση.'}${r.th ? ` ${r.th === 1 ? 'Ένα είναι απειλούμενο' : r.th + ' είναι απειλούμενα'} διεθνώς.` : ''}</p>${r.ns ? r.g.map((n, i) => n ? bar(G[i], n / gx * 100, n) : '').join('') : ''}${r.top.length ? `<p class="names">Τα πιο συχνά με ελληνικό όνομα: ${r.top.map(t => esc(t[1])).join(', ')}.</p>` : ''}
<h3 style="margin-top:24px">Αρχαία και σπήλαια στη διαδρομή</h3><p style="margin-top:8px">${hs.length ? hs.slice(0, 14).map(esc).join(', ') + (hs.length > 14 ? ` και άλλα ${hs.length - 14}` : '') + '.' : 'Κανένα με όνομα στα ανοιχτά δεδομένα.'}</p></div></div>`;
  cmap(); rprof();
}
function rprof() { const s = $('rp'), p = sel.pr; if (!s || !s.clientWidth) return; const w = s.clientWidth, h = 120, lo = p.lo, d = Math.max(150, p.hi - lo), pt = p.e.map((v, i) => `${(i / (p.e.length - 1) * w).toFixed(1)} ${(h - 6 - (v - lo) / d * (h - 26)).toFixed(1)}`).join('L'); s.innerHTML = `<path d="M0 ${h}L${pt}L${w} ${h}Z" fill="var(--soil)" opacity=".3"/><path d="M${pt}" fill="none" stroke="var(--soil)" stroke-width="2.5"/>`; }
let cm = 'crete_rocks'; const CR = $('cr'); function cmap() { const w = CR.clientWidth; if (!w) return; const h = w * C.h, a = 8, q = w - 2 * a; CR.setAttribute('height', h + 2 * a); CR.innerHTML = `<g transform="translate(${a} ${a}) scale(${q})"><image href="img/${cm}.webp" width="1" height="${C.h}" preserveAspectRatio="none"/>${R.filter(r => r !== sel).map(r => r.ln.map(l => `<polyline points="${l}" fill="none" stroke="#17242b" stroke-opacity="${ok(r) ? 1 : .15}" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`).join('')).join('')}${sel.ln.map(l => `<polyline points="${l}" fill="none" stroke="#d8281e" stroke-width="4" vector-effect="non-scaling-stroke"/>`).join('')}</g>` + R.filter(r => ok(r) || r === sel).sort((x, y) => (x === sel) - (y === sel)).map(r => `<circle class="dot" data-i="${r.i}" cx="${a + r.p[0] * q}" cy="${a + r.p[1] * q}" r="${r === sel ? 9 : w > 700 ? 6 : 4.5}" fill="${r === sel ? '#d8281e' : '#17242b'}" stroke="#fff" stroke-width="${r === sel ? 3 : 1.2}"><title>${esc(nm(r))}</title></circle>`).join(''); }
CR.onclick = e => { const b = CR.getBoundingClientRect(), q = b.width - 16, x = (e.clientX - b.left - 8) / q, y = (e.clientY - b.top - 8) / q; let m = 1; R.filter(ok).forEach(r => { const d = Math.hypot(r.p[0] - x, r.p[1] - y); if (d < m) { m = d; sel = r; } }); card(); };
$('rs').onchange = e => { sel = R.find(r => r.i === e.target.value); card(); };
[...$('seg').children].forEach(b => b.onclick = () => { cm = b.dataset.m; [...$('seg').children].forEach(x => x.setAttribute('aria-pressed', x === b)); cmap(); });
$('un').innerHTML = C.units.map(u => bar(u[0], u[1] / C.units[0][1] * 100, n1(u[1]) + ' %', RGB[u[0]])).join('');

/* οθόνες */
const view = () => { const k = location.hash === '#kriti'; $('v1').hidden = k; $('v2').hidden = !k; $('n1').toggleAttribute('aria-current', !k); $('n2').toggleAttribute('aria-current', k); $(k ? 'n2' : 'n1').setAttribute('aria-current', 'page'); if (k) card(); else size(); hush(); };
function size() { if (!mb.clientWidth) return; W = mb.clientWidth; Hh = Math.round(Math.max(W * .44, Math.min(W * .8, 340))); M.setAttribute('height', Hh); if (!v || v.w !== W) v = { k: W * (W < 700 ? 1.16 : 1), x: .49, y: D.h * (W < 700 ? .42 : .36), w: W }; pw = PR.clientWidth; ph = PR.clientHeight; prof(); draw(); }
addEventListener('hashchange', () => { if (/^#(kriti|cha-01)?$/.test(location.hash)) { view(); scrollTo(0, 0); } });
const ro = new ResizeObserver(() => { size(); if (!$('v2').hidden) { cmap(); rprof(); } }); ro.observe(document.body); pickl(); view(); set(0);
}
