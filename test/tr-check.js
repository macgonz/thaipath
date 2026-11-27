// Checks that every translation file lines up with the course data.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
const lv = process.argv.slice(2).map(Number); const levels = lv.length ? lv : [1, 2, 3, 4, 5, 6];
let errs = 0; const err = (m) => { errs++; console.log('ERR', m); };
for (let i = 1; i <= 6; i++) vm.runInContext(fs.readFileSync(path.join(root, 'src/data/l' + i + '.js'), 'utf8'), ctx);
const rows = (s) => (s || '').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//'));
for (const n of levels) {
  const f = path.join(root, 'src/data/tr' + n + '.js'); if (!fs.existsSync(f)) { err('missing tr' + n); continue; }
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: 'tr' + n + '.js' });
  const tr = ctx.THAI_TR[n], L = ctx.THAI_LEVELS.find((x) => x.id === n);
  if (!tr.t || !tr.t.zh || !tr.t.ja || !tr.d.zh || !tr.d.ja) err('L' + n + ' level title/desc');
  for (const u of L.units) {
    const x = tr.u[u.id]; if (!x) { err(u.id + ' missing'); continue; }
    if (!x.t || x.t.length !== 2) err(u.id + ' title');
    const en = rows(u.v), tv = rows(x.v);
    if (en.length !== tv.length) err(u.id + ' words ' + en.length + ' vs ' + tv.length);
    tv.forEach((l, k) => { const p = l.split('|'); if (p.length !== 2 || !p[0].trim() || !p[1].trim()) err(u.id + ' word line ' + (k + 1) + ': ' + l); });
    const es = rows(u.s), ts = rows(x.s);
    if (es.length !== ts.length) err(u.id + ' sentences ' + es.length + ' vs ' + ts.length);
    ts.forEach((l, k) => { if (l.split('|').length !== 2) err(u.id + ' sentence line ' + (k + 1)); });
    const ne = (u.n && u.n.en || []).length;
    if (!x.n || (x.n.zh || []).length !== ne || (x.n.ja || []).length !== ne) err(u.id + ' notes count (en ' + ne + ')');
    ['zh', 'ja'].forEach((lg) => (x.n && x.n[lg] || []).forEach((p, k) => { const a = (u.n.en[k].match(/\[\[/g) || []).length, b = (p.match(/\[\[/g) || []).length; if (a !== b) err(u.id + ' ' + lg + ' note ' + (k + 1) + ' Thai chips ' + a + ' vs ' + b); }));
  }
  // spot-check alignment: print 3 random pairs
  const u = L.units[Math.floor(Math.random() * L.units.length)], en = rows(u.v), tv = rows(tr.u[u.id].v);
  [0, Math.floor(en.length / 2), en.length - 1].forEach((k) => console.log('  ' + u.id, en[k].split('|')[2], '=>', tv[k]));
}
console.log(errs ? errs + ' error(s)' : 'translations line up');
process.exit(errs ? 1 : 0);
