/* Lea – main app: hash router + views. */
(function (L) {
  var app = document.getElementById('app');
  var store = L.store;
  var keyHandler = null;

  // ---------- small helpers ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function course() { return L.getCourse(store.settings().lang); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function speakBtn(text, opts) {
    opts = opts || {};
    return '<button class="speak-btn' + (opts.big ? ' big' : '') + '" data-speak="' + esc(text) + '" title="Nghe" aria-label="Nghe: ' + esc(text) + '">🔊</button>' +
      (opts.slow ? '<button class="speak-btn slow' + (opts.big ? ' big' : '') + '" data-speak="' + esc(text) + '" data-slow="1" title="Nghe chậm" aria-label="Nghe chậm">🐢</button>' : '');
  }
  /** "tiếng Anh", "tiếng Nhật"… for use inside a sentence. */
  function langLower(c) { var n = (c || course()).name; return n.charAt(0).toLowerCase() + n.slice(1); }
  /** Reading (kana · romaji) under a Japanese word or sentence; nothing for English. */
  function rd(item) { return item && item.ja !== undefined && item.ipa ? '<div class="ex-reading">' + esc(item.ipa) + '</div>' : ''; }

  function starsHtml(n, max) {
    max = max || 3;
    var s = '';
    for (var i = 0; i < max; i++) s += '<span class="star' + (i < n ? ' on' : '') + '">★</span>';
    return '<span class="stars">' + s + '</span>';
  }
  function multiline(text) { return esc(text).replace(/\n/g, '<br>'); }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function greeting() {
    var h = new Date().getHours();
    return h < 11 ? '☀️ Chào buổi sáng! Học một chút cho ngày mới nhé' :
      h < 14 ? '🍵 Chào buổi trưa! Nghỉ tay học vài từ mới nào' :
      h < 18 ? '🌤️ Chào buổi chiều! Một bài nhỏ là đủ cho hôm nay' :
      '🌙 Chào buổi tối! Ôn bài nhẹ nhàng trước khi nghỉ ngơi';
  }
  function celebrate() {
    var box = document.createElement('div');
    box.className = 'confetti';
    var items = ['⭐', '✨', '🎉', '📚', '💬', '🌸'];
    for (var i = 0; i < 36; i++) {
      var s = document.createElement('span');
      s.textContent = items[i % items.length];
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDelay = Math.random() * 0.6 + 's';
      s.style.fontSize = 14 + Math.random() * 18 + 'px';
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3200);
  }

  // Global click-to-speak.
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-speak]');
    if (!b) return;
    e.preventDefault();
    b.classList.add('playing');
    L.speech.speak(b.getAttribute('data-speak'), { slow: !!b.getAttribute('data-slow') })
      .then(function () { b.classList.remove('playing'); });
  });
  document.addEventListener('keydown', function (e) { if (keyHandler) keyHandler(e); });

  function renderStats() {
    $('#stats').innerHTML =
      '<span class="chip" title="Sao kinh nghiệm">⭐ ' + store.state.xp + '</span>' +
      '<span class="chip" title="Chuỗi ngày học liên tiếp">🔥 ' + store.currentStreak() + '</span>';
  }

  function fmtDate(d) { return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }

  /** Study-plan estimate for the lessons currently available. */
  /** Syllabus level index (0-based) for each unit id. */
  function levelOfUnit(c) {
    var map = {};
    (c.syllabus || []).forEach(function (lv, li) {
      lv.units.forEach(function (it) { if (it.unit) map[it.unit] = li; });
    });
    return map;
  }

  function planInfo(c) {
    var pace = L.PACES.find(function (p) { return p.id === store.settings().pace; }) || L.PACES[1];
    var levels = c.syllabus || [];
    var levelMap = levelOfUnit(c);
    // Current level = first level that still has unfinished lessons.
    var pending = c.lessonList.filter(function (l) { return !store.isLessonComplete(l); });
    var levelIdx = pending.length ? (levelMap[pending[0].unitId] || 0) : Math.max(0, levels.length - 1);
    var levelName = levels[levelIdx] ? 'Cấp ' + (levelIdx + 1) : 'khoá học';
    var remaining = pending.filter(function (l) { return (levelMap[l.unitId] || 0) === levelIdx; }).length;
    var days = Math.ceil(remaining / pace.perWeek * 7);
    var finish = new Date();
    finish.setDate(finish.getDate() + days);
    return { pace: pace, remaining: remaining, days: days, finish: finish, levelName: levelName };
  }

  function dueReviewCount(c) {
    return L.cards.dueToday(c);
  }

  function unitProgress(c, unit) {
    var done = unit.lessons.filter(function (l) { return store.isLessonComplete(l); }).length;
    return { done: done, total: unit.lessons.length, complete: done === unit.lessons.length };
  }

  // =====================================================================
  // HOME
  // =====================================================================
  function viewHome() {
    var c = course();
    var next = store.nextLesson(c);
    var started = Object.keys((store.state.progress[c.code] || { lessons: {} }).lessons).length > 0;
    var doneCount = c.lessonList.filter(function (l) { return store.isLessonComplete(l); }).length;

    var langs = L.languageOrder.map(function (code) {
      var lc = L.languages[code];
      var active = code === c.code;
      return '<button class="lang-card' + (active ? ' active' : '') + '" data-lang="' + code + '">' +
        '<span class="flag">' + lc.flag + '</span><span class="lang-name">' + esc(lc.name) + '</span>' +
        '<span class="lang-meta">' + esc(lc.level) + ' · ' + lc.lessonList.length + ' bài</span>' +
        (active ? '<span class="badge">Đang học</span>' : '') + '</button>';
    }).join('') + L.upcoming.map(function (u) {
      return '<div class="lang-card soon" aria-disabled="true"><span class="flag">' + u.flag + '</span>' +
        '<span class="lang-name">' + esc(u.name) + '</span><span class="lang-meta">Sắp ra mắt</span></div>';
    }).join('');

    var skills = L.SKILLS.map(function (s) {
      return '<div class="skill-intro"><span class="skill-icon">' + s.icon + '</span><h3>' + s.name + '</h3><p>' + esc(s.desc) + '</p></div>';
    }).join('') + (c.kana
      // Japanese: the kana charts are the extra card (there are no pronunciation lessons yet).
      ? '<a class="skill-intro" href="#/alphabet"><span class="skill-icon">あ</span><h3>Bảng chữ kana</h3><p>Hiragana và Katakana – học trước Bài 1, có bài luyện nhận mặt chữ</p></a>'
      : '<a class="skill-intro" href="#/pronunciation"><span class="skill-icon">👄</span><h3>Phát âm</h3><p>' +
        (c.pronunciation || []).length + ' bài luyện âm khó, đuôi -s/-ed, trọng âm, ngữ điệu</p></a>');

    var roadmap = c.units.map(function (u, i) {
      var p = unitProgress(c, u);
      return '<li class="road-item' + (p.complete ? ' done' : '') + '">' +
        '<span class="road-dot">' + (p.complete ? '✅' : u.icon) + '</span>' +
        '<div><div class="road-title">Chặng ' + (i + 1) + ': ' + esc(u.title) + ' <span class="muted">· ' + esc(u.titleEn) + '</span></div>' +
        '<div class="road-goal">' + esc(u.goal) + '</div></div>' +
        '<span class="road-count">' + p.done + '/' + p.total + '</span></li>';
    }).join('');

    app.innerHTML =
      '<section class="hero">' +
        '<div class="hero-text">' +
          '<p class="greeting">' + greeting() + '</p>' +
          '<h1>Học ' + esc(c.name) + ' <span class="accent">từ con số 0</span></h1>' +
          '<p class="lead">' + esc(c.description) + '</p>' +
          '<div class="hero-actions">' +
            (next ? '<a class="btn btn-red btn-lg" href="#/lesson/' + next.id + '">' + (started ? '▶ Học tiếp: ' + esc(next.title) : '🚀 Bắt đầu học ngay') + '</a>'
                  : '<a class="btn btn-gold btn-lg" href="#/review">🏆 Bạn đã học xong! Ôn tập</a>') +
            '<a class="btn btn-ghost btn-lg" href="#/course">Xem lộ trình</a>' +
          '</div>' +
          '<div class="hero-stats">' +
            '<div><b>' + doneCount + '/' + c.lessonList.length + '</b><span>bài hoàn thành</span></div>' +
            '<div><b>' + store.state.xp + '</b><span>sao kinh nghiệm</span></div>' +
            '<div><b>' + store.currentStreak() + '</b><span>ngày liên tiếp</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-art" aria-hidden="true">' + deskSvg() + '</div>' +
      '</section>' +

      planStrip(c, next) +

      '<section class="panel"><h2>🌍 Chọn ngôn ngữ</h2><div class="lang-grid">' + langs + '</div></section>' +

      '<section class="panel"><h2>🎯 Học đủ 4 kỹ năng trong mỗi bài</h2>' +
        '<p class="muted">Mỗi bài học bắt đầu bằng <b>từ vựng</b> và <b>ngữ pháp</b>. Mỗi kỹ năng có <b>bài giảng</b> riêng (bài nghe, nói theo mẫu, bài đọc, viết đoạn văn) và <b>bài tập</b> chấm điểm. Đạt từ 60% mỗi kỹ năng để mở khoá bài tiếp theo. ' + (c.kana ? 'Hãy học <b>bảng chữ kana</b> trước khi vào Bài 1.' : 'Phần <b>Phát âm</b> luyện riêng các âm khó.') + '</p>' +
        '<div class="skill-grid">' + skills + '</div></section>' +

      '<section class="panel"><h2>🗺️ Lộ trình ' + esc(c.level) + '</h2><ol class="roadmap">' + roadmap + '</ol>' +
        '<p class="center"><a class="btn btn-green" href="#/course">Mở bản đồ bài học</a> <a class="btn btn-ghost-dark" href="#/syllabus">Giáo trình đầy đủ A0 → B2</a></p></section>';

    $$('.lang-card[data-lang]', app).forEach(function (b) {
      b.addEventListener('click', function () {
        store.setSetting('lang', b.getAttribute('data-lang'));
        route();
      });
    });
  }

  function planStrip(c, next) {
    var p = planInfo(c);
    var review = dueReviewCount(c);
    var todo;
    if (next) {
      var skill = L.SKILLS.find(function (s) { return !store.isSkillPassed(next.id, s.id); });
      var learned = store.peekLesson(next.id).learned;
      todo = '<a href="#/lesson/' + next.id + '"><b>' + esc(next.title) + '</b></a> · ' +
        (!learned ? 'học từ vựng & ngữ pháp' : skill ? 'luyện ' + skill.icon + ' ' + skill.name : 'hoàn thành bài');
    } else {
      todo = 'Bạn đã học hết các bài hiện có – hãy ôn tập!';
    }
    var finishTxt = p.remaining
      ? 'Còn ' + p.remaining + ' bài · dự kiến xong ' + p.levelName + ' ngày <b>' + fmtDate(p.finish) + '</b>'
      : 'Đã học xong các bài hiện có 🎉';
    return '<section class="plan-strip">' +
      '<div class="plan-item"><span class="plan-label">📌 Hôm nay</span><span>' + todo + '</span></div>' +
      '<div class="plan-item"><span class="plan-label">🔁 Ôn tập</span><span>' + (review ? '<a href="#/review">' + review + ' thẻ từ vựng cần học</a>' : 'Không có thẻ cần ôn') + '</span></div>' +
      '<div class="plan-item"><span class="plan-label">' + p.pace.icon + ' ' + esc(p.pace.name) + '</span><span>' + finishTxt + ' · <a href="#/syllabus">đổi kế hoạch</a></span></div>' +
      '</section>';
  }

  // =====================================================================
  // SYLLABUS + STUDY PLAN
  // =====================================================================
  function viewSyllabus() {
    var c = course();
    var levels = c.syllabus || [];
    var totalUnits = levels.reduce(function (n, lv) { return n + lv.units.length; }, 0);
    var unitById = {};
    c.units.forEach(function (u) { unitById[u.id] = u; });

    var unitNo = 0;
    var levelHtml = levels.map(function (lv, li) {
      var available = lv.status === 'available';
      var done = 0, total = 0;
      var rows = lv.units.map(function (it) {
        unitNo++;
        var u = it.unit && unitById[it.unit];
        var status, title;
        if (u) {
          var p = unitProgress(c, u);
          done += p.done; total += p.total;
          title = '<a href="#/lesson/' + u.lessons[0].id + '">' + u.icon + ' ' + esc(u.title) + '</a>';
          status = p.complete ? '<span class="tag ok">✅ Xong</span>' : '<span class="tag">' + p.done + '/' + p.total + ' bài</span>';
        } else {
          title = esc(it.title);
          status = '<span class="tag soon">Sắp có</span>';
        }
        return '<tr><td class="num">' + unitNo + '</td><td>' + title + '</td><td>' + esc(it.grammar) + '</td><td>' + status + '</td></tr>';
      }).join('');
      var badge = available ? '<span class="tag ok">Đang mở</span>' : '<span class="tag soon">Đang biên soạn</span>';
      var progress = available && total ? '<div class="level-progress"><span style="width:' + Math.round(done / total * 100) + '%"></span></div><p class="muted small">' + done + '/' + total + ' bài hoàn thành</p>' : '';
      return '<section class="level-card' + (available ? '' : ' planned') + '">' +
        '<div class="level-head"><div class="level-icon">' + lv.icon + '</div><div>' +
          '<div class="unit-label">Cấp ' + (li + 1) + ' · ' + esc(lv.cefr) + '</div>' +
          '<h2>' + esc(lv.name) + ' ' + badge + '</h2>' +
          '<p>🎯 ' + esc(lv.outcome) + '</p></div></div>' + progress +
        '<details' + (available ? ' open' : '') + '><summary>' + lv.units.length + ' chặng · ' + lv.units.length * 2 + ' bài – xem chi tiết</summary>' +
          '<div class="table-wrap"><table class="syllabus-table"><thead><tr><th>#</th><th>Chủ đề</th><th>Ngữ pháp trọng tâm</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '</details></section>';
    }).join('');

    var p = planInfo(c);
    var paces = L.PACES.map(function (pc) {
      var perLevel = levels.length ? levels[0].units.length * 2 : c.lessonList.length;
      var weeks = Math.ceil(perLevel / pc.perWeek);
      return '<button class="pace-card' + (pc.id === p.pace.id ? ' active' : '') + '" data-pace="' + pc.id + '">' +
        '<span class="pace-icon">' + pc.icon + '</span><b>' + esc(pc.name) + '</b>' +
        '<span class="muted">' + pc.perWeek + ' bài/tuần · ~' + weeks + ' tuần/cấp</span>' +
        '<span class="small">' + esc(pc.desc) + '</span></button>';
    }).join('');
    var week = p.pace.week.map(function (d) {
      return '<div class="day"><b>' + d[0] + '</b><span>' + esc(d[1]) + '</span></div>';
    }).join('');

    app.innerHTML =
      '<div class="page-head"><h1>📚 Giáo trình ' + esc(c.name) + ' A0 → B2</h1>' +
      '<p class="muted">' + levels.length + ' cấp độ · ' + totalUnits + ' chặng · ' + totalUnits * 2 + ' bài. Ngữ pháp được sắp xếp từ cơ bản đến nâng cao; mỗi bài luyện đủ 4 kỹ năng Nghe – Nói – Đọc – Viết.</p></div>' +

      '<section class="panel"><h2>🗓️ Kế hoạch học tập</h2>' +
        '<p class="muted">Chọn nhịp độ phù hợp với bạn. Kế hoạch được dùng để gợi ý việc cần làm mỗi ngày ở trang chủ.</p>' +
        '<div class="pace-grid">' + paces + '</div>' +
        '<h3>Một tuần mẫu – ' + esc(p.pace.name) + '</h3><div class="week">' + week + '</div>' +
        '<p class="estimate">' + (p.remaining
          ? 'Còn <b>' + p.remaining + '</b> bài ở ' + p.levelName + ' → dự kiến hoàn thành ngày <b>' + fmtDate(p.finish) + '</b>' + '.'
          : 'Bạn đã học xong các bài hiện có! 🎉') + '</p>' +
        '<h3>Một buổi học chuẩn</h3><ol class="steps">' +
          '<li><b>Khởi động 5 phút:</b> vào trang <a href="#/review">Ôn tập</a> để ôn từ cũ.</li>' +
          '<li><b>Học mới 10 phút:</b> Từ vựng → Ngữ pháp → Câu mẫu. Đọc to theo từng câu.</li>' +
          '<li><b>Luyện 4 kỹ năng 15–20 phút:</b> Nghe → Nói → Đọc → Viết (mỗi kỹ năng ~5 phút).</li>' +
          '<li><b>Tổng kết:</b> kỹ năng nào dưới 2 sao thì luyện lại vào buổi sau.</li>' +
        '</ol>' +
        '<h3>Quy tắc vàng</h3><ul class="steps">' +
          '<li>Học đều mỗi ngày – 15 phút mỗi ngày hiệu quả hơn 2 tiếng mỗi tuần.</li>' +
          '<li>Cuối mỗi chặng (2 bài): ôn lại toàn bộ từ vựng của chặng trước khi sang chặng mới.</li>' +
          '<li>Cuối mỗi cấp: luyện lại các kỹ năng còn 1 sao rồi mới lên cấp tiếp theo.</li>' +
          '<li>Không hiểu ngữ pháp? Đọc lại phần Ngữ pháp và các câu ví dụ, sau đó làm lại phần Viết.</li>' +
        '</ul></section>' +

      '<div class="levels">' + levelHtml + '</div>';

    $$('.pace-card', app).forEach(function (b) {
      b.addEventListener('click', function () {
        store.setSetting('pace', b.getAttribute('data-pace'));
        viewSyllabus();
        toast('Đã chọn kế hoạch: ' + b.querySelector('b').textContent);
      });
    });
  }

  function deskSvg() {
    // A cosy study corner: window, shelf, open book with speech bubbles, mug and plant.
    return '<svg viewBox="0 0 320 260" class="desk-svg">' +
      '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky-top)"/><stop offset="1" stop-color="var(--sky-low)"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="320" height="260" rx="28" fill="var(--wall)"/>' +
      '<rect x="170" y="26" width="120" height="104" rx="8" fill="var(--frame)"/>' +
      '<rect x="178" y="34" width="104" height="88" rx="4" fill="url(#sky)"/>' +
      '<circle cx="250" cy="62" r="13" fill="var(--orb)"/>' +
      '<path d="M178,122 L178,100 L196,100 L196,88 L214,88 L214,104 L232,104 L232,94 L252,94 L252,108 L282,108 L282,122 Z" fill="var(--city)"/>' +
      '<rect x="228" y="34" width="4" height="88" fill="var(--frame)"/>' +
      '<rect x="28" y="70" width="110" height="6" rx="3" fill="var(--frame)"/>' +
      '<rect x="36" y="38" width="12" height="32" rx="2" fill="#e9967a"/><rect x="50" y="44" width="10" height="26" rx="2" fill="#9d8fd6"/>' +
      '<rect x="62" y="34" width="13" height="36" rx="2" fill="#7fb59a"/><rect x="77" y="42" width="10" height="28" rx="2" fill="#f2c46d"/>' +
      '<rect x="104" y="54" width="18" height="16" rx="3" fill="#c9785a"/>' +
      '<path d="M113,54 C106,40 100,42 98,34 M113,54 C116,40 124,40 126,30" stroke="var(--leaf)" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<rect x="0" y="176" width="320" height="84" fill="var(--desk)"/>' +
      '<rect x="0" y="168" width="320" height="12" fill="var(--desk-top)"/>' +
      '<path d="M70,170 C90,158 108,156 120,162 C132,156 150,158 170,170 Z" fill="#f4e5d7"/>' +
      '<path d="M74,166 C92,154 108,152 120,158 L120,162 C108,156 90,158 74,168 Z M166,166 C148,154 132,152 120,158 L120,162 C132,156 150,158 166,168 Z" fill="#fffaf4"/>' +
      '<g class="bubble b1"><rect x="40" y="96" width="78" height="34" rx="14" fill="var(--accent)"/><path d="M70,129 L64,142 L82,129 Z" fill="var(--accent)"/>' +
        '<text x="79" y="118" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="700" font-size="15" fill="#fffaf4">Hello!</text></g>' +
      '<g class="bubble b2"><rect x="122" y="108" width="70" height="30" rx="13" fill="var(--accent-2)"/><path d="M150,137 L158,148 L164,137 Z" fill="var(--accent-2)"/>' +
        '<text x="157" y="128" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="700" font-size="14" fill="#fffaf4">Xin chào</text></g>' +
      '<rect x="222" y="144" width="26" height="26" rx="5" fill="var(--accent)"/>' +
      '<path d="M248,150 C258,150 258,164 248,164" stroke="var(--accent)" stroke-width="4" fill="none"/>' +
      '<path class="steam" d="M230,138 C226,130 234,126 230,118 M240,138 C236,130 244,126 240,118" stroke="var(--muted)" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<rect x="266" y="150" width="22" height="20" rx="4" fill="#c9785a"/>' +
      '<ellipse cx="270" cy="146" rx="8" ry="12" fill="var(--leaf)"/><ellipse cx="284" cy="144" rx="7" ry="13" fill="var(--leaf-2)"/>' +
      '</svg>';
  }

  // =====================================================================
  // COURSE MAP
  // =====================================================================
  function viewCourse() {
    var c = course();
    var next = store.nextLesson(c);
    var html = '<div class="page-head"><h1>🗺️ Lộ trình ' + esc(c.name) + '</h1>' +
      '<p class="muted">' + esc(c.tagline) + ' · ' + c.units.length + ' chặng · ' + c.lessonList.length + ' bài học</p></div>';

    var levelMap = levelOfUnit(c);
    var shownLevel = -1;
    c.units.forEach(function (u, ui) {
      var li = levelMap[u.id];
      var lv = c.syllabus && c.syllabus[li];
      if (lv && li !== shownLevel) {
        shownLevel = li;
        html += '<div class="level-banner"><span class="level-icon">' + lv.icon + '</span><div>' +
          '<div class="unit-label">Cấp ' + (li + 1) + ' · ' + esc(lv.cefr) + '</div>' +
          '<h2>' + esc(lv.name) + '</h2><p>' + esc(lv.outcome) + '</p></div></div>';
      }
      var p = unitProgress(c, u);
      html += '<section class="unit' + (p.complete ? ' complete' : '') + '">' +
        '<div class="unit-head"><div class="unit-badge">' + u.icon + '</div><div>' +
        '<div class="unit-label">Chặng ' + (ui + 1) + '</div>' +
        '<h2>' + esc(u.title) + ' <span class="muted">· ' + esc(u.titleEn) + '</span></h2>' +
        '<p class="muted">' + esc(u.goal) + '</p></div>' +
        (p.complete ? '<div class="unit-medal" title="Đã hoàn thành chặng">🏅</div>' : '') + '</div>' +
        '<div class="lesson-path">';
      u.lessons.forEach(function (l) {
        var unlocked = store.isLessonUnlocked(c, l);
        var done = store.isLessonComplete(l);
        var current = next && next.id === l.id;
        var stars = store.lessonStars(l);
        var cls = 'node' + (done ? ' done' : '') + (current ? ' current' : '') + (!unlocked ? ' locked' : '');
        var inner = '<span class="node-ball">' + (unlocked ? l.icon : '🔒') + '</span>' +
          '<span class="node-title">' + esc(l.title) + '</span>' +
          '<span class="node-sub">' + esc(l.titleEn) + '</span>' +
          '<span class="node-stars">' + (done ? '★ ' + stars + '/12' : unlocked ? skillDots(l) : 'Chưa mở') + '</span>';
        html += unlocked ? '<a class="' + cls + '" href="#/lesson/' + l.id + '">' + inner + '</a>' : '<div class="' + cls + '">' + inner + '</div>';
      });
      html += '</div></section>';
      if (c.talk && c.talk[u.id]) html += talkCard(c, c.talk[u.id]);
      if (c.testAfterUnit[u.id]) html += testCard(c, c.testAfterUnit[u.id]);
    });
    app.innerHTML = html;
  }

  // =====================================================================
  // COMMUNICATION (one situation per unit, opens when the unit is done)
  // =====================================================================
  function talkUnit(c, t) { return c.units.find(function (u) { return u.id === t.unitId; }); }
  function talkUnlocked(c, t) {
    var u = talkUnit(c, t);
    return store.settings().unlockAll || (u && unitProgress(c, u).complete);
  }
  function talkStatus(t) {
    var r = store.skillResult(t.id, 'talk');
    var role = store.lectureSeen(t.id, 'roleplay');
    return { result: r, roleplay: role, done: !!(r && r.stars) };
  }

  function talkCard(c, t) {
    var open = talkUnlocked(c, t), s = talkStatus(t), u = talkUnit(c, t);
    var status = !open
      ? '<span class="muted">🔒 Học xong chặng ' + (u.index + 1) + ' để mở</span>'
      : '<div class="stars-line">' + (s.result ? starsHtml(s.result.stars) : '') + (s.roleplay ? ' <span class="tag ok">🎭 Đã nhập vai</span>' : '') + '</div>' +
        '<a class="btn ' + (s.done ? 'btn-ghost-dark' : 'btn-green') + '" href="#/talk/' + t.unitId + '">💬 ' + (s.done ? 'Luyện lại' : 'Vào tình huống') + '</a>';
    return '<section class="talk-card' + (open ? '' : ' locked') + (s.done ? ' passed' : '') + '">' +
      '<div class="test-icon">' + t.icon + '</div>' +
      '<div class="test-info"><div class="unit-label">Giao tiếp · Chặng ' + (u.index + 1) + '</div>' +
        '<h2>' + esc(t.title) + ' <span class="muted">· ' + esc(t.titleEn) + '</span></h2>' +
        '<p class="muted">' + esc(t.situation) + '</p></div>' +
      '<div class="test-status">' + status + '</div></section>';
  }

  function viewTalkList() {
    var c = course();
    function cardsFor(units) {
      return units.filter(function (u) { return c.talk && c.talk[u.id]; }).map(function (u) { return talkListCard(c.talk[u.id]); }).join('');
    }
    // Group the situations by level, like the course map.
    var levelMap = levelOfUnit(c);
    var groups = (c.syllabus || []).map(function (lv, li) {
      var cards = cardsFor(c.units.filter(function (u) { return (levelMap[u.id] || 0) === li; }));
      return cards ? '<div class="level-banner"><span class="level-icon">' + lv.icon + '</span><div>' +
        '<div class="unit-label">Cấp ' + (li + 1) + ' · ' + esc(lv.cefr) + '</div><h2>' + esc(lv.name) + '</h2></div></div>' +
        '<div class="skill-cards">' + cards + '</div>' : '';
    }).join('') || '<div class="skill-cards">' + cardsFor(c.units) + '</div>';

    function talkListCard(t) {
      var open = talkUnlocked(c, t), s = talkStatus(t), u = talkUnit(c, t);
      return '<div class="skill-card' + (s.done ? ' passed' : '') + (open ? '' : ' locked-card') + '">' +
        '<span class="skill-step">' + (u.index + 1) + '</span><span class="skill-icon">' + (open ? t.icon : '🔒') + '</span>' +
        '<span class="skill-name">' + esc(t.title) + '</span>' +
        '<span class="skill-desc">' + esc(t.titleEn) + '</span>' +
        (open
          ? (s.result ? starsHtml(s.result.stars) : '<span class="skill-score">Chưa luyện</span>') +
            (s.roleplay ? '<span class="tag ok">🎭 Đã nhập vai</span>' : '') +
            '<div class="skill-actions"><a class="btn btn-small btn-green" href="#/talk/' + t.unitId + '">💬 Vào tình huống</a></div>'
          : '<span class="skill-score">Học xong chặng ' + (u.index + 1) + ' (' + esc(u.title) + ') để mở</span>') +
        '</div>';
    }
    app.innerHTML =
      '<div class="page-head"><h1>💬 Giao tiếp</h1><p class="muted">Mỗi chặng có một tình huống thực tế. Học mẫu câu, nghe hội thoại mẫu, rồi tự nhập vai nói chuyện với nhân vật.</p></div>' +
      '<div class="panel"><div class="tips"><b>Cách học một tình huống</b><ol>' +
        '<li><b>Mẫu câu</b>: học các cách nói theo chức năng (gọi món, hỏi đường, từ chối…) và cách đáp lại.</li>' +
        '<li><b>Lưu ý văn hoá</b>: điều người bản xứ coi là lịch sự hay bất lịch sự.</li>' +
        '<li><b>Hội thoại mẫu</b>: nghe từng câu, nói theo.</li>' +
        '<li><b>Nhập vai</b>: máy đóng vai nhân vật, bạn nói phần của mình (hoặc chọn câu nếu không dùng micro).</li>' +
        '<li><b>Bài tập</b>: chọn câu đáp phù hợp, sắp xếp hội thoại, nói câu đáp.</li>' +
      '</ol></div></div>' + groups;
  }

  function viewTalk(unitId, mode) {
    var c = course();
    var t = c.talk && c.talk[unitId];
    if (!t) return viewNotFound();
    if (!talkUnlocked(c, t)) { location.hash = '#/talk'; return; }
    if (mode === 'practice') return talkPractice(c, t);
    var u = talkUnit(c, t);

    var phrases = t.phrases.map(function (g) {
      return '<div class="phrase-group"><h3>' + esc(g.fn) + '</h3>' + g.items.map(function (p) {
        var first = p.en.split(' / ')[0];
        return '<div class="example">' + speakBtn(first, { slow: true }) + '<div class="grow"><div class="ex-en">' + esc(p.en) + '</div>' +
          '<div class="ex-vi">' + esc(p.vi) + (p.note ? ' · <i>' + esc(p.note) + '</i>' : '') + '</div></div>' + micBtn(first) + '</div>';
      }).join('') + '</div>';
    }).join('');

    var lines = t.dialogue.map(function (d) { return { text: d.en, speaker: d.you ? 'Bạn' : d.who }; });

    app.innerHTML =
      '<div class="breadcrumb"><a href="#/talk">Giao tiếp</a> › Chặng ' + (u.index + 1) + '</div>' +
      '<div class="lesson-hero"><div class="lesson-icon">' + t.icon + '</div><div>' +
        '<div class="unit-label">Giao tiếp · Chặng ' + (u.index + 1) + ' · ' + esc(u.title) + '</div>' +
        '<h1>' + esc(t.title) + ' <span class="muted">· ' + esc(t.titleEn) + '</span></h1>' +
        '<p>🎬 ' + esc(t.situation) + '</p></div></div>' +
      '<section class="panel"><h2>1️⃣ Mẫu câu theo chức năng</h2><div class="phrase-groups">' + phrases + '</div></section>' +
      '<section class="panel"><h2>2️⃣ Lưu ý văn hoá</h2><ul class="grammar-points">' + t.culture.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></section>' +
      '<section class="panel"><h2>3️⃣ Hội thoại mẫu</h2>' +
        '<div class="player-bar">' +
          '<button class="btn btn-red" data-play="normal">▶ Phát cả bài</button>' +
          '<button class="btn btn-ghost-dark" data-play="slow">🐢 Phát chậm</button>' +
          '<button class="btn btn-ghost-dark" data-stop>⏹ Dừng</button>' +
          '<label class="toggle"><input type="checkbox" data-show-vi /> Hiện bản dịch</label>' +
        '</div>' +
        '<div class="listen-lines">' + t.dialogue.map(function (d) {
          return '<div class="listen-line' + (d.you ? ' you-line' : '') + '">' + speakBtn(d.en) + '<div><b class="speaker">' + esc(d.you ? 'Bạn' : d.who) + ':</b> ' +
            '<span class="line-text">' + esc(d.en) + '</span><div class="ex-vi line-vi" hidden>' + esc(d.vi) + '</div></div></div>';
        }).join('') + '</div></section>' +
      '<section class="panel"><h2>4️⃣ Nhập vai</h2>' +
        '<p class="muted">Bạn đóng vai <b>Bạn</b>, máy đóng vai <b>' + esc(t.partner) + '</b>. Đến lượt mình, hãy nói câu ' + langLower() + ' theo ý gợi ý bằng tiếng Việt. ' +
          (L.speech.sttSupported ? 'Bấm 🎤 để nói, hoặc bấm "Chọn câu" nếu không tiện dùng micro.' : 'Trình duyệt này chưa nhận diện được giọng nói (hãy dùng Chrome hoặc Edge) – bạn sẽ chọn câu đáp đúng.') + '</p>' +
        '<div class="chat" aria-live="polite"></div>' +
        '<p class="center"><button class="btn btn-red btn-lg" data-roleplay>🎭 Bắt đầu nhập vai</button></p></section>' +
      '<div class="study-foot"><a class="btn btn-red btn-lg" href="#/talk/' + t.unitId + '/practice">✏️ Làm bài tập giao tiếp →</a>' +
        '<a class="btn btn-ghost" href="#/talk">Tất cả tình huống</a></div>';

    bindMiniMics(app);
    var rows = $$('.listen-line', app);
    $$('[data-play]', app).forEach(function (b) {
      b.addEventListener('click', function () { playLines(lines, rows, b.getAttribute('data-play') === 'slow'); });
    });
    $('[data-stop]', app).addEventListener('click', stopPlayback);
    $('[data-show-vi]', app).addEventListener('change', function (e) { $$('.line-vi', app).forEach(function (x) { x.hidden = !e.target.checked; }); });
    var startBtn = $('[data-roleplay]', app);
    startBtn.addEventListener('click', function () {
      stopPlayback();
      startBtn.textContent = '↻ Nhập vai lại';
      roleplay($('.chat', app), t);
    });
  }

  /** Scripted role-play: the app speaks the partner's lines, the learner says (or picks) theirs. */
  function roleplay(chat, t) {
    var token = (roleplay.token = (roleplay.token || 0) + 1);
    var i = 0;
    chat.innerHTML = '';
    L.speech.stopListening();
    function alive() { return token === roleplay.token && document.body.contains(chat); }
    function bubble(who, text, mine, extra) {
      var b = document.createElement('div');
      b.className = 'bubble' + (mine ? ' mine' : '');
      b.innerHTML = '<div class="bubble-who">' + esc(who) + '</div><div class="bubble-text">' + esc(text) + (extra || '') + '</div>';
      chat.appendChild(b);
      b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      return b;
    }
    function step() {
      if (!alive()) return;
      if (i >= t.dialogue.length) {
        store.markLecture(t.id, 'roleplay');
        var end = document.createElement('div');
        end.className = 'success';
        end.textContent = '🎉 Bạn đã hoàn thành đoạn hội thoại! Hãy làm bài tập giao tiếp để củng cố.';
        chat.appendChild(end);
        return;
      }
      var d = t.dialogue[i];
      if (!d.you) {
        bubble(d.who, d.en, false, ' ' + speakBtn(d.en));
        L.speech.speak(d.en).then(function () { i++; setTimeout(step, 350); });
        return;
      }
      yourTurn(d);
    }
    function yourTurn(d) {
      var answers = [d.en].concat(d.accept || []);
      var box = document.createElement('div');
      box.className = 'your-turn';
      box.innerHTML =
        '<div class="turn-label">Lượt của bạn · nói ý này bằng ' + langLower() + ':</div>' +
        '<div class="turn-vi">' + esc(d.vi) + '</div>' +
        '<div class="turn-actions">' +
          (L.speech.sttSupported ? '<button class="mic-btn small-mic" aria-label="Bấm để nói">🎤</button>' : '') +
          '<button class="btn btn-small btn-ghost-dark" data-hint>👀 Gợi ý</button>' +
          '<button class="btn btn-small btn-ghost-dark" data-pick>☝️ Chọn câu</button>' +
        '</div>' +
        '<div class="turn-hint muted" hidden>' + esc(d.en) + ' ' + speakBtn(d.en, { slow: true }) + '</div>' +
        '<div class="turn-status muted"></div><div class="turn-options"></div>';
      chat.appendChild(box);
      box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      var status = $('.turn-status', box);
      function done(said) {
        box.remove();
        bubble('Bạn', said, true);
        i++;
        setTimeout(step, 300);
      }
      $('[data-hint]', box).addEventListener('click', function () { $('.turn-hint', box).hidden = false; });
      $('[data-pick]', box).addEventListener('click', function () {
        // The right line plus other lines of yours from this dialogue, which don't fit here.
        var others = t.dialogue.filter(function (x) { return x.you && x !== d; }).map(function (x) { return x.en; });
        var opts = L.exercises.shuffle([d.en].concat(L.exercises.sample(others, Math.min(2, others.length))));
        var wrap = $('.turn-options', box);
        wrap.innerHTML = opts.map(function (o, k) { return '<button class="option" data-k="' + k + '"><span>' + esc(o) + '</span></button>'; }).join('');
        $$('.option', wrap).forEach(function (b) {
          b.addEventListener('click', function () {
            var o = opts[+b.getAttribute('data-k')];
            if (o === d.en) { L.speech.speak(d.en); done(d.en); }
            else { b.classList.add('wrong'); status.textContent = 'Câu này chưa hợp với tình huống – thử câu khác nhé.'; }
          });
        });
      });
      var mic = $('.mic-btn', box);
      if (mic) mic.addEventListener('click', function () {
        if (mic.classList.contains('recording')) { L.speech.stopListening(); return; }
        mic.classList.add('recording');
        status.textContent = 'Đang nghe… hãy nói!';
        L.speech.listen().then(function (alts) {
          mic.classList.remove('recording');
          if (!alive()) return;
          if (!alts.length) { status.textContent = 'Không nghe thấy gì. Bấm 🎤 và thử lại nhé.'; return; }
          var r = L.exercises.checkSpeech(alts, answers, course());
          if (r.ok) done(r.heard);
          else status.innerHTML = 'Bạn nói: <b>“' + esc(r.heard) + '”</b> – chưa khớp lắm. Thử lại, xem gợi ý hoặc chọn câu.';
        }).catch(function (err) {
          mic.classList.remove('recording');
          status.textContent = err && /not-allowed/.test(err.message) ? 'Cần cho phép dùng micro – hoặc bấm "Chọn câu".' : 'Có lỗi khi nghe – thử lại hoặc bấm "Chọn câu".';
        });
      });
    }
    step();
  }

  function talkPractice(c, t) {
    runExercises({
      exs: L.exercises.buildTalk(c, t),
      title: '💬 Giao tiếp · ' + esc(t.title),
      backHref: '#/talk/' + t.unitId,
      onDone: function (correct, total) {
        var r = store.recordSkill(t.id, 'talk', correct, total);
        renderStats();
        app.innerHTML =
          '<div class="result panel">' +
            '<div class="result-icon">' + (r.stars ? '💬' : '🌱') + '</div>' +
            '<h1>' + esc(t.title) + ': ' + Math.round(r.score * 100) + '%</h1>' +
            '<div class="result-stars">' + starsHtml(r.stars) + '</div>' +
            '<p>' + starMessage(r.stars) + '</p>' +
            '<p class="muted">Đúng ' + correct + '/' + total + ' câu · +' + r.xp + ' ⭐</p>' +
            '<div class="result-actions"><a class="btn btn-ghost-dark" href="#/talk/' + t.unitId + '/practice" data-retry>↻ Luyện lại</a>' +
              '<a class="btn btn-green" href="#/talk/' + t.unitId + '">Về tình huống</a><a class="btn btn-red" href="#/course">Về lộ trình</a></div>' +
          '</div>';
        $('[data-retry]', app).addEventListener('click', function (e) { e.preventDefault(); talkPractice(c, t); });
        if (r.stars >= 2) celebrate();
      },
    });
  }

  // =====================================================================
  // GRAMMAR TESTS (one after every few units)
  // =====================================================================
  function testUnlocked(c, test) {
    return store.settings().unlockAll || test.lessons.every(function (l) { return store.isLessonComplete(l); });
  }

  /** Grammar topics of the units a test covers, taken from the syllabus. */
  function testTopics(c, test) {
    var byUnit = {};
    (c.syllabus || []).forEach(function (lv) { lv.units.forEach(function (it) { if (it.unit) byUnit[it.unit] = it.grammar; }); });
    return test.units.map(function (u) { return byUnit[u.id] || u.lessons.map(function (l) { return l.grammar.title; }).join('; '); });
  }

  function testCard(c, test) {
    var open = testUnlocked(c, test);
    var res = store.skillResult(test.id, 'grammar');
    var status = !open
      ? '<span class="muted">🔒 Hoàn thành chặng ' + test.firstUnit + '–' + test.lastUnit + ' để mở</span>'
      : (res ? '<div class="stars-line">' + starsHtml(res.stars) + ' <span class="muted">Cao nhất ' + Math.round(res.best * 100) + '%</span></div>' : '') +
        '<a class="btn ' + (res && res.stars ? 'btn-ghost-dark' : 'btn-red') + '" href="#/test/' + test.id + '">' + (res ? '↻ Làm lại' : '📝 Làm bài') + '</a>';
    return '<section class="test-card' + (open ? '' : ' locked') + (res && res.stars ? ' passed' : '') + '">' +
      '<div class="test-icon">📝</div>' +
      '<div class="test-info"><div class="unit-label">Bài kiểm tra ' + test.number + ' · Chặng ' + test.firstUnit + '–' + test.lastUnit + '</div>' +
        '<h2>Kiểm tra ngữ pháp</h2>' +
        '<p class="muted">' + testTopics(c, test).map(esc).join(' · ') + '</p></div>' +
      '<div class="test-status">' + status + '</div></section>';
  }

  function viewTest(testId) {
    var c = course();
    var test = c.testById[testId];
    if (!test) return viewNotFound();
    if (!testUnlocked(c, test)) { location.hash = '#/course'; return; }
    var res = store.skillResult(test.id, 'grammar');

    app.innerHTML =
      '<div class="breadcrumb"><a href="#/course">Lộ trình</a> › Bài kiểm tra ' + test.number + '</div>' +
      '<div class="page-head"><h1>📝 Kiểm tra ngữ pháp · Chặng ' + test.firstUnit + '–' + test.lastUnit + '</h1>' +
        '<p class="muted">' + test.units.map(function (u) { return u.icon + ' ' + esc(u.title); }).join(' · ') + '</p></div>' +
      '<section class="panel">' +
        '<h2>Nội dung kiểm tra</h2><ul class="grammar-points">' + testTopics(c, test).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<h2>Cấu trúc bài</h2>' +
        '<div class="test-parts">' +
          '<div class="test-part"><b>Phần I · Trắc nghiệm</b><span>6 câu</span><p class="muted">Chọn từ đúng điền vào chỗ trống; chọn câu đúng ngữ pháp.</p></div>' +
          '<div class="test-part"><b>Phần II · Tự luận</b><span>4 câu</span><p class="muted">Viết dạng đúng của từ trong ngoặc; tìm lỗi sai và viết lại câu.</p></div>' +
        '</div>' +
        '<p class="notice">Phần tự luận được chấm <b>chính xác từng chữ và dấu câu</b>. Chỉ chữ cái đầu câu được phép viết thường.</p>' +
        '<p>Đạt từ <b>60%</b> để qua bài. Mỗi lần làm, câu hỏi được chọn ngẫu nhiên từ các bài đã học.' +
          (res ? ' Kết quả cao nhất của bạn: <b>' + Math.round(res.best * 100) + '%</b> ' + starsHtml(res.stars) + '.' : '') + '</p>' +
        '<p class="center"><button class="btn btn-red btn-lg" data-start>Bắt đầu làm bài</button></p>' +
      '</section>';
    $('[data-start]', app).addEventListener('click', start);

    function start() {
      runExercises({
        exs: L.exercises.buildTest(c, test),
        title: '📝 Kiểm tra ngữ pháp · Chặng ' + test.firstUnit + '–' + test.lastUnit,
        backHref: '#/course',
        onDone: finish,
      });
    }

    function finish(correct, total, log) {
      var r = store.recordSkill(test.id, 'grammar', correct, total);
      renderStats();
      var pct = Math.round(r.score * 100);
      var part = function (from, to) { return log.slice(from, to).filter(function (x) { return x.ok; }).length; };
      var wrong = log.filter(function (x) { return !x.ok; });
      app.innerHTML =
        '<div class="result panel">' +
          '<div class="result-icon">' + (r.stars ? '🎉' : '🌱') + '</div>' +
          '<h1>Kiểm tra ngữ pháp: ' + pct + '%</h1>' +
          '<div class="result-stars">' + starsHtml(r.stars) + '</div>' +
          '<p>' + starMessage(r.stars) + '</p>' +
          '<p class="muted">Trắc nghiệm ' + part(0, 6) + '/6 · Tự luận ' + part(6, total) + '/' + (total - 6) + ' · +' + r.xp + ' ⭐</p>' +
          (wrong.length
            ? '<div class="review-list"><h2>Câu cần xem lại</h2>' + wrong.map(function (x) {
                return '<div class="review-item"><div class="muted small">' + esc(x.ex.prompt) + '</div>' +
                  (x.ex.wrong ? '<div class="review-wrong">' + esc(x.ex.wrong) + '</div>' : '') +
                  '<div>Đáp án: <b>' + esc(x.answer) + '</b></div></div>';
              }).join('') +
              '<p class="muted small">Ôn lại ngữ pháp: ' + test.lessons.map(function (l) { return '<a href="#/lesson/' + l.id + '">' + esc(l.title) + '</a>'; }).join(' · ') + '</p></div>'
            : '') +
          '<div class="result-actions"><button class="btn btn-ghost-dark" data-retry>↻ Làm lại</button><a class="btn btn-red" href="#/course">Về lộ trình</a></div>' +
        '</div>';
      $('[data-retry]', app).addEventListener('click', start);
      if (r.stars >= 2) celebrate();
    }
  }

  function skillDots(lesson) {
    return L.SKILLS.map(function (s) {
      return '<i class="dot' + (store.isSkillPassed(lesson.id, s.id) ? ' on' : '') + '" title="' + s.name + '"></i>';
    }).join('');
  }

  // =====================================================================
  // LESSON
  // =====================================================================
  function viewLesson(id) {
    var c = course();
    var lesson = c.lessonById[id];
    if (!lesson) return viewNotFound();
    if (!store.isLessonUnlocked(c, lesson)) { toast('Hãy hoàn thành bài trước để mở khoá bài này 🔒'); location.hash = '#/course'; return; }
    var unit = c.units[lesson.unitIndex];
    store.markLearned(lesson.id);

    var advWords = lesson.vocab.filter(function (v) { return v.adv; });
    var vocab = lesson.vocab.filter(function (v) { return !v.adv; }).map(vocabCard).join('');
    var vocabAdv = advWords.map(vocabCard).join('');
    function vocabCard(v) {
      return '<div class="vocab-card' + (v.adv ? ' adv' : '') + '">' + statusChip(v.en) +
        '<div class="vocab-emoji">' + (v.emoji || '✨') + '</div>' +
        '<div class="vocab-en">' + esc(v.en) + '</div>' +
        '<div class="vocab-ipa">' + esc(v.ipa || '') + '</div>' +
        '<div class="vocab-vi">' + esc(v.vi) + '</div>' +
        '<div class="vocab-actions">' + speakBtn(v.en, { slow: true }) + '</div>' +
        cardExample(c, L.cards.exampleFor(c, lesson, v), v.en) + '</div>';
    }
    var cardsDue = L.cards.lessonDeck(c, lesson).queue.length;

    var g = lesson.grammar;
    var grammar = '<ul class="grammar-points">' + g.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
      '<div class="examples">' + g.examples.map(function (ex) {
        return '<div class="example">' + speakBtn(ex.en) + '<div><div class="ex-en">' + esc(ex.en) + '</div>' + rd(ex) + '<div class="ex-vi">' + esc(ex.vi) + '</div></div></div>';
      }).join('') + '</div>';

    var sentences = lesson.sentences.map(function (s) {
      return '<div class="example">' + speakBtn(s.en, { slow: true }) + '<div><div class="ex-en">' + esc(s.en) + '</div>' + rd(s) + '<div class="ex-vi">' + esc(s.vi) + '</div></div></div>';
    }).join('');

    var skills = L.SKILLS.map(function (s, i) {
      var r = store.skillResult(lesson.id, s.id);
      var passed = r && r.stars > 0;
      var seen = store.lectureSeen(lesson.id, s.id);
      return '<div class="skill-card' + (passed ? ' passed' : '') + '">' +
        '<span class="skill-step">' + (i + 1) + '</span>' +
        '<span class="skill-icon">' + s.icon + '</span>' +
        '<span class="skill-name">' + s.name + '</span>' +
        '<span class="skill-desc">' + esc(s.desc) + '</span>' +
        (r ? starsHtml(r.stars) + '<span class="skill-score">Cao nhất: ' + Math.round(r.best * 100) + '%</span>' : '<span class="skill-score">Chưa làm bài tập</span>') +
        '<div class="skill-actions">' +
          '<a class="btn btn-small ' + (seen ? 'btn-ghost-dark' : 'btn-green') + '" href="#/study/' + lesson.id + '/' + s.id + '">📘 Bài giảng' + (seen ? ' ✓' : '') + '</a>' +
          '<a class="btn btn-small ' + (passed ? 'btn-ghost-dark' : 'btn-red') + '" href="#/practice/' + lesson.id + '/' + s.id + '">✏️ ' + (passed ? 'Làm lại' : 'Bài tập') + '</a>' +
        '</div></div>';
    }).join('');
    var pr = suggestedPron(c, lesson);
    if (pr) {
      var pres = store.skillResult(pr.id, 'pron');
      skills += '<div class="skill-card pron-card' + (pres && pres.stars ? ' passed' : '') + '">' +
        '<span class="skill-step">+</span><span class="skill-icon">👄</span>' +
        '<span class="skill-name">Phát âm</span>' +
        '<span class="skill-desc">Gợi ý: ' + esc(pr.title) + ' <b>' + esc(pr.focus) + '</b></span>' +
        (pres ? starsHtml(pres.stars) : '<span class="skill-score">Không bắt buộc</span>') +
        '<div class="skill-actions">' +
          '<a class="btn btn-small btn-green" href="#/pron/' + pr.id + '">📘 Bài giảng</a>' +
          '<a class="btn btn-small btn-red" href="#/practice/' + pr.id + '/pron">✏️ Bài tập</a>' +
        '</div></div>';
    }

    var prev = c.lessonList[lesson.order - 1];
    var nxt = c.lessonList[lesson.order + 1];

    app.innerHTML =
      '<div class="breadcrumb"><a href="#/course">Lộ trình</a> › Chặng ' + (unit.index + 1) + ': ' + esc(unit.title) + '</div>' +
      '<div class="lesson-hero"><div class="lesson-icon">' + lesson.icon + '</div><div>' +
        '<div class="unit-label">Bài ' + (lesson.order + 1) + ' / ' + c.lessonList.length + '</div>' +
        '<h1>' + esc(lesson.title) + ' <span class="muted">· ' + esc(lesson.titleEn) + '</span></h1>' +
        '<p>🎯 ' + esc(lesson.goal) + '</p></div></div>' +

      '<nav class="tabs" role="tablist">' +
        '<button class="tab active" data-tab="vocab">📚 Từ vựng</button>' +
        '<button class="tab" data-tab="grammar">📐 Ngữ pháp</button>' +
        '<button class="tab" data-tab="sentences">💬 Câu mẫu</button>' +
        '<button class="tab" data-tab="practice">🏋️ Luyện tập</button>' +
      '</nav>' +

      '<section class="tab-panel panel" data-panel="vocab"><h2>📚 Từ vựng (' + lesson.vocab.length + ' từ)</h2>' +
        '<div class="vocab-deck-cta"><a class="btn btn-red" href="#/cards/' + lesson.id + '">🃏 Học bằng thẻ</a>' +
          '<span class="muted">' + (cardsDue ? cardsDue + ' thẻ cần học' : 'Đã học hết thẻ của bài – có thể ôn lướt') + ' · lật thẻ, tự nhớ rồi tự chấm như Anki</span></div>' +
        '<p class="muted">Bấm 🔊 để nghe, 🐢 để nghe chậm. Mỗi từ có câu ví dụ cách dùng – hãy đọc to theo!</p>' +
        '<div class="vocab-grid">' + vocab + '</div>' +
        (advWords.length ? '<h3 class="vocab-adv-title">⭐ Từ vựng nâng cao (' + advWords.length + ' từ)</h3>' +
          '<p class="muted">Từ và cụm từ khó hơn cùng chủ đề: cụm động từ, kết hợp từ thường gặp, từ ở cấp độ cao hơn. Chúng cũng có trong thẻ từ vựng và bài tập.</p>' +
          '<div class="vocab-grid">' + vocabAdv + '</div>' : '') +
        '<p class="center"><button class="btn btn-green" data-goto="grammar">Tiếp: Ngữ pháp →</button></p></section>' +

      '<section class="tab-panel panel" data-panel="grammar" hidden><h2>📐 ' + esc(g.title) + '</h2>' + grammar +
        '<p class="center"><button class="btn btn-green" data-goto="sentences">Tiếp: Câu mẫu →</button></p></section>' +

      '<section class="tab-panel panel" data-panel="sentences" hidden><h2>💬 Câu mẫu</h2>' +
        '<p class="muted">Nghe và nhắc lại từng câu. Các câu này sẽ xuất hiện trong phần luyện tập.</p>' +
        '<div class="examples">' + sentences + '</div>' +
        '<p class="center"><button class="btn btn-red" data-goto="practice">Bắt đầu luyện 4 kỹ năng →</button></p></section>' +

      '<section class="tab-panel panel" data-panel="practice" hidden><h2>🏋️ Luyện 4 kỹ năng</h2>' +
        '<p class="muted">Mỗi kỹ năng có <b>bài giảng</b> (học cách nghe, nói, đọc, viết với nội dung của bài) và <b>bài tập</b>. Hoàn thành bài tập cả 4 kỹ năng (mỗi kỹ năng ≥ 60%) để mở khoá bài tiếp theo.</p>' +
        '<div class="skill-cards">' + skills + '</div></section>' +

      '<div class="lesson-nav">' +
        (prev ? '<a class="btn btn-ghost" href="#/lesson/' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<span></span>') +
        (nxt && store.isLessonUnlocked(c, nxt) ? '<a class="btn btn-ghost" href="#/lesson/' + nxt.id + '">' + esc(nxt.title) + ' →</a>' : '<span></span>') +
      '</div>';

    function openTab(name) {
      $$('.tab', app).forEach(function (t) { t.classList.toggle('active', t.getAttribute('data-tab') === name); });
      $$('.tab-panel', app).forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== name; });
      sessionStorage.setItem('lea.tab.' + lesson.id, name);
    }
    $$('.tab', app).forEach(function (t) { t.addEventListener('click', function () { openTab(t.getAttribute('data-tab')); }); });
    $$('[data-goto]', app).forEach(function (b) {
      b.addEventListener('click', function () { openTab(b.getAttribute('data-goto')); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
    var saved = sessionStorage.getItem('lea.tab.' + lesson.id);
    if (saved) openTab(saved);
  }

  // =====================================================================
  // STUDY – per-skill lecture pages (bài giảng) built from lesson data
  // =====================================================================
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /** Split a reading text into lines (dialogue by \n, prose by sentence). */
  function linesOf(text) {
    var parts = text.indexOf('\n') >= 0 ? text.split('\n') : (text.match(/[^.!?。！？]+[.!?。！？]+["”'」]?|[^.!?。！？]+$/g) || [text]);
    return parts.map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
      var m = line.match(/^(\p{Lu}[\p{L} .]{0,20}|[\u3040-\u30ff\u3400-\u9fff]{1,8}(?:さん)?)[:：]\s*(.+)$/u);
      return m ? { speaker: m[1], text: m[2] } : { speaker: '', text: line };
    });
  }

  function vocabRegex(vocab) {
    var words = vocab.map(function (v) { return v.en; }).sort(function (a, b) { return b.length - a.length; });
    if (course().script === 'ja') return new RegExp('()(' + words.map(escRe).join('|') + ')()', 'g');
    return new RegExp('(^|[^\\p{L}])(' + words.map(escRe).join('|') + ')(s|es|ed|d|ing)?(?=$|[^\\p{L}])', 'giu');
  }

  /** Escaped text with lesson vocabulary wrapped in clickable <mark>s. */
  function highlightVocab(text, vocab) {
    var map = {};
    vocab.forEach(function (v) { map[v.en.toLowerCase()] = v; });
    return multiline(text).replace(vocabRegex(vocab), function (m, pre, w, suf) {
      var v = map[w.toLowerCase()];
      if (!v) return m;
      return pre + '<mark class="vocab-mark" data-speak="' + esc(v.en) + '" title="' + esc(v.vi) + '">' + w + (suf || '') + '</mark>';
    });
  }

  function usedVocab(text, vocab) {
    if (course().script === 'ja') {
      // Japanese: the word in kanji or in kana (learners often write kana).
      var plain = L.ja.kataToHira(text);
      return vocab.filter(function (v) { return text.indexOf(v.en) >= 0 || (v.kana && plain.indexOf(L.ja.kataToHira(v.kana)) >= 0); });
    }
    return vocab.filter(function (v) {
      return new RegExp('(^|[^\\p{L}])' + escRe(v.en) + '(s|es|ed|d|ing)?(?=$|[^\\p{L}])', 'iu').test(text);
    });
  }

  function lessonLevel(c, lesson) { return levelOfUnit(c)[lesson.unitId] || 0; }

  /** Pronunciation lesson suggested for a course lesson (spread evenly over the course). */
  function suggestedPron(c, lesson) {
    var list = c.pronunciation || [];
    if (!list.length) return null;
    return list[Math.min(list.length - 1, Math.floor(lesson.order * list.length / c.lessonList.length))];
  }

  function micBtn(text) {
    return '<button class="mini-mic" data-mic="' + esc(text) + '" title="Nói thử" aria-label="Nói thử">🎤</button><span class="mic-result"></span>';
  }

  /** Inline "try saying it" buttons with instant feedback. */
  function bindMiniMics(root) {
    $$('[data-mic]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var out = btn.nextElementSibling;
        if (!L.speech.sttSupported) { toast('Trình duyệt chưa hỗ trợ nhận diện giọng nói – hãy dùng Chrome hoặc Edge.'); return; }
        btn.classList.add('recording');
        out.textContent = 'Đang nghe…';
        L.speech.listen().then(function (alts) {
          btn.classList.remove('recording');
          if (!alts.length) { out.textContent = 'Không nghe thấy gì, thử lại nhé.'; return; }
          var r = L.exercises.checkSpeech(alts, [btn.getAttribute('data-mic')], course());
          out.innerHTML = (r.ok ? '✅ ' : '🔁 ') + '“' + esc(r.heard) + '” <span class="pct ' + (r.ok ? 'good' : 'bad') + '">' + Math.round(r.score * 100) + '%</span>';
        }).catch(function (err) {
          btn.classList.remove('recording');
          out.textContent = '⚠️ ' + (err && /not-allowed/.test(err.message) ? 'Cần cho phép dùng micro.' : 'Không nghe được, thử lại nhé.');
        });
      });
    });
  }

  var playToken = 0;
  function stopPlayback() { playToken++; if (window.speechSynthesis) window.speechSynthesis.cancel(); }

  /** Read lines one by one, highlighting the current row. */
  function playLines(lines, rows, slow) {
    var token = ++playToken;
    var i = 0;
    (function nextLine() {
      if (token !== playToken || i >= lines.length) {
        rows.forEach(function (r) { r.classList.remove('current'); });
        return;
      }
      rows.forEach(function (r, j) { r.classList.toggle('current', j === i); });
      L.speech.speak(lines[i].text, { slow: slow }).then(function () { i++; setTimeout(nextLine, 300); });
    })();
  }

  function tipsBox(items) {
    return '<div class="tips"><b>💡 Cách học hiệu quả</b><ol>' + items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol></div>';
  }

  /**
   * Silent requirement check for free writing / speaking. The checklist itself is
   * not shown to the learner; only the used-vocab chips are rendered.
   */
  function freeCheck(text, lesson, minSentences, minWords, minVocab, written) {
    var ja = course().script === 'ja';
    var sentences = text.split(ja ? /[。！？!?]+/ : /[.!?]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    // Japanese is written without spaces: count characters (about 3 per English word).
    var words = ja ? text.replace(/[\s。、！？!?.,]/g, '').length : (text.match(/[\p{L}']+/gu) || []).length;
    if (ja) minWords *= 3;
    var used = usedVocab(text, lesson.vocab);
    var items = [
      { ok: words >= minWords, label: 'Ít nhất ' + minWords + (ja ? ' ký tự' : ' từ') + ' (hiện có ' + words + ')' },
      { ok: used.length >= minVocab, label: 'Dùng ít nhất ' + minVocab + ' từ mới của bài (đã dùng ' + used.length + ')' },
    ];
    if (written && ja) {
      items.unshift({ ok: sentences.length >= minSentences, label: 'Ít nhất ' + minSentences + ' câu' });
      items.push({ ok: /[。！？!?]\s*$/.test(text.trim()), label: 'Kết thúc câu bằng 。' });
    } else if (written) {
      items.unshift({ ok: sentences.length >= minSentences, label: 'Ít nhất ' + minSentences + ' câu (hiện có ' + sentences.length + ')' });
      items.push({ ok: sentences.length > 0 && sentences.every(function (s) { return /^[^\p{L}]*\p{Lu}/u.test(s); }), label: 'Viết hoa chữ cái đầu mỗi câu' });
      items.push({ ok: /[.!?]["”']?\s*$/.test(text.trim()), label: 'Kết thúc câu bằng dấu . ! hoặc ?' });
    }
    var html = '<div class="chips">' + lesson.vocab.map(function (v) {
      var u = used.indexOf(v) >= 0;
      return '<span class="chip-word' + (u ? ' used' : '') + '" title="' + esc(v.vi) + '">' + (u ? '✓ ' : '') + esc(v.en) + '</span>';
    }).join('') + '</div>';
    return { html: html, pass: items.every(function (it) { return it.ok; }) };
  }

  var LECTURES = {
    listening: function (c, lesson) {
      var lines = linesOf(lesson.reading.text);
      var kanaLines = lesson.reading.kana ? linesOf(lesson.reading.kana) : null;
      return {
        html:
          tipsBox([
            'Nghe lần 1 <b>không nhìn chữ</b> – chỉ cố đoán xem ai nói, nói về chuyện gì.',
            'Nghe lần 2, bấm <b>"Hiện lời"</b> để đối chiếu; chú ý những từ bạn chưa nghe ra.',
            'Nghe chậm 🐢 từng câu và <b>nhắc lại ngay</b> theo người đọc (shadowing).',
            'Cuối cùng nghe lại cả bài một lần nữa mà không nhìn chữ.',
          ]) +
          '<section class="panel"><h2>1️⃣ Nghe từ khoá</h2><p class="muted">Đây là những từ sẽ xuất hiện trong bài nghe. Nghe và nhắc lại.</p>' +
            '<p><button class="btn btn-green" data-play-vocab>▶ Nghe lần lượt ' + lesson.vocab.length + ' từ</button></p>' +
            '<div class="chips">' + lesson.vocab.map(function (v) {
              return '<button class="chip-word" data-speak="' + esc(v.en) + '" title="' + esc(v.vi) + '">🔊 ' + esc(v.en) + '</button>';
            }).join('') + '</div></section>' +
          '<section class="panel"><h2>2️⃣ Bài nghe: ' + esc(lesson.reading.title) + '</h2>' +
            '<div class="player-bar">' +
              '<button class="btn btn-red" data-play="normal">▶ Phát cả bài</button>' +
              '<button class="btn btn-ghost-dark" data-play="slow">🐢 Phát chậm</button>' +
              '<button class="btn btn-ghost-dark" data-stop>⏹ Dừng</button>' +
              '<label class="toggle"><input type="checkbox" data-show-text /> Hiện lời</label>' +
              '<label class="toggle"><input type="checkbox" data-show-vi /> Hiện bản dịch</label>' +
            '</div>' +
            '<div class="listen-lines hide-text">' + lines.map(function (l, i) {
              // Japanese: the kana reading of each line, shown together with the text.
              var kana = kanaLines && kanaLines[i] ? '<div class="line-text ex-reading">' + esc(kanaLines[i].text) + '</div>' : '';
              return '<div class="listen-line">' + speakBtn(l.text) + '<div>' + (l.speaker ? '<b class="speaker">' + esc(l.speaker) + ':</b> ' : '') +
                '<span class="line-text">' + esc(l.text) + '</span>' + kana + '</div></div>';
            }).join('') + '</div>' +
            '<div class="translation-box" hidden>' + multiline(lesson.reading.vi) + '</div></section>' +
          '<section class="panel"><h2>3️⃣ Nghe cấu trúc của bài</h2><p class="muted">' + esc(lesson.grammar.title) + ' – nghe và chú ý cách người bản xứ nói các câu này.</p>' +
            '<div class="examples">' + lesson.grammar.examples.concat(lesson.sentences.slice(0, 3)).filter(function (s, i, all) {
              var key = L.exercises.normalize(s.en, c);
              return all.findIndex(function (o) { return L.exercises.normalize(o.en, c) === key; }) === i;
            }).map(function (s) {
              return '<div class="example">' + speakBtn(s.en, { slow: true }) + '<div><div class="ex-en">' + esc(s.en) + '</div>' + rd(s) + '<div class="ex-vi">' + esc(s.vi) + '</div></div></div>';
            }).join('') + '</div></section>',
        bind: function (root) {
          var rows = $$('.listen-line', root);
          $$('[data-play]', root).forEach(function (b) {
            b.addEventListener('click', function () { playLines(lines, rows, b.getAttribute('data-play') === 'slow'); });
          });
          $('[data-stop]', root).addEventListener('click', stopPlayback);
          $('[data-play-vocab]', root).addEventListener('click', function () {
            playLines(lesson.vocab.map(function (v) { return { text: v.en }; }), $$('.chips .chip-word', root), false);
          });
          $('[data-show-text]', root).addEventListener('change', function (e) { $('.listen-lines', root).classList.toggle('hide-text', !e.target.checked); });
          $('[data-show-vi]', root).addEventListener('change', function (e) { $('.translation-box', root).hidden = !e.target.checked; });
        },
      };
    },

    speaking: function (c, lesson) {
      var lvl = lessonLevel(c, lesson);
      var minWords = [10, 20, 35, 50][Math.min(lvl, 3)];
      var minVocab = Math.min(3, lesson.vocab.length);
      var unit = c.units[lesson.unitIndex];
      return {
        html:
          tipsBox((c.tips && c.tips.speaking) || [
            'Nghe mẫu rồi nói theo <b>ngay lập tức</b>, bắt chước cả ngữ điệu (shadowing).',
            'Chú ý <b>âm cuối</b> (s, t, d, k) – người Việt hay quên đọc. Xem thêm mục 👄 Phát âm.',
            'Dấu <b>ˈ</b> trong phiên âm đứng trước âm tiết được <b>nhấn mạnh</b>.',
            'Bấm 🎤 để máy chấm thử. Nếu máy nghe sai, hãy nói chậm và rõ hơn – không cần nói to.',
          ]) +
          '<section class="panel"><h2>1️⃣ Phát âm từ khoá</h2><div class="pron-table">' + lesson.vocab.map(function (v) {
            return '<div class="pron-row"><span class="pron-word">' + esc(v.en) + '</span><span class="vocab-ipa">' + esc(v.ipa || '') + '</span>' +
              '<span class="muted">' + esc(v.vi) + '</span><span class="pron-actions">' + speakBtn(v.en, { slow: true }) + micBtn(v.en) + '</span></div>';
          }).join('') + '</div></section>' +
          '<section class="panel"><h2>2️⃣ Nói theo mẫu</h2><p class="muted">Nghe từng câu, nói theo 3 lần, rồi bấm 🎤 để kiểm tra.</p><div class="examples">' +
            lesson.sentences.map(function (s) {
              return '<div class="example">' + speakBtn(s.en, { slow: true }) + '<div class="grow"><div class="ex-en">' + esc(s.en) + '</div>' + rd(s) + '<div class="ex-vi">' + esc(s.vi) + '</div></div>' + micBtn(s.en) + '</div>';
            }).join('') + '</div></section>' +
          '<section class="panel"><h2>3️⃣ Bài tập nói tự do</h2>' +
            '<p>Hãy nói về chủ đề <b>"' + esc(unit.title) + '"</b> (' + esc(lesson.title) + '). Dùng cấu trúc <b>' + esc(lesson.grammar.title) + '</b> và ít nhất ' + minVocab + ' từ mới.</p>' +
            '<p class="muted">Gợi ý mở đầu: ' + lesson.sentences.slice(0, 2).map(function (s) { return '<i>' + esc(s.en) + '</i>'; }).join(' · ') + '</p>' +
            (L.speech.sttSupported
              ? '<div class="free-box"><button class="btn btn-red" data-free-speak>🎤 Bắt đầu nói</button><div class="free-transcript muted">Lời bạn nói sẽ hiện ở đây…</div></div>'
              : '<p class="notice">Trình duyệt chưa hỗ trợ nhận diện giọng nói (hãy dùng Chrome hoặc Edge). Bạn vẫn có thể tự nói to theo yêu cầu ở trên.</p>') +
            '<div class="free-check"></div></section>',
        bind: function (root) {
          bindMiniMics(root);
          var btn = $('[data-free-speak]', root);
          var checkEl = $('.free-check', root);
          function update(text) {
            var r = freeCheck(text, lesson, 0, minWords, minVocab, false);
            checkEl.innerHTML = r.html + (r.pass ? '<p class="success">🎉 Tuyệt vời! Bài nói đạt yêu cầu.</p>' : '');
            return r.pass;
          }
          update(store.getDraft(lesson.id, 'speak'));
          if (!btn) return;
          var session = null;
          var out = $('.free-transcript', root);
          var saved = store.getDraft(lesson.id, 'speak');
          if (saved) out.textContent = saved;
          btn.addEventListener('click', function () {
            if (session) { session.stop(); return; }
            session = L.speech.listenLong(function (t) { out.textContent = t; update(t); });
            if (!session) { toast('Không bật được micro.'); return; }
            btn.textContent = '⏹ Dừng';
            btn.classList.add('recording');
            session.promise.then(function (text) {
              finish(text);
            }).catch(function (err) {
              toast(err && /not-allowed/.test(err.message) ? 'Cần cho phép dùng micro.' : 'Có lỗi khi nghe, thử lại nhé.');
              finish(out.textContent);
            });
          });
          function finish(text) {
            session = null;
            btn.textContent = '🎤 Nói lại';
            btn.classList.remove('recording');
            if (!text) return;
            store.saveDraft(lesson.id, 'speak', text);
            if (update(text) && !store.getDraft(lesson.id, 'speakDone')) {
              store.saveDraft(lesson.id, 'speakDone', '1');
              store.addXp(20); renderStats(); toast('+20 ⭐ cho bài nói tự do!'); celebrate();
            }
          }
        },
      };
    },

    reading: function (c, lesson) {
      var r = lesson.reading;
      var found = usedVocab(r.text, lesson.vocab);
      return {
        html:
          tipsBox([
            'Đọc lướt lần 1 để nắm <b>ý chính</b>: bài nói về ai, ở đâu, chuyện gì?',
            'Đọc kỹ lần 2, <b>đoán nghĩa từ mới qua ngữ cảnh</b> trước khi xem bản dịch.',
            'Từ <mark class="vocab-mark">được tô màu</mark> là từ vựng của bài – chạm vào để nghe, giữ chuột để xem nghĩa.',
            'Đọc các câu hỏi trước rồi quay lại tìm câu trả lời trong bài – đó là kỹ năng "đọc tìm thông tin".',
          ]) +
          '<section class="panel"><h2>📖 ' + esc(r.title) + '</h2>' +
            '<div class="player-bar">' + speakBtn(r.text, { slow: true }) + '<span class="muted">Nghe cả bài</span>' +
            (r.kana ? '<label class="toggle"><input type="checkbox" data-show-kana /> Hiện cách đọc (kana)</label>' : '') +
            '<label class="toggle"><input type="checkbox" data-show-vi /> Hiện bản dịch</label></div>' +
            '<p class="passage-text big">' + highlightVocab(r.text, lesson.vocab) + '</p>' +
            (r.kana ? '<div class="translation-box kana-box" hidden>' + multiline(r.kana) + '</div>' : '') +
            '<div class="translation-box vi-box" hidden>' + multiline(r.vi) + '</div></section>' +
          '<section class="panel"><h2>🔑 Từ vựng trong bài (' + found.length + ')</h2><div class="chips">' +
            found.map(function (v) { return '<button class="chip-word" data-speak="' + esc(v.en) + '">' + esc(v.en) + ' – ' + esc(v.vi) + '</button>'; }).join('') +
          '</div></section>' +
          '<section class="panel"><h2>❓ Đọc và tìm câu trả lời</h2><p class="muted">Bạn sẽ trả lời các câu hỏi này trong phần bài tập. Hãy tìm câu trả lời trong bài đọc trước nhé.</p><ol class="steps">' +
            r.questions.map(function (q) { return '<li>' + esc(q.q) + '</li>'; }).join('') + '</ol></section>',
        bind: function (root) {
          $('[data-show-vi]', root).addEventListener('change', function (e) { $('.vi-box', root).hidden = !e.target.checked; });
          var kana = $('[data-show-kana]', root);
          if (kana) kana.addEventListener('change', function (e) { $('.kana-box', root).hidden = !e.target.checked; });
        },
      };
    },

    writing: function (c, lesson) {
      var lvl = lessonLevel(c, lesson);
      var minSentences = [3, 4, 5, 6][Math.min(lvl, 3)];
      var minWords = [15, 30, 50, 70][Math.min(lvl, 3)];
      var minVocab = Math.min(3, lesson.vocab.length);
      var unit = c.units[lesson.unitIndex];
      var g = lesson.grammar;
      return {
        html:
          tipsBox((c.tips && c.tips.writing) || [
            'Mỗi câu tiếng Anh cần có <b>chủ ngữ + động từ</b>: I <b>am</b> a student (không viết "I student").',
            'Trật tự cơ bản: <b>Chủ ngữ – Động từ – Tân ngữ – Nơi chốn – Thời gian</b>: I read books at home every evening.',
            '<b>Viết hoa</b> chữ cái đầu câu, chữ I và tên riêng; kết thúc câu bằng dấu <b>.</b> hoặc <b>?</b>',
            'Viết xong, đọc lại một lượt để kiểm tra chia động từ (he <b>likes</b>, they <b>are</b>…).',
          ]) +
          '<section class="panel"><h2>1️⃣ Cấu trúc cần dùng: ' + esc(g.title) + '</h2><ul class="grammar-points">' +
            g.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></section>' +
          '<section class="panel"><h2>2️⃣ Bài viết mẫu</h2><p class="muted">Đọc bài mẫu, chú ý cách các câu nối với nhau.</p>' +
            '<p class="passage-text">' + highlightVocab(lesson.reading.text, lesson.vocab) + '</p>' +
            '<details class="translation"><summary>Xem bản dịch</summary><p>' + multiline(lesson.reading.vi) + '</p></details></section>' +
          '<section class="panel"><h2>3️⃣ Bài tập viết đoạn văn</h2>' +
            '<p>Viết <b>' + minSentences + '–' + (minSentences + 3) + ' câu</b> về chủ đề <b>"' + esc(unit.title) + '"</b> (' + esc(lesson.title) + '). Dùng cấu trúc <b>' + esc(g.title) + '</b> và ít nhất ' + minVocab + ' từ mới.</p>' +
            '<p class="muted">Gợi ý: ' + lesson.sentences.slice(0, 3).map(function (s) { return '<i>' + esc(s.en) + '</i>'; }).join(' · ') + '</p>' +
            '<textarea class="free-text" rows="7" spellcheck="false" placeholder="Viết đoạn văn của bạn bằng ' + langLower() + '…"></textarea>' +
            '<div class="player-bar"><button class="btn btn-ghost-dark" data-read-mine>🔊 Nghe bài của bạn</button><span class="muted save-state"></span></div>' +
            '<div class="free-check"></div></section>',
        bind: function (root) {
          var ta = $('.free-text', root), checkEl = $('.free-check', root), saveState = $('.save-state', root);
          ta.value = store.getDraft(lesson.id, 'write');
          var timer;
          function update() {
            var res = freeCheck(ta.value, lesson, minSentences, minWords, minVocab, true);
            checkEl.innerHTML = res.html + (res.pass ? '<p class="success">🎉 Tuyệt vời! Đoạn văn đạt yêu cầu.</p>' : '');
            if (res.pass && !store.getDraft(lesson.id, 'writeDone')) {
              store.saveDraft(lesson.id, 'writeDone', '1');
              store.addXp(20); renderStats(); toast('+20 ⭐ cho bài viết đoạn văn!'); celebrate();
            }
          }
          ta.addEventListener('input', function () {
            clearTimeout(timer);
            saveState.textContent = 'Đang lưu…';
            timer = setTimeout(function () { store.saveDraft(lesson.id, 'write', ta.value); saveState.textContent = 'Đã lưu nháp ✓'; update(); }, 500);
          });
          $('[data-read-mine]', root).addEventListener('click', function () {
            if (ta.value.trim()) L.speech.speak(ta.value); else toast('Hãy viết gì đó trước nhé!');
          });
          update();
        },
      };
    },
  };

  function viewStudy(lessonId, skillId) {
    var c = course();
    var lesson = c.lessonById[lessonId];
    var skill = L.SKILLS.find(function (s) { return s.id === skillId; });
    if (!lesson || !skill) return viewNotFound();
    if (!store.isLessonUnlocked(c, lesson)) { location.hash = '#/course'; return; }
    store.markLecture(lesson.id, skill.id);
    var unit = c.units[lesson.unitIndex];
    var lecture = LECTURES[skill.id](c, lesson);
    var nav = L.SKILLS.map(function (s) {
      return '<a class="tab' + (s.id === skill.id ? ' active' : '') + '" href="#/study/' + lesson.id + '/' + s.id + '">' + s.icon + ' ' + s.name + '</a>';
    }).join('');

    app.innerHTML =
      '<div class="breadcrumb"><a href="#/course">Lộ trình</a> › Chặng ' + (unit.index + 1) + ' › <a href="#/lesson/' + lesson.id + '">' + esc(lesson.title) + '</a></div>' +
      '<div class="page-head"><h1>' + skill.icon + ' Bài giảng ' + skill.name + '</h1><p class="muted">' + esc(lesson.title) + ' · ' + esc(lesson.titleEn) + '</p></div>' +
      '<nav class="tabs">' + nav + '</nav>' +
      lecture.html +
      '<div class="study-foot"><a class="btn btn-red btn-lg" href="#/practice/' + lesson.id + '/' + skill.id + '">✏️ Làm bài tập ' + skill.name + ' →</a>' +
      '<a class="btn btn-ghost" href="#/lesson/' + lesson.id + '">Về bài học</a></div>';
    lecture.bind(app);
  }

  // =====================================================================
  // PRONUNCIATION
  // =====================================================================
  function viewPronList() {
    var c = course();
    var list = c.pronunciation || [];
    var cards = list.map(function (p, i) {
      var r = store.skillResult(p.id, 'pron');
      return '<div class="skill-card' + (r && r.stars ? ' passed' : '') + '">' +
        '<span class="skill-step">' + (i + 1) + '</span><span class="skill-icon">' + p.icon + '</span>' +
        '<span class="skill-name">' + esc(p.title) + '</span>' +
        '<span class="skill-desc"><b>' + esc(p.focus) + '</b> · ' + esc(p.titleEn) + '</span>' +
        (r ? starsHtml(r.stars) : '<span class="skill-score">Chưa luyện</span>') +
        '<div class="skill-actions"><a class="btn btn-small btn-green" href="#/pron/' + p.id + '">📘 Bài giảng</a>' +
        '<a class="btn btn-small btn-red" href="#/practice/' + p.id + '/pron">✏️ Bài tập</a></div></div>';
    }).join('');
    app.innerHTML =
      '<div class="page-head"><h1>👄 Phát âm</h1><p class="muted">' + list.length + ' bài luyện những âm và quy tắc người Việt hay gặp khó. Mỗi bài có bài giảng (cách đặt lưỡi, môi, ví dụ) và bài tập nghe – phân biệt – nói.</p></div>' +
      '<div class="panel"><div class="tips"><b>Đọc phiên âm IPA</b><ul class="steps">' +
        '<li>Phiên âm nằm giữa hai dấu gạch chéo: <b>/kæt/</b> = cat. Mỗi ký hiệu là <b>một âm</b>, không phải một chữ cái.</li>' +
        '<li>Dấu <b>ː</b> nghĩa là âm kéo dài: /iː/ trong <i>see</i>. Dấu <b>ˈ</b> đứng trước âm tiết được nhấn: /ˈteɪbl/.</li>' +
        '<li>Một số âm không có trong tiếng Việt: /θ/ (think), /ð/ (this), /æ/ (cat), /ʃ/ (she), /r/ (red).</li>' +
      '</ul></div><div class="skill-cards">' + cards + '</div></div>';
  }

  function viewPronLesson(id) {
    var c = course();
    var p = c.pronById && c.pronById[id];
    if (!p) return viewNotFound();
    var nextP = c.pronunciation[p.order + 1];
    app.innerHTML =
      '<div class="breadcrumb"><a href="#/pronunciation">Phát âm</a> › Bài ' + (p.order + 1) + '</div>' +
      '<div class="lesson-hero"><div class="lesson-icon">' + p.icon + '</div><div>' +
        '<div class="unit-label">Phát âm · ' + esc(p.focus) + '</div>' +
        '<h1>' + esc(p.title) + ' <span class="muted">· ' + esc(p.titleEn) + '</span></h1></div></div>' +
      '<section class="panel"><h2>📘 Bài giảng</h2><ul class="grammar-points">' + p.explain.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
        tipsBox(p.tips) + '</section>' +
      '<section class="panel"><h2>🔊 Nghe và nói theo</h2><div class="pron-table">' + p.examples.map(function (w) {
        return '<div class="pron-row"><span class="pron-word">' + esc(w.word) + '</span><span class="vocab-ipa">' + esc(w.ipa || '') + '</span>' +
          '<span class="muted">' + esc(w.vi) + '</span><span class="pron-actions">' + speakBtn(w.word, { slow: true }) + micBtn(w.word) + '</span></div>';
      }).join('') + '</div></section>' +
      (p.pairs ? '<section class="panel"><h2>⚖️ Cặp từ dễ nhầm</h2><p class="muted">Bấm lần lượt hai từ trong mỗi cặp và nghe sự khác biệt.</p><div class="pair-grid">' +
        p.pairs.map(function (pair) {
          return '<div class="pair"><button class="btn btn-ghost-dark" data-speak="' + esc(pair[0]) + '">🔊 ' + esc(pair[0]) + '</button><span>vs</span>' +
            '<button class="btn btn-ghost-dark" data-speak="' + esc(pair[1]) + '">🔊 ' + esc(pair[1]) + '</button></div>';
        }).join('') + '</div></section>' : '') +
      (p.groups ? '<section class="panel"><h2>🗂️ Phân loại</h2><div class="group-grid">' + p.groups.labels.map(function (label, gi) {
        return '<div class="group-col"><h3>' + esc(label) + '</h3>' + p.groups.items.filter(function (it) { return it.group === gi; }).map(function (it) {
          return '<button class="chip-word" data-speak="' + esc(it.word) + '">🔊 ' + esc(it.word) + '</button>';
        }).join('') + '</div>';
      }).join('') + '</div></section>' : '') +
      '<section class="panel"><h2>🗣️ Luyện câu</h2><div class="examples">' + p.sentences.map(function (s) {
        return '<div class="example">' + speakBtn(s.en, { slow: true }) + '<div class="grow"><div class="ex-en">' + esc(s.en) + '</div>' + rd(s) + '<div class="ex-vi">' + esc(s.vi) + '</div></div>' + micBtn(s.en) + '</div>';
      }).join('') + '</div></section>' +
      '<div class="study-foot"><a class="btn btn-red btn-lg" href="#/practice/' + p.id + '/pron">✏️ Làm bài tập phát âm →</a>' +
        (nextP ? '<a class="btn btn-ghost" href="#/pron/' + nextP.id + '">Bài tiếp: ' + esc(nextP.title) + ' →</a>' : '') + '</div>';
    bindMiniMics(app);
  }

  function viewPronPractice(id) {
    var c = course();
    var p = c.pronById && c.pronById[id];
    if (!p) return viewNotFound();
    runExercises({
      exs: L.exercises.build('pron', c, p),
      title: '👄 Phát âm · ' + esc(p.title),
      backHref: '#/pron/' + p.id,
      onDone: function (correct, total) {
        var res = store.recordSkill(p.id, 'pron', correct, total);
        renderStats();
        var nextP = c.pronunciation[p.order + 1];
        app.innerHTML =
          '<div class="result panel"><div class="result-icon">' + (res.stars ? '👄' : '🌱') + '</div>' +
            '<h1>Phát âm: ' + Math.round(res.score * 100) + '%</h1>' +
            '<div class="result-stars">' + starsHtml(res.stars) + '</div><p>' + starMessage(res.stars) + '</p>' +
            '<p class="muted">Đúng ' + correct + '/' + total + ' câu · +' + res.xp + ' ⭐</p>' +
            '<div class="result-actions"><a class="btn btn-ghost-dark" href="#/pron/' + p.id + '">📘 Xem lại bài giảng</a>' +
            '<a class="btn btn-ghost-dark" href="#/practice/' + p.id + '/pron" data-retry>↻ Luyện lại</a>' +
            (nextP ? '<a class="btn btn-red" href="#/pron/' + nextP.id + '">Bài tiếp →</a>' : '<a class="btn btn-green" href="#/pronunciation">Về Phát âm</a>') +
          '</div></div>';
        $('[data-retry]', app).addEventListener('click', function (e) { e.preventDefault(); viewPronPractice(id); });
        if (res.stars >= 2) celebrate();
      },
    });
  }

  // =====================================================================
  // PRACTICE
  // =====================================================================
  var PRAISE = ['Chính xác! 🎉', 'Tuyệt vời! ⭐', 'Giỏi quá! 💯', 'Đúng rồi! 👏', 'Xuất sắc! 🌟'];
  var HINTS = {
    listen_choose: '🎧 Nghe và chọn nghĩa đúng',
    listen_pick: '🎧 Nghe và chọn câu bạn nghe được',
    dictation: '✍️ Nghe và viết lại',
    speak: '🎤 Đọc to từ / câu sau',
    speak_translate: '🎤 Nói câu này bằng tiếng Anh',
    match: '🧩 Nối từ tiếng Anh với nghĩa tiếng Việt',
    read_choose: '📖 Đọc câu và chọn nghĩa đúng',
    passage: '📖 Đọc đoạn văn và trả lời câu hỏi',
    translate: '✍️ Viết bằng tiếng Anh',
    order: '🧱 Sắp xếp các từ thành câu đúng',
    fill: '✍️ Điền từ còn thiếu',
    pron_pair: '👂 Nghe và chọn từ bạn nghe được',
    pron_group: '👄 Chọn cách đọc đúng',
  };

  /**
   * Buttons for letters a keyboard may lack (Spanish ñ, ü…): course.accentKeys.
   * A click types the letter at the caret of the last focused answer box.
   */
  function addAccentBar(root) {
    var keys = course().accentKeys, inputs = $$('.answer-input', root);
    if (!keys || !inputs.length) return;
    var target = inputs[0];
    inputs.forEach(function (inp) { inp.addEventListener('focus', function () { target = inp; }); });
    var bar = document.createElement('div');
    bar.className = 'accent-bar';
    bar.innerHTML = '<span class="muted small">Chữ đặc biệt:</span>' + keys.map(function (k) {
      return '<button type="button" class="accent-key" tabindex="-1" data-ch="' + esc(k) + '">' + esc(k) + '</button>';
    }).join('');
    bar.addEventListener('mousedown', function (e) { e.preventDefault(); }); // keep the caret in the box
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ch]');
      if (!b || target.disabled) return;
      var s = target.selectionStart == null ? target.value.length : target.selectionStart;
      var t = target.selectionEnd == null ? s : target.selectionEnd;
      var ch = b.getAttribute('data-ch');
      target.value = target.value.slice(0, s) + ch + target.value.slice(t);
      target.focus();
      target.setSelectionRange(s + ch.length, s + ch.length);
      target.dispatchEvent(new Event('input', { bubbles: true }));
    });
    root.appendChild(bar);
  }

  function optionsHtml(opts) {
    return '<div class="options">' + opts.map(function (o, i) {
      return '<button class="option" data-i="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + esc(o) + '</span></button>';
    }).join('') + '</div>';
  }

  /** Renderers: html(ex) + bind(root, ex, ctx). ctx: ready(bool), setCheck(fn), finish(ok, answerText, speakText) */
  var R = {};

  function bindOptions(root, ex, ctx, reveal) {
    var chosen = -1;
    $$('.option', root).forEach(function (b) {
      b.addEventListener('click', function () {
        if (ctx.locked()) return;
        chosen = +b.getAttribute('data-i');
        $$('.option', root).forEach(function (x) { x.classList.toggle('selected', x === b); });
        ctx.ready(true);
      });
    });
    ctx.onKey(function (e) {
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= ex.options.length) { var b = $$('.option', root)[n - 1]; if (b) b.click(); }
    });
    ctx.setCheck(function () {
      var ok = chosen === ex.answer;
      $$('.option', root).forEach(function (x, i) {
        if (i === ex.answer) x.classList.add('correct');
        else if (i === chosen) x.classList.add('wrong');
      });
      return { ok: ok, answer: reveal || ex.options[ex.answer] };
    });
  }

  R.listen_choose = {
    html: function (ex) {
      return '<div class="listen-box">' + speakBtn(ex.audio, { big: true, slow: true }) + '</div>' + optionsHtml(ex.options);
    },
    bind: function (root, ex, ctx) {
      bindOptions(root, ex, ctx, ex.reveal);
      setTimeout(function () { L.speech.speak(ex.audio); }, 300);
    },
  };
  R.listen_pick = R.listen_choose;
  R.pron_pair = R.listen_choose;

  R.pron_group = {
    html: function (ex) {
      return '<div class="speak-target"><div class="speak-text">' + esc(ex.text) + '</div>' +
        (ex.ipa ? '<div class="vocab-ipa">' + esc(ex.ipa) + '</div>' : '') +
        '<div class="speak-listen">' + speakBtn(ex.text, { slow: true }) + '</div></div>' + optionsHtml(ex.options);
    },
    bind: function (root, ex, ctx) {
      bindOptions(root, ex, ctx, ex.reveal);
      setTimeout(function () { L.speech.speak(ex.text); }, 300);
    },
  };

  R.dictation = {
    html: function (ex) {
      return '<div class="listen-box">' + speakBtn(ex.audio, { big: true, slow: true }) + '</div>' +
        '<input class="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(course().inputHint || 'Gõ những gì bạn nghe được…') + '" />';
    },
    bind: function (root, ex, ctx) {
      bindInput(root, ex, ctx, ex.answers, ex.audio + ' — ' + ex.vi);
      setTimeout(function () { L.speech.speak(ex.audio); }, 300);
    },
  };

  /** wrap(value) turns the typed text into the full text to compare (used by strict blanks). */
  function bindInput(root, ex, ctx, answers, reveal, wrap) {
    var input = $('.answer-input', root);
    input.focus();
    input.addEventListener('input', function () { ctx.ready(input.value.trim().length > 0); });
    ctx.setCheck(function () {
      var got = wrap ? wrap(input.value) : input.value;
      // Neither forgives typos. Grammar tests also require exact case and punctuation;
      // practice ignores case and punctuation.
      var r = ex.strict ? L.exercises.checkStrict(got, answers, course()) : L.exercises.checkText(got, answers, course());
      input.classList.add(r.ok ? 'correct' : 'wrong');
      input.disabled = true;
      return { ok: r.ok, answer: reveal || answers[0], speak: answers[0] };
    });
  }

  R.translate = {
    html: function (ex) {
      return '<div class="prompt-card"><span class="prompt-emoji">' + (ex.hint || '💬') + '</span><span class="prompt-vi">' + esc(ex.vi) + '</span></div>' +
        '<input class="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(course().inputHint || 'Viết bằng ' + langLower() + '…') + '" />';
    },
    bind: function (root, ex, ctx) { bindInput(root, ex, ctx, ex.answers); },
  };

  R.fill = {
    html: function (ex) {
      return '<div class="fill-sentence">' + esc(ex.before) +
        '<input class="answer-input inline" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" size="' + Math.max(4, ex.answer.length + 1) + '" />' +
        esc(ex.after) + '</div>' +
        '<p class="muted center">' + esc(ex.vi) + (ex.hint ? ' · Gợi ý: <b>' + esc(ex.hint) + '</b>' : '') + '</p>';
    },
    bind: function (root, ex, ctx) {
      var full = ex.before + ex.answer + ex.after;
      if (ex.strict && !ex.blankOnly) {
        // Compare the whole sentence so capitals inside it still count (a ≠ A mid-sentence).
        bindInput(root, ex, ctx, [full], full, function (v) { return ex.before + v.trim() + ex.after; });
      } else {
        bindInput(root, ex, ctx, [ex.answer], full);
      }
    },
  };

  // ---- Communication ----
  R.talk_choose = {
    html: function (ex) {
      return (ex.context ? '<p class="talk-context">🎬 ' + esc(ex.context) + '</p>' : '') +
        (ex.say ? '<div class="bubble"><div class="bubble-text">' + speakBtn(ex.say) + ' ' + esc(ex.say) + '</div></div>' : '') +
        optionsHtml(ex.options);
    },
    bind: function (root, ex, ctx) {
      bindOptions(root, ex, ctx, ex.reveal);
      if (ex.say) setTimeout(function () { L.speech.speak(ex.say); }, 300);
    },
  };

  R.talk_order = {
    html: function (ex) {
      return '<div class="order-line order-lines" aria-label="Thứ tự của bạn"></div>' +
        '<div class="order-bank order-lines">' + ex.order.map(function (k) {
          var l = ex.lines[k];
          return '<button class="tile line-tile" data-k="' + k + '"><b>' + esc(l.who) + ':</b> ' + esc(l.en) + '</button>';
        }).join('') + '</div>';
    },
    bind: function (root, ex, ctx) {
      var line = $('.order-line', root), bank = $('.order-bank', root);
      root.addEventListener('click', function (e) {
        var tile = e.target.closest('.tile');
        if (!tile || ctx.locked()) return;
        (tile.parentNode === bank ? line : bank).appendChild(tile);
        ctx.ready(bank.children.length === 0);
      });
      ctx.setCheck(function () {
        var got = $$('.tile', line).map(function (x) { return +x.getAttribute('data-k'); });
        var ok = got.every(function (k, i) { return k === i; });
        line.classList.add(ok ? 'correct' : 'wrong');
        return { ok: ok, answer: ex.lines.map(function (l) { return l.who + ': ' + l.en; }).join('  →  ') };
      });
    },
  };

  R.talk_speak = {
    html: function (ex) {
      return '<div class="bubble"><div class="bubble-who">' + esc(ex.partner) + '</div><div class="bubble-text">' + speakBtn(ex.line) + ' ' + esc(ex.line) + '</div></div>' +
        speakHtml(ex, true);
    },
    bind: function (root, ex, ctx) {
      bindSpeak(root, ex, ctx);
      setTimeout(function () { L.speech.speak(ex.line); }, 300);
    },
  };

  // ---- Grammar test ----
  R.fill_choice = {
    html: function (ex) {
      return '<div class="fill-sentence">' + esc(ex.before) + '<span class="blank">&nbsp;</span>' + esc(ex.after) + '</div>' +
        '<p class="muted center">' + esc(ex.vi) + '</p>' + optionsHtml(ex.options);
    },
    bind: function (root, ex, ctx) {
      bindOptions(root, ex, ctx, ex.reveal);
      var blank = $('.blank', root);
      $$('.option', root).forEach(function (b) {
        b.addEventListener('click', function () { if (!ctx.locked()) { blank.textContent = ex.options[+b.getAttribute('data-i')]; blank.classList.add('filled'); } });
      });
    },
  };

  R.pick_sentence = {
    html: function (ex) {
      return '<div class="prompt-card"><span class="prompt-emoji">💬</span><span class="prompt-vi">' + esc(ex.vi) + '</span></div>' + optionsHtml(ex.options);
    },
    bind: function (root, ex, ctx) { bindOptions(root, ex, ctx, ex.reveal); },
  };

  R.correct = {
    html: function (ex) {
      return '<div class="wrong-sentence"><span class="wrong-tag">Câu sai</span>' + esc(ex.wrong) + '</div>' +
        '<p class="muted">' + esc(ex.vi) + '</p>' +
        '<input class="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Viết lại cả câu cho đúng…" />';
    },
    bind: function (root, ex, ctx) { bindInput(root, ex, ctx, ex.answers); },
  };

  R.order = {
    html: function (ex) {
      return '<div class="prompt-card"><span class="prompt-emoji">💬</span><span class="prompt-vi">' + esc(ex.vi) + '</span></div>' +
        '<div class="order-line" aria-label="Câu của bạn"></div>' +
        '<div class="order-bank">' + ex.tiles.map(function (t, i) {
          return '<button class="tile" data-i="' + i + '">' + esc(t) + '</button>';
        }).join('') + '</div>';
    },
    bind: function (root, ex, ctx) {
      var line = $('.order-line', root), bank = $('.order-bank', root);
      function update() { ctx.ready(line.children.length > 0); }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('.tile');
        if (!t || ctx.locked()) return;
        (t.parentNode === bank ? line : bank).appendChild(t);
        update();
      });
      ctx.setCheck(function () {
        var text = $$('.tile', line).map(function (t) { return t.textContent; }).join(' ');
        var r = L.exercises.checkText(text, [ex.answer].concat(ex.alts || []), course());
        line.classList.add(r.ok ? 'correct' : 'wrong');
        return { ok: r.ok, answer: ex.answer, speak: ex.answer };
      });
    },
  };

  R.read_choose = {
    html: function (ex) {
      return '<div class="read-sentence">' + speakBtn(ex.text) + '<span>' + esc(ex.text) + (ex.ipa && course().script === 'ja' ? '<span class="ex-reading">' + esc(ex.ipa) + '</span>' : '') + '</span></div>' + optionsHtml(ex.options);
    },
    bind: function (root, ex, ctx) { bindOptions(root, ex, ctx); },
  };

  R.passage = {
    html: function (ex) {
      return '<article class="passage"><div class="passage-head"><h3>' + esc(ex.reading.title) + '</h3><span class="speak-group">' + speakBtn(ex.reading.text, { slow: true }) + '</span></div>' +
        '<p class="passage-text">' + multiline(ex.reading.text) + '</p>' +
        (ex.reading.kana ? '<details class="translation"><summary>Xem cách đọc (kana)</summary><p>' + multiline(ex.reading.kana) + '</p></details>' : '') +
        '<details class="translation"><summary>Xem bản dịch</summary><p>' + multiline(ex.reading.vi) + '</p></details></article>' +
        '<p class="question">❓ ' + esc(ex.question) + '</p>' + optionsHtml(ex.options);
    },
    bind: function (root, ex, ctx) { bindOptions(root, ex, ctx); },
  };

  R.match = {
    html: function (ex) {
      var left = L.exercises.shuffle(ex.pairs), right = L.exercises.shuffle(ex.pairs);
      return '<div class="match">' +
        '<div class="match-col">' + left.map(function (p) { return '<button class="match-item" data-side="en" data-key="' + esc(p.en) + '">' + esc(p.en) + '</button>'; }).join('') + '</div>' +
        '<div class="match-col">' + right.map(function (p) { return '<button class="match-item" data-side="vi" data-key="' + esc(p.en) + '">' + esc(p.vi) + '</button>'; }).join('') + '</div>' +
        '</div>';
    },
    bind: function (root, ex, ctx) {
      ctx.hideCheck();
      var sel = { en: null, vi: null }, mistakes = 0, matched = 0;
      root.addEventListener('click', function (e) {
        var b = e.target.closest('.match-item');
        if (!b || b.classList.contains('matched') || ctx.locked()) return;
        var side = b.getAttribute('data-side');
        if (side === 'en') L.speech.speak(b.getAttribute('data-key'));
        if (sel[side]) sel[side].classList.remove('selected');
        sel[side] = b; b.classList.add('selected');
        if (sel.en && sel.vi) {
          var a = sel.en, v = sel.vi;
          sel = { en: null, vi: null };
          if (a.getAttribute('data-key') === v.getAttribute('data-key')) {
            [a, v].forEach(function (x) { x.classList.remove('selected'); x.classList.add('matched'); });
            matched++;
            if (matched === ex.pairs.length) {
              ctx.finish(mistakes <= 1, mistakes ? 'Bạn nối sai ' + mistakes + ' lần' : 'Nối đúng tất cả!');
            }
          } else {
            mistakes++;
            [a, v].forEach(function (x) { x.classList.add('shake'); });
            setTimeout(function () { [a, v].forEach(function (x) { x.classList.remove('shake', 'selected'); }); }, 450);
          }
        }
      });
    },
  };

  // ---- Speaking ----
  function speakHtml(ex, translate) {
    var top = translate
      ? '<div class="prompt-card"><span class="prompt-emoji">🗣️</span><span class="prompt-vi">' + esc(ex.vi) + '</span></div>' +
        '<p class="center"><button class="link-btn" data-reveal>👀 Xem gợi ý</button></p><p class="speak-hint center" hidden>' + esc(ex.text) + ' ' + speakBtn(ex.text) + '</p>'
      : '<div class="speak-target"><div class="speak-text">' + esc(ex.text) + '</div>' +
        (ex.ipa ? '<div class="vocab-ipa">' + esc(ex.ipa) + '</div>' : '') +
        '<div class="muted">' + esc(ex.vi) + '</div><div class="speak-listen">' + speakBtn(ex.text, { slow: true }) + '</div></div>';
    var mic;
    if (L.speech.sttSupported) {
      mic = '<div class="mic-wrap"><button class="mic-btn" aria-label="Bấm để nói">🎤</button><div class="mic-status muted">Bấm micro và đọc to</div><div class="heard"></div></div>';
    } else {
      mic = '<div class="mic-wrap"><p class="notice">Trình duyệt này chưa hỗ trợ nhận diện giọng nói (hãy dùng Chrome hoặc Edge). Bạn hãy nghe mẫu, ' +
        (navigator.mediaDevices && window.MediaRecorder ? 'ghi âm lại giọng mình để so sánh, ' : '') + 'rồi tự đánh giá.</p>' +
        (navigator.mediaDevices && window.MediaRecorder ? '<button class="btn btn-ghost-dark rec-btn">⏺ Ghi âm</button> <button class="btn btn-ghost-dark play-btn" hidden>▶ Nghe lại</button>' : '') +
        '<div class="self-check"><button class="btn btn-green" data-self="1">✅ Tôi nói được</button> <button class="btn btn-ghost-dark" data-self="0">Chưa được</button></div></div>';
    }
    return top + mic;
  }

  function bindSpeak(root, ex, ctx) {
    ctx.hideCheck();
    var reveal = $('[data-reveal]', root);
    if (reveal) reveal.addEventListener('click', function () { $('.speak-hint', root).hidden = false; reveal.remove(); });
    var tries = 0;

    if (!L.speech.sttSupported) {
      $$('[data-self]', root).forEach(function (b) {
        b.addEventListener('click', function () { ctx.finish(b.getAttribute('data-self') === '1', ex.text, ex.text); });
      });
      var recBtn = $('.rec-btn', root), playBtn = $('.play-btn', root), recorder, chunks = [], url;
      if (recBtn) recBtn.addEventListener('click', function () {
        if (recorder && recorder.state === 'recording') { recorder.stop(); return; }
        navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
          chunks = [];
          recorder = new MediaRecorder(stream);
          recorder.ondataavailable = function (e) { chunks.push(e.data); };
          recorder.onstop = function () {
            stream.getTracks().forEach(function (t) { t.stop(); });
            if (url) URL.revokeObjectURL(url);
            url = URL.createObjectURL(new Blob(chunks));
            playBtn.hidden = false;
            recBtn.textContent = '⏺ Ghi âm lại';
          };
          recorder.start();
          recBtn.textContent = '⏹ Dừng';
        }).catch(function () { toast('Không truy cập được micro'); });
      });
      if (playBtn) playBtn.addEventListener('click', function () { if (url) new Audio(url).play(); });
      return;
    }

    var btn = $('.mic-btn', root), status = $('.mic-status', root), heard = $('.heard', root);
    function listen() {
      if (ctx.locked()) return;
      if (btn.classList.contains('recording')) { L.speech.stopListening(); return; }
      btn.classList.add('recording');
      status.textContent = 'Đang nghe… hãy nói!';
      L.speech.listen().then(function (alts) {
        btn.classList.remove('recording');
        if (!alts.length) { status.textContent = 'Không nghe thấy gì. Bấm micro và thử lại nhé.'; return; }
        tries++;
        var r = L.exercises.checkSpeech(alts, ex.answers, course());
        var pct = Math.round(r.score * 100);
        heard.innerHTML = 'Bạn nói: <b>“' + esc(r.heard) + '”</b> <span class="pct ' + (r.ok ? 'good' : 'bad') + '">' + pct + '%</span>';
        if (r.ok) { ctx.finish(true, ex.text, ex.text); return; }
        if (tries >= 3) { ctx.finish(false, ex.text, ex.text); return; }
        status.innerHTML = 'Chưa khớp lắm – nghe lại mẫu rồi thử lần nữa (' + tries + '/3). <button class="link-btn" data-skip>Bỏ qua</button>';
        var skip = $('[data-skip]', root);
        if (skip) skip.addEventListener('click', function () { ctx.finish(false, ex.text, ex.text); });
      }).catch(function (err) {
        btn.classList.remove('recording');
        if (err && /not-allowed|service-not-allowed/.test(err.message)) {
          status.innerHTML = 'Bạn cần cho phép dùng micro. <button class="link-btn" data-skip>Bỏ qua câu này</button>';
        } else if (err && err.message === 'network') {
          status.innerHTML = 'Nhận diện giọng nói cần kết nối Internet. <button class="link-btn" data-skip>Bỏ qua câu này</button>';
        } else {
          status.innerHTML = 'Có lỗi khi nghe (' + esc(err && err.message) + '). Thử lại hoặc <button class="link-btn" data-skip>bỏ qua</button>';
        }
        var skip = $('[data-skip]', root);
        if (skip) skip.addEventListener('click', function () { ctx.finish(false, ex.text, ex.text); });
      });
    }
    btn.addEventListener('click', listen);
    ctx.onKey(function (e) { if (e.key === ' ' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); listen(); } });
  }

  R.speak = { html: function (ex) { return speakHtml(ex, false); }, bind: bindSpeak };
  R.speak_translate = { html: function (ex) { return speakHtml(ex, true); }, bind: bindSpeak };

  function starMessage(stars) {
    return stars === 3 ? 'Hoàn hảo! Bạn làm tốt quá 🌟' :
      stars === 2 ? 'Rất tốt! Thêm chút nữa là đạt 3 sao ⭐' :
      stars === 1 ? 'Bạn đã vượt qua! Luyện lại để được nhiều sao hơn nhé.' :
      'Chưa đạt 60%. Xem lại bài giảng và thử lại nhé – bạn làm được mà! 💪';
  }

  /**
   * Generic exercise runner shared by lesson practice and pronunciation practice.
   * opts: { exs, title, backHref, onDone(correct, total) }
   */
  function runExercises(opts) {
    var exs = opts.exs;
    var i = 0, correct = 0, log = [];

    app.innerHTML =
      '<div class="practice">' +
        '<div class="practice-top">' +
          '<a class="close-btn" href="' + opts.backHref + '" title="Thoát" aria-label="Thoát">✕</a>' +
          '<div class="progress-bar"><span></span></div>' +
          '<span class="counter"></span>' +
        '</div>' +
        '<div class="practice-title">' + opts.title + '</div>' +
        '<div class="practice-card"><p class="ex-hint"></p><div class="ex-body"></div></div>' +
        '<div class="practice-foot"></div>' +
      '</div>';

    var body = $('.ex-body', app), foot = $('.practice-foot', app), hint = $('.ex-hint', app);

    function show() {
      var ex = exs[i];
      $('.progress-bar span', app).style.width = (i / exs.length * 100) + '%';
      $('.counter', app).textContent = (i + 1) + '/' + exs.length;
      hint.textContent = (ex.prompt || HINTS[ex.type] || '').replace('tiếng Anh', langLower());
      body.innerHTML = R[ex.type].html(ex);
      addAccentBar(body);

      var state = { locked: false, check: null, key: null };
      foot.innerHTML = '<button class="btn btn-red btn-lg check-btn" disabled>Kiểm tra</button>';
      var checkBtn = $('.check-btn', foot);

      var ctx = {
        ready: function (v) { checkBtn.disabled = !v; },
        setCheck: function (fn) { state.check = fn; },
        locked: function () { return state.locked; },
        hideCheck: function () { foot.innerHTML = '<button class="btn btn-ghost-dark skip-btn">Bỏ qua</button>'; $('.skip-btn', foot).onclick = function () { ctx.finish(false, ex.text || ''); }; },
        onKey: function (fn) { state.key = fn; },
        finish: function (ok, answer, speakText) {
          if (state.locked) return;
          state.locked = true;
          if (ok) correct++;
          log.push({ ex: ex, ok: ok, answer: answer });
          L.speech.stopListening();
          foot.innerHTML =
            '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' +
              '<div class="fb-text"><strong>' + (ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : 'Chưa đúng rồi 😅') + '</strong>' +
              (answer ? '<div>' + (ok ? '' : 'Đáp án: ') + '<b>' + esc(answer) + '</b> ' + (speakText ? speakBtn(speakText) : '') + '</div>' : '') +
              '</div>' +
              '<button class="btn ' + (ok ? 'btn-green' : 'btn-red') + ' btn-lg next-btn">Tiếp tục →</button>' +
            '</div>';
          var nb = $('.next-btn', foot);
          nb.focus();
          nb.addEventListener('click', next);
          if (ok && speakText && ex.type.indexOf('speak') !== 0) L.speech.speak(speakText);
        },
      };
      checkBtn.addEventListener('click', function () {
        if (!state.check || checkBtn.disabled) return;
        var r = state.check();
        ctx.finish(r.ok, r.answer, r.speak);
      });
      keyHandler = function (e) {
        if (e.key === 'Enter') {
          var nb = $('.next-btn', foot);
          if (nb) { e.preventDefault(); nb.click(); return; }
          if (!checkBtn.disabled && document.body.contains(checkBtn)) { e.preventDefault(); checkBtn.click(); }
          return;
        }
        if (!state.locked && state.key && document.activeElement.tagName !== 'INPUT') state.key(e);
      };
      R[ex.type].bind(body, ex, ctx);
    }

    function next() {
      i++;
      if (i < exs.length) show();
      else { keyHandler = null; opts.onDone(correct, exs.length, log); }
    }

    show();
  }

  function viewPractice(lessonId, skillId) {
    if (skillId === 'pron') return viewPronPractice(lessonId);
    var c = course();
    var lesson = c.lessonById[lessonId];
    var skill = L.SKILLS.find(function (s) { return s.id === skillId; });
    if (!lesson || !skill) return viewNotFound();
    if (!store.isLessonUnlocked(c, lesson)) { location.hash = '#/course'; return; }

    runExercises({
      exs: L.exercises.build(skillId, c, lesson),
      title: skill.icon + ' ' + skill.name + ' · ' + esc(lesson.title),
      backHref: '#/study/' + lesson.id + '/' + skillId,
      onDone: finish,
    });

    function finish(correct, total) {
      var unit = c.units[lesson.unitIndex];
      var wasLessonDone = store.isLessonComplete(lesson);
      var wasUnitDone = unitProgress(c, unit).complete;
      var res = store.recordSkill(lesson.id, skillId, correct, total);
      var lessonDone = !wasLessonDone && store.isLessonComplete(lesson);
      var unitDone = !wasUnitDone && unitProgress(c, unit).complete;
      renderStats();

      var nextSkill = L.SKILLS.find(function (s) { return !store.isSkillPassed(lesson.id, s.id); });
      var nextLesson = c.lessonList[lesson.order + 1];
      var pct = Math.round(res.score * 100);
      var msg = starMessage(res.stars);

      // Finishing the last lesson before a grammar test opens that test.
      var test = c.testAfterUnit[unit.id];
      var testNow = lessonDone && test && testUnlocked(c, test) && !store.skillResult(test.id, 'grammar');

      var actions = '<a class="btn btn-ghost-dark" href="#/practice/' + lesson.id + '/' + skillId + '" data-retry>↻ Luyện lại</a>';
      if (testNow) actions += '<a class="btn btn-red" href="#/test/' + test.id + '">📝 Làm bài kiểm tra ngữ pháp</a>';
      else if (lessonDone && nextLesson) actions += '<a class="btn btn-red" href="#/lesson/' + nextLesson.id + '">Bài tiếp theo →</a>';
      else if (nextSkill && res.stars > 0) actions += '<a class="btn btn-red" href="#/study/' + lesson.id + '/' + nextSkill.id + '">' + nextSkill.icon + ' Học ' + nextSkill.name + ' →</a>';
      actions += '<a class="btn btn-green" href="#/lesson/' + lesson.id + '">Về bài học</a>';

      app.innerHTML =
        '<div class="result panel">' +
          '<div class="result-icon">' + (unitDone ? '🏅' : lessonDone ? '🏆' : res.stars ? '🎉' : '🌱') + '</div>' +
          '<h1>' + (unitDone ? 'Bạn đã hoàn thành chặng "' + esc(unit.title) + '"!' : lessonDone ? 'Hoàn thành bài học!' : skill.icon + ' ' + skill.name + ': ' + pct + '%') + '</h1>' +
          '<div class="result-stars">' + starsHtml(res.stars) + '</div>' +
          '<p>' + msg + '</p>' +
          '<p class="muted">Đúng ' + correct + '/' + total + ' câu · +' + res.xp + ' ⭐</p>' +
          '<div class="result-actions">' + actions + '</div>' +
        '</div>';
      $('[data-retry]', app).addEventListener('click', function (e) { e.preventDefault(); viewPractice(lessonId, skillId); });
      if (res.stars >= 2 || lessonDone) celebrate();
    }
  }

  // =====================================================================
  // FLASHCARDS ("thẻ từ vựng", Anki-style spaced repetition)
  // =====================================================================
  /** Usage example with audio, the word in bold, its reading (Japanese) and translation. */
  function cardExample(c, ex, word, slow) {
    if (!ex) return '';
    return '<div class="card-ex">' + speakBtn(ex.en, { slow: slow }) + '<div>' +
      '<div class="ex-en">' + L.cards.highlight(c, ex.en, word, esc) + '</div>' +
      (c.script === 'ja' && ex.ipa ? '<div class="ex-reading">' + esc(ex.ipa) + '</div>' : '') +
      '<div class="ex-vi">' + esc(ex.vi) + '</div></div></div>';
  }

  function statusChip(word) {
    var st = L.cards.status(word);
    return '<span class="card-chip st-' + st.cls + '">' + esc(st.label) + '</span>';
  }

  /** "Next card in 3 hours", "new-card limit reached"… for a deck with nothing due. */
  function deckIdleNote(cards) {
    var now = Date.now(), next = Infinity, hasNew = false;
    cards.forEach(function (card) {
      var s = L.cards.getState(card.key);
      if (!s) hasNew = true;
      else if (s.due > now && s.due < next) next = s.due;
    });
    var parts = [];
    if (hasNew && !L.cards.newLimitLeft()) parts.push('Bạn đã học đủ ' + (store.settings().newPerDay || 20) + ' thẻ mới hôm nay (đổi trong <a href="#/settings">Cài đặt</a>).');
    if (next < Infinity) parts.push('Thẻ tiếp theo đến hạn sau <b>' + L.cards.fmtDelay(next - now) + '</b>.');
    return parts.join(' ');
  }

  /**
   * Deck overview (counts + start button), then the study session.
   * o: { head, queue, cards, cramPool, endActions, again }
   */
  function deckOverview(c, o) {
    var k = L.cards.counts(o.queue, Date.now());
    app.innerHTML = o.head +
      '<div class="panel deck-overview">' +
        '<div class="deck-counts">' +
          '<div class="dc dc-new"><b>' + k.newCards + '</b><span>Mới</span></div>' +
          '<div class="dc dc-learn"><b>' + k.learning + '</b><span>Đang học</span></div>' +
          '<div class="dc dc-rev"><b>' + k.review + '</b><span>Cần ôn</span></div>' +
        '</div>' +
        (o.queue.length
          ? '<button class="btn btn-red btn-big deck-start">▶ Học ngay (' + o.queue.length + ' thẻ)</button>'
          : '<p class="deck-idle">🎉 Không còn thẻ nào đến hạn. ' + deckIdleNote(o.cards) + '</p>') +
        (o.cramPool.length
          ? '<p><button class="btn btn-ghost-dark deck-cram">⚡ Ôn lướt ' + o.cramPool.length + ' thẻ</button> <span class="muted small">không thay đổi lịch ôn</span></p>'
          : '') +
        '<details class="deck-help"><summary>Học thẻ thế nào?</summary><ul>' +
          '<li>Nhìn mặt trước, <b>tự nhớ</b> nghĩa (hoặc từ) trước khi lật. Nghe 🔊 và đọc to theo.</li>' +
          '<li>Bấm <b>Hiện đáp án</b> (phím <kbd>Space</kbd>) để xem nghĩa, câu ví dụ và bản dịch.</li>' +
          '<li>Tự chấm: <b class="t-again">Học lại</b> (quên) · <b class="t-hard">Khó</b> · <b class="t-good">Được</b> · <b class="t-easy">Dễ</b> (phím <kbd>1</kbd>–<kbd>4</kbd>). Số trên nút là lúc thẻ quay lại.</li>' +
          '<li>Thẻ mới được nhắc lại sau 1 và 10 phút, sau đó giãn dần thành ngày, tuần, tháng – giống ứng dụng Anki. Nhớ càng tốt, thẻ càng ít xuất hiện.</li>' +
          '<li>Âm thanh được đọc bằng giọng của trình duyệt; chọn giọng và tốc độ trong <a href="#/settings">Cài đặt</a>.</li>' +
        '</ul></details>' +
      '</div>';
    var start = $('.deck-start', app), cram = $('.deck-cram', app);
    if (start) start.addEventListener('click', function () { cardSession(c, o.queue, { head: o.head, endActions: o.endActions, again: o.again }); });
    if (cram) cram.addEventListener('click', function () { cardSession(c, o.cramPool, { head: o.head, endActions: o.endActions, again: o.again, cram: true }); });
    keyHandler = function (e) {
      if (e.key !== ' ' || e.target !== document.body) return;
      var b = start || cram;
      if (b) { e.preventDefault(); b.click(); }
    };
  }

  /**
   * One study session over `cards`. Cards still in learning (1–10 min steps) come back
   * within the session. In cram mode nothing is saved: "Học lại" just shows the card again.
   */
  function cardSession(c, cards, opts) {
    var queue = cards.slice(), later = [], answered = 0, tally = { 1: 0, 2: 0, 3: 0, 4: 0 };
    var autoplay = store.settings().cardAutoplay !== false;
    var cur = null, revealed = false;
    app.innerHTML = opts.head +
      '<div class="card-session"><div class="card-counts"></div>' +
      '<div class="study-card' + (opts.cram ? ' cram' : '') + '" aria-live="polite"></div><div class="card-bar"></div></div>';
    var box = $('.study-card', app), bar = $('.card-bar', app), countsEl = $('.card-counts', app);

    function kind(card) {
      var s = L.cards.getState(card.key);
      return !s ? 'new' : s.ivl === 0 ? 'learn' : 'rev';
    }
    function renderCounts() {
      var left = [cur].concat(queue, later.map(function (x) { return x.card; }));
      if (opts.cram) { countsEl.innerHTML = '<span class="cc cc-rev">Còn ' + left.length + ' thẻ</span><span class="muted small">Ôn lướt · không đổi lịch</span>'; return; }
      var k = { 'new': 0, learn: 0, rev: 0 };
      left.forEach(function (card) { k[kind(card)]++; });
      var on = kind(cur);
      countsEl.innerHTML =
        '<span class="cc cc-new' + (on === 'new' ? ' on' : '') + '" title="Thẻ mới">' + k['new'] + ' mới</span>' +
        '<span class="cc cc-learn' + (on === 'learn' ? ' on' : '') + '" title="Đang học">' + k.learn + ' đang học</span>' +
        '<span class="cc cc-rev' + (on === 'rev' ? ' on' : '') + '" title="Cần ôn">' + k.rev + ' cần ôn</span>';
    }
    function pick() {
      var now = Date.now();
      later.sort(function (a, b) { return a.due - b.due; });
      if (later.length && later[0].due <= now) return later.shift().card;
      if (queue.length) return queue.shift();
      if (later.length) return later.shift().card; // learn ahead, as Anki does near the end
      return null;
    }
    function wordBlock(v) {
      return '<div class="sc-word">' + esc(v.en) + '</div>' +
        (v.ipa ? '<div class="sc-ipa">' + esc(v.ipa) + '</div>' : '') +
        '<div class="sc-audio">' + speakBtn(v.en, { slow: true, big: true }) + '</div>';
    }
    function show() {
      cur = pick();
      revealed = false;
      if (!cur) return finish();
      renderCounts();
      var v = cur.v, rev = cur.dir === 'r';
      box.innerHTML =
        '<div class="sc-meta">' + esc(cur.lesson.title) + (rev ? ' · thẻ ngược' : '') + '</div>' +
        '<div class="sc-emoji">' + (v.emoji || '✨') + '</div>' +
        (rev ? '<div class="sc-word sc-vi">' + esc(v.vi) + '</div><div class="muted">' + esc(c.name) + ' nói thế nào?</div>' : wordBlock(v)) +
        '<div class="sc-back" hidden></div>';
      bar.innerHTML = '<button class="btn btn-green btn-big sc-show">Hiện đáp án <kbd>Space</kbd></button>';
      $('.sc-show', bar).addEventListener('click', reveal);
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      if (autoplay && !rev) L.speech.speak(v.en);
    }
    function reveal() {
      if (revealed || !cur) return;
      revealed = true;
      var v = cur.v, rev = cur.dir === 'r';
      var back = $('.sc-back', box);
      back.innerHTML = '<hr>' + (rev ? wordBlock(v) : '<div class="sc-meaning">' + esc(v.vi) + '</div>') +
        cardExample(c, L.cards.exampleFor(c, cur.lesson, v), v.en, true);
      back.hidden = false;
      if (autoplay && rev) L.speech.speak(v.en);
      bar.innerHTML = '<div class="grade-row">' + L.cards.GRADES.map(function (gr) {
        var hint = opts.cram ? (gr.grade === 1 ? 'xem lại' : 'xong') : L.cards.preview(cur.key, gr.grade);
        return '<button class="grade-btn g-' + gr.cls + '" data-grade="' + gr.grade + '">' +
          '<span class="g-ivl">' + esc(hint) + '</span><span class="g-name">' + gr.name + '</span><kbd>' + gr.grade + '</kbd></button>';
      }).join('') + '</div>';
      $$('[data-grade]', bar).forEach(function (b) {
        b.addEventListener('click', function () { grade(+b.getAttribute('data-grade')); });
      });
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    }
    function grade(g) {
      if (!cur || !revealed) return;
      tally[g]++;
      answered++;
      if (opts.cram) { if (g === 1) queue.push(cur); }
      else {
        var s = L.cards.answer(cur.key, g);
        if (s.ivl === 0) later.push({ card: cur, due: s.due });
        renderStats();
      }
      show();
    }
    function finish() {
      cur = null;
      keyHandler = null;
      app.innerHTML = opts.head + '<div class="panel center"><div class="result-icon">' + (opts.cram ? '⚡' : '🎉') + '</div>' +
        '<h2>' + (opts.cram ? 'Xong lượt ôn lướt!' : 'Xong lượt học thẻ!') + '</h2>' +
        '<p>' + answered + ' lượt trả lời · <b class="t-again">Học lại ' + tally[1] + '</b> · <b class="t-hard">Khó ' + tally[2] + '</b> · ' +
          '<b class="t-good">Được ' + tally[3] + '</b> · <b class="t-easy">Dễ ' + tally[4] + '</b></p>' +
        (opts.cram ? '' : '<p class="muted">Mỗi thẻ sẽ quay lại đúng lúc bạn sắp quên. Hẹn gặp lại!</p>') +
        '<p><button class="btn btn-red" data-again>Xem lại bộ thẻ</button> ' + opts.endActions + '</p></div>';
      $('[data-again]', app).addEventListener('click', opts.again);
      if (answered) celebrate();
    }
    keyHandler = function (e) {
      if (!cur || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!revealed) reveal(); else if (e.key === ' ') grade(3);
      } else if (revealed && /^[1-4]$/.test(e.key)) {
        e.preventDefault();
        grade(+e.key);
      } else if (e.key === 'r' || e.key === 'R') {
        L.speech.speak(cur.v.en);
      }
    };
    show();
  }

  /** Daily review over every word of the lessons you have started. */
  function viewReview() {
    var c = course();
    var lessons = L.cards.learnedLessons(c);
    if (!lessons.length) {
      app.innerHTML = '<div class="panel center empty"><div class="result-icon">🌱</div><h1>Chưa có thẻ để ôn</h1>' +
        '<p class="muted">Hãy học bài đầu tiên, từ vựng của bài sẽ thành thẻ để bạn ôn mỗi ngày.</p>' +
        '<a class="btn btn-red" href="#/course">Đến lộ trình</a></div>';
      return;
    }
    var deck = L.cards.reviewDeck(c);
    var seen = deck.cards.filter(function (card) { return L.cards.getState(card.key); });
    var mature = seen.filter(function (card) { return L.cards.getState(card.key).ivl >= 21; }).length;
    var head = '<div class="page-head"><h1>🃏 Thẻ từ vựng</h1><p class="muted">' +
      deck.total + ' thẻ từ ' + lessons.length + ' bài đã học · ' + seen.length + ' thẻ đã gặp · ' + mature + ' thẻ đã thuộc (≥ 21 ngày)' +
      ' · <a href="#/settings">⚙️ Cài đặt thẻ</a></p></div>';
    deckOverview(c, {
      head: head, queue: deck.queue, cards: deck.cards,
      cramPool: L.exercises.shuffle(seen).slice(0, 20),
      endActions: '<a class="btn btn-green" href="#/course">Về lộ trình</a>',
      again: viewReview,
    });
  }

  /** Cards of one lesson (no daily new-card limit), reached from the lesson's vocabulary tab. */
  function viewCards(id) {
    var c = course();
    var lesson = c.lessonById[id];
    if (!lesson) return viewNotFound();
    if (!store.isLessonUnlocked(c, lesson)) { toast('Hãy hoàn thành bài trước để mở khoá bài này 🔒'); location.hash = '#/course'; return; }
    store.markLearned(lesson.id); // its words now also belong in the daily review
    var unit = c.units[lesson.unitIndex];
    var deck = L.cards.lessonDeck(c, lesson);
    var head = '<div class="breadcrumb"><a href="#/course">Lộ trình</a> › Chặng ' + (unit.index + 1) + ' › <a href="#/lesson/' + lesson.id + '">' + esc(lesson.title) + '</a></div>' +
      '<div class="page-head"><h1>🃏 Thẻ từ vựng · ' + esc(lesson.title) + '</h1><p class="muted">' + deck.total + ' thẻ · ' +
      lesson.vocab.length + ' từ kèm phiên âm, âm thanh và câu ví dụ</p></div>';
    deckOverview(c, {
      head: head, queue: deck.queue, cards: deck.cards,
      cramPool: L.exercises.shuffle(deck.cards),
      endActions: '<a class="btn btn-green" href="#/lesson/' + lesson.id + '">Về bài học</a> <a class="btn btn-ghost-dark" href="#/review">Ôn mọi thẻ</a>',
      again: function () { viewCards(id); },
    });
  }

  // =====================================================================
  // ALPHABET
  // =====================================================================
  // ---- Japanese kana charts (Hiragana / Katakana) ----
  function kanaCells(c, script) {
    var conv = function (r) { var h = L.ja.romajiToHira(r === 'n' ? "n'" : r); return script === 'kata' ? L.ja.hiraToKata(h) : h; };
    return c.kana.groups.map(function (g) {
      return { title: g.title, cols: g.rows[0].length, cells: g.rows.reduce(function (all, row) {
        return all.concat(row.map(function (r) { return r ? { romaji: r, kana: conv(r) } : null; }));
      }, []) };
    });
  }

  function kanaExercises(c, script) {
    var all = kanaCells(c, script).reduce(function (a, g) { return a.concat(g.cells.filter(Boolean)); }, []);
    var pick = L.exercises.sample(all, 10);
    return pick.map(function (cell, i) {
      var others = L.exercises.sample(all.filter(function (x) { return x.kana !== cell.kana; }), 3);
      if (i % 2 === 0) {
        var o = L.exercises.shuffle([cell.kana].concat(others.map(function (x) { return x.kana; })));
        return { type: 'listen_choose', prompt: '🎧 Nghe và chọn chữ đúng', audio: cell.kana, options: o, answer: o.indexOf(cell.kana), reveal: cell.kana + ' = ' + cell.romaji };
      }
      var r = L.exercises.shuffle([cell.romaji].concat(others.map(function (x) { return x.romaji; })));
      return { type: 'read_choose', prompt: '📖 Chữ này đọc là gì?', text: cell.kana, options: r, answer: r.indexOf(cell.romaji) };
    });
  }

  function viewKana(c, script) {
    script = script || 'hira';
    var name = script === 'kata' ? 'Katakana' : 'Hiragana';
    var res = store.skillResult('kana-' + script, 'kana');
    var groups = kanaCells(c, script).map(function (g) {
      return '<h3>' + esc(g.title) + '</h3><div class="kana-grid" style="--cols:' + g.cols + '">' + g.cells.map(function (cell) {
        return cell
          ? '<button class="kana-cell" data-speak="' + esc(cell.kana) + '"><span class="kana-char">' + esc(cell.kana) + '</span><span class="kana-romaji">' + esc(cell.romaji) + '</span></button>'
          : '<span class="kana-cell empty"></span>';
      }).join('') + '</div>';
    }).join('');
    app.innerHTML = '<div class="page-head"><h1>🔤 Bảng chữ ' + name + '</h1>' +
      '<p class="muted">Tiếng Nhật dùng hai bảng chữ mềm (kana) và chữ Hán (kanji). Hãy thuộc Hiragana trước khi vào Bài 1, rồi học Katakana song song.</p></div>' +
      '<nav class="tabs"><a class="tab' + (script === 'hira' ? ' active' : '') + '" href="#/alphabet/hira">あ Hiragana</a>' +
        '<a class="tab' + (script === 'kata' ? ' active' : '') + '" href="#/alphabet/kata">ア Katakana</a></nav>' +
      '<div class="panel"><div class="tips"><b>💡 Mẹo học</b><ul class="steps">' + c.kana.tips[script].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>' +
        '<p class="player-bar"><button class="btn btn-red" data-kana-practice>✏️ Luyện nhận mặt chữ ' + name + '</button>' +
        (res ? starsHtml(res.stars) + ' <span class="muted">Cao nhất ' + Math.round(res.best * 100) + '%</span>' : '<span class="muted">Bấm vào chữ để nghe cách đọc.</span>') + '</p>' +
        groups + '</div>';
    $('[data-kana-practice]', app).addEventListener('click', function () {
      runExercises({
        exs: kanaExercises(c, script),
        title: '🔤 Luyện ' + name,
        backHref: '#/alphabet/' + script,
        onDone: function (correct, total) {
          var r = store.recordSkill('kana-' + script, 'kana', correct, total);
          renderStats();
          app.innerHTML = '<div class="result panel"><div class="result-icon">' + (r.stars ? '🎉' : '🌱') + '</div>' +
            '<h1>' + name + ': ' + Math.round(r.score * 100) + '%</h1><div class="result-stars">' + starsHtml(r.stars) + '</div>' +
            '<p>' + starMessage(r.stars) + '</p><p class="muted">Đúng ' + correct + '/' + total + ' câu · +' + r.xp + ' ⭐</p>' +
            '<div class="result-actions"><a class="btn btn-ghost-dark" href="#/alphabet/' + script + '" data-again>↻ Luyện lại</a>' +
            '<a class="btn btn-red" href="#/course">Đến lộ trình</a></div></div>';
          $('[data-again]', app).addEventListener('click', function (e) { e.preventDefault(); viewKana(c, script); $('[data-kana-practice]', app).click(); });
          if (r.stars >= 2) celebrate();
        },
      });
    });
  }

  function viewAlphabet(script) {
    var c = course();
    if (c.kana) return viewKana(c, script);
    var letters = (c.alphabet || []).map(function (a) {
      return '<button class="letter-card" data-letter="' + esc(a.letter) + '" data-word="' + esc(a.word) + '">' +
        '<span class="letter">' + esc(a.letter) + '<small>' + esc(a.letter.toLowerCase()) + '</small></span>' +
        '<span class="vocab-ipa">' + esc(a.ipa) + '</span>' +
        '<span class="letter-word">' + a.emoji + ' ' + esc(a.word) + '</span>' +
        '<span class="muted">' + esc(a.vi) + '</span></button>';
    }).join('');
    app.innerHTML = '<div class="page-head"><h1>🔤 Bảng chữ cái ' + esc(c.name) + '</h1>' +
      '<p class="muted">Bấm vào từng chữ cái để nghe cách đọc tên chữ và một từ ví dụ. Đây là bước khởi động trước khi vào bài 1!</p></div>' +
      '<div class="panel"><div class="tips"><b>Mẹo:</b> 5 nguyên âm trong tiếng Anh là <b>A, E, I, O, U</b>. Khi đánh vần tên, người bản xứ đọc tên từng chữ cái: Tom = <i>tee – oh – em</i>.</div>' +
      '<div class="letter-grid">' + letters + '</div></div>';
    $$('.letter-card', app).forEach(function (b) {
      b.addEventListener('click', function () {
        b.classList.add('playing');
        L.speech.speak(b.getAttribute('data-letter') + '. ' + b.getAttribute('data-word'))
          .then(function () { b.classList.remove('playing'); });
      });
    });
  }

  // =====================================================================
  // SETTINGS
  // =====================================================================
  function viewSettings() {
    var c = course();
    var s = store.settings();
    var voices = L.speech.voicesFor(c.speechLang);
    var voiceOpts = '<option value="">Tự động</option>' + voices.map(function (v) {
      return '<option value="' + esc(v.name) + '"' + (v.name === s.voice ? ' selected' : '') + '>' + esc(v.name) + ' (' + esc(v.lang) + ')</option>';
    }).join('');

    app.innerHTML = '<div class="page-head"><h1>⚙️ Cài đặt</h1></div>' +
      '<div class="panel settings">' +
        '<h2>🔊 Giọng đọc</h2>' +
        '<label class="field"><span>Tốc độ đọc: <b class="rate-val">' + s.rate.toFixed(2) + '</b></span>' +
          '<input type="range" min="0.5" max="1.2" step="0.05" value="' + s.rate + '" class="rate" /></label>' +
        '<label class="field"><span>Giọng ' + esc(c.name) + '</span><select class="voice">' + voiceOpts + '</select></label>' +
        '<button class="btn btn-green test-voice">▶ Nghe thử</button>' +
        '<h2>🎨 Giao diện & học tập</h2>' +
        '<label class="toggle"><input type="checkbox" class="dark-toggle"' + (s.theme === 'dark' ? ' checked' : '') + ' /> Chế độ tối</label>' +
        '<label class="toggle"><input type="checkbox" class="rain-toggle"' + (s.rain ? ' checked' : '') + ' /> Hiệu ứng mưa nhẹ</label>' +
        '<label class="toggle"><input type="checkbox" class="unlock-toggle"' + (s.unlockAll ? ' checked' : '') + ' /> Mở khoá tất cả bài học (dành cho người đã có nền tảng)</label>' +
        '<h2>🃏 Thẻ từ vựng</h2>' +
        '<label class="field"><span>Số thẻ mới mỗi ngày (phần Ôn tập)</span><select class="new-per-day">' +
          [5, 10, 15, 20, 30, 50].map(function (n) { return '<option value="' + n + '"' + (n === (s.newPerDay || 20) ? ' selected' : '') + '>' + n + ' thẻ</option>'; }).join('') +
        '</select></label>' +
        '<label class="field"><span>Chiều thẻ</span><select class="card-dir">' +
          [['forward', 'Từ → nghĩa'], ['reverse', 'Nghĩa → từ'], ['both', 'Cả hai chiều (gấp đôi số thẻ)']].map(function (o) {
            return '<option value="' + o[0] + '"' + (o[0] === (s.cardDir || 'forward') ? ' selected' : '') + '>' + o[1] + '</option>';
          }).join('') +
        '</select></label>' +
        '<label class="toggle"><input type="checkbox" class="card-autoplay"' + (s.cardAutoplay !== false ? ' checked' : '') + ' /> Tự động đọc từ khi hiện thẻ</label>' +
        '<h2>🧪 Hỗ trợ của trình duyệt</h2>' +
        '<ul class="support">' +
          '<li>' + (L.speech.ttsSupported ? '✅' : '❌') + ' Đọc văn bản (phần Nghe)' + (voices.length ? ' – ' + voices.length + ' giọng ' + esc(c.name) : (L.speech.ttsSupported ? ' – chưa tìm thấy giọng ' + esc(c.name) : '')) + '</li>' +
          '<li>' + (L.speech.sttSupported ? '✅' : '⚠️') + ' Nhận diện giọng nói (phần Nói)' + (L.speech.sttSupported ? '' : ' – hãy dùng Chrome hoặc Edge; hiện bạn sẽ tự đánh giá phần Nói') + '</li>' +
        '</ul>' +
        '<h2>🗑️ Dữ liệu</h2>' +
        '<p class="muted">Tiến độ được lưu trên trình duyệt này.</p>' +
        '<button class="btn btn-red reset">Xoá toàn bộ tiến độ</button>' +
      '</div>';

    var rate = $('.rate', app);
    rate.addEventListener('input', function () { $('.rate-val', app).textContent = (+rate.value).toFixed(2); store.setSetting('rate', +rate.value); });
    $('.voice', app).addEventListener('change', function (e) { store.setSetting('voice', e.target.value); });
    $('.test-voice', app).addEventListener('click', function () { L.speech.speak(c.sampleSentence || 'Hello! Welcome to Lea. Happy learning!'); });
    $('.dark-toggle', app).addEventListener('change', function (e) { setTheme(e.target.checked ? 'dark' : 'light'); });
    $('.rain-toggle', app).addEventListener('change', function (e) { setRain(e.target.checked); });
    $('.unlock-toggle', app).addEventListener('change', function (e) { store.setSetting('unlockAll', e.target.checked); });
    $('.new-per-day', app).addEventListener('change', function (e) { store.setSetting('newPerDay', +e.target.value); });
    $('.card-dir', app).addEventListener('change', function (e) { store.setSetting('cardDir', e.target.value); });
    $('.card-autoplay', app).addEventListener('change', function (e) { store.setSetting('cardAutoplay', e.target.checked); });
    $('.reset', app).addEventListener('click', function () {
      if (confirm('Xoá toàn bộ tiến độ học? Thao tác này không thể hoàn tác.')) {
        store.reset(); renderStats(); toast('Đã xoá tiến độ.');
      }
    });
    // Voices may load late.
    if (!voices.length && L.speech.ttsSupported && !viewSettings._retried) {
      viewSettings._retried = true;
      setTimeout(function () { if (location.hash === '#/settings') viewSettings(); }, 700);
    }
  }

  function viewNotFound() {
    app.innerHTML = '<div class="panel center"><div class="result-icon">🧭</div><h1>Không tìm thấy trang</h1><a class="btn btn-red" href="#/">Về trang chủ</a></div>';
  }

  // =====================================================================
  // ROUTER
  // =====================================================================
  function route() {
    keyHandler = null;
    L.speech.stopListening();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    var parts = (location.hash.replace(/^#\/?/, '') || '').split('/');
    var page = parts[0] || 'home';
    var navPage = page === 'lesson' || page === 'study' || page === 'test' || page === 'cards' ? 'course' :
      page === 'pron' ? 'pronunciation' :
      page === 'practice' ? (parts[2] === 'pron' ? 'pronunciation' : 'course') : page;
    $$('#nav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === navPage); });
    // Menu items a course doesn't have (e.g. no pronunciation lessons in Japanese yet).
    var cur = course();
    $('#nav a[data-nav="pronunciation"]').hidden = !(cur.pronunciation && cur.pronunciation.length);
    $('#nav a[data-nav="talk"]').hidden = !(cur.talk && Object.keys(cur.talk).length);
    $('#nav a[data-nav="alphabet"]').textContent = cur.kana ? 'Bảng chữ kana' : 'Bảng chữ cái';
    stopPlayback();
    document.body.classList.toggle('in-practice', page === 'practice');
    if (page === 'home') viewHome();
    else if (page === 'course') viewCourse();
    else if (page === 'lesson') viewLesson(parts[1]);
    else if (page === 'practice') viewPractice(parts[1], parts[2]);
    else if (page === 'syllabus') viewSyllabus();
    else if (page === 'study') viewStudy(parts[1], parts[2]);
    else if (page === 'pronunciation') viewPronList();
    else if (page === 'pron') viewPronLesson(parts[1]);
    else if (page === 'review') viewReview();
    else if (page === 'cards') viewCards(parts[1]);
    else if (page === 'test') viewTest(parts[1]);
    else if (page === 'talk') { if (parts[1]) viewTalk(parts[1], parts[2]); else viewTalkList(); }
    else if (page === 'alphabet') viewAlphabet(parts[1]);
    else if (page === 'settings') viewSettings();
    else viewNotFound();
    renderStats();
    window.scrollTo(0, 0);
  }

  // Theme (light/dark) and ambient rain, toggled from the header or Settings.
  function syncToggles() {
    var s = store.settings();
    var tb = $('#theme-btn'), rb = $('#rain-btn');
    if (tb) { tb.textContent = s.theme === 'dark' ? '☀' : '☾'; tb.setAttribute('aria-pressed', s.theme === 'dark'); tb.title = s.theme === 'dark' ? 'Chế độ sáng' : 'Chế độ tối'; }
    if (rb) { rb.setAttribute('aria-pressed', !!s.rain); rb.title = s.rain ? 'Tắt mưa' : 'Bật mưa nhẹ'; }
  }
  function setTheme(t) {
    store.setSetting('theme', t);
    document.documentElement.setAttribute('data-theme', t);
    syncToggles();
  }
  function setRain(on) {
    store.setSetting('rain', on);
    if (on) L.rain.start(); else L.rain.stop();
    syncToggles();
  }
  $('#theme-btn').addEventListener('click', function () { setTheme(store.settings().theme === 'dark' ? 'light' : 'dark'); if (location.hash === '#/settings') viewSettings(); });
  $('#rain-btn').addEventListener('click', function () { setRain(!store.settings().rain); if (location.hash === '#/settings') viewSettings(); });

  window.addEventListener('hashchange', route);
  document.documentElement.setAttribute('data-theme', store.settings().theme);
  if (store.settings().rain) L.rain.start();
  syncToggles();
  route();
})(window.LEA);
