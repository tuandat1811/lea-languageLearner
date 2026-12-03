// Validates course data and exercise generation: `node tools/validate.js`
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const storage = {};
const sandbox = {
  window: {}, console,
  localStorage: { getItem: (k) => storage[k] || null, setItem: (k, v) => { storage[k] = v; } },
};
sandbox.window = sandbox;
sandbox.LEA = undefined;
vm.createContext(sandbox);
const load = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sandbox, { filename: f });
['js/core/registry.js', 'js/core/storage.js', 'js/core/japanese.js', 'js/core/exercises.js', 'js/core/cards.js'].forEach(load);
// Base course files (en.js) must load before their extensions (en-a2.js).
fs.readdirSync(path.join(root, 'data')).filter((f) => f.endsWith('.js'))
  .sort((a, b) => (a.includes('-') - b.includes('-')) || a.localeCompare(b))
  .forEach((f) => load('data/' + f));

const L = sandbox.LEA;
let errors = 0;
const fail = (msg) => { errors++; console.error('✗ ' + msg); };

for (const code of L.languageOrder) {
  const c = L.languages[code];
  const ids = new Set();
  console.log(`\n${c.flag} ${c.name}: ${c.units.length} units, ${c.lessonList.length} lessons`);
  const unitIds = new Set(c.units.map((u) => u.id));
  const covered = new Set();
  (c.syllabus || []).forEach((lv) => lv.units.forEach((it) => {
    if (it.unit) {
      if (!unitIds.has(it.unit)) fail(`${code}/syllabus ${lv.id}: unknown unit ${it.unit}`);
      covered.add(it.unit);
    } else if (!it.title || !it.grammar) fail(`${code}/syllabus ${lv.id}: planned unit needs title and grammar`);
  }));
  if (c.syllabus) unitIds.forEach((id) => { if (!covered.has(id)) fail(`${code}: unit ${id} missing from syllabus`); });
  for (const l of c.lessonList) {
    const where = `${code}/${l.id}`;
    if (ids.has(l.id)) fail(`${where}: duplicate id`);
    ids.add(l.id);
    if (l.vocab.length < 5) fail(`${where}: needs ≥5 vocab`);
    if (l.sentences.length < 5) fail(`${where}: needs ≥5 sentences`);
    const vis = l.vocab.map((v) => v.vi);
    if (new Set(vis).size !== vis.length) fail(`${where}: duplicate vi meanings`);
    const svis = l.sentences.map((s) => s.vi);
    if (new Set(svis).size !== svis.length) fail(`${where}: duplicate sentence vi`);
    l.reading.questions.forEach((q, i) => {
      if (!(q.answer >= 0 && q.answer < q.options.length)) fail(`${where}: reading q${i} answer out of range`);
      if (new Set(q.options).size !== q.options.length) fail(`${where}: reading q${i} duplicate options`);
    });
    // Generate each skill many times; check every exercise is answerable.
    for (const s of L.SKILLS) {
      for (let n = 0; n < 40; n++) {
        const exs = L.exercises.build(s.id, c, l);
        if (exs.length < 5) fail(`${where}/${s.id}: only ${exs.length} exercises`);
        for (const ex of exs) {
          if (ex.options) {
            if (new Set(ex.options).size !== ex.options.length) fail(`${where}/${s.id}/${ex.type}: duplicate options ${JSON.stringify(ex.options)}`);
            if (ex.options.length < 2 || ex.answer < 0) fail(`${where}/${s.id}/${ex.type}: bad options`);
          }
          if (ex.type === 'order') {
            const r = L.exercises.checkText(ex.answer.replace(/[.!?]+$/, ''), [ex.answer], c);
            if (!r.ok) fail(`${where}: order answer not self-consistent: ${ex.answer}`);
          }
          if (ex.type === 'fill' && !ex.answer.trim()) fail(`${where}: empty fill answer`);
        }
      }
    }
  }
}

// Pronunciation lessons.
for (const code of L.languageOrder) {
  const c = L.languages[code];
  const list = c.pronunciation || [];
  if (list.length) console.log(`${c.flag} ${c.name}: ${list.length} pronunciation lessons`);
  for (const p of list) {
    const where = `${code}/${p.id}`;
    if (!p.explain || p.explain.length < 2) fail(`${where}: needs explanation`);
    if (!p.examples || p.examples.length < 3) fail(`${where}: needs ≥3 examples`);
    if (!p.sentences || p.sentences.length < 2) fail(`${where}: needs ≥2 sentences`);
    if (!(p.pairs && p.pairs.length >= 4) && !(p.groups && p.groups.items.length >= 5)) fail(`${where}: needs ≥4 pairs or ≥5 group items`);
    (p.pairs || []).forEach((pair) => { if (pair.length !== 2 || pair[0] === pair[1]) fail(`${where}: bad pair ${pair}`); });
    if (p.groups) {
      p.groups.items.forEach((it) => { if (!(it.group >= 0 && it.group < p.groups.labels.length)) fail(`${where}: bad group for ${it.word}`); });
      p.groups.labels.forEach((_, gi) => { if (!p.groups.items.some((it) => it.group === gi)) fail(`${where}: empty group ${gi}`); });
    }
    for (let n = 0; n < 40; n++) {
      const exs = L.exercises.build('pron', c, p);
      if (exs.length < 6) fail(`${where}: only ${exs.length} exercises`);
      exs.forEach((ex) => {
        if (ex.options && (new Set(ex.options).size !== ex.options.length || ex.answer < 0)) fail(`${where}/${ex.type}: bad options`);
      });
    }
  }
}

// Answer checking sanity checks (English).
const en = L.languages.en;
const cases = [
  ["I'm fine, thanks", ['I am fine, thanks.'], true],
  ['i am anna', ['I am Anna.'], true],
  ["It's seven o'clock", ["It is seven o'clock."], true],
  ['he isnt short', ['He is not short.'], true],
  ['I have 2 cats', ['I have two cats.'], true],
  ['goodbye', ['hello'], false],
  ['delicous', ['delicious'], false], // no typo is forgiven
  ['He like football', ['He likes football.'], false],
  ['he likes football', ['He likes football.'], true], // case and punctuation are not typos
  ["I'll help you", ['I will help you.'], true],
  ['she wasnt at school', ["She wasn't at school."], true],
  ['I promise I will not be late', ["I promise I won't be late."], true],
  ['I feel ill', ['I feel I will'], false], // "ill" must stay a word
  ['We were busy', ["We're busy"], false],
  ['I have just seen your message', ["I've just seen your message."], true],
  ['she hasnt answered my email yet', ["She hasn't answered my email yet."], true],
  ["I haven't seen my neighbor for a month", ["I haven't seen my neighbour for a month."], true],
  ['I realized that I had forgotten my passport', ['I realised that I had forgotten my passport.'], true],
  ["I'd rather stay in tonight", ['I would rather stay in tonight.'], true],
  ['The flight has been canceled', ['The flight has been cancelled.'], true],
];
for (const [input, answers, want] of cases) {
  const got = L.exercises.checkText(input, answers, en).ok;
  if (got !== want) fail(`checkText(${JSON.stringify(input)}) = ${got}, want ${want}`);
}
const sp = L.exercises.checkSpeech(['good morning'], ['Good morning'], en);
if (!sp.ok) fail('checkSpeech exact match failed');

// Japanese: every word and sentence typed exactly as its own romaji / kana must be accepted
// (this also catches typos in the romaji and kana columns of the data).
const ja = L.languages.ja;
if (ja) {
  let checked = 0;
  for (const l of ja.lessonList) {
    for (const item of [...l.vocab, ...l.sentences, ...l.grammar.examples]) {
      if (item.romaji && !L.exercises.checkText(item.romaji, [item.ja], ja).ok) fail(`ja/${l.id}: romaji "${item.romaji}" ≠ "${item.ja}"`);
      if (!L.exercises.checkText(item.kana || item.ja, [item.ja], ja).ok) fail(`ja/${l.id}: kana of "${item.ja}" not accepted`);
      checked++;
    }
    for (const w of (l.quiz && l.quiz.write) || []) {
      if (!L.exercises.checkStrict(w.reading || w.kana || w.answer, [w.answer], ja).ok) fail(`ja/${l.id}: quiz answer "${w.answer}" not accepted in kana`);
    }
  }
  const jaCases = [
    ['watashi wa gakusei desu', '私は 学生です。', true],
    ['watashiha gakuseidesu', '私は 学生です。', true],
    ['わたしはがくせいです', '私は 学生です。', true],
    ['わたしわがくせいです', '私は 学生です。', false], // particle は must be written は in kana
    ['watashi wa gakuse desu', '私は 学生です。', false], // no typo forgiven
    ['koohii', 'コーヒー', true],
    ['Tanaka-san wa sensei desu', '田中さんは 先生です。', true],
    ['densha de kaisha e ikimasu', '電車で 会社へ 行きます。', true],
    ['densha ni kaisha e ikimasu', '電車で 会社へ 行きます。', false],
  ];
  for (const [input, answer, want] of jaCases) {
    if (L.exercises.checkText(input, [answer], ja).ok !== want) fail(`ja checkText(${JSON.stringify(input)}) should be ${want}`);
  }
  console.log(`${ja.flag} ${ja.name}: ${checked} words/sentences accept their own romaji and kana`);
}

// Grammar tests: exact checking (only a lowercase first letter is forgiven).
const strictCases = [
  ['He likes football.', 'He likes football.', true],
  ['he likes football.', 'He likes football.', true],
  ['He like football.', 'He likes football.', false],
  ['He watchs TV.', 'He watches TV.', false],
  ['It is a apple.', 'It is an apple.', false],
  ['She has a beautful garden.', 'She has a beautiful garden.', false],
  ['He likes football', 'He likes football.', false],
  ['He likes Football.', 'He likes football.', false],
  ["She does not like tea.", "She doesn't like tea.", true],
  ['She doesn’t like tea.', "She doesn't like tea.", true],
];
for (const [input, answer, want] of strictCases) {
  const got = L.exercises.checkStrict(input, [answer], en).ok;
  if (got !== want) fail(`checkStrict(${JSON.stringify(input)}) = ${got}, want ${want}`);
}

// Communication situations: complete data and buildable exercises.
for (const code of L.languageOrder) {
  const c = L.languages[code];
  const talk = c.talk || {};
  for (const [unitId, t] of Object.entries(talk)) {
    const where = `${code}/talk ${unitId}`;
    if (!c.units.some((u) => u.id === unitId)) fail(`${where}: unknown unit`);
    for (const k of ['title', 'titleEn', 'icon', 'situation', 'partner']) if (!t[k]) fail(`${where}: missing ${k}`);
    if (!t.phrases || !t.phrases.length || t.phrases.some((g) => !g.fn || !g.items.length || g.items.some((p) => !p.en || !p.vi))) fail(`${where}: phrases need fn + items with en/vi`);
    if (!t.culture || t.culture.length < 2) fail(`${where}: needs ≥2 culture notes`);
    if (!t.dialogue || t.dialogue.length < 6) fail(`${where}: needs ≥6 dialogue lines`);
    (t.dialogue || []).forEach((d, i) => {
      if (!d.en || !d.vi) fail(`${where}: dialogue line ${i} needs en and vi`);
      if (!d.you && !d.who) fail(`${where}: dialogue line ${i} needs who (or you: true)`);
    });
    const yours = (t.dialogue || []).filter((d, i) => d.you && i > 0 && !t.dialogue[i - 1].you).length;
    if (yours < 2) fail(`${where}: needs ≥2 of your lines that answer the partner`);
    (t.responses || []).forEach((r, i) => {
      if (!(r.answer >= 0 && r.answer < r.options.length) || !r.why || !(r.say || r.context)) fail(`${where}: response ${i} needs say/context, valid answer and why`);
      if (new Set(r.options).size !== r.options.length) fail(`${where}: response ${i} has repeated options`);
    });
    if (!t.responses || t.responses.length < 3) fail(`${where}: needs ≥3 responses`);
    for (let run = 0; run < 10; run++) {
      const exs = L.exercises.buildTalk(c, t);
      if (!exs.some((e) => e.type === 'talk_order') || exs.filter((e) => e.type === 'talk_speak').length !== 2) { fail(`${where}: exercises incomplete`); break; }
    }
  }
  if (Object.keys(talk).length) console.log(`${c.flag} ${c.name}: ${Object.keys(talk).length} communication situations`);
}

// Every grammar test must build 6 multiple-choice + 4 written questions.
for (const code of L.languageOrder) {
  const c = L.languages[code];
  for (const t of c.tests) {
    for (let run = 0; run < 20; run++) {
      const exs = L.exercises.buildTest(c, t);
      const mcq = exs.filter((e) => e.type === 'fill_choice' || e.type === 'pick_sentence');
      if (exs.length !== 10 || mcq.length !== 6) { fail(`${code}/${t.id}: built ${mcq.length} MCQ + ${exs.length - mcq.length} written`); break; }
      const bad = mcq.find((e) => !(e.answer >= 0 && e.answer < e.options.length) || new Set(e.options).size !== e.options.length);
      if (bad) { fail(`${code}/${t.id}: bad options ${JSON.stringify(bad.options)}`); break; }
    }
  }
  console.log(`${c.flag} ${c.name}: ${c.tests.length} grammar tests`);
}

// Flashcards: every English word needs a usage example; examples written for cards must
// belong to a word and contain it. Japanese gaps are only reported.
for (const code of L.languageOrder) {
  const c = L.languages[code];
  const words = new Set();
  let missing = 0;
  for (const l of c.lessonList) {
    for (const v of l.vocab) {
      words.add(v.en);
      if (!L.cards.exampleFor(c, l, v)) { missing++; if (code === 'en') fail(`${code}/${l.id}: no example for "${v.en}"`); }
    }
  }
  // Advanced words: unique across the course, with ipa, emoji and an example that contains them.
  const seenWords = {};
  for (const l of c.lessonList) for (const v of l.vocab) {
    const k = v.en.toLowerCase();
    if (seenWords[k]) fail(`${code}/${l.id}: "${v.en}" already in ${seenWords[k]}`); else seenWords[k] = l.id;
    if (!v.adv) continue;
    if (!v.ipa || !v.emoji || !v.ex || !v.ex.en || !v.ex.vi) fail(`${code}/${l.id}: advanced word "${v.en}" needs ipa, emoji and ex`);
    else if (!L.cards.highlight(c, v.ex.en, v.en, (s) => s).includes('<b>')) fail(`${code}/${l.id}: example for "${v.en}" does not contain the word`);
  }
  for (const [w, ex] of Object.entries(c.examples || {})) {
    if (!words.has(w)) fail(`${code}: example for unknown word "${w}"`);
    else if (!ex.en || !ex.vi) fail(`${code}: example for "${w}" needs en and vi`);
    else if (!L.cards.highlight(c, ex.en, w, (s) => s).includes('<b>')) fail(`${code}: example for "${w}" does not contain the word`);
  }
  console.log(`${c.flag} ${c.name}: ${words.size - missing}/${words.size} words have a usage example` + (missing && code !== 'en' ? ` (${missing} without – not required yet)` : ''));
}
// Scheduler sanity: new → 1 min → 10 min → 1 day → grows; a lapse goes back to learning.
{
  const S = L.cards.schedule, now = Date.now(), MIN = 60000, DAY = 86400000;
  let s = S(null, 3, now);
  if (s.ivl !== 0 || s.due - now !== 10 * MIN) fail('cards: new card "Được" should wait 10 min');
  s = S(s, 3, now); if (s.ivl !== 1) fail('cards: second "Được" should graduate to 1 day');
  s = S(s, 3, now); if (s.ivl < 2) fail('cards: review interval should grow');
  const e = S(s, 4, now); if (e.ivl <= S(s, 3, now).ivl) fail('cards: "Dễ" should beat "Được"');
  const lapse = S(s, 1, now); if (lapse.ivl !== 0 || lapse.lapses !== 1) fail('cards: "Học lại" should relearn');
  if (S(null, 4, now).ivl !== 4) fail('cards: new card "Dễ" should give 4 days');
}

console.log(errors ? `\n${errors} problem(s) found.` : '\n✓ All checks passed.');
process.exit(errors ? 1 : 0);
