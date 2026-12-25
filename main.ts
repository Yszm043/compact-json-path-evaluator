const fs = require('node:fs');
const path = require('node:path');
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = fs.readdirSync(inputDir).find(n => n.endsWith('.in'));
const lines = fs.readFileSync(path.join(inputDir, inputName), 'utf8').split('\n');
const keys = (lines.shift() || '').split('.');
const out = [];
for (const line of lines) {
  if (line === '') continue;
  let value = JSON.parse(line);
  let found = true;
  for (const key of keys) {
    if (value === null || typeof value !== 'object' || Array.isArray(value) || !Object.hasOwn(value, key)) { found = false; break; }
    value = value[key];
  }
  out.push(found ? JSON.stringify(value) : 'null');
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, inputName.slice(0, -3) + '.out'), out.join('\n'));
