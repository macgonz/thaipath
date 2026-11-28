// Smoke test: load data + app with a tiny DOM stub, validate data, and generate every exercise type.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = require('path').join(__dirname, '..');
const html = { innerHTML: '' };
const store = {};
const listeners = {};
const ctx = {
  console, setTimeout: (f) => 0, Date, Math, JSON, String, Number, Object, Array, Set, encodeURIComponent, decodeURIComponent, escape, unescape, btoa: (s) => Buffer.from(s, 'binary').toString('base64'), atob: (s) => Buffer.from(s, 'base64').toString('binary'),
  localStorage: { getItem: (k) => store[k] || null, setItem: (k, v) => { store[k] = v; } },
  location: { hash: '', protocol: 'file:' }, history: { back() {} },
  navigator: {}, scrollTo() {},
  document: { documentElement: { dataset: {} }, querySelector: () => null, getElementById: (id) => (id === 'app' ? html : null), addEventListener: (t, f) => { listeners[t] = f; }, createElement: () => ({ remove() {} }), body: { appendChild() {} } },
};
ctx.window = ctx; ctx.addEventListener = (t, f) => { listeners['w' + t] = f; };
vm.createContext(ctx);
const DATA = [1, 2, 3, 4, 5, 6].map((i) => 'l' + i).concat([1, 2, 3, 4, 5, 6].map((i) => 'tr' + i), ['phrases', 'ui-cjk', 'zht', 'strokes']);
DATA.forEach((f) => vm.runInContext(fs.readFileSync(path.join(root, 'src/data/' + f + '.js'), 'utf8'), ctx, { filename: f + '.js' }));
vm.runInContext(fs.readFileSync(path.join(root, 'src/app.js'), 'utf8'), ctx, { filename: 'app.js' });

const TP = ctx.__TP; let errs = 0; const err = (m) => { errs++; console.log('ERR', m); };
console.log('levels', ctx.THAI_LEVELS.length, 'units', TP.ORDER.length, 'items', TP.ALL.length, 'sentences', TP.ORDER.reduce((a, u) => a + u.sents.length, 0));
const uniq = new Set(TP.ALL.map((i) => i.th)); console.log('unique Thai entries', uniq.size);

// data checks
TP.ORDER.forEach((u) => {
  if (!u.t || !u.t.en || !u.t.tl) err(u.id + ' missing title');
  if (!u.n || u.n.en.length !== u.n.tl.length) err(u.id + ' notes en/tl count mismatch');
  if (u.items.length < 4) err(u.id + ' too few items');
  u.items.forEach((it) => {
    if (!it.th || !it.ro || !it.en || !it.tl) err(u.id + ' incomplete item: ' + it.th);
    if (/[a-z]/i.test(it.th) && !/^\d+$/.test(it.th)) err(u.id + ' latin in thai: ' + it.th);
    if (/[฀-๿]/.test(it.ro)) err(u.id + ' thai in roman: ' + it.th);
  });
  u.sents.forEach((s) => { if (!s.ro || !s.en || !s.tl) err(u.id + ' incomplete sentence ' + s.th); if (s.tok.length < 2) err(u.id + ' sentence not tokenised ' + s.th); });
  const ms = (u.n.en.join(' ') + u.n.tl.join(' ')).match(/\[\[[^\]]*$/); if (ms) err(u.id + ' unclosed [[');
});
// Chinese and Japanese: every title, note, word and sentence
TP.ORDER.forEach((u) => {
  if (!u.t.zh || !u.t.ja) err(u.id + ' missing zh/ja title');
  ['zh', 'ja'].forEach((l) => { if (!u.n[l] || u.n[l].length !== u.n.en.length) err(u.id + ' notes ' + l + ' count'); });
  u.items.concat(u.sents).forEach((it) => { if (!it.zh || !it.ja) err(u.id + ' missing zh/ja: ' + it.th); });
});
console.log('phrasebook', TP.PHRASES.length, 'phrases in', TP.PTOPICS.length, 'topics');
if (TP.PHRASES.length < 300) err('phrasebook too small');
TP.PHRASES.forEach((p) => { if (!p.ro || !p.en || !p.tl || !p.zh || !p.ja) err('phrase incomplete ' + p.th); if (/[฀-๿]/.test(p.ro)) err('thai in phrase roman ' + p.th); });
const keys = Object.keys(TP.T.en); ['tl', 'zh', 'zht', 'ja'].forEach((l) => { const miss = keys.filter((k) => TP.T[l][k] == null && !/^(readTl|readEn|langBoth)$/.test(k)); if (miss.length) err(l + ' missing UI keys: ' + miss.join(', ')); });
if (TP.toTrad('这里的课程会发音') !== '這裡的課程會發音') err('toTrad ' + TP.toTrad('这里的课程会发音'));
// romanization diacritic sanity: syllable count vs marks
let toneItems = 0; TP.ALL.forEach((i) => { if (TP.toneOf(i.ro)) toneItems++; });
console.log('single-syllable tone items', toneItems);

// tone rule table
const tr = TP.toneRule;
const expect = [[tr('M', 1, 0, ''), 'mid'], [tr('M', 0, 1, ''), 'low'], [tr('H', 1, 0, ''), 'rising'], [tr('L', 0, 1, ''), 'high'], [tr('L', 0, 0, ''), 'falling'], [tr('L', 1, 0, '่'), 'falling'], [tr('L', 1, 0, '้'), 'high'], [tr('H', 1, 0, '้'), 'falling'], [tr('M', 1, 0, '๋'), 'rising']];
expect.forEach(([a, b], i) => { if (a !== b) err('toneRule case ' + i + ': ' + a + ' != ' + b); });

// tone-rule check on single-syllable words whose spelling we can analyse simply is skipped; instead verify tone marks vs class for marked words
const cls = {}; TP.ALL.filter((i) => /^[MHL]$/.test(i.x)).forEach((i) => { cls[i.th] = i.x; });
if (Object.keys(cls).length !== 44) err('consonant count ' + Object.keys(cls).length);
let checked = 0, bad = [];
TP.ALL.forEach((it) => {
  const tone = TP.toneOf(it.ro); if (!tone) return;
  const w = it.th; const m = w.match(/[่้๊๋]/); if (!m) return;
  // first consonant (skip leading vowels เแโใไ), handle ห/อ นำ
  let s = w.replace(/^[เแโใไ]/, ''); let c = cls[s[0]]; if (!c) return;
  if ((s[0] === 'ห') && 'งญนมยรลว'.includes(s[1])) c = 'H';
  if (s[0] === 'อ' && s[1] === 'ย') c = 'M';
  if (/^[กขคตปพ][รลว]/.test(s)) { /* cluster: class of first */ }
  const exp = tr(c, 1, 0, m[0]); checked++;
  if (exp !== tone) bad.push(w + ' ' + it.ro + ' got ' + tone + ' expected ' + exp);
});
console.log('tone-marked words checked', checked, 'mismatches', bad.length); bad.forEach((b) => console.log('  TONE?', b));

// generate questions for every unit and mode
const types = {};
TP.ORDER.forEach((u) => { const qs = TP.buildQs([u], 30); if (qs.length < 10) err(u.id + ' only ' + qs.length + ' questions'); qs.forEach((q) => { types[q.type] = (types[q.type] || 0) + 1; if (q.opts && !q.opts.some((o) => o.ok)) err(u.id + ' no correct option ' + q.type); if (q.opts && new Set(q.opts.map((o) => JSON.stringify(o.o && o.o.th ? o.o.th + o.o.en : o.o))).size !== q.opts.length) err(u.id + ' duplicate options'); }); });
console.log('question types generated', JSON.stringify(types));
['practice', 'quiz', 'test', 'rule', 'cls'].forEach((m) => { const s = TP.startSes(m, m === 'test' ? 3 : m === 'rule' || m === 'cls' ? 0 : '2-1'); if (!s || !s.qs.length) err('session ' + m); });

// no question is asked twice in one session (words, sentences, rule combos)
const qkeys = (q) => (q.items ? q.items.map((x) => x.th) : q.it ? [q.it.th] : ['r' + q.c + q.mark + q.live + q.short]).map((k) => q.type + '|' + k);
let dupRuns = 0, sessions = 0, shortRuns = [];
for (let rep = 0; rep < 8; rep++) {
  const runs = TP.ORDER.flatMap((u) => [['practice', u.id], ['quiz', u.id]]).concat([1, 2, 3, 4, 5, 6].map((l) => ['test', l]), [['rule', 0], ['cls', 0]]);
  runs.forEach(([m, id]) => { const ses = TP.startSes(m, id); sessions++; const seen = new Set(); let dup = false; ses.qs.forEach((q, qi) => { qkeys(q).forEach((k) => { if (seen.has(k)) dup = true; seen.add(k); }); const p = ses.qs[qi - 1]; if (p && q.it && p.it && q.it.th === p.it.th) dup = true; });
      const items = new Set(); let early = false; ses.qs.forEach((q) => { const ks = q.items ? q.items.map((x) => x.th) : q.it ? [q.it.th] : []; ks.forEach((k) => { if (items.has(k) && items.size < 8) early = true; items.add(k); }); }); if (early && m !== 'test') { dup = true; } if (dup) { dupRuns++; if (dupRuns < 4) console.log('  DUP', m, id, ses.qs.map((q) => q.type + ':' + qkeys(q).join('+')).join(' ')); } if (rep === 0 && ses.qs.length < ({ practice:10, quiz:12, test:20, rule:10, cls:10 })[m]) shortRuns.push(m + ' ' + id + ' ' + ses.qs.length); });
}
console.log('sessions checked', sessions, 'with a repeated question', dupRuns);
if (dupRuns) err(dupRuns + ' sessions repeat a question');
if (shortRuns.length) console.log('  shorter than usual:', shortRuns.join(', '));
const gq = TP.ORDER.flatMap((u) => TP.buildQs([u], 12)).filter((q) => q.type === 'gap');
gq.forEach((q) => { if (q.opts.filter((o) => o.ok).length !== 1 || new Set(q.opts.map((o) => o.o)).size !== q.opts.length) err('gap options ' + q.it.th); });
console.log('gap questions checked', gq.length);

// render every route
const routes = ['', 'level-1', 'level-6', 'unit-1-1', 'unit-2-5', 'unit-6-3', 'review', 'script-cons', 'script-vowels', 'script-rules', 'script-drill', 'words', 'progress', 'prefs', 'talk', 'talk-market', 'about', 'rev-extra', 'trace-0', 'trace-50', 'run-practice-1-1', 'run-quiz-1-10', 'run-test-1', 'run-rule-0', 'run-cls-0'];
const st = JSON.parse(store['thaipath.v1'] || '{}');
store['thaipath.v1'] = JSON.stringify(Object.assign(st, { settings: { lang: 'both', roman: 'auto', rate: 0.8, onboarded: true, unlockAll: true } }));
['en', 'tl', 'zh', 'zht', 'ja'].forEach((lang) => {
  const st2 = JSON.parse(store['thaipath.v1'] || '{}'); st2.settings.lang = lang; store['thaipath.v1'] = JSON.stringify(st2);
  vm.runInContext(fs.readFileSync(path.join(root, 'src/app.js'), 'utf8'), ctx);
  routes.forEach((r) => { ctx.location.hash = '#' + r; try { listeners.whashchange(); if (!html.innerHTML || html.innerHTML.length < 50) err(lang + ' empty render ' + r); if (lang !== 'en' && /undefined/.test(html.innerHTML)) err(lang + ' undefined in ' + r); } catch (e) { err(lang + ' render ' + r + ': ' + e.message); } });
});
const pr=TP.buildPrompt(); if(pr.length<500) err('prompt'); const pj=TP.parseAI('blah {"reply":{"th":"x"}} end'); if(pj.reply.th!=='x') err('parseAI'); if(!/tn falling/.test(TP.roColor('kâ'))) err('roColor');
console.log(errs ? errs + ' error(s)' : 'ALL OK');
process.exit(errs ? 1 : 0);
