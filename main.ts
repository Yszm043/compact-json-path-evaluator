const fs = require('node:fs');
const path = require('node:path');
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = fs.readdirSync(inputDir).find(name => name.endsWith('.in'));
if (!inputName) throw new Error('No .in file found');
const raw = fs.readFileSync(path.join(inputDir, inputName), 'utf8');
const lines = raw.split('\n');
if (lines.length && lines[lines.length - 1] === '') lines.pop();
const keys = (lines.shift() || '').split('.');
const output = [];
for (const line of lines) {
  let value = JSON.parse(line);
  for (const key of keys) {
    if (value === null || typeof value !== 'object' || Array.isArray(value) || !Object.hasOwn(value, key)) {
      value = null;
      break;
    }
    value = value[key];
  }
  output.push(JSON.stringify(value));
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, inputName.slice(0, -3) + '.out'), output.join('\n'), 'utf8');
