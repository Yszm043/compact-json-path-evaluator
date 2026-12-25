const fs = require('node:fs');
const path = require('node:path');
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = fs.readdirSync(inputDir).find(n => n.endsWith('.in'));
if (!inputName) throw new Error('No .in file in ' + inputDir);
const raw = fs.readFileSync(path.join(inputDir, inputName), 'utf8');
const firstEnd = raw.indexOf('\n');
const keys = (firstEnd < 0 ? raw : raw.slice(0, firstEnd)).split('.');
const out = [];
let start = firstEnd < 0 ? raw.length : firstEnd + 1;
while (start < raw.length) {
  const end = raw.indexOf('\n', start);
  const line = raw.slice(start, end < 0 ? raw.length : end);
  if (line.length) {
    let value = JSON.parse(line);
    let found = true;
    for (const key of keys) {
      if (value === null || typeof value !== 'object' || Array.isArray(value) || !Object.hasOwn(value, key)) { found = false; break; }
      value = value[key];
    }
    out.push(found ? JSON.stringify(value) : 'null');
  }
  if (end < 0) break;
  start = end + 1;
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, inputName.slice(0, -3) + '.out'), out.join('\n'));
