'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {chromium} = require('@playwright/test');
const mass = require('./mass-data-editor');
const {createSpecialEditorBackend} = require('./special-liturgy-editor');
const release = require('./app-release');

const root = path.resolve(__dirname, '..');
const launchOptions = process.env.ORDO_BROWSER_CHANNEL ? {channel:process.env.ORDO_BROWSER_CHANNEL} : {};
const ids = [
  'christmas_vigil', 'presentation_of_the_lord', 'ash_wednesday', 'palm_sunday',
  'holy_thursday', 'good_friday', 'easter_vigil', 'pentecost', 'corpus_christi'
];
const changed = '편집한 구유경배 지시문';

function setupFixture() {
  fs.mkdirSync(path.join(root, 'tmp'), {recursive:true});
  const fixture = fs.mkdtempSync(path.join(root, 'tmp/special-editor-test-'));
  for (const asset of ['JS file/country_special_liturgies_v29.js', 'tools/build-special-liturgies.py', 'tools/special_liturgies']) {
    const dest = path.join(fixture, asset);
    fs.mkdirSync(path.dirname(dest), {recursive:true});
    fs.cpSync(path.join(root, asset), dest, {recursive:true});
  }
  return fixture;
}
function listen(server) {
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve('http://127.0.0.1:' + server.address().port)));
}
function staticServer() {
  return http.createServer((req, res) => {
    const file = path.resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname));
    if (!file.startsWith(root + path.sep)) return res.writeHead(403).end();
    fs.readFile(file, (error, data) => {
      if (error) return res.writeHead(404).end();
      const type = file.endsWith('.js') ? 'application/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html';
      res.setHeader('Content-Type', type + '; charset=utf-8').end(data);
    });
  });
}

async function checkEditor(browser, base, backend, fixture) {
  const page = await browser.newPage({viewport:{width:1280,height:1650}});
  await page.goto(base);
  await page.locator('a[href="/special-liturgies"]').click();
  await page.waitForFunction(() => document.querySelector('#entry').options.length === 9);
  assert.deepEqual(await page.locator('#entry option').evaluateAll(options => options.map(option => option.value)), ids);
  await page.selectOption('#entry', 'christmas_vigil');
  await page.selectOption('#part', 'riteData:christmas_crib');
  assert(await page.locator('#rows textarea[readonly]').first().inputValue());
  await page.locator('#rows textarea:not([readonly])').first().fill(changed);
  await page.click('#add-text');
  await page.locator('#rows textarea:not([readonly])').last().fill('첫 문장입니다. 두 번째 문장입니다.');
  await page.getByRole('button', {name:'문장 나누기', exact:true}).last().click();
  assert.equal(await page.locator('#rows textarea:not([readonly])').count(), 3);
  await page.getByRole('button', {name:'삭제', exact:true}).last().click();
  await page.locator('[data-rite="christmas_crib"]').evaluate(item => window.scrollBy(0, item.getBoundingClientRect().top - 500));
  const source = await page.locator('[data-rite="christmas_crib"]').boundingBox();
  const target = await page.locator('[data-anchor="offertory"]').boundingBox();
  await page.mouse.move(source.x + 12, source.y + 12);
  await page.mouse.down();
  await page.mouse.move(source.x + 42, source.y + 12, {steps:4});
  await page.mouse.move(target.x + 12, target.y + 12, {steps:8});
  await page.mouse.move(target.x + 16, target.y + 14);
  await page.mouse.up();
  await page.waitForFunction(() => document.querySelector('[data-rite="christmas_crib"]').previousElementSibling.dataset.anchor === 'offertory', null, {timeout:5000});
  await page.click('#save');
  await page.waitForFunction(() => document.querySelector('#status').textContent.startsWith('저장 완료'));
  const saved = backend.entries('KR').find(item => item.id === 'christmas_vigil').entry;
  assert.deepEqual(saved.riteData.KR.christmas_crib.lines, [{rubric:changed},{sp:'',text:'첫 문장입니다.'}]);
  assert(saved.insertRites.every(node => node.after === 'offertory'));

  for (const width of [390, 320]) {
    await page.setViewportSize({width,height:844});
    await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth, null, {timeout:5000});
    await page.locator('[data-rite="christmas_crib"] select').selectOption('start');
    await page.waitForFunction(() => document.querySelector('[data-rite="christmas_crib"]').previousElementSibling.dataset.anchor === 'start');
    await page.locator('[data-rite="christmas_crib"] select').selectOption('offertory');
  }
  await page.selectOption('#entry', 'ash_wednesday');
  const parts = await page.locator('#part option').evaluateAll(options => options.map(option => option.value));
  assert(parts.includes('riteData:blessing_and_distribution_of_ashes'));
  assert(!parts.includes('data:penitential') && !parts.includes('data:creed'));
  await page.selectOption('#entry', 'holy_thursday');
  const thursdayParts = await page.locator('#part option').evaluateAll(options => options.map(option => option.value));
  assert(thursdayParts.includes('prefaceText:'));
  assert(thursdayParts.indexOf('data:prayer_offerings') < thursdayParts.indexOf('prefaceText:'));
  await page.screenshot({path:path.join(fixture, 'editor-mobile.png'), fullPage:true});
  await page.close();
}

async function checkApp(browser, base, published, width) {
  const page = await browser.newPage({viewport:{width,height:900}});
  await page.addInitScript(({registry,published}) => {
    window.ordoPrayerEditorPreview = true;
    window.uploadedCountryMassData = window.countryMassData = registry;
    window.uploadedCountrySpecialLiturgies = published;
  }, {registry:mass.runCountryMassSources(mass.readCountryMassSources()).registry, published});
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort());
  await page.goto(new URL(release.html, base).href, {waitUntil:'domcontentloaded'});
  await page.waitForFunction(() => typeof render === 'function');
  const result = await page.evaluate(async () => {
    await ordoDataLoader.ensure('special', ['KR','US','DE']);
    startupNoticeDecision = true;
    document.getElementById('consent-modal').style.display = 'none';
    document.body.classList.remove('consent-pending', 'startup-loading');
    state.useGps = false;
    state.selectedLocationCode = state.currentLoc = 'KR';
    state.targetLang = 'EN';
    state.targetLocationCode = 'US';
    state.options = {};
    let date;
    getStrictDateBase = () => ({localDay:date,hour:12,timeZone:'Asia/Seoul'});
    getActiveLiturgicalSourceDate = () => date;
    const select = async (month, day, vigil) => {
      date = new Date(2026, month - 1, day, 12);
      state.dayOffset = 0;
      state.liturgyNavSlot = vigil ? 'vigil' : 'day';
      state.specialVigilNavKey = vigil || '';
      state.liturgicalDateContext = null;
      state.liturgyInfo = buildGeneratedLiturgyInfo(date);
      state.isSunday = state.liturgyInfo.isSunday;
      resetMassDataFrom(getStartupOrdinaryMassData());
      await loadSpecialMassFileIfNeeded(date);
      render();
      return {record: countrySpecialMassRecord(date, 'KR')?.id, parts:[...document.querySelectorAll('#missal-root [data-part-id]')].map(node => node.dataset.partId)};
    };
    const christmas = await select(12,24,'christmas_vigil');
    christmas.riteText = document.querySelector('[data-part-id="christmas_crib"]')?.textContent;
    const presentation = await select(2,2);
    const ash = await select(2,18);
    const part = massData.find(item => getBaseId(item.id) === 'gospel_accl');
    part.lines = [
      {sp_kr:'◎', text_kr:'그리스도님, 찬미와 영광 받으소서.', text_en:'Blessed are those who hear the word of God.', text_en_ai:'stale translation'},
      {sp_kr:'○', text_kr:'하느님의 말씀을 듣는 이는 행복하여라.'},
      {sp_kr:'◎', text_kr:'그리스도님, 찬미와 영광 받으소서.'}
    ];
    render();
    const rows = [...document.querySelectorAll('[data-part-id="gospel_accl"] .pc-line-row:not(.pc-header-row), [data-part-id="gospel_accl"] .pair-block')];
    const responses = rows.map(row => ({text:row.textContent, ai:!!row.querySelector('.btn-ai-trans, .ai-badge')}));
    const palm = await select(3,29);
    const thursday = await select(4,2);
    const friday = await select(4,3);
    const easter = await select(4,4,'easter_vigil');
    const pentecost = await select(5,24);
    const corpus = await select(6,7);
    state.options.eucharistic_procession = 'include';
    render();
    corpus.procession = document.querySelector('[data-part-id="eucharistic_procession"]')?.textContent;
    corpus.dismissal = !!document.querySelector('[data-part-id="dismissal"]');
    const germanCorpus = countrySpecialMassRecord(new Date(2026,5,4), 'DE')?.id;
    const autumn = await select(11,2);
    const novemberEntries = buildLiturgicalNavigationEntries(getStrictDateBase()).filter(entry => entry.offset === 0).length;
    return {christmas,presentation,ash,palm,thursday,friday,easter,pentecost,corpus,germanCorpus,autumn,novemberEntries,responses};
  });
  const before = (mass, left, right) => {
    assert(mass.parts.includes(left) && mass.parts.includes(right) && mass.parts.indexOf(left) < mass.parts.indexOf(right), [left, right, ...mass.parts].join(' '));
  };
  assert.deepEqual([result.christmas,result.presentation,result.ash,result.palm,result.thursday,result.friday,result.easter,result.pentecost,result.corpus].map(item => item.record), ids);
  before(result.christmas,'offertory','christmas_crib');
  assert(result.christmas.riteText.includes(changed));
  before(result.presentation,'blessing_of_candles','entrance');
  assert(result.presentation.parts.includes('gloria') && !result.presentation.parts.includes('penitential'));
  before(result.ash,'homily','blessing_and_distribution_of_ashes');
  before(result.ash,'blessing_and_distribution_of_ashes','universal');
  assert(!result.ash.parts.some(id => ['gloria','creed','penitential'].includes(id)));
  assert(!result.friday.parts.includes('eucharist') && result.friday.parts.includes('lords_prayer'));
  assert(result.easter.parts.includes('vigil_reading_7'));
  before(result.pentecost,'Sequence','gospel_accl');
  before(result.corpus,'prayer_after','eucharistic_procession');
  assert(result.corpus.procession.includes('성체를 현시') && !result.corpus.dismissal);
  assert.equal(result.germanCorpus,'corpus_christi');
  assert.equal(result.autumn.record, undefined);
  assert.equal(result.novemberEntries, 1);
  assert.equal(result.responses.length, 3, JSON.stringify(result.responses));
  assert(result.responses[0].text.includes('그리스도님') && !result.responses[0].text.includes('Blessed'));
  assert(result.responses[1].text.includes('하느님의 말씀') && result.responses[1].text.includes('Blessed'));
  assert(result.responses[2].text.includes('그리스도님') && !result.responses[2].text.includes('Blessed'));
  assert(result.responses.every(row => !row.ai && !row.text.includes('stale translation')));
  await page.close();
}

(async () => {
  const fixture = setupFixture();
  const backend = createSpecialEditorBackend({root:fixture,countryIds:['ES']});
  assert.deepEqual(backend.entries('KR').map(item => item.id), ids);
  assert.deepEqual(backend.entries('ES').map(item => item.id), ids);
  assert.throws(() => backend.save({country:'KR',kind:'vigils',id:'test_vigil',entry:{id:'test_vigil'}}));
  const original = backend.entries('KR').find(item => item.id === 'holy_thursday');
  const compiledPath = path.join(fixture, 'JS file/country_special_liturgies_v29.js');
  const compiledBefore = fs.readFileSync(compiledPath, 'utf8');
  assert.throws(() => backend.save({country:'KR',...original,entry:{...original.entry,order:[{rite:'../x'}]}}));
  assert.equal(fs.readFileSync(compiledPath, 'utf8'), compiledBefore);
  const server = mass.createServer({specialRoot:fixture}), app = staticServer();
  const [editorBase, appBase] = await Promise.all([listen(server), listen(app)]);
  let browser;
  try {
    browser = await chromium.launch(launchOptions);
    await checkEditor(browser, editorBase, backend, fixture);
    const exported = backend.firebaseExport();
    assert.equal(exported.collectionName, 'country_special_liturgies');
    const published = Object.fromEntries(exported.items.map(item => [item.docId, item.data]));
    for (const width of [1280,390]) await checkApp(browser, appBase, published, width);
    console.log('Verified nine dates, editor drag and touch controls, Firebase export-to-app fidelity, and Lenten verse alignment at desktop and mobile widths.');
  } finally {
    await browser?.close();
    server.closeAllConnections();
    app.closeAllConnections();
    await Promise.all([server,app].map(item => new Promise(resolve => item.close(resolve))));
  }
})().catch(error => { console.error(error); process.exitCode=1; });
