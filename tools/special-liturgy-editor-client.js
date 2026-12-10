'use strict';

const $ = id => document.getElementById(id);
const drafts = new Map();
const countries = new Map();
let currentEntries = [];
let comparedEntries = [];
let current;
let loading = false;

const ordinary = {
  entrance:'입당송', greeting:'십자 성호와 인사', penitential:'참회 예식', kyrie:'자비송',
  gloria:'대영광송', collect:'본기도', reading1:'제1독서', psalm:'화답송', reading2:'제2독서',
  Sequence:'부속가', gospel_accl:'복음 환호송', gospel:'복음', homily:'강론', creed:'신경',
  universal:'보편 지향 기도', offertory:'예물 준비', prayer_offerings:'예물기도', eucharist:'감사 기도',
  lords_prayer:'주님의 기도', peace:'평화 예식', lamb:'하느님의 어린양', communion_rite:'영성체 예식',
  communion:'영성체송', prayer_after:'영성체 후 기도', announcement:'공지', blessing:'강복',
  dismissal:'파견', final_song:'마침 성가'
};
const languages = {KR:'한국어', EN:'English', VN:'Tiếng Việt', JP:'日本語', LA:'Latina',
  ZH:'繁體中文', IT:'Italiano', PT:'Português', ES:'Español', DE:'Deutsch'};
const locale = {KR:'ko', EN:'en', VN:'vi', JP:'ja', LA:'la', ZH:'zh-TW', IT:'it', PT:'pt', ES:'es', DE:'de'};
const localized = (names, language = $('language').value) => names?.[language] || names?.KR || names?.EN || '';
const nodeId = node => typeof node === 'string' ? node : node.use || node.rite || node.section;
const nodeName = node => localized(node.names) || ordinary[nodeId(node)] || nodeId(node);
const draftKey = (country, id) => country + ':' + id;
const editLanguage = () => $('language').value;

function status(message, error = false) {
  $('status').textContent = message;
  $('status').classList.toggle('error', error);
}
async function api(url, body) {
  const res = await fetch(url, body ? {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(body)} : {});
  const data = await res.json();
  if (!res.ok || !data.ok) throw Error(data.error || res.statusText);
  return data;
}
function options(select, entries, preferred = select.value) {
  select.replaceChildren(...entries.map(([key, label]) => new Option(label, key)));
  if (entries.some(([key]) => key === preferred)) select.value = preferred;
}
function action(label, onClick, className = '', description = label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.className = className;
  button.setAttribute('aria-label', description);
  button.onclick = () => Promise.resolve().then(onClick).catch(error => status(error.message, true));
  return button;
}

function orderedNodes(entry) {
  const inserts = entry.insertRites || [];
  return [
    ...inserts.filter(node => node.at === 'start'),
    ...(entry.order || Object.keys(ordinary)).flatMap(node => [
      node, ...inserts.filter(rite => rite.after === nodeId(node))
    ])
  ];
}
function partChoices(entry) {
  const choices = new Map();
  const has = (kind, id) => Object.values(entry[kind] || {}).some(parts => Object.hasOwn(parts, id));
  for (const node of orderedNodes(entry)) {
    const id = nodeId(node);
    if (node.rite) choices.set('riteData:' + id, nodeName(node));
    if (has('data', id) || entry.editableParts?.includes(id)) {
      const label = ordinary[id] || id;
      choices.set('data:' + id, entry.editableParts?.includes(id) && id !== 'Sequence' ? '고유 ' + label : label);
    }
    if (id === 'eucharist' && !node.section) {
      if (entry.prefaceText || entry.prefaceKey) choices.set('prefaceText:', '고유 감사송');
      if (has('data', 'preface')) choices.set('data:preface', '감사송 원문');
    }
  }
  for (const parts of Object.values(entry.data || {})) {
    for (const id of Object.keys(parts)) {
      if (!choices.has('data:' + id)) choices.set('data:' + id, id === 'preface' ? '감사송' : ordinary[id] || id);
    }
  }
  return [...choices];
}
function getPart(entry, language, create = false) {
  const [kind, id] = $('part').value.split(':');
  if (!entry || !kind) return undefined;
  if (!create) return id ? entry[kind]?.[language]?.[id] : entry[kind]?.[language];
  const languageData = entry[kind] ||= {};
  if (!id) return languageData[language] ||= {lines:[]};
  const parts = languageData[language] ||= {};
  if (typeof parts[id] === 'string') parts[id] = {text:parts[id]};
  return parts[id] ||= {lines:[]};
}
function selectedPart(entry, language, create = false) {
  const part = getPart(entry, language, create);
  const [cycle, variant] = $('variant').value.split(':');
  let value = part;
  if (cycle) value = create ? ((part.byCycle ||= {})[cycle] ||= {lines:[]}) : part?.byCycle?.[cycle] || part;
  if (variant) value = create ? ((value.variants ||= {})[variant] ||= {lines:[]}) : value?.variants?.[variant];
  return value;
}
function storedLines(value) {
  if (typeof value === 'string') return [{text:value}];
  return value?.lines || (value?.text ? [{text:value.text}] : []);
}
function editLines(update) {
  const part = selectedPart(current.entry, editLanguage(), true);
  part.lines = structuredClone(storedLines(part));
  update(part.lines);
  delete part.text;
}
function renderVariants() {
  const base = getPart(current.entry, editLanguage());
  const reference = getPart(referenceEntry(), $('compare-language').value);
  const variants = [];
  for (const cycle of ['', 'A', 'B', 'C']) {
    const left = cycle ? base?.byCycle?.[cycle] : base;
    const right = cycle ? reference?.byCycle?.[cycle] : reference;
    if (cycle && !left && !right) continue;
    const names = {...right?.choices, ...left?.choices};
    const keys = [...new Set([...Object.keys(left?.variants || {}), ...Object.keys(right?.variants || {})])];
    for (const key of keys.length ? keys : ['']) {
      variants.push([cycle + ':' + key, [cycle && cycle + '해', localized(names[key]) || key || '기본'].filter(Boolean).join(' · ')]);
    }
  }
  options($('variant'), variants);
  renderRows();
}
function referenceEntry() {
  const country = $('compare-country').value;
  return drafts.get(draftKey(country, current.id))?.entry
    || comparedEntries.find(item => item.id === current.id)?.entry;
}
function renderRows() {
  const own = storedLines(selectedPart(current.entry, editLanguage()));
  const other = storedLines(selectedPart(referenceEntry(), $('compare-language').value));
  const rows = Array.from({length:Math.max(own.length, other.length)}, (_, index) => {
    const row = document.createElement('div');
    row.className = 'row-card';
    row.append(editableRow(own[index], index), referenceRow(other[index], index));
    return row;
  });
  $('rows').replaceChildren(...rows);
  $('add-text').disabled = $('add-rubric').disabled = !$('part').value;
}
function editableRow(line, index) {
  const box = document.createElement('div');
  box.className = 'editor';
  if (!line) {
    box.append(action('＋ 이 줄에 추가', () => insertRow(index, {text:''})));
    return box;
  }
  const meta = document.createElement('div');
  meta.className = 'editor-meta';
  const kind = document.createElement('select');
  options(kind, [['text','기도문'], ['rubric','지시문']], Object.hasOwn(line, 'rubric') ? 'rubric' : 'text');
  kind.setAttribute('aria-label', '줄 종류');
  const speaker = document.createElement('input');
  speaker.value = line.sp || '';
  speaker.placeholder = '발화자';
  speaker.setAttribute('aria-label', '발화자');
  speaker.disabled = kind.value === 'rubric';
  const text = document.createElement('textarea');
  text.value = line[kind.value] || '';
  text.setAttribute('aria-label', '편집 본문 ' + (index + 1));
  const update = () => editLines(lines => {
    const row = lines[index];
    if (kind.value === 'rubric') {
      row.rubric = text.value;
      delete row.text;
      delete row.sp;
    } else {
      row.text = text.value;
      row.sp = speaker.value;
      delete row.rubric;
    }
  });
  kind.onchange = () => { update(); renderRows(); };
  speaker.oninput = text.oninput = update;
  meta.append(kind, speaker);
  const buttons = document.createElement('div');
  buttons.className = 'row-actions';
  buttons.append(action('＋ 위에 줄 추가', () => insertRow(index, {text:''})),
    action('＋ 아래에 줄 추가', () => insertRow(index + 1, {text:''})),
    action('문장 나누기', () => {
      const segments = [...new Intl.Segmenter(locale[editLanguage()], {granularity:'sentence'}).segment(text.value)];
      if (segments.length < 2) return;
      editLines(lines => lines.splice(index, 1, ...segments.map(({segment}) => ({...lines[index], [kind.value]:segment.trim()}))));
      renderRows();
    }),
    action('삭제', () => { editLines(lines => lines.splice(index, 1)); renderRows(); }, 'delete'));
  box.append(meta, text, buttons);
  return box;
}
function referenceRow(line, index) {
  const box = document.createElement('div');
  box.className = 'editor';
  if (!line) {
    box.classList.add('blank');
    box.textContent = '대조 구절 없음';
    return box;
  }
  const description = document.createElement('div');
  description.className = 'editor-meta';
  description.textContent = line.rubric !== undefined ? '지시문' : line.sp || '기도문';
  const textarea = document.createElement('textarea');
  textarea.readOnly = true;
  textarea.setAttribute('aria-label', '대조 본문 ' + (index + 1));
  textarea.value = line.rubric ?? line.text ?? '';
  const translate = action('대조 본문 번역', async () => {
    const target = current, part = $('part').value, variant = $('variant').value, language = editLanguage();
    const data = await api('/api/translate', {mode:'literal', text:textarea.value, sourceLanguage:$('compare-language').value, targetLanguage:language});
    if (current !== target || $('part').value !== part || $('variant').value !== variant || editLanguage() !== language) return;
    editLines(lines => {
      if (!lines[index]) lines.push({text:data.text});
      else lines[index][Object.hasOwn(lines[index], 'rubric') ? 'rubric' : 'text'] = data.text;
    });
    renderRows();
  });
  translate.disabled = !textarea.value;
  box.append(description, textarea, translate);
  return box;
}
function insertRow(index, line) {
  editLines(lines => lines.splice(index, 0, line));
  renderRows();
}
function refreshParts() {
  options($('part'), partChoices(current.entry));
  $('name').value = current.entry.names?.[editLanguage()] || '';
  renderVariants();
  renderOrder();
}

function renderOrder() {
  const {entry} = current;
  const explicit = entry.order;
  const anchors = explicit || Object.keys(ordinary);
  const inserts = entry.insertRites || [];
  const list = $('order');
  list.replaceChildren();
  $('order-help').textContent = explicit
    ? '특수 예식을 이동할 위치에 끌어 놓거나 ↑ ↓ 버튼을 누르세요.'
    : '특수 예식을 놓을 항목으로 끌어 놓거나 위치 목록에서 선택하세요.';
  if (explicit) {
    explicit.forEach((node, index) => {
      const move = destination => {
        const [value] = explicit.splice(index, 1);
        explicit.splice(destination, 0, value);
        refreshParts();
      };
      const item = orderRow(nodeName(node), node.rite ? 'rite' : 'anchor');
      item.dataset.orderIndex = index;
      dropTarget(item, payload => {
        const sourceIndex = Number(payload);
        if (!Number.isInteger(sourceIndex) || !explicit[sourceIndex]?.rite || sourceIndex === index) return;
        const [moved] = explicit.splice(sourceIndex, 1);
        explicit.splice(index, 0, moved);
        refreshParts();
      });
      if (node.rite) {
        draggable(item, index);
        const controls = document.createElement('div');
        controls.className = 'move-controls';
        const up = action('↑', () => move(index - 1), '', nodeName(node) + ' 위로');
        const down = action('↓', () => move(index + 1), '', nodeName(node) + ' 아래로');
        up.disabled = index === 0;
        down.disabled = index === explicit.length - 1;
        controls.append(up, down);
        item.append(controls);
      }
      list.append(item);
    });
    return;
  }
  const places = [['start', '입당송 전'], ...anchors.map(node => [nodeId(node), nodeName(node) + ' 뒤'])];
  const move = (id, anchor) => {
    for (const node of inserts.filter(item => nodeId(item) === id)) {
      delete node.after;
      delete node.at;
      if (anchor === 'start') node.at = 'start';
      else node.after = anchor;
    }
    refreshParts();
  };
  for (const [anchor, label] of places) {
    const target = orderRow(label, 'anchor');
    target.dataset.anchor = anchor;
    dropTarget(target, payload => { if (inserts.some(node => node.rite === payload)) move(payload, anchor); });
    if (entry.omit?.includes(anchor)) target.append(' · 생략');
    list.append(target);
    for (const node of inserts.filter(item => item.rite && (item.at || item.after) === anchor)) {
      const row = orderRow(nodeName(node), 'rite');
      row.dataset.rite = node.rite;
      draggable(row, node.rite);
      const select = document.createElement('select');
      select.setAttribute('aria-label', nodeName(node) + ' 위치');
      options(select, places, anchor);
      select.onchange = () => move(node.rite, select.value);
      row.append(select);
      list.append(row);
    }
  }
}
function orderRow(label, className) {
  const item = document.createElement('li');
  item.textContent = label;
  item.className = className;
  return item;
}
function draggable(item, value) {
  item.draggable = true;
  item.ondragstart = event => {
    if (event.target instanceof Element && event.target.closest('select,button')) { event.preventDefault(); return; }
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(value));
  };
}
function dropTarget(item, drop) {
  item.ondragover = event => { event.preventDefault(); item.classList.add('over'); };
  item.ondragleave = () => item.classList.remove('over');
  item.ondrop = event => {
    event.preventDefault();
    item.classList.remove('over');
    drop(event.dataTransfer.getData('text/plain'));
  };
}

async function loadEntries(country) {
  if (!countries.has(country)) countries.set(country, api('/api/special/entries?country=' + encodeURIComponent(country))
    .then(data => data.entries)
    .catch(error => { countries.delete(country); throw error; }));
  return countries.get(country);
}
function selectEntry() {
  const saved = currentEntries.find(item => item.id === $('entry').value);
  if (!saved) return;
  const key = draftKey($('country').value, saved.id);
  if (!drafts.has(key)) drafts.set(key, structuredClone(saved));
  current = drafts.get(key);
  refreshParts();
  if ($('advanced').open) $('definition').value = JSON.stringify(current.entry, null, 2);
}
async function reload() {
  const left = $('country').value, right = $('compare-country').value;
  loading = true;
  $('editor').hidden = true;
  $('save').disabled = true;
  const [entries, compare] = await Promise.all([loadEntries(left), loadEntries(right)]);
  if (left !== $('country').value || right !== $('compare-country').value) return;
  currentEntries = entries;
  comparedEntries = compare;
  options($('entry'), entries.map(item => [item.id, localized(item.entry.names, 'KR') || item.id]));
  selectEntry();
  $('editor').hidden = $('save').disabled = loading = false;
  status('');
}

const run = fn => () => Promise.resolve().then(fn).catch(error => status(error.message, true));
$('country').onchange = $('compare-country').onchange = run(reload);
$('entry').onchange = selectEntry;
$('language').onchange = refreshParts;
$('compare-language').onchange = $('part').onchange = renderVariants;
$('variant').onchange = renderRows;
$('name').oninput = () => { (current.entry.names ||= {})[editLanguage()] = $('name').value; };
$('add-text').onclick = () => insertRow(Infinity, {text:''});
$('add-rubric').onclick = () => insertRow(Infinity, {rubric:''});
$('advanced').ontoggle = () => {
  if ($('advanced').open) $('definition').value = JSON.stringify(current.entry, null, 2);
};
$('apply-definition').onclick = run(() => {
  const entry = JSON.parse($('definition').value);
  if (entry?.id !== current.id) throw Error('전례 ID가 일치하지 않습니다.');
  current.entry = entry;
  refreshParts();
});
$('save').onclick = run(async () => {
  const country = $('country').value;
  $('save').disabled = true;
  try {
    const data = await api('/api/special/save', {country, ...current});
    countries.clear();
    status('저장 완료 · ' + data.file);
  } finally {
    $('save').disabled = loading;
  }
});
$('upload').onclick = run(() => window.ordoFirebaseUploader.upload({
  endpoint:'/api/special/firebase-export', button:$('upload'), setStatus:status
}));
run(async () => {
  const data = await api('/api/special/state');
  const countryOptions = data.countries.map(item => [item.code, item.code]);
  const languageOptions = data.languages.map(key => [key, languages[key] || key]);
  options($('country'), countryOptions, 'KR');
  options($('compare-country'), countryOptions, 'US');
  options($('language'), languageOptions, 'KR');
  options($('compare-language'), languageOptions, 'EN');
  $('upload').disabled = false;
  await reload();
})();
