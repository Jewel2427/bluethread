/* BlueThread: menu, audience tabs, posts, prompt library, copy buttons, newsletter, reveal. */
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

  var POSTS = [
    { type: 'tutorial', aud: 'business', title: 'Turn a messy inbox into a 15-minute daily routine', text: 'A simple AI-assisted system to sort, draft, and clear your inbox every morning.', read: '8 min', href: 'ai-inbox-routine.html' },
    { type: 'prompt', aud: 'creators', title: 'Prompts for YouTube scripts that don’t sound robotic', text: 'Voice-matching prompts for hooks, outlines, and full drafts.', read: '6 min', href: 'prompts.html?q=script' },
    { type: 'comparison', aud: 'business', title: 'Chat assistants compared for small business writing', text: 'We give each assistant the same 5 real business writing tasks and score the results.', read: '12 min', soon: true },
    { type: 'workflow', aud: 'jobs', title: 'Meeting notes to action items: a no-code workflow', text: 'From recording to a task list with owners and dates, without copy-pasting.', read: '7 min', soon: true },
    { type: 'tutorial', aud: 'jobs', title: 'Write a stronger resume with AI (without stretching the truth)', text: 'Match your real experience to the job post, line by line.', read: '9 min', soon: true },
    { type: 'comparison', aud: 'creators', title: 'Picking an AI image tool for product photos & thumbnails', text: 'Accuracy, editing control, and usage rights, side by side.', read: '10 min', soon: true },
    { type: 'workflow', aud: 'creators', title: 'Repurpose one video into a week of content', text: 'Clips, captions, a carousel, and an email from a single recording.', read: '8 min', soon: true },
    { type: 'prompt', aud: 'business', title: 'Customer service prompts that stay on-policy', text: 'Reply prompts that use your actual policies and a warm tone.', read: '5 min', href: 'prompts.html?q=customer' }
  ];
  var TYPE_LABEL = { tutorial: 'tutorial', prompt: 'prompt guide', comparison: 'comparison', workflow: 'workflow' };
  var TYPE_CHIP = { tutorial: 'chip-tut', prompt: 'chip-prompt', comparison: 'chip-cmp', workflow: 'chip-flow' };
  var AUD_LABEL = { jobs: 'for your job', creators: 'for creators', business: 'for small business' };

  var PROMPTS = [
    { aud: 'jobs', title: 'Explain it back first', use: 'Any task you’ll send to a real person', text: 'I need help with [task] for [who it\'s for].\nBefore you start, explain back to me in 3 bullet points:\n1. What you think the goal is\n2. What a great result looks like\n3. Any information you\'re missing\nThen wait for my "go" before writing anything.' },
    { aud: 'jobs', title: 'Meeting notes to action items', use: 'After any meeting', text: 'Here are my raw meeting notes:\n[paste notes]\n\nTurn them into:\n- A 3-sentence summary\n- Decisions made\n- Action items as a table: task | owner | due date\nIf an owner or date is unclear, write "?" instead of guessing.' },
    { aud: 'jobs', title: 'Weekly status report', use: 'Updates for your manager', text: 'Write a short weekly status update for [manager / team].\nMy notes: [paste notes]\nFormat: Wins (max 3), Blockers (with what I need), Next week (max 3).\nKeep it under 150 words, plain and confident. No buzzwords.' },
    { aud: 'jobs', title: 'Mock interview coach', use: 'Interview prep', text: 'Act as the hiring manager for this role:\n[paste job post]\nAsk me one interview question at a time. After each answer, give me:\n- What was strong\n- One thing to improve\n- A better version of my answer using only facts I gave you.' },
    { aud: 'creators', title: 'Teach it your voice', use: 'Scripts, captions, newsletters', text: 'Here are 3 things I\'ve written:\n[paste samples]\n\nDescribe my writing voice in 5 bullet points (tone, sentence length, words I use, humor, how I open and close).\nThen write a [script / caption / email] about [topic] in that voice.' },
    { aud: 'creators', title: 'YouTube script outline', use: 'Video scripts', text: 'Create an outline for a [length]-minute video about [topic] for [audience].\nInclude: a hook in the first 10 seconds, 3 to 5 main beats, one story or example per beat, and a call to action that feels natural.\nDon\'t write the full script yet.' },
    { aud: 'creators', title: '20 title angles', use: 'Titles & thumbnails', text: 'Give me 20 video title ideas for: [topic].\nMix these angles: curiosity, a number, a mistake to avoid, a before/after, a strong opinion.\nUnder 60 characters each. Then pick your top 3 and explain why in one line each.' },
    { aud: 'business', title: 'On-policy customer reply', use: 'Customer emails & DMs', text: 'You answer emails for [business name]. Our policies:\n[paste policies]\n\nCustomer message:\n[paste message]\n\nWrite a warm, clear reply under 120 words. Only promise what the policies allow. If the policy doesn\'t cover it, say I\'ll follow up personally.' },
    { aud: 'business', title: 'Product listing writer', use: 'Online shop listings', text: 'Write a product listing for [product].\nFacts: [size, material, price, who it\'s for, what makes it different]\nGive me: a title under 70 characters, a 3-sentence description, 5 benefit bullets, and 3 FAQs with answers.\nUse only the facts above.' },
    { aud: 'business', title: 'A month of social posts', use: 'Content planning', text: 'I run [business] for [customers]. Plan 12 social posts for next month.\nMix: 4 helpful tips, 3 behind-the-scenes, 3 customer stories (leave [blanks] for real details), 2 offers.\nFor each: a hook, the post (under 80 words), and a suggested photo.' }
  ];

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
  function art(type, n) { // small generated cover per post: woven threads
    var hue = { tutorial: '#4C7BFF', prompt: '#38D6FF', comparison: '#8B7CFF', workflow: '#3BE3A5' }[type];
    var y1 = 30 + (n * 17) % 50, y2 = 60 + (n * 29) % 40;
    return '<svg viewBox="0 0 300 128" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M-10 ' + y1 + ' C 80 ' + (y1 + 60) + ', 160 ' + (y2 - 50) + ', 310 ' + y2 + '" stroke="' + hue + '" stroke-width="3" fill="none"/>' +
      '<path d="M-10 ' + (y2 + 20) + ' C 90 ' + (y2 - 40) + ', 200 ' + (y1 + 70) + ', 310 ' + (y1 + 10) + '" stroke="#2D5BFF" stroke-opacity=".55" stroke-width="2" fill="none"/>' +
      '<path d="M-10 ' + (y1 + 40) + ' C 100 ' + (y1 + 10) + ', 190 ' + (y2 + 30) + ', 310 ' + (y2 - 20) + '" stroke="#EAF1FF" stroke-opacity=".18" stroke-width="1.5" stroke-dasharray="3 7" fill="none"/></svg>';
  }
  function showPosts(type) {
    if (!postsBox) return;
    $$('#post-filters button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.type === type)); });
    var list = POSTS.filter(function (p) { return type === 'all' || p.type === type; }).slice(0, 6);
    postsBox.innerHTML = list.length ? list.map(function (p, n) {
      var inner = '<div class="post-art">' + art(p.type, n + p.title.length) + '</div>' +
        '<div><span class="chip ' + TYPE_CHIP[p.type] + '">' + TYPE_LABEL[p.type] + '</span> <span class="chip">' + AUD_LABEL[p.aud] + '</span></div>' +
        '<h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p>' +
        '<div class="post-meta"><span>' + esc(p.read) + ' read</span><span' + (p.soon ? ' class="soon">Coming soon' : '>Read →') + '</span></div>';
      return p.soon ? '<article class="card post is-soon" aria-label="' + esc(p.title) + ' (coming soon)">' + inner + '</article>'
        : '<a class="card post" href="' + esc(p.href) + '">' + inner + '</a>';
    }).join('') : '<p class="empty">Nothing here yet. New threads every week.</p>';
  }
  $$('#post-filters button').forEach(function (b) { b.addEventListener('click', function () { showPosts(b.dataset.type); }); });
  showPosts('all');

  /* ---------- prompt library ---------- */
  var lib = $('#prompt-lib');
  if (lib) {
    var q = $('#prompt-q'), aud = 'all';
    var params = new URLSearchParams(location.search);
    if (params.get('q')) q.value = params.get('q');
    var hashAud = location.hash.replace('#', '');
    if (FLOWS[hashAud]) aud = hashAud;
    function mark(t) { return esc(t).replace(/\[([^\]]+)\]/g, '<mark>[$1]</mark>'); }
    var renderLib = function () {
      $$('#prompt-filters button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.aud === aud)); });
      var term = q.value.trim().toLowerCase();
      var list = PROMPTS.filter(function (p) {
        return (aud === 'all' || p.aud === aud) && (!term || (p.title + ' ' + p.use + ' ' + p.text).toLowerCase().indexOf(term) > -1);
      });
      $('#prompt-count').textContent = list.length + (list.length === 1 ? ' prompt' : ' prompts');
      lib.innerHTML = list.length ? list.map(function (p, n) {
        return '<article class="card prompt-card"><div class="prompt-top"><div><span class="chip chip-prompt">' + AUD_LABEL[p.aud] + '</span>' +
          '<h3 style="margin-top:10px">' + esc(p.title) + '</h3></div>' +
          '<button class="btn btn-ghost btn-sm copy-btn" type="button" data-copy="#pr-' + n + '">Copy prompt</button></div>' +
          '<pre class="prompt-text" id="pr-' + n + '">' + mark(p.text) + '</pre><p class="prompt-note">Use it for: ' + esc(p.use) + '. Replace the <mark style="background:rgba(56,214,255,.16);color:#38D6FF;border-radius:4px;padding:0 3px">[blanks]</mark> first.</p></article>';
      }).join('') : '<p class="empty">No prompts match "' + esc(q.value) + '". Try a simpler word like "email" or "video".</p>';
    };
    q.addEventListener('input', renderLib);
    $$('#prompt-filters button').forEach(function (b) { b.addEventListener('click', function () { aud = b.dataset.aud; renderLib(); }); });
    renderLib();
  }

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

  /* ---------- newsletter (front-end only until an email service is connected) ---------- */
  var sf = $('#signup-form');
  if (sf) sf.addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('#signup-email'), msg = $('#signup-msg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) { msg.style.color = '#FF9DB0'; msg.textContent = 'Please enter a valid email address.'; input.focus(); return; }
    msg.style.color = ''; msg.textContent = 'You’re on the list! Watch for the first thread soon.';
    input.value = '';
  });

  /* ---------- reveal on scroll ---------- */
  var rev = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: 0.12 });
    rev.forEach(function (r) { io.observe(r); });
  } else rev.forEach(function (r) { r.classList.add('in'); });
})();
