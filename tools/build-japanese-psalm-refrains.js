'use strict';
// Input is the Japanese annual daily readings HTML, not a score or audio file.
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');
const html = fs.readFileSync(process.argv[2], 'utf8');
const catalog = {};
for (const block of html.matchAll(/<h4[^>]*>答唱詩編。?<\/h4>([\s\S]*?)(?=<h4|<\/article>)/gu)) {
  if (!block[1].includes('>典<')) continue;
  const dom = JSDOM.fragment(block[1]);
  const ref = dom.querySelector('.references');
  const label = ref?.querySelector('.ten');
  if (label?.textContent.trim() !== '典') continue;
  const number = label.nextSibling?.textContent.trim();
  const refrain = dom.querySelector('.intro')?.textContent.trim();
  if (!/^\d{1,3}$/u.test(number) || !refrain || /^(?:典|詩編|<)/u.test(refrain)) throw Error('Invalid response for ' + number);
  if (catalog[number] && catalog[number] !== refrain) throw Error('Conflicting responses for ' + number);
  catalog[number] = refrain;
}
if (!catalog[25]) throw Error('Incomplete source');
const file = path.resolve(__dirname,'../functions/japanese-psalm-refrains.js');
fs.writeFileSync(file, "// 典礼聖歌 答唱句 · 日ごとの福音 2026年 典礼暦 · Text rights remain with the respective rights holders.\nmodule.exports = Object.freeze(" + JSON.stringify(catalog,null,2) + ");\n");
console.log(Object.keys(catalog).length, 'distinct numbered refrains');
