/* ThaiPath — offline Thai course (EN / TL). Plain JS, no dependencies. */
(function () {
  'use strict';

  // ---------- i18n ----------
  const T = {
    en: {
      appName: 'ThaiPath', home: 'Learn', review: 'Review', script: 'Script', dict: 'Dictionary', progress: 'Progress', settings: 'Settings',
      level: 'Level', unit: 'Unit', units: 'units', words: 'words', locked: 'Locked', done: 'Done', current: 'Up next',
      continue: 'Continue', start: 'Start', notes: 'Lesson', vocab: 'Vocabulary', sentences: 'Sentences',
      practice: 'Practice', quiz: 'Unit quiz', best: 'Best', tapReveal: 'tap to show',
      lockedMsg: 'Finish the previous unit (quiz score 80%+) to unlock this one, or test out of the level.',
      levelTest: 'Test out of this level', levelTestDesc: 'Already know this? Score 85%+ to skip the whole level.',
      levelTestLocked: 'Complete the previous level to unlock its test.',
      qOf: 'Question {a} of {b}', check: 'Check', next: 'Continue', correct: 'Correct!', incorrect: 'Not quite',
      answerWas: 'Answer:', quit: 'Quit', finish: 'Finish',
      qTh2m: 'What does this mean?', qM2th: 'Choose the Thai for:', qListen: 'Listen and choose what you hear',
      qTone: 'Which tone is this syllable?', qCls: 'Which consonant class is this letter?', qOrder: 'Put the words in order:',
      qMatch: 'Match the pairs', qRule: 'Work out the tone:', tapPlay: 'Tap to play',
      tone_mid: 'Mid', tone_low: 'Low', tone_falling: 'Falling', tone_high: 'High', tone_rising: 'Rising',
      cls_M: 'Mid class', cls_H: 'High class', cls_L: 'Low class',
      live: 'Live syllable (long vowel or ends in m/n/ng/y/w)', deadShort: 'Dead syllable, short vowel', deadLong: 'Dead syllable, long vowel',
      noMark: 'No tone mark', markLbl: 'Tone mark',
      score: 'Score', passed: 'Passed! Next unit unlocked.', practiceDone: 'Practice complete. Words added to your review deck.',
      failed: 'You need {p}% to pass. Review the lesson and try again.', testPassed: 'Level unlocked! Great work.',
      tryAgain: 'Try again', backUnit: 'Back to lesson', nextUnit: 'Next unit', backHome: 'Home',
      due: 'cards due', reviewNow: 'Review now', noDue: 'Nothing due right now. Nice!', reviewExtra: 'Extra practice',
      deckEmpty: 'Your deck is empty. Words are added when you finish a practice or quiz.',
      showAnswer: 'Show answer', again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy', reviewDone: 'Review finished!',
      inDeck: 'in deck', mastered: 'mastered',
      searchPh: 'Search Thai, English, Tagalog or romanization…', results: 'results',
      streak: 'day streak', wordsLearned: 'Words in deck', accuracy: 'Accuracy', unitsDone: 'Units done', today: 'Answers today',
      teachLang: 'Teaching language', langEn: 'English', langTl: 'Tagalog', langBoth: 'Both',
      roman: 'Romanization', roman_auto: 'Auto (shown in Levels 1–2, then tap to show)', roman_always: 'Always show', roman_hidden: 'Hide (tap to show)',
      speed: 'Speech speed', testVoice: 'Test Thai voice', voiceOk: 'Thai voice found:', voiceNone: 'No Thai voice found on this device.',
      voiceHelp: 'iPhone/iPad: Settings › Accessibility › Spoken Content › Voices › Thai › download "Kanya". Android: Settings › System › Languages › Text-to-speech › Google engine › Install voice data › Thai. Then restart the app.',
      unlockAll: 'Unlock all units (for teachers / review)', sync: 'Move progress between devices',
      syncHelp: 'Copy this code on one device and paste it into Import on another.',
      exportBtn: 'Copy progress code', importBtn: 'Import', importPh: 'Paste progress code here', imported: 'Progress imported.',
      badCode: 'That code is not valid.', copied: 'Copied!', reset: 'Reset all progress', resetConfirm: 'Delete all progress on this device?',
      welcome: 'Welcome to ThaiPath', welcomeSub: 'A step-by-step Thai course, from your first “sawasdee” to reading the news. Works fully offline.',
      chooseLang: 'Choose your teaching language:', readTl: 'Basahin sa Tagalog', readEn: 'Read in English',
      consonants: 'Consonants', vowels: 'Vowels', toneRules: 'Tone rules', drills: 'Drills',
      clsDrill: 'Consonant class drill', ruleDrill: 'Tone rule drill', drillDesc: '10 quick questions. Repeat until it feels automatic.',
      rulesIntro: 'The tone of a syllable comes from 3 things: the class of the first consonant, whether the syllable is live or dead, and the tone mark.',
      liveH: 'Live', deadSH: 'Dead · short', deadLH: 'Dead · long',
      levelTestTitle: 'Level test', about: 'About', aboutText: 'ThaiPath works offline. Audio uses your device’s built-in Thai voice.',
      install: 'Install on your device', installText: 'iPhone/iPad (Safari): Share › Add to Home Screen. Android (Chrome): menu › Install app.'
    },
    tl: {
      appName: 'ThaiPath', home: 'Aral', review: 'Repaso', script: 'Sulat', dict: 'Diksiyonaryo', progress: 'Progreso', settings: 'Settings',
      level: 'Antas', unit: 'Yunit', units: 'yunit', words: 'salita', locked: 'Naka-lock', done: 'Tapos', current: 'Susunod',
      continue: 'Ituloy', start: 'Simulan', notes: 'Aralin', vocab: 'Bokabularyo', sentences: 'Mga Pangungusap',
      practice: 'Magsanay', quiz: 'Pagsusulit', best: 'Pinakamataas', tapReveal: 'pindutin para makita',
      lockedMsg: 'Tapusin muna ang naunang yunit (80% pataas sa pagsusulit) para mabuksan ito, o kumuha ng level test.',
      levelTest: 'Laktawan ang antas na ito', levelTestDesc: 'Alam mo na ba ito? Kumuha ng 85% pataas para laktawan ang buong antas.',
      levelTestLocked: 'Tapusin muna ang naunang antas para mabuksan ang test nito.',
      qOf: 'Tanong {a} sa {b}', check: 'Suriin', next: 'Ituloy', correct: 'Tama!', incorrect: 'Hindi pa tama',
      answerWas: 'Sagot:', quit: 'Umalis', finish: 'Tapusin',
      qTh2m: 'Ano ang ibig sabihin nito?', qM2th: 'Piliin ang Thai para sa:', qListen: 'Makinig at piliin ang narinig mo',
      qTone: 'Anong tono ang pantig na ito?', qCls: 'Anong klase ng katinig ang titik na ito?', qOrder: 'Ayusin ang mga salita:',
      qMatch: 'Pagtapatin ang magkapares', qRule: 'Alamin ang tono:', tapPlay: 'Pindutin para marinig',
      tone_mid: 'Gitna (mid)', tone_low: 'Mababa (low)', tone_falling: 'Pababa (falling)', tone_high: 'Mataas (high)', tone_rising: 'Pataas (rising)',
      cls_M: 'Gitnang klase (mid)', cls_H: 'Mataas na klase (high)', cls_L: 'Mababang klase (low)',
      live: 'Buhay na pantig (mahabang patinig o nagtatapos sa m/n/ng/y/w)', deadShort: 'Patay na pantig, maikling patinig', deadLong: 'Patay na pantig, mahabang patinig',
      noMark: 'Walang tone mark', markLbl: 'Tone mark',
      score: 'Iskor', passed: 'Pasado! Bukas na ang susunod na yunit.', practiceDone: 'Tapos ang pagsasanay. Naidagdag ang mga salita sa repaso.',
      failed: 'Kailangan ng {p}% para pumasa. Balikan ang aralin at subukang muli.', testPassed: 'Bukas na ang antas! Magaling.',
      tryAgain: 'Subukang muli', backUnit: 'Bumalik sa aralin', nextUnit: 'Susunod na yunit', backHome: 'Home',
      due: 'kard na dapat repasuhin', reviewNow: 'Magrepaso na', noDue: 'Wala pang dapat repasuhin. Ayos!', reviewExtra: 'Dagdag na pagsasanay',
      deckEmpty: 'Wala pang laman ang deck mo. Nadadagdag ang mga salita kapag natapos mo ang pagsasanay o pagsusulit.',
      showAnswer: 'Ipakita ang sagot', again: 'Ulitin', hard: 'Mahirap', good: 'Ayos', easy: 'Madali', reviewDone: 'Tapos ang repaso!',
      inDeck: 'sa deck', mastered: 'kabisado na',
      searchPh: 'Maghanap sa Thai, Ingles, Tagalog o romanisasyon…', results: 'resulta',
      streak: 'araw na sunod-sunod', wordsLearned: 'Salita sa deck', accuracy: 'Katumpakan', unitsDone: 'Tapos na yunit', today: 'Sagot ngayong araw',
      teachLang: 'Wika ng pagtuturo', langEn: 'English', langTl: 'Tagalog', langBoth: 'Pareho',
      roman: 'Romanisasyon', roman_auto: 'Auto (ipinapakita sa Antas 1–2, pagkatapos pindutin para makita)', roman_always: 'Laging ipakita', roman_hidden: 'Itago (pindutin para makita)',
      speed: 'Bilis ng boses', testVoice: 'Subukan ang boses na Thai', voiceOk: 'May boses na Thai:', voiceNone: 'Walang boses na Thai sa device na ito.',
      voiceHelp: 'iPhone/iPad: Settings › Accessibility › Spoken Content › Voices › Thai › i-download ang "Kanya". Android: Settings › System › Languages › Text-to-speech › Google engine › Install voice data › Thai. Pagkatapos, i-restart ang app.',
      unlockAll: 'Buksan lahat ng yunit (para sa guro / repaso)', sync: 'Ilipat ang progreso sa ibang device',
      syncHelp: 'Kopyahin ang code sa isang device at i-paste sa Import sa iba.',
      exportBtn: 'Kopyahin ang progress code', importBtn: 'I-import', importPh: 'I-paste dito ang progress code', imported: 'Na-import ang progreso.',
      badCode: 'Hindi tama ang code.', copied: 'Nakopya!', reset: 'Burahin lahat ng progreso', resetConfirm: 'Burahin lahat ng progreso sa device na ito?',
      welcome: 'Maligayang pagdating sa ThaiPath', welcomeSub: 'Hakbang-hakbang na kurso sa Thai, mula sa unang “sawasdee” hanggang sa pagbabasa ng balita. Gumagana kahit offline.',
      chooseLang: 'Piliin ang wika ng pagtuturo:', readTl: 'Basahin sa Tagalog', readEn: 'Read in English',
      consonants: 'Katinig', vowels: 'Patinig', toneRules: 'Tuntunin ng tono', drills: 'Drill',
      clsDrill: 'Drill sa klase ng katinig', ruleDrill: 'Drill sa tuntunin ng tono', drillDesc: '10 mabilis na tanong. Ulitin hanggang maging awtomatiko.',
      rulesIntro: 'Ang tono ng pantig ay galing sa 3 bagay: ang klase ng unang katinig, kung buhay o patay ang pantig, at ang tone mark.',
      liveH: 'Buhay', deadSH: 'Patay · maikli', deadLH: 'Patay · mahaba',
      levelTestTitle: 'Level test', about: 'Tungkol', aboutText: 'Gumagana ang ThaiPath nang offline. Ginagamit ng audio ang built-in na boses na Thai ng device mo.',
      install: 'I-install sa device', installText: 'iPhone/iPad (Safari): Share › Add to Home Screen. Android (Chrome): menu › Install app.'
    }
  };

  // ---------- data ----------
  const LEVELS = window.THAI_LEVELS || [];
  const UNIT = {}, ORDER = [], ALL = [], KEY = {};
  const rows = (s) => (s || '').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).map((l) => l.split('|').map((x) => x.trim()));
  LEVELS.forEach((lv) => {
    lv.units.forEach((u, ui) => {
      u.level = lv.id; u.idx = ui; u.g = ORDER.length; ORDER.push(u); UNIT[u.id] = u;
      u.items = rows(u.v).map((r) => ({ th: r[0], ro: r[1] || '', en: r[2] || '', tl: r[3] || r[2] || '', x: r[4] || '', say: r[5] || '', unit: u.id }));
      u.items.forEach((it) => { it.key = it.th + '|' + it.ro; if (!KEY[it.key]) KEY[it.key] = it; ALL.push(it); });
      u.sents = rows(u.s).map((r) => { const tok = r[0].split('·').map((x) => x.trim()).filter(Boolean); return { tok, th: tok.join(''), ro: r[1] || '', en: r[2] || '', tl: r[3] || r[2] || '', unit: u.id, key: tok.join('') + '|' + r[1] }; });
    });
  });

  // ---------- state ----------
  const SKEY = 'thaipath.v1';
  const DEF = () => ({ settings: { lang: 'en', roman: 'auto', rate: 0.8, unlockAll: false, onboarded: false }, units: {}, srs: {}, tested: {}, stats: { days: {}, ok: 0, n: 0 } });
  let S = DEF();
  try { const raw = localStorage.getItem(SKEY); if (raw) S = Object.assign(DEF(), JSON.parse(raw)); S.settings = Object.assign(DEF().settings, S.settings); } catch (e) { /* storage unavailable */ }
  const save = () => { try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };

  const L = () => (S.settings.lang === 'tl' ? 'tl' : 'en');
  const t = (k, vars) => { let s = (T[L()][k] != null ? T[L()][k] : T.en[k]) || k; if (vars) Object.keys(vars).forEach((v) => { s = s.replace('{' + v + '}', vars[v]); }); return s; };
  const tx = (o) => (o ? (L() === 'tl' ? o.tl || o.en : o.en) : '');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const DAY = 86400000;
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  // meaning text for an item
  const mean = (it) => { const l = S.settings.lang; if (l === 'tl') return it.tl; if (l === 'both' && it.tl && it.tl !== it.en) return it.en + ' · ' + it.tl; return it.en; };
  const meanHTML = (it) => { const l = S.settings.lang; if (l === 'both' && it.tl && it.tl !== it.en) return esc(it.en) + '<span class="tl"> · ' + esc(it.tl) + '</span>'; return esc(mean(it)); };
  const showRo = (lvl) => S.settings.roman === 'always' || (S.settings.roman === 'auto' && lvl <= 2);
  const roHTML = (ro, lvl) => (!ro ? '' : showRo(lvl) ? '<span class="ro">' + esc(ro) + '</span>' : '<span class="ro hid" data-act="reveal" data-ro="' + esc(ro) + '">' + esc(t('tapReveal')) + '</span>');

  // tone from romanization diacritics (single syllables only)
  function toneOf(ro) {
    if (!ro) return null;
    const n = ro.normalize('NFD').toLowerCase();
    if (!/^[a-zɛɔəʉŋ̀-ͯ]+$/.test(n)) return null;
    const m = n.match(/[̀́̂̌]/g);
    if (m && m.length > 1) return null;
    if (!m) return 'mid';
    return { '̀': 'low', '́': 'high', '̂': 'falling', '̌': 'rising' }[m[0]];
  }
  const TONES = ['mid', 'low', 'falling', 'high', 'rising'];

  function toneRule(c, live, short, mark) {
    if (mark === '่') return c === 'L' ? 'falling' : 'low';
    if (mark === '้') return c === 'L' ? 'high' : 'falling';
    if (mark === '๊') return 'high';
    if (mark === '๋') return 'rising';
    if (c === 'M') return live ? 'mid' : 'low';
    if (c === 'H') return live ? 'rising' : 'low';
    return live ? 'mid' : short ? 'high' : 'falling';
  }
  const MARKN = { '': 'noMark', '่': 'ไม้เอก (mái èek) ่', '้': 'ไม้โท (mái thoo) ้', '๊': 'ไม้ตรี (mái trii) ๊', '๋': 'ไม้จัตวา (mái jàttawaa) ๋' };

  // ---------- speech ----------
  let thVoice = null;
  const capTTS = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech;
  function loadVoices() { try { const vs = window.speechSynthesis ? speechSynthesis.getVoices() : []; thVoice = vs.find((v) => /^th([-_]|$)/i.test(v.lang)) || null; } catch (e) { thVoice = null; } }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (route()[0] === 'settings') render(); }; }
  const hasTTS = () => !!capTTS() || !!thVoice;
  function speak(text) {
    if (!text) return;
    const rate = +S.settings.rate || 0.8;
    const p = capTTS();
    if (p) { try { p.stop && p.stop(); p.speak({ text, lang: 'th-TH', rate, category: 'playback' }); } catch (e) { /* ignore */ } return; }
    if (!window.speechSynthesis) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'th-TH'; if (thVoice) u.voice = thVoice; u.rate = rate; speechSynthesis.speak(u); } catch (e) { /* ignore */ }
  }
  const spk = (txt, big) => '<button class="spk' + (big ? ' big' : '') + '" data-act="say" data-say="' + esc(txt) + '" aria-label="play">🔊</button>';
  const sayOf = (it) => it.say || it.th.replace(/[–\-]/g, 'อ');

  // ---------- progress helpers ----------
  const unitDone = (u) => !!((S.units[u.id] && S.units[u.id].done) || S.tested[u.level]);
  const unitOpen = (u) => S.settings.unlockAll || u.g === 0 || unitDone(u) || unitDone(ORDER[u.g - 1]) || S.tested[u.level];
  const levelDone = (lv) => lv.units.every(unitDone);
  const levelTestOpen = (lv) => S.settings.unlockAll || lv.id === LEVELS[0].id || levelDone(LEVELS[LEVELS.indexOf(lv) - 1]);
  const nextUnit = () => ORDER.find((u) => !unitDone(u));
  const INT = [0, 1, 2, 4, 8, 16, 32, 64, 120];
  const dueKeys = () => { const now = Date.now(); return Object.keys(S.srs).filter((k) => KEY[k] && S.srs[k].due <= now); };
  function addToDeck(items, box) {
    items.forEach((it) => { if (!S.srs[it.key]) S.srs[it.key] = { b: box || 1, due: Date.now() + (INT[box || 1] * DAY) }; });
  }
  function grade(it, ok) {
    S.stats.n++; if (ok) S.stats.ok++;
    const d = today(); S.stats.days[d] = (S.stats.days[d] || 0) + 1;
    if (it && it.key && S.srs[it.key]) { const c = S.srs[it.key]; if (ok) { c.b = Math.min(c.b + 1, 8); c.due = Date.now() + INT[c.b] * DAY; } else { c.b = 1; c.due = Date.now(); } }
    save();
  }
  function streak() {
    let n = 0; const d = new Date();
    const key = (x) => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
    if (!S.stats.days[key(d)]) d.setDate(d.getDate() - 1);
    while (S.stats.days[key(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  // ---------- routing ----------
  const app = document.getElementById('app');
  const route = () => (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean).map(decodeURIComponent);
  const go = (h) => { location.hash = '#/' + h; };
  window.addEventListener('hashchange', () => { SES = SES && route()[0] === 'run' ? SES : null; render(); window.scrollTo(0, 0); });

  function shell(title, body, opts) {
    opts = opts || {};
    const r = route()[0] || '';
    const tab = (h, icon, k) => '<a href="#/' + h + '" class="tab' + ((r === h || (h === '' && ['', 'level', 'unit'].includes(r))) ? ' on' : '') + '"><span class="ti">' + icon + '</span><span>' + esc(t(k)) + '</span></a>';
    const romanIcon = { auto: 'Aa', always: 'Ab', hidden: 'ก' }[S.settings.roman];
    return '<header class="top">' +
      (opts.back ? '<a class="ib" href="#/' + opts.back + '" aria-label="back">‹</a>' : '<span class="logo">ไทย</span>') +
      '<h1>' + esc(title) + '</h1>' +
      '<button class="ib small" data-act="romanCycle" title="' + esc(t('roman')) + '">' + romanIcon + '</button>' +
      '<a class="ib" href="#/settings" aria-label="settings">⚙︎</a></header>' +
      '<main class="wrap">' + body + '</main>' +
      (opts.nonav ? '' : '<nav class="nav">' + tab('', '📚', 'home') + tab('review', '🔁', 'review') + tab('script', 'ก', 'script') + tab('dict', '🔎', 'dict') + tab('progress', '📈', 'progress') + '</nav>');
  }

  function render() {
    const r = route();
    if (!S.settings.onboarded) { app.innerHTML = viewWelcome(); return; }
    let html;
    switch (r[0]) {
      case 'level': html = viewLevel(LEVELS.find((l) => String(l.id) === r[1])); break;
      case 'unit': html = viewUnit(UNIT[r[1]]); break;
      case 'run': html = viewRun(r[1], r[2]); break;
      case 'review': html = viewReview(); break;
      case 'rev': html = viewRev(r[1]); break;
      case 'script': html = viewScript(r[1] || 'cons'); break;
      case 'dict': html = viewDict(); break;
      case 'progress': html = viewProgress(); break;
      case 'settings': html = viewSettings(); break;
      default: html = viewHome();
    }
    app.innerHTML = html;
    const q = document.getElementById('dq'); if (q) { q.value = DQ; dictSearch(); }
    if (SES && SES.autoplay) { SES.autoplay = false; setTimeout(() => speak(SES.autoplayText), 250); }
  }

  // ---------- views ----------
  function viewWelcome() {
    return '<main class="wrap welcome"><div class="hero-th">สวัสดี</div><h1>' + esc(t('welcome')) + '</h1><p>' + esc(t('welcomeSub')) + '</p>' +
      '<p class="muted">' + esc(t('chooseLang')) + '</p><div class="stack">' +
      '<button class="btn" data-act="onboard" data-v="en">English</button>' +
      '<button class="btn" data-act="onboard" data-v="tl">Tagalog</button>' +
      '<button class="btn ghost" data-act="onboard" data-v="both">English + Tagalog</button></div></main>';
  }

  function viewHome() {
    const nu = nextUnit(), dk = dueKeys().length, st = streak();
    let b = '<section class="hero"><div class="chips"><span class="chip">🔥 ' + st + ' ' + esc(t('streak')) + '</span><span class="chip">🃏 ' + Object.keys(S.srs).length + ' ' + esc(t('inDeck')) + '</span></div>';
    if (nu) b += '<a class="card cta" href="#/unit/' + nu.id + '"><div class="muted small">' + esc(t('continue')) + ' · ' + esc(t('level')) + ' ' + nu.level + '</div><div class="ctitle">' + esc(tx(nu.t)) + '</div><div class="go">▶</div></a>';
    if (dk) b += '<a class="card due" href="#/review">🔁 <b>' + dk + '</b> ' + esc(t('due')) + '</a>';
    b += '</section>';
    LEVELS.forEach((lv) => {
      const d = lv.units.filter(unitDone).length, pct = Math.round(100 * d / lv.units.length);
      b += '<a class="card level lv' + lv.id + '" href="#/level/' + lv.id + '"><div class="lvnum">' + lv.id + '</div><div class="lvbody"><div class="ctitle">' + esc(tx(lv.t)) + '</div><div class="muted small">' + esc(tx(lv.d)) + '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div><div class="muted small">' + d + '/' + lv.units.length + ' ' + esc(t('units')) + (S.tested[lv.id] ? ' · ✓' : '') + '</div></div></a>';
    });
    return shell(t('appName'), b);
  }

  function viewLevel(lv) {
    if (!lv) return viewHome();
    let b = '<p class="muted">' + esc(tx(lv.d)) + '</p>';
    lv.units.forEach((u) => {
      const done = unitDone(u), open = unitOpen(u), best = S.units[u.id] && S.units[u.id].best;
      const icon = done ? '✓' : open ? '▶' : '🔒';
      b += '<a class="card unit' + (open ? '' : ' locked') + (done ? ' done' : '') + '" href="#/unit/' + u.id + '"><span class="uicon">' + icon + '</span><div class="ubody"><div class="ctitle">' + (u.idx + 1) + '. ' + esc(tx(u.t)) + '</div><div class="muted small">' + u.items.length + ' ' + esc(t('words')) + (u.sents.length ? ' · ' + u.sents.length + ' ' + esc(t('sentences')).toLowerCase() : '') + (best ? ' · ' + esc(t('best')) + ' ' + best + '%' : '') + '</div></div></a>';
    });
    if (!S.tested[lv.id] && !levelDone(lv)) {
      b += '<div class="card test"><div class="ctitle">🎯 ' + esc(t('levelTest')) + '</div><p class="muted small">' + esc(levelTestOpen(lv) ? t('levelTestDesc') : t('levelTestLocked')) + '</p>' +
        (levelTestOpen(lv) ? '<a class="btn" href="#/run/test/' + lv.id + '">' + esc(t('start')) + '</a>' : '') + '</div>';
    }
    return shell(t('level') + ' ' + lv.id + ' · ' + tx(lv.t), b, { back: '' });
  }

  let NOTE_ALT = false;
  function md(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[\[(.+?)\]\]/g, (m, inner) => {
      const p = inner.split('|');
      return '<span class="thchip" data-act="say" data-say="' + p[0] + '">' + p[0] + (p[1] ? ' <small class="ro' + (showRoCur ? '' : ' hid') + '"' + (showRoCur ? '' : ' data-act="reveal" data-ro="' + p[1] + '"') + '>' + (showRoCur ? p[1] : '…') + '</small>' : '') + '</span>';
    });
  }
  let showRoCur = true;

  function viewUnit(u) {
    if (!u) return viewHome();
    const lv = LEVELS.find((l) => l.id === u.level);
    if (!unitOpen(u)) return shell(tx(u.t), '<div class="card"><p>🔒 ' + esc(t('lockedMsg')) + '</p><a class="btn" href="#/level/' + u.level + '">' + esc(t('level')) + ' ' + u.level + '</a></div>', { back: 'level/' + u.level });
    showRoCur = showRo(u.level);
    S.units[u.id] = S.units[u.id] || {}; S.units[u.id].seen = 1; save();
    let notes = u.n ? (S.settings.lang === 'both' && NOTE_ALT ? u.n.tl : (L() === 'tl' ? u.n.tl : u.n.en)) || u.n.en : [];
    let b = '<div class="muted small crumbs">' + esc(t('level')) + ' ' + u.level + ' · ' + esc(tx(lv.t)) + ' · ' + esc(t('unit')) + ' ' + (u.idx + 1) + '</div>';
    if (notes && notes.length) {
      b += '<section class="card notes"><h2>📖 ' + esc(t('notes')) + '</h2>' + notes.map((p) => '<p>' + md(p) + '</p>').join('') +
        (S.settings.lang === 'both' ? '<button class="link" data-act="noteAlt">' + esc(NOTE_ALT ? t('readEn') : t('readTl')) + '</button>' : '') + '</section>';
    }
    const isGlyph = u.kind === 'glyph';
    b += '<h2 class="sec">' + esc(isGlyph ? (u.vow ? t('vowels') : t('consonants')) : t('vocab')) + '</h2><div class="' + (isGlyph ? 'glyphs' : 'list') + '">';
    u.items.forEach((it) => {
      if (isGlyph) {
        b += '<div class="glyph' + (it.x ? ' c' + it.x : '') + '" data-act="say" data-say="' + esc(sayOf(it)) + '"><div class="gl">' + esc(it.th) + '</div><div class="ro">' + esc(it.ro) + '</div><div class="small">' + meanHTML(it) + '</div>' + (it.x ? '<div class="badge">' + esc(t('cls_' + it.x)) + '</div>' : '') + '</div>';
      } else {
        b += '<div class="item" data-act="say" data-say="' + esc(sayOf(it)) + '"><div class="th">' + esc(it.th) + '</div><div class="meta">' + roHTML(it.ro, u.level) + '<div class="mn">' + meanHTML(it) + '</div></div><span class="spk">🔊</span></div>';
      }
    });
    b += '</div>';
    if (u.sents.length) {
      b += '<h2 class="sec">' + esc(t('sentences')) + '</h2><div class="list">';
      u.sents.forEach((s) => { b += '<div class="item sent" data-act="say" data-say="' + esc(s.th) + '"><div class="th">' + esc(s.tok.join(' ')) + '</div><div class="meta">' + roHTML(s.ro, u.level) + '<div class="mn">' + meanHTML(s) + '</div></div><span class="spk">🔊</span></div>'; });
      b += '</div>';
    }
    const best = S.units[u.id] && S.units[u.id].best;
    b += '<div class="actions sticky"><a class="btn ghost" href="#/run/practice/' + u.id + '">✏️ ' + esc(t('practice')) + '</a><a class="btn" href="#/run/quiz/' + u.id + '">🏁 ' + esc(t('quiz')) + (best ? ' · ' + best + '%' : '') + '</a></div>';
    return shell(tx(u.t), b, { back: 'level/' + u.level });
  }

  // ---------- question engine ----------
  let SES = null;
  const MODE_N = { practice: 10, quiz: 12, test: 20, rule: 10, cls: 10 };
  function scriptCons() { return ALL.filter((i) => /^[MHL]$/.test(i.x)); }

  function distract(it, pool, n, f) {
    const key = f || ((x) => mean(x));
    const seen = new Set([key(it)]); const out = [];
    for (const c of shuffle(pool)) { const k = key(c); if (!seen.has(k) && c.th !== it.th) { seen.add(k); out.push(c); if (out.length >= n) break; } }
    if (out.length < n) for (const c of shuffle(ALL)) { const k = key(c); if (!seen.has(k) && c.th !== it.th) { seen.add(k); out.push(c); if (out.length >= n) break; } }
    return out;
  }

  function availTypes(u) {
    const ty = [];
    if (u.items.length >= 2) { ty.push(['th2m', 3], ['m2th', 2]); if (hasTTS()) ty.push(['listen', 2]); }
    if (u.items.filter((i) => toneOf(i.ro)).length >= 3 && u.kind !== 'glyph') ty.push(['tone', u.level === 2 ? 3 : 1]);
    if (u.items.some((i) => /^[MHL]$/.test(i.x))) ty.push(['cls', 3]);
    if (u.sents.some((s) => s.tok.length >= 3)) ty.push(['order', 3]);
    if (u.items.length >= 4) ty.push(['match', 1]);
    if (u.rule) ty.push(['rule', 3]);
    return ty;
  }
  const wpick = (ty) => { const tot = ty.reduce((a, b) => a + b[1], 0); let r = Math.random() * tot; for (const x of ty) { r -= x[1]; if (r <= 0) return x[0]; } return ty[0][0]; };

  function makeQ(type, u, used) {
    const lvlPool = (LEVELS.find((l) => l.id === u.level) || { units: [u] }).units.flatMap((x) => x.items);
    const fresh = (arr) => { const f = arr.filter((x) => !used.has(x.key)); const it = pick(f.length ? f : arr); used.add(it.key); return it; };
    if (type === 'th2m' || type === 'm2th' || type === 'listen') {
      const it = fresh(u.items);
      const dis = distract(it, u.items.length >= 4 ? u.items : lvlPool, 3, type === 'th2m' ? null : (x) => x.th);
      return { type, u, it, opts: shuffle([it].concat(dis)).map((o) => ({ o, ok: o === it })) };
    }
    if (type === 'tone') { const it = fresh(u.items.filter((i) => toneOf(i.ro))); return { type, u, it, ans: toneOf(it.ro), opts: TONES.map((x) => ({ o: x, ok: x === toneOf(it.ro) })) }; }
    if (type === 'cls') { const it = fresh(u.items.filter((i) => /^[MHL]$/.test(i.x))); return { type, u, it, opts: ['M', 'H', 'L'].map((x) => ({ o: x, ok: x === it.x })) }; }
    if (type === 'order') { const ss = u.sents.filter((s) => s.tok.length >= 3); const s = ss.filter((x) => !used.has(x.key)); const it = pick(s.length ? s : ss); used.add(it.key); return { type, u, it, bank: shuffle(it.tok.map((w, i) => ({ w, i }))), built: [] }; }
    if (type === 'match') { const items = shuffle(u.items).slice(0, 4); return { type, u, items, left: shuffle(items), right: shuffle(items), sel: null, got: [], miss: 0 }; }
    if (type === 'rule') {
      const c = pick(['M', 'M', 'H', 'L']); const marks = c === 'M' ? ['', '', '่', '้', '๊', '๋'] : ['', '', '่', '้'];
      const mark = pick(marks); const live = mark ? Math.random() < 0.6 : Math.random() < 0.4; const short = Math.random() < 0.5;
      const ans = toneRule(c, live, short, mark);
      return { type, u, c, mark, live, short, ans, opts: TONES.map((x) => ({ o: x, ok: x === ans })) };
    }
  }

  function buildQs(units, n, force) {
    const qs = [], used = new Set();
    let guard = 0;
    while (qs.length < n && guard++ < n * 5) {
      const u = pick(units); const ty = force ? [[force, 1]] : availTypes(u); if (!ty.length) continue;
      const type = wpick(ty); const last = qs[qs.length - 1];
      if (last && last.type === type && ty.length > 2 && Math.random() < 0.6) continue;
      const q = makeQ(type, u, used); if (q) qs.push(q);
    }
    return qs;
  }

  function startSes(mode, id) {
    let units, force = null, title, back;
    if (mode === 'test') { const lv = LEVELS.find((l) => String(l.id) === String(id)); units = lv.units; title = t('levelTestTitle') + ' · ' + t('level') + ' ' + lv.id; back = 'level/' + lv.id; }
    else if (mode === 'rule') { units = [{ id: 'rule', level: 2, items: [], sents: [], rule: 1 }]; force = 'rule'; title = t('ruleDrill'); back = 'script/drill'; }
    else if (mode === 'cls') { units = [{ id: 'cls', level: 2, items: scriptCons(), sents: [] }]; force = 'cls'; title = t('clsDrill'); back = 'script/drill'; }
    else { const u = UNIT[id]; if (!u) return null; units = [u]; title = tx(u.t); back = 'unit/' + u.id; }
    const qs = buildQs(units, MODE_N[mode] || 10, force);
    return { mode, id, qs, i: 0, ok: 0, total: qs.length, state: 'ask', title, back, retried: new Set() };
  }

  function viewRun(mode, id) {
    if (!SES || SES.mode !== mode || String(SES.id) !== String(id)) SES = startSes(mode, id);
    if (!SES || !SES.qs.length) return viewHome();
    if (SES.i >= SES.qs.length) return viewResult();
    const q = SES.qs[SES.i];
    const pct = Math.round(100 * SES.i / SES.qs.length);
    let b = '<div class="runbar"><a class="ib" href="#/' + SES.back + '" aria-label="quit">✕</a><div class="bar grow"><i style="width:' + pct + '%"></i></div><span class="small muted">' + (SES.i + 1) + '/' + SES.qs.length + '</span></div>';
    b += '<section class="q">' + renderQ(q) + '</section>';
    if (SES.state === 'fb') {
      b += '<div class="fb ' + (SES.lastOk ? 'ok' : 'bad') + '"><div class="fbt">' + esc(SES.lastOk ? t('correct') : t('incorrect')) + '</div>' + (SES.fbHTML || '') + '<button class="btn" data-act="next">' + esc(t('next')) + '</button></div>';
    }
    return '<main class="wrap run">' + b + '</main>';
  }

  function optBtn(i, label, cls) { return '<button class="opt ' + (cls || '') + '" data-act="ans" data-i="' + i + '"' + (SES.state === 'fb' ? ' disabled' : '') + '>' + label + '</button>'; }
  function stateCls(q, i) { if (SES.state !== 'fb') return ''; if (q.opts[i].ok) return 'right'; if (SES.chosen === i) return 'wrong'; return 'dim'; }

  function renderQ(q) {
    const lvl = q.u.level || 1;
    switch (q.type) {
      case 'th2m':
        if (SES.state === 'ask' && !SES.played) { SES.autoplay = true; SES.autoplayText = sayOf(q.it); SES.played = true; }
        return '<p class="qh">' + esc(t('qTh2m')) + '</p><div class="prompt"><div class="pth">' + esc(q.it.th) + '</div>' + roHTML(q.it.ro, lvl) + spk(sayOf(q.it)) + '</div><div class="opts">' + q.opts.map((o, i) => optBtn(i, meanHTML(o.o), stateCls(q, i))).join('') + '</div>';
      case 'm2th':
        return '<p class="qh">' + esc(t('qM2th')) + '</p><div class="prompt"><div class="pmean">' + meanHTML(q.it) + '</div></div><div class="opts">' + q.opts.map((o, i) => optBtn(i, '<span class="oth">' + esc(o.o.th) + '</span>' + (showRo(lvl) || SES.state === 'fb' ? '<span class="ro">' + esc(o.o.ro) + '</span>' : ''), stateCls(q, i))).join('') + '</div>';
      case 'listen':
        if (SES.state === 'ask' && !SES.played) { SES.autoplay = true; SES.autoplayText = sayOf(q.it); SES.played = true; }
        return '<p class="qh">' + esc(t('qListen')) + '</p><div class="prompt">' + spk(sayOf(q.it), true) + '<div class="small muted">' + esc(t('tapPlay')) + '</div></div><div class="opts">' + q.opts.map((o, i) => optBtn(i, '<span class="oth">' + esc(o.o.th) + '</span>', stateCls(q, i))).join('') + '</div>';
      case 'tone':
        return '<p class="qh">' + esc(t('qTone')) + '</p><div class="prompt"><div class="pth">' + esc(q.it.th) + '</div><div class="mn small">' + meanHTML(q.it) + '</div>' + spk(sayOf(q.it)) + '</div><div class="opts tones">' + q.opts.map((o, i) => optBtn(i, esc(t('tone_' + o.o)), stateCls(q, i))).join('') + '</div>';
      case 'cls':
        return '<p class="qh">' + esc(t('qCls')) + '</p><div class="prompt"><div class="pth huge">' + esc(q.it.th) + '</div><span class="ro">' + esc(q.it.ro) + '</span>' + spk(sayOf(q.it)) + '</div><div class="opts">' + q.opts.map((o, i) => optBtn(i, esc(t('cls_' + o.o)), stateCls(q, i) + ' c' + o.o)).join('') + '</div>';
      case 'rule':
        return '<p class="qh">' + esc(t('qRule')) + '</p><div class="prompt rule"><div><b>' + esc(t('cls_' + q.c)) + '</b></div><div>' + esc(q.live ? t('live') : q.short ? t('deadShort') : t('deadLong')) + '</div><div>' + esc(t('markLbl')) + ': <b>' + esc(q.mark ? MARKN[q.mark] : t('noMark')) + '</b></div></div><div class="opts tones">' + q.opts.map((o, i) => optBtn(i, esc(t('tone_' + o.o)), stateCls(q, i))).join('') + '</div>';
      case 'order': {
        const fb = SES.state === 'fb';
        return '<p class="qh">' + esc(t('qOrder')) + '</p><div class="prompt"><div class="pmean">' + meanHTML(q.it) + '</div></div>' +
          '<div class="built">' + (q.built.length ? q.built.map((bi, k) => '<button class="tile on" data-act="untile" data-k="' + k + '"' + (fb ? ' disabled' : '') + '>' + esc(q.bank[bi].w) + '</button>').join('') : '<span class="muted small">…</span>') + '</div>' +
          '<div class="bank">' + q.bank.map((x, i) => q.built.includes(i) ? '<span class="tile ghosted">' + esc(x.w) + '</span>' : '<button class="tile" data-act="tile" data-i="' + i + '"' + (fb ? ' disabled' : '') + '>' + esc(x.w) + '</button>').join('') + '</div>' +
          (fb ? '' : '<button class="btn" data-act="checkOrder"' + (q.built.length === q.bank.length ? '' : ' disabled') + '>' + esc(t('check')) + '</button>');
      }
      case 'match':
        return '<p class="qh">' + esc(t('qMatch')) + '</p><div class="match"><div class="col">' + q.left.map((it, i) => '<button class="mt' + (q.got.includes(it.key) ? ' got' : '') + (q.sel && q.sel.s === 'L' && q.sel.i === i ? ' sel' : '') + '" data-act="mL" data-i="' + i + '"' + (q.got.includes(it.key) ? ' disabled' : '') + '><span class="oth">' + esc(it.th) + '</span></button>').join('') + '</div><div class="col">' +
          q.right.map((it, i) => '<button class="mt' + (q.got.includes(it.key) ? ' got' : '') + (q.sel && q.sel.s === 'R' && q.sel.i === i ? ' sel' : '') + '" data-act="mR" data-i="' + i + '"' + (q.got.includes(it.key) ? ' disabled' : '') + '>' + meanHTML(it) + '</button>').join('') + '</div></div>';
    }
    return '';
  }

  function feedback(ok, q) {
    SES.state = 'fb'; SES.lastOk = ok;
    let h = '';
    if (q.it) h = '<div class="fbans"><span class="fth">' + esc(q.it.tok ? q.it.tok.join(' ') : q.it.th) + '</span> <span class="ro">' + esc(q.it.ro) + '</span><div>' + meanHTML(q.it) + '</div>' + spk(q.it.tok ? q.it.th : sayOf(q.it)) + '</div>';
    if (q.type === 'tone' && !ok) h = '<div class="fbans">' + esc(t('answerWas')) + ' <b>' + esc(t('tone_' + q.ans)) + '</b> · <span class="ro">' + esc(q.it.ro) + '</span></div>';
    if (q.type === 'rule') h = '<div class="fbans">' + esc(t('answerWas')) + ' <b>' + esc(t('tone_' + q.ans)) + '</b></div>';
    SES.fbHTML = h;
    if (ok) SES.ok++;
    else if (SES.mode === 'practice' && !SES.retried.has(SES.i)) { SES.retried.add(SES.qs.length); const c = Object.assign({}, q); if (c.type === 'order') c.built = []; if (c.type === 'match') { c.got = []; c.miss = 0; c.sel = null; } SES.qs.push(c); }
    const it = q.it && !q.it.tok ? q.it : null; grade(it, ok);
    try { if (navigator.vibrate) navigator.vibrate(ok ? 15 : [30, 40, 30]); } catch (e) { /* ignore */ }
    if (ok && q.it) speak(q.it.tok ? q.it.th : sayOf(q.it));
  }

  function viewResult() {
    const s = SES, base = s.mode === 'practice' ? s.qs.length : s.total;
    const pct = Math.round(100 * s.ok / Math.max(1, base));
    const need = s.mode === 'test' ? 85 : 80;
    let msg = '', btns = '';
    if (!s.saved) {
      s.saved = true;
      if (s.mode === 'quiz') { const u = UNIT[s.id]; const st = S.units[u.id] = S.units[u.id] || {}; st.best = Math.max(st.best || 0, pct); if (pct >= need) { st.done = true; addToDeck(u.items.concat(u.sents.length ? [] : [])); } }
      if (s.mode === 'practice') { addToDeck(UNIT[s.id].items); }
      if (s.mode === 'test' && pct >= need) { const lv = LEVELS.find((l) => String(l.id) === String(s.id)); S.tested[lv.id] = true; addToDeck(lv.units.flatMap((u) => u.items), 3); }
      save();
    }
    if (s.mode === 'quiz') {
      const u = UNIT[s.id]; const nx = ORDER[u.g + 1];
      if (pct >= need) { msg = t('passed'); btns = (nx ? '<a class="btn" href="#/unit/' + nx.id + '">' + esc(t('nextUnit')) + ' ▶</a>' : '') + '<a class="btn ghost" href="#/level/' + u.level + '">' + esc(t('level')) + ' ' + u.level + '</a>'; }
      else { msg = t('failed', { p: need }); btns = '<button class="btn" data-act="retry">' + esc(t('tryAgain')) + '</button><a class="btn ghost" href="#/unit/' + u.id + '">' + esc(t('backUnit')) + '</a>'; }
    } else if (s.mode === 'practice') {
      msg = t('practiceDone'); btns = '<a class="btn" href="#/run/quiz/' + s.id + '">🏁 ' + esc(t('quiz')) + '</a><button class="btn ghost" data-act="retry">' + esc(t('practice')) + '</button><a class="btn ghost" href="#/unit/' + s.id + '">' + esc(t('backUnit')) + '</a>';
    } else if (s.mode === 'test') {
      if (pct >= need) { msg = t('testPassed'); btns = '<a class="btn" href="#/level/' + s.id + '">' + esc(t('level')) + ' ' + s.id + '</a>'; }
      else { msg = t('failed', { p: need }); btns = '<button class="btn" data-act="retry">' + esc(t('tryAgain')) + '</button><a class="btn ghost" href="#/level/' + s.id + '">' + esc(t('level')) + ' ' + s.id + '</a>'; }
    } else { msg = ''; btns = '<button class="btn" data-act="retry">' + esc(t('tryAgain')) + '</button><a class="btn ghost" href="#/script/drill">' + esc(t('drills')) + '</a>'; }
    const emoji = pct >= need ? '🎉' : pct >= 50 ? '💪' : '📘';
    return '<main class="wrap result"><div class="big-emoji">' + emoji + '</div><h1>' + esc(t('score')) + ': ' + pct + '%</h1><p class="small muted">' + s.ok + ' / ' + base + '</p><p>' + esc(msg) + '</p><div class="stack">' + btns + '</div></main>';
  }

  // ---------- review (SRS) ----------
  let REV = null;
  function viewReview() {
    const dk = dueKeys(), deck = Object.keys(S.srs).filter((k) => KEY[k]);
    const mastered = deck.filter((k) => S.srs[k].b >= 5).length;
    let b = '<div class="card center"><div class="bignum">' + dk.length + '</div><div class="muted">' + esc(t('due')) + '</div>';
    if (!deck.length) b += '<p>' + esc(t('deckEmpty')) + '</p>';
    else if (dk.length) b += '<a class="btn" href="#/rev/due">' + esc(t('reviewNow')) + '</a>';
    else b += '<p>' + esc(t('noDue')) + '</p><a class="btn ghost" href="#/rev/extra">' + esc(t('reviewExtra')) + '</a>';
    b += '</div><div class="stats3"><div><b>' + deck.length + '</b><span>' + esc(t('inDeck')) + '</span></div><div><b>' + mastered + '</b><span>' + esc(t('mastered')) + '</span></div><div><b>' + streak() + '</b><span>' + esc(t('streak')) + '</span></div></div>';
    const boxes = [0, 0, 0, 0, 0, 0, 0, 0, 0]; deck.forEach((k) => boxes[S.srs[k].b]++);
    const mx = Math.max(1, ...boxes);
    b += '<div class="card"><div class="boxes">' + boxes.slice(1).map((n, i) => '<div class="bx"><i style="height:' + Math.round(100 * n / mx) + '%"></i><span>' + n + '</span><small>' + (i + 1) + '</small></div>').join('') + '</div></div>';
    return shell(t('review'), b);
  }
  function viewRev(kind) {
    if (!REV || REV.kind !== kind) {
      let keys = kind === 'due' ? dueKeys() : Object.keys(S.srs).filter((k) => KEY[k]).sort((a, b) => S.srs[a].b - S.srs[b].b || Math.random() - 0.5);
      keys = (kind === 'due' ? shuffle(keys) : keys.slice(0, 40)).slice(0, 20);
      keys = shuffle(keys);
      REV = { kind, keys, i: 0, show: false, again: new Set() };
    }
    if (!REV.keys.length) { REV = null; return viewReview(); }
    if (REV.i >= REV.keys.length) { REV = null; return '<main class="wrap result"><div class="big-emoji">✅</div><h1>' + esc(t('reviewDone')) + '</h1><div class="stack"><a class="btn" href="#/review">' + esc(t('review')) + '</a><a class="btn ghost" href="#/">' + esc(t('backHome')) + '</a></div></main>'; }
    const it = KEY[REV.keys[REV.i]], lvl = UNIT[it.unit] ? UNIT[it.unit].level : 3;
    if (!REV.show && !REV.played) { REV.played = true; setTimeout(() => speak(sayOf(it)), 200); }
    let b = '<div class="runbar"><a class="ib" href="#/review">✕</a><div class="bar grow"><i style="width:' + Math.round(100 * REV.i / REV.keys.length) + '%"></i></div><span class="small muted">' + (REV.i + 1) + '/' + REV.keys.length + '</span></div>';
    b += '<div class="flash' + (REV.show ? ' open' : '') + '" data-act="' + (REV.show ? 'say' : 'flip') + '" data-say="' + esc(sayOf(it)) + '"><div class="pth">' + esc(it.th) + '</div>';
    if (REV.show) b += '<div class="ro">' + esc(it.ro) + '</div><div class="pmean">' + meanHTML(it) + '</div>' + spk(sayOf(it));
    else b += roHTML(it.ro, lvl) + '<div class="muted small">' + esc(t('showAnswer')) + '</div>';
    b += '</div>';
    b += REV.show ? '<div class="grades"><button class="btn bad" data-act="rg" data-g="0">' + esc(t('again')) + '</button><button class="btn mid" data-act="rg" data-g="1">' + esc(t('hard')) + '</button><button class="btn" data-act="rg" data-g="2">' + esc(t('good')) + '</button><button class="btn ok" data-act="rg" data-g="3">' + esc(t('easy')) + '</button></div>'
      : '<button class="btn wide" data-act="flip">' + esc(t('showAnswer')) + '</button>';
    return '<main class="wrap run">' + b + '</main>';
  }
  function revGrade(g) {
    const k = REV.keys[REV.i], c = S.srs[k], it = KEY[k];
    if (g === 0) { c.b = 1; c.due = Date.now(); if (!REV.again.has(k)) { REV.again.add(k); REV.keys.push(k); } }
    else if (g === 1) { c.b = Math.max(1, c.b); c.due = Date.now() + Math.max(1, INT[c.b] / 2) * DAY; }
    else if (g === 2) { c.b = Math.min(8, c.b + 1); c.due = Date.now() + INT[c.b] * DAY; }
    else { c.b = Math.min(8, c.b + 2); c.due = Date.now() + INT[c.b] * DAY; }
    S.stats.n++; if (g > 0) S.stats.ok++; const d = today(); S.stats.days[d] = (S.stats.days[d] || 0) + 1; save();
    void it; REV.i++; REV.show = false; REV.played = false; render();
  }

  // ---------- script ----------
  function viewScript(tab) {
    const tabs = [['cons', t('consonants')], ['vowels', t('vowels')], ['rules', t('toneRules')], ['drill', t('drills')]];
    let b = '<div class="seg">' + tabs.map((x) => '<a href="#/script/' + x[0] + '" class="' + (tab === x[0] ? 'on' : '') + '">' + esc(x[1]) + '</a>').join('') + '</div>';
    if (tab === 'cons') {
      const cons = scriptCons();
      ['M', 'H', 'L'].forEach((c) => {
        const g = cons.filter((i) => i.x === c);
        b += '<h2 class="sec c' + c + 't">' + esc(t('cls_' + c)) + ' · ' + g.length + '</h2><div class="glyphs dense">' + g.map((it) => '<div class="glyph c' + c + '" data-act="say" data-say="' + esc(sayOf(it)) + '"><div class="gl">' + esc(it.th) + '</div><div class="ro">' + esc(it.ro) + '</div><div class="small">' + meanHTML(it) + '</div></div>').join('') + '</div>';
      });
    } else if (tab === 'vowels') {
      ORDER.filter((u) => u.vow).forEach((u) => { b += '<h2 class="sec">' + esc(tx(u.t)) + '</h2><div class="glyphs dense">' + u.items.map((it) => '<div class="glyph" data-act="say" data-say="' + esc(sayOf(it)) + '"><div class="gl">' + esc(it.th) + '</div><div class="ro">' + esc(it.ro) + '</div><div class="small">' + meanHTML(it) + '</div></div>').join('') + '</div>'; });
    } else if (tab === 'rules') {
      const cell = (c, live, short, m) => esc(t('tone_' + toneRule(c, live, short, m)));
      b += '<div class="card"><p>' + esc(t('rulesIntro')) + '</p><div class="tablewrap"><table class="rules"><thead><tr><th></th><th>' + esc(t('liveH')) + '</th><th>' + esc(t('deadSH')) + '</th><th>' + esc(t('deadLH')) + '</th><th>ก่</th><th>ก้</th><th>ก๊</th><th>ก๋</th></tr></thead><tbody>';
      ['M', 'H', 'L'].forEach((c) => {
        b += '<tr class="c' + c + '"><th>' + esc(t('cls_' + c)) + '</th><td>' + cell(c, 1, 0, '') + '</td><td>' + cell(c, 0, 1, '') + '</td><td>' + cell(c, 0, 0, '') + '</td><td>' + cell(c, 1, 0, '่') + '</td><td>' + cell(c, 1, 0, '้') + '</td><td>' + (c === 'M' ? cell(c, 1, 0, '๊') : '—') + '</td><td>' + (c === 'M' ? cell(c, 1, 0, '๋') : '—') + '</td></tr>';
      });
      b += '</tbody></table></div></div>';
      b += '<div class="card small"><p>' + esc(L() === 'tl' ? 'Halimbawa:' : 'Examples:') + '</p>' + ['กา', 'ขา', 'คา', 'กัด', 'คัด', 'คาด', 'ก่า', 'ค่า', 'ก้า', 'ค้า'].map((w) => '<span class="thchip" data-act="say" data-say="' + w + '">' + w + '</span>').join(' ') + '</div>';
    } else {
      b += '<div class="card"><div class="ctitle">🎯 ' + esc(t('ruleDrill')) + '</div><p class="muted small">' + esc(t('drillDesc')) + '</p><a class="btn" href="#/run/rule/0">' + esc(t('start')) + '</a></div>';
      b += '<div class="card"><div class="ctitle">🔤 ' + esc(t('clsDrill')) + '</div><p class="muted small">' + esc(t('drillDesc')) + '</p><a class="btn" href="#/run/cls/0">' + esc(t('start')) + '</a></div>';
    }
    return shell(t('script'), b);
  }

  // ---------- dictionary ----------
  let DQ = '';
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ʉ/g, 'ue').replace(/ɛ/g, 'ae').replace(/ɔ/g, 'aw').replace(/ə/g, 'oe').replace(/ŋ/g, 'ng');
  let DICT = null;
  function dictIndex() {
    if (DICT) return DICT; const seen = new Set(); DICT = [];
    ORDER.forEach((u) => u.items.concat(u.sents).forEach((it) => { const k = it.th + '|' + it.en; if (seen.has(k)) return; seen.add(k); DICT.push({ it, u, s: norm(it.th + ' ' + it.ro + ' ' + it.ro.replace(/[^a-zA-Zɛɔəʉŋ]/g, '') + ' ' + it.en + ' ' + it.tl) }); }));
    return DICT;
  }
  function viewDict() {
    return shell(t('dict'), '<input id="dq" class="search" type="search" placeholder="' + esc(t('searchPh')) + '" autocomplete="off" autocapitalize="off" spellcheck="false"><div id="dres"></div>');
  }
  function dictSearch() {
    const el = document.getElementById('dres'); if (!el) return;
    const q = norm(DQ.trim()); const idx = dictIndex();
    const res = q ? idx.filter((d) => d.s.includes(q)) : idx.filter((d, i) => i % 37 === 0);
    el.innerHTML = '<p class="muted small">' + (q ? res.length + ' ' + esc(t('results')) : idx.length + ' ' + esc(t('words'))) + '</p><div class="list">' + res.slice(0, 120).map((d) =>
      '<div class="item" data-act="say" data-say="' + esc(d.it.tok ? d.it.th : sayOf(d.it)) + '"><div class="th">' + esc(d.it.tok ? d.it.tok.join(' ') : d.it.th) + '</div><div class="meta"><span class="ro">' + esc(d.it.ro) + '</span><div class="mn">' + meanHTML(d.it) + '</div><a class="small muted" href="#/unit/' + d.u.id + '">L' + d.u.level + ' · ' + esc(tx(d.u.t)) + '</a></div><span class="spk">🔊</span></div>').join('') + '</div>';
  }

  // ---------- progress ----------
  function viewProgress() {
    const deck = Object.keys(S.srs).filter((k) => KEY[k]);
    const acc = S.stats.n ? Math.round(100 * S.stats.ok / S.stats.n) : 0;
    const ud = ORDER.filter(unitDone).length;
    let b = '<div class="stats3"><div><b>' + streak() + '</b><span>🔥 ' + esc(t('streak')) + '</span></div><div><b>' + deck.length + '</b><span>' + esc(t('wordsLearned')) + '</span></div><div><b>' + acc + '%</b><span>' + esc(t('accuracy')) + '</span></div></div>';
    b += '<div class="stats3"><div><b>' + ud + '/' + ORDER.length + '</b><span>' + esc(t('unitsDone')) + '</span></div><div><b>' + deck.filter((k) => S.srs[k].b >= 5).length + '</b><span>' + esc(t('mastered')) + '</span></div><div><b>' + (S.stats.days[today()] || 0) + '</b><span>' + esc(t('today')) + '</span></div></div>';
    // last 28 days heat
    const cells = []; const d = new Date(); d.setDate(d.getDate() - 27);
    for (let i = 0; i < 28; i++) { const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); const n = S.stats.days[k] || 0; cells.push('<i class="h' + (n === 0 ? 0 : n < 15 ? 1 : n < 40 ? 2 : 3) + '" title="' + k + ': ' + n + '"></i>'); d.setDate(d.getDate() + 1); }
    b += '<div class="card"><div class="heat">' + cells.join('') + '</div></div>';
    LEVELS.forEach((lv) => { const n = lv.units.filter(unitDone).length; b += '<div class="card"><div class="row"><b>' + esc(t('level')) + ' ' + lv.id + ' · ' + esc(tx(lv.t)) + '</b><span class="muted small">' + n + '/' + lv.units.length + '</span></div><div class="bar"><i style="width:' + Math.round(100 * n / lv.units.length) + '%"></i></div></div>'; });
    return shell(t('progress'), b);
  }

  // ---------- settings ----------
  function viewSettings() {
    const opt = (k, v, label) => '<button class="pill' + (String(S.settings[k]) === String(v) ? ' on' : '') + '" data-act="set" data-k="' + k + '" data-v="' + v + '">' + esc(label) + '</button>';
    let b = '<div class="card"><h2>' + esc(t('teachLang')) + '</h2><div class="pills">' + opt('lang', 'en', t('langEn')) + opt('lang', 'tl', t('langTl')) + opt('lang', 'both', t('langBoth')) + '</div></div>';
    b += '<div class="card"><h2>' + esc(t('roman')) + '</h2><div class="pills col">' + opt('roman', 'auto', t('roman_auto')) + opt('roman', 'always', t('roman_always')) + opt('roman', 'hidden', t('roman_hidden')) + '</div></div>';
    b += '<div class="card"><h2>' + esc(t('speed')) + ' · <span id="rv">' + S.settings.rate + '</span>×</h2><input type="range" min="0.5" max="1.2" step="0.05" value="' + S.settings.rate + '" data-in="rate"><button class="btn ghost" data-act="say" data-say="สวัสดีครับ ยินดีที่ได้รู้จัก">🔊 ' + esc(t('testVoice')) + '</button>' +
      '<p class="small ' + (hasTTS() ? 'okc' : 'badc') + '">' + (hasTTS() ? esc(t('voiceOk')) + ' ' + esc(thVoice ? thVoice.name : 'native') : esc(t('voiceNone'))) + '</p>' + (hasTTS() ? '' : '<p class="small muted">' + esc(t('voiceHelp')) + '</p>') + '</div>';
    b += '<div class="card"><label class="toggle"><input type="checkbox" data-chk="unlockAll"' + (S.settings.unlockAll ? ' checked' : '') + '> ' + esc(t('unlockAll')) + '</label></div>';
    b += '<div class="card"><h2>' + esc(t('sync')) + '</h2><p class="small muted">' + esc(t('syncHelp')) + '</p><button class="btn ghost" data-act="export">📋 ' + esc(t('exportBtn')) + '</button><textarea id="imp" placeholder="' + esc(t('importPh')) + '"></textarea><button class="btn ghost" data-act="import">' + esc(t('importBtn')) + '</button></div>';
    b += '<div class="card"><h2>' + esc(t('install')) + '</h2><p class="small muted">' + esc(t('installText')) + '</p><p class="small muted">' + esc(t('aboutText')) + ' · v1.0 · ' + ALL.length + ' ' + esc(t('words')) + ' · ' + ORDER.length + ' ' + esc(t('units')) + '</p></div>';
    b += '<button class="btn bad wide" data-act="reset">' + esc(t('reset')) + '</button>';
    return shell(t('settings'), b, { back: '' });
  }

  function toast(msg) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; document.body.appendChild(el); setTimeout(() => el.remove(), 1800); }

  // ---------- events ----------
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const a = el.dataset.act;
    if (a === 'reveal') { e.stopPropagation(); el.textContent = el.dataset.ro; el.classList.remove('hid'); el.removeAttribute('data-act'); return; }
    if (a === 'say') { e.stopPropagation(); speak(el.dataset.say); el.classList.add('ping'); setTimeout(() => el.classList.remove('ping'), 300); return; }
    if (a === 'onboard') { S.settings.lang = el.dataset.v; S.settings.onboarded = true; save(); render(); return; }
    if (a === 'romanCycle') { const o = ['auto', 'always', 'hidden']; S.settings.roman = o[(o.indexOf(S.settings.roman) + 1) % 3]; save(); toast(t('roman') + ': ' + t('roman_' + S.settings.roman)); render(); return; }
    if (a === 'noteAlt') { NOTE_ALT = !NOTE_ALT; render(); return; }
    if (a === 'set') { const k = el.dataset.k; S.settings[k] = el.dataset.v; save(); DICT = null; render(); return; }
    if (a === 'flip') { REV.show = true; render(); return; }
    if (a === 'rg') { revGrade(+el.dataset.g); return; }
    if (a === 'retry') { const m = SES.mode, id = SES.id; SES = startSes(m, id); render(); window.scrollTo(0, 0); return; }
    if (a === 'next') { SES.i++; SES.state = 'ask'; SES.played = false; SES.chosen = null; render(); window.scrollTo(0, 0); return; }
    if (!SES) {
      if (a === 'export') { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); const ta = document.getElementById('imp'); ta.value = code; ta.select(); try { navigator.clipboard.writeText(code).then(() => toast(t('copied'))); } catch (err) { document.execCommand && document.execCommand('copy'); toast(t('copied')); } return; }
      if (a === 'import') { try { const o = JSON.parse(decodeURIComponent(escape(atob(document.getElementById('imp').value.trim())))); if (!o.settings || !o.srs) throw 0; S = Object.assign(DEF(), o); S.settings.onboarded = true; save(); toast(t('imported')); render(); } catch (err) { toast(t('badCode')); } return; }
      if (a === 'reset') { if (confirm(t('resetConfirm'))) { const lang = S.settings.lang; S = DEF(); S.settings.lang = lang; S.settings.onboarded = true; save(); go(''); render(); } return; }
      return;
    }
    const q = SES.qs[SES.i]; if (!q || SES.state === 'fb') return;
    if (a === 'ans') { const i = +el.dataset.i; SES.chosen = i; feedback(q.opts[i].ok, q); render(); return; }
    if (a === 'tile') { q.built.push(+el.dataset.i); speak(q.bank[+el.dataset.i].w); render(); return; }
    if (a === 'untile') { q.built.splice(+el.dataset.k, 1); render(); return; }
    if (a === 'checkOrder') { const s = q.built.map((i) => q.bank[i].w).join(''); feedback(s === q.it.th, q); render(); return; }
    if (a === 'mL' || a === 'mR') {
      const side = a === 'mL' ? 'L' : 'R', i = +el.dataset.i, it = side === 'L' ? q.left[i] : q.right[i];
      if (side === 'L') speak(sayOf(it));
      if (!q.sel || q.sel.s === side) { q.sel = { s: side, i }; render(); return; }
      const other = q.sel.s === 'L' ? q.left[q.sel.i] : q.right[q.sel.i];
      if (other.key === it.key) { q.got.push(it.key); q.sel = null; if (q.got.length === q.items.length) { q.it = null; feedback(q.miss <= 1, q); } render(); }
      else { q.miss++; q.sel = null; el.classList.add('shake'); setTimeout(render, 350); }
      return;
    }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'dq') { DQ = e.target.value; dictSearch(); }
    if (e.target.dataset.in === 'rate') { S.settings.rate = +e.target.value; const rv = document.getElementById('rv'); if (rv) rv.textContent = S.settings.rate; save(); }
  });
  document.addEventListener('change', (e) => { if (e.target.dataset.chk) { S.settings[e.target.dataset.chk] = e.target.checked; save(); } });

  // Android hardware back inside Capacitor
  try { const CA = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App; if (CA) CA.addListener('backButton', () => { if (location.hash && location.hash !== '#/') history.back(); else CA.exitApp(); }); } catch (e) { /* ignore */ }

  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol) && !window.Capacitor) { navigator.serviceWorker.register('sw.js').catch(() => {}); }

  window.__TP = { ORDER, ALL, toneOf, toneRule, buildQs, availTypes, startSes };
  render();
})();
