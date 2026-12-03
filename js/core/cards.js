/*
 * Flashcards ("thẻ từ vựng"), modelled on Anki:
 *  - each word gives a card (word → meaning), optionally a reverse card (meaning → word);
 *  - four grades: 1 Học lại, 2 Khó, 3 Được, 4 Dễ;
 *  - new cards go through short learning steps (1 and 10 minutes), then get intervals
 *    in days that grow by an "ease" factor (simplified SM-2, as in Anki);
 *  - a daily limit on new cards keeps reviews manageable.
 * Examples come from data (examples / v.ex) or from the course's own sentences.
 */
(function (L) {
  var MIN = 60 * 1000;
  var DAY = 24 * 60 * MIN;
  var LEARN_STEPS = [1, 10]; // minutes
  var START_EASE = 2.5;
  var MIN_EASE = 1.3;
  var OLD_BOXES = [0, 1, 2, 4, 7, 15];

  function endOfToday(now) {
    var d = new Date(now);
    d.setHours(23, 59, 59, 999);
    return d.getTime();
  }

  /** Card state, converting the old 5-box format ({ box, due: 'YYYY-MM-DD' }). */
  function getState(key) {
    var s = L.store.cardGet(key);
    if (!s) return null;
    if (s.box !== undefined && s.ivl === undefined) {
      var ivl = OLD_BOXES[Math.min(s.box, 5)] || 0;
      s = { ivl: ivl, ease: START_EASE, reps: s.box, lapses: 0, step: 0, due: s.due ? Date.parse(s.due) : 0 };
      if (ivl === 0) s.ivl = 1; // it had been answered once: treat as a 1-day review card
      L.store.cardSet(key, s);
    }
    return s;
  }

  /** Next state after answering with grade 1–4 (does not save). */
  function schedule(s, grade, now) {
    s = s ? Object.assign({}, s) : { ivl: 0, ease: START_EASE, reps: 0, lapses: 0, step: 0, due: 0 };
    s.reps++;
    if (s.ivl === 0) {
      // New or (re)learning card: short steps in minutes.
      if (grade === 1) { s.step = 0; s.due = now + LEARN_STEPS[0] * MIN; }
      else if (grade === 2) { s.due = now + (s.step === 0 ? 6 : LEARN_STEPS[s.step]) * MIN; }
      else if (grade === 3 && s.step + 1 < LEARN_STEPS.length) { s.step++; s.due = now + LEARN_STEPS[s.step] * MIN; }
      else {
        var grad = grade === 4 ? 4 : 1;
        if (s.lapseIvl) { grad = Math.max(grad, s.lapseIvl); delete s.lapseIvl; }
        s.ivl = grad; s.step = 0; s.due = now + grad * DAY;
      }
      return s;
    }
    // Review card: intervals in days.
    if (grade === 1) {
      s.lapses++;
      s.ease = Math.max(MIN_EASE, s.ease - 0.2);
      s.lapseIvl = Math.max(1, Math.round(s.ivl * 0.5));
      s.ivl = 0; s.step = 0; s.due = now + LEARN_STEPS[1] * MIN;
      return s;
    }
    // Hard < Good < Easy, each at least one day longer than the one before.
    var hard = Math.max(s.ivl + 1, Math.round(s.ivl * 1.2));
    var good = Math.max(hard + 1, Math.round(s.ivl * s.ease));
    var easy = Math.max(good + 1, Math.round(s.ivl * s.ease * 1.3));
    if (grade === 2) { s.ivl = hard; s.ease = Math.max(MIN_EASE, s.ease - 0.15); }
    else if (grade === 3) { s.ivl = good; }
    else { s.ivl = easy; s.ease += 0.15; }
    s.due = now + s.ivl * DAY;
    return s;
  }

  function fmtDelay(ms) {
    if (ms < MIN) return '<1 phút';
    if (ms < 60 * MIN) return Math.round(ms / MIN) + ' phút';
    if (ms < 20 * 60 * MIN) return Math.round(ms / (60 * MIN)) + ' giờ';
    var d = Math.max(1, Math.round(ms / DAY));
    if (d < 30) return d + ' ngày';
    if (d < 365) return Math.round(d / 30) + ' tháng';
    return (d / 365).toFixed(1).replace('.0', '') + ' năm';
  }

  // ---------- examples ----------
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /**
   * Regex source for an English word or phrase with common inflections on each word:
   * -s/-es/-ed/-d/-ing, y → ies/ied ("memory" → "memories"), and "be" → is/are/was…,
   * so "look after" matches "looked after" and "be good at" matches "is good at".
   */
  function wordPattern(word) {
    return word.split(/\s+/).map(function (w) {
      if (/^be$/i.test(w)) return '(?:be|am|is|are|was|were|been|being)';
      if (/[^aeiou]y$/i.test(w)) return escRe(w.slice(0, -1)) + '(?:ies|ied|y(?:s|ed|ing)?)';
      // hope → hoping, procrastinate → procrastinating
      if (/[^aeiou]e$/i.test(w)) return escRe(w.slice(0, -1)) + '(?:e[sd]?|ing)';
      // chat → chatting, plan → planned
      var dbl = /[^aeiou][aeiou]([bdgmnprt])$/i.exec(w);
      if (dbl) return escRe(w) + '(?:s|es|ed|ing|' + dbl[1] + '(?:ed|ing))?';
      return escRe(w) + '(?:s|es|ed|d|ing)?';
    }).join('\\s+');
  }

  function matcher(c, word) {
    if (c.script === 'ja') return function (text) { return text.indexOf(word) >= 0; };
    var re = new RegExp('(^|[^\\p{L}])' + wordPattern(word) + '(?=$|[^\\p{L}])', 'iu');
    return function (text) { return re.test(text); };
  }

  /** All sentences of the course, in lesson order, for example lookup. */
  function sentencePool(c) {
    if (c._exPool) return c._exPool;
    var pool = [];
    c.lessonList.forEach(function (l) {
      [].concat(l.sentences, l.grammar.examples).forEach(function (s) {
        pool.push({ en: s.en, vi: s.vi, ipa: s.ja !== undefined ? s.ipa : '', order: l.order, lessonId: l.id, unitId: l.unitId });
      });
    });
    Object.keys(c.talk || {}).forEach(function (unitId) {
      var t = c.talk[unitId];
      [].concat(t.phrases || [], t.dialogue || []).forEach(function (p) {
        if (p && p.en && p.vi) pool.push({ en: p.en, vi: p.vi, ipa: p.ja !== undefined ? (p.ipa || '') : '', order: -1, lessonId: 'talk', unitId: unitId });
      });
    });
    c._exPool = pool;
    return pool;
  }

  /**
   * Usage example for a word: data first (v.ex, course.examples), then a sentence of the
   * same lesson, the same unit's communication phrases, then the nearest other lesson.
   * Returns { en, vi, ipa } or null.
   */
  function exampleFor(c, lesson, v) {
    if (v.ex) return v.ex;
    var dict = c.examples || {};
    if (dict[v.en]) return dict[v.en];
    var has = matcher(c, v.en);
    var cands = sentencePool(c).filter(function (s) { return s.en !== v.en && has(s.en); });
    if (!cands.length) return null;
    function rank(s) {
      if (s.lessonId === lesson.id) return 0;
      if (s.unitId === lesson.unitId) return 1;
      return 2 + Math.abs((s.order < 0 ? 1e4 : s.order) - lesson.order);
    }
    cands.sort(function (a, b) { return rank(a) - rank(b) || a.en.length - b.en.length; });
    return cands[0];
  }

  /** Escaped example text with the word in bold. */
  function highlight(c, text, word, esc) {
    var safe = esc(text);
    if (c.script === 'ja') {
      var w = esc(word), i = safe.indexOf(w);
      return i < 0 ? safe : safe.slice(0, i) + '<b>' + w + '</b>' + safe.slice(i + w.length);
    }
    var re = new RegExp('(^|[^\\p{L}])(' + wordPattern(esc(word)) + ')(?=$|[^\\p{L}])', 'iu');
    return safe.replace(re, '$1<b>$2</b>');
  }

  // ---------- decks ----------
  function directions() {
    var d = L.store.settings().cardDir || 'forward';
    return d === 'both' ? ['f', 'r'] : d === 'reverse' ? ['r'] : ['f'];
  }

  function cardKey(word, dir) { return dir === 'r' ? word + '|r' : word; }

  /** Cards of the given lessons, one per word and direction (duplicates removed). */
  function cardsOf(c, lessons) {
    var seen = {}, out = [];
    lessons.forEach(function (l) {
      l.vocab.forEach(function (v) {
        directions().forEach(function (dir) {
          var key = cardKey(v.en, dir);
          if (seen[key]) return;
          seen[key] = true;
          out.push({ key: key, dir: dir, v: v, lesson: l });
        });
      });
    });
    return out;
  }

  /** Lessons whose words belong in the daily review deck (opened or practised). */
  function learnedLessons(c) {
    return c.lessonList.filter(function (l) {
      var lp = L.store.peekLesson(l.id);
      return lp.learned || Object.keys(lp.skills || {}).length;
    });
  }

  function isDue(s, now) {
    if (!s) return false;
    return s.ivl === 0 ? s.due <= now : s.due <= endOfToday(now);
  }

  /** Counts like Anki's deck list: new (blue), learning (red), review (green). */
  function counts(cards, now, newLimit) {
    var n = 0, learn = 0, rev = 0;
    cards.forEach(function (card) {
      var s = getState(card.key);
      if (!s) n++;
      else if (s.ivl === 0) { if (s.due <= now + 20 * MIN) learn++; }
      else if (isDue(s, now)) rev++;
    });
    return { newCards: Math.min(n, newLimit === undefined ? n : newLimit), learning: learn, review: rev };
  }

  function newLimitLeft() {
    return Math.max(0, (L.store.settings().newPerDay || 20) - L.store.newSeenToday());
  }

  /** Daily review deck over all learned lessons. */
  function reviewDeck(c) {
    var now = Date.now();
    var cards = cardsOf(c, learnedLessons(c));
    var limit = newLimitLeft();
    var due = [], fresh = [];
    cards.forEach(function (card) {
      var s = getState(card.key);
      if (!s) { if (fresh.length < limit) fresh.push(card); }
      else if (isDue(s, now) || (s.ivl === 0 && s.due <= now + 20 * MIN)) due.push(card);
    });
    return { cards: cards, queue: L.exercises.shuffle(due).concat(fresh), total: cards.length };
  }

  /** Lesson deck: every card of the lesson that is new or due (no daily limit). */
  function lessonDeck(c, lesson) {
    var now = Date.now();
    var cards = cardsOf(c, [lesson]);
    var queue = cards.filter(function (card) {
      var s = getState(card.key);
      return !s || isDue(s, now) || (s.ivl === 0 && s.due <= now + 20 * MIN);
    });
    return { cards: cards, queue: queue, total: cards.length };
  }

  /** Short status label for a word's forward card. */
  function status(word) {
    var s = getState(cardKey(word, 'f'));
    if (!s) return { cls: 'new', label: 'Mới' };
    if (s.ivl === 0) return { cls: 'learn', label: 'Đang học' };
    if (isDue(s, Date.now())) return { cls: 'due', label: 'Cần ôn' };
    if (s.ivl >= 21) return { cls: 'mature', label: 'Đã thuộc · ' + fmtDelay(s.due - Date.now()) };
    return { cls: 'young', label: 'Ôn sau ' + fmtDelay(s.due - Date.now()) };
  }

  L.cards = {
    GRADES: [
      { grade: 1, name: 'Học lại', cls: 'again' },
      { grade: 2, name: 'Khó', cls: 'hard' },
      { grade: 3, name: 'Được', cls: 'good' },
      { grade: 4, name: 'Dễ', cls: 'easy' },
    ],
    getState: getState,
    schedule: schedule,
    /** Interval label each grade would give, e.g. "10 phút", "3 ngày". */
    preview: function (key, grade) {
      var now = Date.now();
      return fmtDelay(schedule(getState(key), grade, now).due - now);
    },
    answer: function (key, grade) {
      var wasNew = !getState(key);
      var s = schedule(getState(key), grade, Date.now());
      L.store.cardSet(key, s);
      if (wasNew) L.store.countNewSeen();
      if (grade >= 3) L.store.addXp(2); else { L.store.touchStreak(); L.store.save(); }
      return s;
    },
    isDue: isDue,
    exampleFor: exampleFor,
    wordPattern: wordPattern,
    highlight: highlight,
    cardsOf: cardsOf,
    reviewDeck: reviewDeck,
    lessonDeck: lessonDeck,
    learnedLessons: learnedLessons,
    counts: counts,
    newLimitLeft: newLimitLeft,
    status: status,
    fmtDelay: fmtDelay,
    /** Number of cards to review today (home page). */
    dueToday: function (c) {
      var now = Date.now();
      var cards = cardsOf(c, learnedLessons(c));
      var k = counts(cards, now, newLimitLeft());
      return k.newCards + k.learning + k.review;
    },
  };
})(window.LEA);
