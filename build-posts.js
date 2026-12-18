// Writes the post cards straight into index.html and resources.html, so search engines
// see plain links to every article without running JavaScript. main.js still renders
// the same cards in the browser (and handles the filters).
// Run after adding or editing a post in main.js:  node build-posts.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = __dirname;
const js = fs.readFileSync(path.join(dir, 'main.js'), 'utf8');
const block = js.slice(js.indexOf('/* @posts-start'), js.indexOf('/* @posts-end */'));
if (!block) throw new Error('posts block markers not found in main.js');

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ctx = { esc };
vm.runInNewContext(block + '\nthis.POSTS = POSTS; this.cardHTML = cardHTML;', ctx);

function render(limit) {
  const list = limit ? ctx.POSTS.slice(0, limit) : ctx.POSTS;
  return list.map((p, n) => ctx.cardHTML(p, n)).join('');
}

for (const [file, limit] of [['index.html', 3], ['resources.html', 0]]) {
  const f = path.join(dir, file);
  const html = fs.readFileSync(f, 'utf8');
  const re = /<!-- posts:start -->[\s\S]*?<!-- posts:end -->/;
  if (!re.test(html)) throw new Error('posts markers not found in ' + file);
  fs.writeFileSync(f, html.replace(re, '<!-- posts:start -->' + render(limit) + '<!-- posts:end -->'));
  console.log('updated', file);
}
