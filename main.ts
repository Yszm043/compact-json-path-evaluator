const fs = require('node:fs');
const path = require('node:path');
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = fs.readdirSync(inputDir).find(name => name.endsWith('.in'));
if (!inputName) throw new Error('No .in file found');
let text = fs.readFileSync(path.join(inputDir, inputName), 'utf8');
if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
const firstEnd = text.indexOf('\n');
let pathLine = firstEnd < 0 ? text : text.slice(0, firstEnd);
if (pathLine.endsWith('\r')) pathLine = pathLine.slice(0, -1);
const keys = pathLine.split('.');
const keyCount = keys.length;
const output = [];
let start = firstEnd < 0 ? text.length : firstEnd + 1;
while (start < text.length) {
  let end = text.indexOf('\n', start);
  if (end < 0) end = text.length;
  let line = text.slice(start, end);
  if (line.endsWith('\r')) line = line.slice(0, -1);
  let value = JSON.parse(line);
  if (pathLine.length === 0) {
    value = null;
  } else {
    let i = 0;
    while (i < keyCount) {
      const key = keys[i++];
      if (value === null || typeof value !== 'object' || Array.isArray(value) || !Object.hasOwn(value, key)) {
        value = null;
        break;
      }
      value = value[key];
    }
  }
  output.push(JSON.stringify(value));
  start = end + 1;
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, inputName.slice(0, -3) + '.out'), output.join('\n'), 'utf8');
