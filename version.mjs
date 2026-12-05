// Stamps index.html with a content hash of the app assets so a publish always pulls fresh JS/CSS.
// Run before committing:  node version.mjs
import fs from 'fs';
import crypto from 'crypto';
const files = ['core.js','app.js','style.css'];
const h = crypto.createHash('md5');
for (const f of files) h.update(fs.readFileSync(f));
const stamp = h.digest('hex').slice(0,10);
let html = fs.readFileSync('index.html','utf8');
for (const f of files) {
  const re = new RegExp('(href|src)="' + f.replace('.','\\.') + '(\\?v=[^"]*)?"');
  html = html.replace(re, (m, attr) => attr + '="' + f + '?v=' + stamp + '"');
}
fs.writeFileSync('index.html', html);
console.log('stamp', stamp, '->', (html.match(/\?v=[a-f0-9]+/g)||[]).join(' '));
