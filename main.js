/* BlueThread Studio: menu, audience tabs, resources list, copy buttons, contact form, reveal. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- content ---------- */
  var FLOWS = {
    jobs: [
      { title: 'Meeting → action items in 5 minutes', text: 'Record, summarize, and turn decisions into a clear task list with owners and due dates.', steps: ['Note-taker', 'Summary prompt', 'Task list'], time: '~25 min saved' },
      { title: 'Write a status report your boss reads', text: 'Paste your rough notes and get a short, skimmable update with wins, blockers, and next steps.', steps: ['Your notes', 'Report prompt', 'Quick edit'], time: '~20 min saved' },
      { title: 'Prep for a job interview', text: 'Practice likely questions for the exact role, get feedback on your answers, and tighten your stories.', steps: ['Job post', 'Mock interview', 'Feedback'], time: '1 hour of practice' }
    ],
    creators: [
      { title: 'One video → a week of posts', text: 'Pull the best moments from one long video and shape them into clips, captions, and a newsletter.', steps: ['Transcript', 'Hook finder', '7 posts'], time: '~3 hrs saved' },
      { title: 'Scripts that sound like you', text: 'Teach the AI your voice with 3 past scripts, then outline and draft new ones without the robot tone.', steps: ['Voice sample', 'Outline', 'Draft'], time: '~1 hr saved' },
      { title: 'Thumbnails & titles that get clicks', text: 'Brainstorm 20 title angles, pick 3, and mock up matching thumbnail ideas to test.', steps: ['Topic', '20 angles', 'Test 3'], time: '~40 min saved' }
    ],
    business: [
      { title: 'Customer emails answered in your voice', text: 'Save your policies once, then draft friendly, accurate replies to common questions in seconds.', steps: ['Policy notes', 'Reply prompt', 'Review'], time: '~12 min per email' },
      { title: 'Product listings that sell', text: 'Turn a photo and a few facts into clear titles, descriptions, and FAQs for your shop.', steps: ['Photo + facts', 'Listing prompt', 'Publish'], time: '~30 min saved' },
      { title: 'A month of social posts in one sitting', text: 'Plan themes, draft posts, and schedule them, with a checklist so nothing sounds off-brand.', steps: ['Themes', 'Batch drafts', 'Schedule'], time: '~4 hrs saved' }
    ]
  };

  /* @posts-start (shared with build-posts.js: keep plain data + pure functions here) */
  // type: blog | tutorial | howto | case. Optional also: ['blog'] lists a post under more filters. Add new posts at the TOP (newest first).
  var POSTS = [
    { type: 'blog', aud: 'beginners', title: 'What is prompt engineering? How humans communicate with AI', text: 'How prompts guide AI models, where prompt engineering is used, the main techniques, and its limits.', read: '10 min', href: 'what-is-prompt-engineering.html' },
    { type: 'howto', aud: 'beginners', title: 'How to write better AI prompts: a beginner’s guide', text: 'Turn vague questions into clear, structured instructions, with a 5-part prompt structure and real examples.', read: '10 min', href: 'how-to-write-better-ai-prompts.html', also: ['blog'] },
    { type: 'tutorial', aud: 'business', title: 'Turn a messy inbox into a 15-minute daily routine', text: 'A simple AI-assisted system to sort, draft, and clear your inbox every morning.', read: '8 min', href: 'ai-inbox-routine.html' },
    { type: 'blog', aud: 'business', title: 'Chat assistants compared for small business writing', text: 'We give each assistant the same 5 real business writing tasks and score the results.', read: '12 min', soon: true },
    { type: 'howto', aud: 'jobs', title: 'How to turn meeting notes into action items', text: 'From recording to a task list with owners and dates, without copy-pasting.', read: '7 min', soon: true },
    { type: 'case', aud: 'business', title: 'Case study: a small shop’s customer-email workflow, before and after', text: 'How saved policies and one reply prompt changed a daily inbox routine.', read: '6 min', soon: true },
    { type: 'tutorial', aud: 'jobs', title: 'Write a stronger resume with AI (without stretching the truth)', text: 'Match your real experience to the job post, line by line.', read: '9 min', soon: true },
    { type: 'blog', aud: 'creators', title: 'Picking an AI image tool for product photos & thumbnails', text: 'Accuracy, editing control, and usage rights, side by side.', read: '10 min', soon: true },
    { type: 'howto', aud: 'creators', title: 'How to repurpose one video into a week of content', text: 'Clips, captions, a carousel, and an email from a single recording.', read: '8 min', soon: true },
    { type: 'case', aud: 'creators', title: 'Case study: one creator’s weekly content system', text: 'What a single recording turned into, and the steps that made it repeatable.', read: '7 min', soon: true }
  ];
  var TYPE_LABEL = { blog: 'blog', tutorial: 'tutorial', howto: 'how-to guide', case: 'case study' };
  var TYPE_CHIP = { blog: 'chip-cmp', tutorial: 'chip-tut', howto: 'chip-flow', case: 'chip-case' };
  var AUD_LABEL = { jobs: 'for your job', creators: 'for creators', business: 'for small business', beginners: 'for beginners' };
  function art(type, n) { // small generated cover per post: woven threads
    var hue = { blog: '#8B7CFF', tutorial: '#4C7BFF', howto: '#3BE3A5', case: '#38D6FF' }[type] || '#4C7BFF';
    var y1 = 30 + (n * 17) % 50, y2 = 60 + (n * 29) % 40;
    return '<svg viewBox="0 0 300 128" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M-10 ' + y1 + ' C 80 ' + (y1 + 60) + ', 160 ' + (y2 - 50) + ', 310 ' + y2 + '" stroke="' + hue + '" stroke-width="3" fill="none"/>' +
      '<path d="M-10 ' + (y2 + 20) + ' C 90 ' + (y2 - 40) + ', 200 ' + (y1 + 70) + ', 310 ' + (y1 + 10) + '" stroke="#2D5BFF" stroke-opacity=".55" stroke-width="2" fill="none"/>' +
      '<path d="M-10 ' + (y1 + 40) + ' C 100 ' + (y1 + 10) + ', 190 ' + (y2 + 30) + ', 310 ' + (y2 - 20) + '" stroke="#EAF1FF" stroke-opacity=".18" stroke-width="1.5" stroke-dasharray="3 7" fill="none"/></svg>';
  }
  function cardHTML(p, n) {
    var inner = '<div class="post-art">' + art(p.type, n + p.title.length) + '</div>' +
      '<div><span class="chip ' + TYPE_CHIP[p.type] + '">' + TYPE_LABEL[p.type] + '</span> <span class="chip">' + AUD_LABEL[p.aud] + '</span></div>' +
      '<h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p>' +
      '<div class="post-meta"><span>' + esc(p.read) + ' read</span><span' + (p.soon ? ' class="soon">Coming soon' : '>Read →') + '</span></div>';
    return p.soon ? '<article class="card post is-soon" aria-label="' + esc(p.title) + ' (coming soon)">' + inner + '</article>'
      : '<a class="card post" href="' + esc(p.href) + '">' + inner + '</a>';
  }
  /* @posts-end */

  /* ---------- nav menu ---------- */
  var mb = $('.menu-btn'), nl = $('#nav-links');
  if (mb && nl) {
    mb.addEventListener('click', function () {
      var open = mb.getAttribute('aria-expanded') !== 'true';
      mb.setAttribute('aria-expanded', String(open)); mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nl.classList.toggle('open', open);
    });
    $$('a', nl).forEach(function (a) { a.addEventListener('click', function () { mb.setAttribute('aria-expanded', 'false'); nl.classList.remove('open'); }); });
  }
  $$('.year').forEach(function (y) { y.textContent = new Date().getFullYear(); });

  /* ---------- typing terminal ---------- */
  var typeLine = $('#type-line');
  if (typeLine) {
    var cmd = 'reply to customer: "Can I still return my order?"';
    var steps = $$('#term-steps div');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { typeLine.textContent = cmd; steps.forEach(function (s) { s.classList.add('on'); }); }
    else {
      var i = 0;
      (function type() {
        typeLine.textContent = cmd.slice(0, ++i);
        if (i < cmd.length) setTimeout(type, 34 + Math.random() * 40);
        else steps.forEach(function (s, n) { setTimeout(function () { s.classList.add('on'); }, 450 + n * 650); });
      })();
    }
  }

  /* ---------- audience tabs ---------- */
  var flowsBox = $('#flows');
  function showFlows(aud) {
    if (!flowsBox) return;
    $$('.tabs [role=tab]').forEach(function (t) {
      var on = t.dataset.aud === aud;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      if (on) flowsBox.setAttribute('aria-labelledby', t.id);
    });
    flowsBox.innerHTML = FLOWS[aud].map(function (f) {
      return '<article class="card flow"><span class="flow-time">' + esc(f.time) + '</span><span class="chip chip-flow">workflow</span>' +
        '<h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p><div class="flow-steps">' +
        f.steps.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('<i aria-hidden="true">→</i>') + '</div></article>';
    }).join('');
  }
  $$('.tabs [role=tab]').forEach(function (t, idx, all) {
    t.addEventListener('click', function () { showFlows(t.dataset.aud); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = all[(idx + d + all.length) % all.length]; n.focus(); showFlows(n.dataset.aud);
    });
  });
  $$('[data-go-aud]').forEach(function (a) { a.addEventListener('click', function () { showFlows(a.dataset.goAud); }); });
  showFlows('jobs');

  /* ---------- posts ---------- */
  var postsBox = $('#posts');
  var LIMIT = postsBox && postsBox.dataset.limit ? +postsBox.dataset.limit : 0;
  var PLURAL = { all: ['resource', 'resources'], blog: ['blog post', 'blog posts'], tutorial: ['tutorial', 'tutorials'], howto: ['how-to guide', 'how-to guides'], case: ['case study', 'case studies'] };
  function showPosts(type) {
    if (!postsBox) return;
    if (!PLURAL[type]) type = 'all';
    $$('#post-filters button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.type === type)); });
    var list = POSTS.filter(function (p) { return type === 'all' || p.type === type || (p.also || []).indexOf(type) > -1; });
    if (LIMIT) list = list.slice(0, LIMIT);
    var cnt = $('#post-count');
    if (cnt) cnt.textContent = list.length + ' ' + PLURAL[type][list.length === 1 ? 0 : 1];
    postsBox.innerHTML = list.length ? list.map(function (p, n) {
      return cardHTML(p, n);
    }).join('') : '<p class="empty">Nothing here yet. New threads every week.</p>';
  }
  $$('#post-filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      showPosts(b.dataset.type);
      if (history.replaceState) history.replaceState(null, '', b.dataset.type === 'all' ? location.pathname : '#' + b.dataset.type);
    });
  });
  function fromHash() { showPosts((location.hash || '').replace('#', '') || 'all'); }
  window.addEventListener('hashchange', fromHash);
  fromHash();

  /* ---------- copy buttons (works for cards added later too) ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.copy-btn'); if (!b) return;
    var src = $(b.dataset.copy); if (!src) return;
    var text = src.textContent;
    var done = function () { b.dataset.done = 'true'; b.textContent = 'Copied ✓'; setTimeout(function () { b.dataset.done = 'false'; b.textContent = 'Copy prompt'; }, 1800); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    else { fallback(text); done(); }
  });
  function fallback(text) {
    var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (err) { /* ignore */ } t.remove();
  }

  /* ---------- Contact us: hand the message to Gmail, WhatsApp, or the visitor's email app ---------- */
  var cf = $('#composeForm');
  if (cf) {
    var TO_EMAIL = 'jewel.gepana@gmail.com', TO_WA = '639760418879';
    var subj = $('#composeSubject'), body = $('#composeMessage'), err = $('#composeError');
    var send = function (how) {
      var m = body.value.trim(), s = subj.value.trim() || 'Project inquiry';
      if (!m) { err.textContent = 'Write a short message first.'; err.hidden = false; body.setAttribute('aria-invalid', 'true'); body.focus(); return; }
      var es = encodeURIComponent(s), em = encodeURIComponent(m);
      if (how === 'mail') { location.href = 'mailto:' + TO_EMAIL + '?subject=' + es + '&body=' + em; return; }
      var url = how === 'whatsapp' ? 'https://wa.me/' + TO_WA + '?text=' + encodeURIComponent(s + '\n\n' + m)
        : 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(TO_EMAIL) + '&su=' + es + '&body=' + em;
      window.open(url, '_blank', 'noopener');
    };
    cf.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); err.hidden = true; });
    cf.addEventListener('submit', function (e) { e.preventDefault(); send('gmail'); });
    $$('[data-send]', cf).forEach(function (b) { b.addEventListener('click', function () { send(b.dataset.send); }); });
  }

  /* ---------- reveal on scroll ---------- */
  var rev = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: 0.12 });
    rev.forEach(function (r) { io.observe(r); });
  } else rev.forEach(function (r) { r.classList.add('in'); });
})();
