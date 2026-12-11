'use strict';

const $ = id => document.getElementById(id);
const countries = new Map();
const countrySettings = new Map();
const drafts = new Map();
const revisions = new WeakMap();
const sideControls = {
  left:{country:'country', label:'원문'},
  right:{country:'compare-country', label:'번역문'}
};
let entries = {left:[], right:[]};
let requestId = 0;
let saving = false;
let loading = true;
let titleEdit;
let categoryDeletion;
let translatorRequest = 0;
let translatorTimer;
let uploadToastTimer;

const ordinary = {
  entrance:'입당송', greeting:'십자 성호와 인사', penitential:'참회 예식', kyrie:'자비송',
  gloria:'대영광송', collect:'본기도', reading1:'제1독서', psalm:'화답송', reading2:'제2독서',
  Sequence:'부속가', gospel_accl:'복음 환호송', gospel:'복음', homily:'강론', creed:'신경',
  universal:'보편 지향 기도', offertory:'예물 준비', prayer_offerings:'예물기도', eucharist:'감사 기도',
  lords_prayer:'주님의 기도', peace:'평화 예식', lamb:'하느님의 어린양', communion_rite:'영성체 예식',
  communion:'영성체송', prayer_after:'영성체 후 기도', announcement:'공지', blessing:'강복',
  dismissal:'파견', final_song:'마침 성가'
};
const sections = {
  entrance:{number:1, names:{KR:'시작 예식',EN:'Introductory Rites'}},
  reading1:{number:2, names:{KR:'말씀 전례',EN:'Liturgy of the Word'}},
  offertory:{number:3, names:{KR:'성찬 전례',EN:'Liturgy of the Eucharist'}},
  announcement:{number:4, names:{KR:'마침 예식',EN:'Concluding Rites'}}
};
const languages = {KR:'한국어', EN:'English', VN:'Tiếng Việt', JP:'日本語', LA:'Latina',
  ZH:'繁體中文', IT:'Italiano', PT:'Português', ES:'Español', DE:'Deutsch'};
const locale = {KR:'ko', EN:'en', VN:'vi', JP:'ja', LA:'la', ZH:'zh-TW', IT:'it', PT:'pt', ES:'es', DE:'de'};
const nodeId = node => typeof node === 'string' ? node : node.use || node.rite || node.section;
const titleKey = node => node.number ? 'ordinary-section:' + node.number
  : (node.section ? 'section:' : node.rite ? 'rite:' : 'part:') + nodeId(node);
const localized = (names, language) => names?.[language] || names?.KR || names?.EN || '';
const defaultTitle = (node, lang) => localized(node.names, lang) || ordinary[nodeId(node)] || nodeId(node);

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
const run = fn => () => Promise.resolve().then(fn).catch(error => status(error.message, true));

function binding(side) {
  const config = sideControls[side];
  const country = $(config.country).value;
  const id = $('entry').value;
  const {draftGroup, language} = countrySettings.get(country);
  const key = draftGroup + ':' + id;
  const saved = entries[side].find(item => item.id === id);
  if (saved && !drafts.has(key)) drafts.set(key, structuredClone(saved));
  return {side, country, lang:language, draft:drafts.get(key)};
}
const changed = draft => revisions.set(draft, (revisions.get(draft) || 0) + 1);
function nodeName(node, selected = binding('left')) {
  return selected.draft?.entry.titles?.[titleKey(node)]?.[selected.lang] || defaultTitle(node, selected.lang);
}

function orderRows(entry) {
  if (entry.order) return entry.order.map(node => ({node,reference:!node.rite && !node.section}));
  const ordinarySlots = Object.keys(ordinary).flatMap(key => sections[key] ? [sections[key],key] : [key]);
  const slots = ordinarySlots.map(node => ({id:node.number ? titleKey(node) : nodeId(node),node,reference:true}));
  const positions = new Map((entry.ordinaryOrder || []).map((key,index) => [key,index]));
  const arranged = slots.filter(slot => positions.has(slot.id)).sort((a,b) => positions.get(a.id) - positions.get(b.id));
  let index = 0;
  const inserts = entry.insertRites || [];
  const after = anchor => inserts.filter(node => (node.at || node.after) === anchor).map(node => ({node,anchor}));
  return [...after('start'),...slots.flatMap(slot => {
    const reference = positions.has(slot.id) ? arranged[index++] : slot;
    return [reference,...after(reference.id)];
  })];
}
function saveOrder(entry, rows) {
  if (entry.order) {
    entry.order = rows.map(row => row.node);
    return;
  }
  const represented = new Set(rows.map(row => row.node));
  const detached = (entry.insertRites || []).filter(node => !represented.has(node));
  let anchor = 'start';
  entry.insertRites = rows.flatMap(row => {
    if (row.reference) { anchor = row.id; return []; }
    const {at, after, ...node} = row.node;
    return [anchor === 'start' ? {...node,at:'start'} : {...node,after:anchor}];
  }).concat(detached);
}
function orderedNodes(entry) {
  return orderRows(entry).map(row => row.node);
}
function parsedParts(left, right) {
  return new Set([left,right].flatMap(side => Object.values(side.draft?.entry.sourceParts || {}).flatMap(Object.keys)));
}
function partChoices(left, right) {
  const choices = new Map();
  const parsed = parsedParts(left,right);
  for (const side of [left,right]) {
    const entry = side.draft?.entry;
    if (!entry) continue;
    for (const node of orderedNodes(entry)) {
      if (node.section) {
        const key = titleKey(node);
        if (!choices.has(key)) choices.set(key, nodeName(node,left));
      }
      if (node.rite && !parsed.has(node.rite) && !choices.has('riteData:' + node.rite)) {
        choices.set('riteData:' + node.rite, '　' + nodeName(node,left));
      }
      if (nodeId(node) === 'eucharist' && !node.section && entry.prefaceKey && !choices.has('prefaceText:')) {
        choices.set('prefaceText:', '　고유 감사송');
      }
    }
  }
  return [...choices];
}
function partAvailable({draft}) {
  const [kind,id] = $('part').value.split(':');
  return kind === 'riteData' ? orderedNodes(draft.entry).some(node => node.rite === id) : !!draft.entry.prefaceKey;
}
function getPart({draft,lang}, create = false) {
  const [kind, id] = $('part').value.split(':');
  if (!draft || !['riteData','prefaceText'].includes(kind)) return undefined;
  const {entry} = draft;
  if (!partAvailable({draft})) return undefined;
  if (!create) return id ? entry[kind]?.[lang]?.[id] : entry[kind]?.[lang];
  if (id) {
    const parts = ((entry[kind] ||= {})[lang] ||= {});
    if (typeof parts[id] === 'string') parts[id] = {text:parts[id]};
    return parts[id] ||= {lines:[]};
  }
  const parts = entry[kind] ||= {};
  if (typeof parts[lang] === 'string') parts[lang] = {text:parts[lang]};
  return parts[lang] ||= {lines:[]};
}
function selectedPart(side, create = false) {
  const part = getPart(side, create);
  if (!part) return undefined;
  const [cycle, variant] = $('variant').value.split(':');
  let value = part;
  if (cycle) value = create ? ((part.byCycle ||= {})[cycle] ||= {lines:structuredClone(storedLines(part))}) : part.byCycle?.[cycle] || part;
  if (!variant) return value;
  const inline = selectedRiteNodes([side]).some(node => node.inlineChoices);
  if (create) return (value.variants ||= {})[variant] ||= {lines:inline ? [] : structuredClone(storedLines(value))};
  return value.variants?.[variant] || (inline ? undefined : value);
}
function storedLines(value) {
  if (typeof value === 'string') return [{text:value}];
  return value?.lines || (value?.text ? [{text:value.text}] : []);
}
function editLines(side, update) {
  const part = selectedPart(side, true);
  if (!part) return;
  part.lines ||= storedLines(part);
  update(part.lines);
  part.edited = true;
  delete part.text;
  changed(side.draft);
}
function selectedRiteNodes(sides) {
  const partId = $('part').value.split(':')[1];
  return sides.flatMap(side => side.draft ? orderedNodes(side.draft.entry) : []).filter(node => node.rite === partId);
}
function renderVariants() {
  const source = binding('left'), translation = binding('right');
  const base = getPart(source), reference = getPart(translation);
  $('variant').disabled = !hasBodySelection();
  if ($('variant').disabled) {
    options($('variant'),[]);
    renderRows();
    return;
  }
  const nodes = selectedRiteNodes([translation,source]);
  const optionNames = Object.assign({}, ...nodes.map(node => node.choices));
  const inline = nodes.some(node => node.inlineChoices);
  const variants = [];
  for (const cycle of ['', 'A', 'B', 'C']) {
    const left = cycle ? base?.byCycle?.[cycle] : base;
    const right = cycle ? reference?.byCycle?.[cycle] : reference;
    if (cycle && !left && !right) continue;
    const names = {...optionNames, ...right?.choices, ...left?.choices};
    const keys = [...new Set([...Object.keys(left?.variants || {}), ...Object.keys(right?.variants || {})])];
    if (keys.length && inline && (Array.isArray(left?.lines) || Array.isArray(right?.lines))) keys.unshift('');
    for (const key of keys.length ? keys : ['']) {
      const label = [cycle && cycle + '해', localized(names[key],source.lang) || key || (keys.length > 1 ? '공통' : '기본')].filter(Boolean).join(' · ');
      variants.push([cycle + ':' + key,label]);
    }
  }
  options($('variant'), variants);
  renderRows();
}

function hasBodySelection() {
  return /^(?:riteData|prefaceText):/.test($('part').value);
}
function renderRows() {
  const left = binding('left'), right = binding('right');
  const own = storedLines(selectedPart(left)), other = storedLines(selectedPart(right));
  const rows = Array.from({length:Math.max(own.length, other.length)}, (_, index) => {
    const row = document.createElement('article');
    row.className = 'row-card';
    row.append(editableRow(left,own,index), translationButtons(left,right,own,other,index), editableRow(right,other,index));
    return row;
  });
  $('rows').replaceChildren(...rows);
  for (const [side,suffix] of [[left,''],[right,'-right']]) {
    const disabled = !hasBodySelection() || !side.draft || !partAvailable(side);
    for (const kind of ['text','rubric']) $('add-' + kind + suffix).disabled = disabled;
  }
}
function editableRow(side, lines, index) {
  const box = document.createElement('div');
  box.className = 'editor';
  box.dataset.side = side.side;
  box.dataset.label = sideControls[side.side].label;
  const line = lines[index];
  if (!line) {
    box.classList.add('blank');
    const [kind,id] = $('part').value.split(':');
    const entry = side.draft?.entry;
    const available = kind === 'prefaceText' ? entry?.prefaceKey : entry && orderedNodes(entry).some(node => node.rite === id);
    if (available) box.append(action('＋ 이 줄에 추가', () => insertRow(side,index,{text:''})));
    else box.textContent = '이 국가의 전례 순서에 없는 예식입니다.';
    return box;
  }
  const meta = document.createElement('div');
  meta.className = 'editor-meta';
  const kind = document.createElement('select');
  options(kind, [['text','본문'], ['rubric','지시문']], Object.hasOwn(line, 'rubric') ? 'rubric' : 'text');
  kind.setAttribute('aria-label', '줄 종류');
  const speaker = document.createElement('input');
  speaker.value = line.sp || '';
  speaker.placeholder = '발화자';
  speaker.setAttribute('aria-label', '발화자');
  speaker.disabled = kind.value === 'rubric';
  const text = document.createElement('textarea');
  text.value = line[kind.value] || '';
  text.setAttribute('aria-label', box.dataset.label + ' ' + (index + 1));
  const update = () => editLines(side, rows => {
    const row = rows[index];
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
  const speak = action('듣기', () => {
    const utterance = new SpeechSynthesisUtterance(text.value);
    utterance.lang = locale[side.lang];
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  });
  speak.disabled = !('speechSynthesis' in window);
  meta.append(kind, speaker, speak);
  const move = offset => {
    editLines(side, rows => {
      const [moved] = rows.splice(index,1);
      rows.splice(index + offset,0,moved);
    });
    renderRows();
  };
  const up = action('↑', () => move(-1), '', '문장 위로');
  const down = action('↓', () => move(1), '', '문장 아래로');
  up.disabled = index === 0;
  down.disabled = index === lines.length - 1;
  const buttons = document.createElement('div');
  buttons.className = 'row-actions';
  buttons.append(action('＋ 앞에 삽입', () => insertRow(side,index,{text:''})),
    action('＋ 뒤에 삽입', () => insertRow(side,index + 1,{text:''})), up, down,
    action('문장 나누기', () => {
      const segments = [...new Intl.Segmenter(locale[side.lang], {granularity:'sentence'}).segment(text.value)];
      if (segments.length < 2) return;
      editLines(side, rows => rows.splice(index,1,...segments.map(({segment}) => ({...rows[index],[kind.value]:segment.trim()}))));
      renderRows();
    }),
    action('삭제', () => { editLines(side,rows => rows.splice(index,1)); renderRows(); }, 'delete'));
  box.append(meta, text, buttons);
  return box;
}
function insertRow(side, index, line) {
  editLines(side, lines => lines.splice(index,0,line));
  renderRows();
}

function translationButtons(left,right,own,other,index) {
  const stack = document.createElement('div');
  stack.className = 'translate-stack';
  for (const [from,to,source,target,arrow] of [[left,right,own[index],other[index],'→'],[right,left,other[index],own[index],'←']]) {
    if (!source || !to.draft || (from.draft === to.draft && from.lang === to.lang)) continue;
    for (const [mode,name] of [['ai','AI'],['google','Google']]) {
      const label = from.side === 'left' ? name + ' ' + arrow : arrow + ' ' + name;
      const button = action(label, () => translateRow(button,mode,from,to,source,target,index), 'translate');
      stack.append(button);
    }
  }
  return stack;
}
async function translateRow(button,mode,from,to,source,target,index) {
  const part = $('part').value, variant = $('variant').value;
  const sourceVersion = revisions.get(from.draft), targetVersion = revisions.get(to.draft);
  source = storedLines(selectedPart(from))[index] || source;
  target = storedLines(selectedPart(to))[index] || target;
  const text = source.rubric ?? source.text;
  if (!text?.trim()) return;
  button.disabled = true;
  try {
    const data = await api('/api/translate',{mode,text,sourceLanguage:from.lang,targetLanguage:to.lang});
    if (part !== $('part').value || variant !== $('variant').value
        || [from,to].some(side => binding(side.side).draft !== side.draft || binding(side.side).lang !== side.lang)
        || revisions.get(from.draft) !== sourceVersion || revisions.get(to.draft) !== targetVersion) {
      status('편집 위치가 바뀌어 번역 결과를 번역기에 표시했습니다.');
    } else {
      editLines(to,rows => {
        const kind = Object.hasOwn(target || source,'rubric') ? 'rubric' : 'text';
        if (!rows[index]) rows.splice(index,0,{[kind]:data.text});
        else rows[index][kind] = data.text;
      });
      renderRows();
      status('반대쪽 편집창에 번역 초안을 넣었습니다.');
    }
    clearTimeout(translatorTimer);
    ++translatorRequest;
    $('translator-source-language').value = from.lang;
    $('translator-target-language').value = to.lang;
    $('translator-source').value = text;
    $('translator-output').value = data.text;
  } finally { button.disabled = false; }
}

function refreshParts(preferred = $('part').value) {
  const left = binding('left'), right = binding('right');
  const choices = partChoices(left,right);
  if (!choices.some(([key]) => key === preferred)) {
    preferred = choices.find(([key]) => !key.startsWith('section:'))?.[0];
  }
  options($('part'), choices, preferred);
  renderVariants();
  renderOrder();
}
function openTitleDialog(node, kind) {
  const key = node && titleKey(node);
  const left = binding('left'), right = binding('right');
  const dialog = $('title-dialog');
  titleEdit = {key,left,right};
  $('title-dialog-heading').textContent = node ? '전례 제목 편집'
    : ({section:'대제목 추가', rite:'소제목 추가'}[kind] || '분류 추가');
  $('category-type').hidden = !!(node || kind);
  $('title-apply').textContent = node ? '적용' : '추가';
  $('category-kind').value = kind || ($('part').value ? 'rite' : 'section');
  for (const [side,input] of [[left,$('title-left')],[right,$('title-right')]]) {
    input.value = node ? side.draft?.entry.titles?.[key]?.[side.lang] || '' : '';
    input.placeholder = node ? defaultTitle(node,side.lang) : '';
  }
  $('title-left').required = !node;
  $('title-right').disabled = !right.draft || left.draft === right.draft && left.lang === right.lang;
  dialog.returnValue = '';
  dialog.showModal();
  $('title-left').focus();
}
function addCategory(left, right) {
  const kind = $('category-kind').value;
  const id = 'editor_' + crypto.randomUUID().replaceAll('-','_');
  const [selectedKind, selectedId] = $('part').value.split(':');
  const selectedKey = selectedKind === 'riteData' ? 'rite:' + selectedId : $('part').value;
  const original = $('title-left').value.trim();
  const translation = $('title-right').value.trim();
  for (const [side,title] of [[left,original],[right,translation]]) {
    const {draft,lang} = side;
    if (!draft || side === right && draft === left.draft && lang === left.lang) continue;
    const key = kind + ':' + id;
    if (side === left || draft !== left.draft) {
      const rows = orderRows(draft.entry);
      const current = rows.findIndex(row => titleKey(row.node) === selectedKey);
      let position = current < 0 ? rows.length : current + 1;
      if (kind === 'section' && current >= 0) {
        while (rows[position]?.node.rite) position++;
      }
      const node = {[kind]:id, names:{[left.lang]:original,[lang]:title || original}};
      if (kind === 'rite') node.sourceOnly = true;
      rows.splice(position,0,{node,reference:false});
      saveOrder(draft.entry,rows);
    }
    if (title) ((draft.entry.titles ||= {})[key] ||= {})[lang] = title;
    changed(draft);
  }
  refreshParts((kind === 'section' ? 'section:' : 'riteData:') + id);
}
$('title-dialog').querySelector('form').onsubmit = event => {
  if (!titleEdit || event.submitter?.value !== 'apply') return;
  const {key,left,right} = titleEdit;
  if (!key) {
    if (!$('title-left').value.trim()) {
      event.preventDefault();
      $('title-left').value = '';
      $('title-left').reportValidity();
      return;
    }
    addCategory(left,right);
    return;
  }
  for (const [side,input] of [[left,$('title-left')],[right,$('title-right')]]) {
    if (input.disabled || !side.draft) continue;
    const titles = side.draft.entry.titles ||= {};
    (titles[key] ||= {})[side.lang] = input.value.trim();
    changed(side.draft);
  }
  refreshParts();
};
const isAddedCategory = node => !!(node.section || node.rite) && nodeId(node).startsWith('editor_');

function openDeleteCategory(node) {
  const left = binding('left'), right = binding('right');
  const key = titleKey(node);
  const rows = orderedNodes(left.draft.entry);
  const children = [];
  if (node.section) {
    for (const child of rows.slice(rows.findIndex(row => titleKey(row) === key) + 1)) {
      if (child.section || child.number) break;
      if (child.rite && isAddedCategory(child)) children.push(child);
    }
  }
  const sides = [left,right].filter(side => side.draft &&
    orderedNodes(side.draft.entry).some(row => titleKey(row) === key));
  categoryDeletion = {node,children,sides};
  const dialog = $('delete-category-dialog');
  const form = dialog.querySelector('form');
  form.reset();
  const destinations = sides.map(side => countrySettings.get(side.country).name);
  $('delete-category-heading').textContent = node.section ? '대분류 삭제' : '소분류 삭제';
  $('delete-category-description').textContent =
    '“' + nodeName(node,left) + '” 항목을 ' + [...new Set(destinations)].join('·') + ' 초안에서 삭제합니다.'
    + (children.length ? ' 추가한 하위 소분류가 ' + children.length + '개 있습니다.' : '');
  $('delete-category-options').hidden = !children.length;
  dialog.showModal();
}

$('delete-category-dialog').querySelector('form').onsubmit = event => {
  if (!categoryDeletion || event.submitter?.value !== 'delete') return;
  const {node,children,sides} = categoryDeletion;
  const selected = event.currentTarget.elements['delete-children'].value;
  const removed = [node,...(selected === 'remove' ? children : [])];
  const keys = new Set(removed.map(titleKey));
  for (const draft of new Set(sides.map(side => side.draft))) {
    const entry = draft.entry;
    for (const field of ['order','insertRites']) {
      if (entry[field]) entry[field] = entry[field].filter(item => !keys.has(titleKey(item)));
    }
    for (const item of removed) {
      if (entry.titles) delete entry.titles[titleKey(item)];
      if (item.rite) for (const parts of Object.values(entry.riteData || {})) delete parts[item.rite];
    }
    changed(draft);
  }
  refreshParts();
  status(removed.length + '개 분류를 초안에서 삭제했습니다.');
};

function renderOrder() {
  const left = binding('left'), right = binding('right');
  const entry = left.draft?.entry;
  const list = $('order');
  list.replaceChildren();
  if (!entry) return;
  const rows = orderRows(entry);
  const parsed = parsedParts(left,right);
  const editable = row => !!(row?.node.section || row?.node.rite && !parsed.has(row.node.rite));
  const span = index => {
    let end = index + 1;
    if (rows[index].node.section) {
      while (rows[end]?.node.rite && editable(rows[end])) end++;
    }
    return end - index;
  };
  function move(source,target,after,focus) {
    if (!Number.isInteger(source) || !editable(rows[source]) || !rows[target]) return;
    const count = span(source);
    const distance = rows[source].node.section && rows[target].node.section ? span(target) : 1;
    const destination = target + (after ? distance : 0);
    if (destination >= source && destination <= source + count) return;
    const key = titleKey(rows[source].node);
    const items = rows.splice(source,count);
    rows.splice(destination - (source < destination ? count : 0),0,...items);
    saveOrder(entry,rows);
    changed(left.draft);
    refreshParts();
    if (focus) {
      const moved = [...list.children].find(row => row.dataset.titleKey === key);
      const button = moved?.querySelector('[data-direction="' + focus + '"]');
      (button?.disabled ? moved.querySelector('.title-edit') : button)?.focus();
    }
  }
  rows.forEach(({id,node,reference,anchor},index) => {
    const movable = editable(rows[index]);
    const row = orderRow(node,movable);
    if (reference) {
      row.dataset.anchor = id || nodeId(node);
      if (entry.omit?.includes(row.dataset.anchor)) row.firstChild.append(' · 생략');
    }
    if (node.rite) row.dataset.rite = node.rite;
    if (anchor) row.dataset.anchorPosition = anchor;
    dropTarget(row,(payload,after) => {
      if (/^\d+$/.test(payload)) move(Number(payload),index,after);
    });
    if (movable) {
      draggable(row,index);
      const next = index + span(index);
      addMoves(row,node,() => move(index,index-1,false,'up'),() => move(index,next,true,'down'),index === 0,next === rows.length);
    }
    list.append(row);
  });
}
function orderRow(node,movable) {
  const item = document.createElement('li');
  item.className = movable ? 'rite' : 'anchor';
  item.classList.add(node.number || node.section ? 'order-heading' : 'order-child');
  item.dataset.titleKey = titleKey(node);
  const label = document.createElement('span');
  label.className = 'order-title';
  label.textContent = nodeName(node);
  item.append(label);
  if (movable) item.append(action('편집',() => openTitleDialog(node),'title-edit',nodeName(node) + ' 제목 편집'));
  if (movable && isAddedCategory(node)) {
    item.append(action('삭제',() => openDeleteCategory(node),'delete',nodeName(node) + ' 분류 삭제'));
  }
  return item;
}
function addMoves(row,node,up,down,isFirst,isLast) {
  const controls = document.createElement('div');
  controls.className = 'move-controls';
  const above = action('↑',up,'',nodeName(node) + ' 위로');
  const below = action('↓',down,'',nodeName(node) + ' 아래로');
  above.disabled = isFirst;
  below.disabled = isLast;
  above.dataset.direction = 'up';
  below.dataset.direction = 'down';
  controls.append(above,below);
  row.append(controls);
}
function draggable(item,value) {
  item.draggable = true;
  item.ondragstart = event => {
    if (event.target instanceof Element && event.target.closest('button,input')) { event.preventDefault(); return; }
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain',String(value));
  };
}
function dropTarget(item,drop) {
  const after = event => {
    const rect = item.getBoundingClientRect();
    return event.clientY >= rect.top + rect.height / 2;
  };
  const clear = () => item.classList.remove('over-before','over-after');
  item.ondragover = event => {
    event.preventDefault();
    clear();
    item.classList.add(after(event) ? 'over-after' : 'over-before');
  };
  item.ondragleave = clear;
  item.ondrop = event => {
    event.preventDefault();
    clear();
    drop(event.dataTransfer.getData('text/plain'),after(event));
  };
}
async function loadEntries(country) {
  if (!countries.has(country)) countries.set(country,api('/api/special/entries?country=' + encodeURIComponent(country))
    .then(data => data.entries).catch(error => { countries.delete(country); throw error; }));
  return countries.get(country);
}
function selectEntry() {
  refreshParts();
  if ($('advanced').open) $('definition').value = JSON.stringify(binding('left').draft.entry,null,2);
}
function saveButtons() {
  for (const id of ['save','save-right','add-part','add-major-heading','add-minor-heading']) $(id).disabled = saving || loading;
}
async function reload() {
  const request = ++requestId;
  loading = true;
  $('editor').hidden = true;
  saveButtons();
  const [left,right] = await Promise.all([loadEntries($('country').value),loadEntries($('compare-country').value)]);
  if (request !== requestId) return;
  entries = {left,right};
  options($('entry'),left.map(item => [item.id,localized(item.entry.names,'KR') || item.id]));
  selectEntry();
  $('editor').hidden = loading = false;
  saveButtons();
  status('');
}
async function save(sideName) {
  if (saving) return;
  const {country,draft} = binding(sideName);
  if (!draft) return;
  saving = true;
  saveButtons();
  try {
    const data = await api('/api/special/save',{country,...draft});
    countries.clear();
    status('저장 완료 · ' + country + ' · ' + data.file);
  } finally {
    saving = false;
    saveButtons();
  }
}

$('country').onchange = $('compare-country').onchange = run(reload);
$('entry').onchange = selectEntry;
$('add-part').onclick = () => openTitleDialog();
$('add-major-heading').onclick = () => openTitleDialog(null,'section');
$('add-minor-heading').onclick = () => openTitleDialog(null,'rite');
$('part').onchange = renderVariants;
$('variant').onchange = renderRows;
for (const [side,suffix] of [['left',''],['right','-right']]) {
  $('add-text' + suffix).onclick = () => insertRow(binding(side),Infinity,{text:''});
  $('add-rubric' + suffix).onclick = () => insertRow(binding(side),Infinity,{rubric:''});
}
$('advanced').ontoggle = () => {
  if ($('advanced').open) $('definition').value = JSON.stringify(binding('left').draft.entry,null,2);
};
$('apply-definition').onclick = run(() => {
  const {draft} = binding('left');
  const entry = JSON.parse($('definition').value);
  if (entry?.id !== draft.id) throw Error('전례 ID가 일치하지 않습니다.');
  draft.entry = entry;
  changed(draft);
  refreshParts();
});
$('save').onclick = run(() => save('left'));
$('save-right').onclick = run(() => save('right'));
function closeUploadToast() {
  clearTimeout(uploadToastTimer);
  $('upload-toast').hidden = true;
  $('upload-toast-message').textContent = '';
}
function showUploadToast(message, kind = '') {
  clearTimeout(uploadToastTimer);
  const toast = $('upload-toast');
  toast.dataset.kind = kind;
  toast.hidden = false;
  $('upload-toast-message').textContent = message;
  if (kind === 'ok') uploadToastTimer = setTimeout(closeUploadToast,6500);
}
$('upload-toast-close').onclick = closeUploadToast;
$('upload').onclick = async () => {
  const button = $('upload');
  if (button.disabled) return;
  button.disabled = true;
  showUploadToast('Firebase 업로드를 준비하는 중…');
  try {
    const result = await window.ordoFirebaseUploader.upload({
      endpoint:'/api/special/firebase-export', setStatus:showUploadToast
    });
    if (result.cancelled) closeUploadToast();
  } catch (error) {
    showUploadToast(error.message,'error');
  } finally {
    button.disabled = false;
  }
};

async function translateStandalone(mode) {
  clearTimeout(translatorTimer);
  const request = ++translatorRequest;
  const text = $('translator-source').value.trim();
  const sourceLanguage = $('translator-source-language').value;
  const targetLanguage = $('translator-target-language').value;
  if (!text) {
    $('translator-output').value = '';
    $('translator-status').textContent = '';
    return;
  }
  $('translator-status').textContent = '번역 중…';
  try {
    const data = await api('/api/translate',{mode,text,sourceLanguage,targetLanguage});
    if (request === translatorRequest) {
      $('translator-output').value = data.text;
      $('translator-status').textContent = mode === 'ai' ? 'AI 번역 완료' : 'Google 번역 완료';
    }
  } catch (error) {
    if (request === translatorRequest) $('translator-status').textContent = error.message;
  }
}
$('translator-google').onclick = run(() => translateStandalone('google'));
$('translator-ai').onclick = run(() => translateStandalone('ai'));
$('translator-copy').onclick = run(() => navigator.clipboard.writeText($('translator-output').value));
$('translator-swap').onclick = () => {
  clearTimeout(translatorTimer);
  ++translatorRequest;
  const source = $('translator-source-language'), target = $('translator-target-language');
  const previous = source.value;
  source.value = target.value;
  if (previous !== 'AUTO') target.value = previous;
  [$('translator-source').value,$('translator-output').value] = [$('translator-output').value,$('translator-source').value];
};
for (const id of ['translator-source','translator-source-language','translator-target-language']) {
  $(id).oninput = () => {
    ++translatorRequest;
    clearTimeout(translatorTimer);
    translatorTimer = setTimeout(() => translateStandalone('google'),500);
  };
}
run(async () => {
  const data = await api('/api/special/state');
  data.countries.forEach(item => countrySettings.set(item.code,item));
  const countryOptions = data.countries.map(item => [item.code,item.name]);
  const languageOptions = data.languages.map(key => [key,languages[key] || key]);
  options($('country'),countryOptions,'KR');
  options($('compare-country'),countryOptions,'US');
  options($('translator-source-language'),[['AUTO','자동 감지'],...languageOptions],'AUTO');
  options($('translator-target-language'),languageOptions,'EN');
  $('upload').disabled = false;
  await reload();
})();
