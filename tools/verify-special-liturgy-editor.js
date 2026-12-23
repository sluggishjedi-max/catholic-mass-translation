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
  'christmas_vigil', 'christmas_night', 'christmas_dawn', 'presentation_of_the_lord', 'ash_wednesday', 'palm_sunday',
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
  const page = await browser.newPage({viewport:{width:1280,height:1900}});
  const translations = [];
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort());
  await page.route('**/api/translate', async route => {
    const request = route.request().postDataJSON();
    translations.push(request);
    await route.fulfill({json:{ok:true,text:request.mode + '-' + request.targetLanguage}});
  });
  await page.goto(base,{waitUntil:'domcontentloaded'});
  const specialPath = await page.locator('a[href="/special-liturgies"]').getAttribute('href');
  await page.goto(new URL(specialPath,base).href,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(count => document.querySelector('#entry').options.length === count, ids.length);
  assert.deepEqual(await page.locator('#entry option').evaluateAll(options => options.map(option => option.value)), ids);
  assert.equal(await page.locator('#language,#compare-language,#name').count(),0);
  assert.equal(await page.locator('#country option:checked').textContent(),'대한민국');
  assert.equal(await page.locator('#compare-country option:checked').textContent(),'미국');
  const oneLine = () => page.evaluate(() =>
    new Set(['entry','part','variant'].map(id => Math.round(document.getElementById(id).getBoundingClientRect().top))).size === 1);
  assert(await oneLine());
  const title = async (key,left,right) => {
    await page.locator('[data-title-key="' + key + '"]').getByRole('button', {name:/제목 편집/}).click();
    await page.locator('#title-left').fill(left);
    await page.locator('#title-right').fill(right);
    await page.click('#title-apply');
    await page.waitForFunction(() => !document.querySelector('#title-dialog').open);
  };
  const save = async (button,country) => {
    await page.click(button);
    await page.waitForFunction(code => {
      const status = document.querySelector('#status');
      return status.classList.contains('error') || status.textContent.startsWith('저장 완료 · ' + code);
    },country,{timeout:90000});
    const message = await page.locator('#status').textContent();
    assert(message.startsWith('저장 완료 · ' + country),message);
  };
  await page.selectOption('#entry','christmas_night');
  await page.selectOption('#part','riteData:christmas_crib');
  const nightRubric = page.locator('#rows [data-side="left"] textarea').first();
  assert((await nightRubric.inputValue()).startsWith('전야미사가 없거나 전야미사때 구유경배를 하지 않은 본당에서는, '));
  await nightRubric.fill('편집한 성탄 밤 미사 구유경배 지시문');
  await save('#save','KR');
  const savedNight = backend.entries('KR').find(item => item.id === 'christmas_night').entry;
  assert.equal(savedNight.riteData.KR.christmas_crib.lines[0].rubric,'편집한 성탄 밤 미사 구유경배 지시문');
  await page.selectOption('#entry','christmas_vigil');
  await page.selectOption('#part','riteData:christmas_crib');
  assert.equal(await page.locator('#order select').count(),0);
  assert(await page.evaluate(() => document.querySelector('.editor-sidebar').getBoundingClientRect().left
    >= document.querySelector('.editor-passage').getBoundingClientRect().right));
  const left = page.locator('#rows [data-side="left"]');
  const right = page.locator('#rows [data-side="right"]');
  assert(await right.locator('textarea').first().inputValue());
  await left.locator('textarea').first().fill(changed);
  await page.click('#add-text');
  await left.locator('textarea').last().fill('첫 문장입니다. 두 번째 문장입니다.');
  await left.getByRole('button',{name:'문장 나누기',exact:true}).last().click();
  assert.equal(await left.locator('textarea').count(),3);
  await left.getByRole('button',{name:'삭제',exact:true}).last().click();

  for (const [label,target,value] of [
    ['AI →',right,'ai-EN'], ['← AI',left,'ai-KR'],
    ['Google →',right,'google-EN'], ['← Google',left,'google-KR']
  ]) {
    await page.getByRole('button',{name:label,exact:true}).first().click();
    await page.waitForFunction(expected => document.querySelector('#translator-output').value === expected,value);
    assert.equal(await target.locator('textarea').first().inputValue(),value);
  }
  assert.deepEqual(translations.map(({mode,sourceLanguage,targetLanguage}) => [mode,sourceLanguage,targetLanguage]),[
    ['ai','KR','EN'],['ai','EN','KR'],['google','KR','EN'],['google','EN','KR']
  ]);
  await left.locator('textarea').first().fill(changed);
  await right.locator('select[aria-label="줄 종류"]').first().selectOption('text');
  await right.locator('input[aria-label="발화자"]').first().fill('C.');
  await right.locator('textarea').first().fill('Edited English crib prayer.');
  await page.click('#add-rubric-right');
  await right.locator('textarea').last().fill('Edited English stage direction.');
  await page.click('#add-text-right');
  await right.locator('textarea').last().fill('Temporary text.');
  await right.getByRole('button',{name:'삭제',exact:true}).last().click();

  const crib = page.locator('[data-rite="christmas_crib"]');
  const heading = page.locator('[data-title-key="section:christmas_crib"]');
  const intro = page.locator('[data-anchor="ordinary-section:1"]');
  const entrance = page.locator('[data-anchor="entrance"]');
  assert.equal(await entrance.locator('.order-title').textContent(),'입당송');
  assert.equal(await page.locator('[data-anchor="kyrie"] .order-title').textContent(),'자비송');
  assert.equal(await page.locator('[data-anchor="gloria"] .order-title').textContent(),'대영광송');
  assert.equal(await heading.evaluate(row => row.nextElementSibling.dataset.rite),'christmas_crib');
  assert.equal(await crib.evaluate(row => row.nextElementSibling.dataset.anchor),'ordinary-section:1');
  assert(await crib.evaluate(row => row.getBoundingClientRect().left > row.previousElementSibling.getBoundingClientRect().left));
  assert(await intro.evaluate(row => row.getBoundingClientRect().left < row.nextElementSibling.getBoundingClientRect().left));
  for (const anchor of [intro,entrance]) {
    assert.equal(await anchor.locator('button').count(),0);
    assert.equal(await anchor.getAttribute('draggable'),null);
  }
  const drop = async (source,target,after) => {
    const payload = await page.evaluateHandle(() => new DataTransfer());
    await source.dispatchEvent('dragstart',{dataTransfer:payload});
    await target.dispatchEvent('drop',{
      dataTransfer:payload,
      clientY:await target.evaluate((node,after) => {
        const rect = node.getBoundingClientRect();
        return after ? rect.bottom - 5 : rect.top + 5;
      },after)
    });
    await payload.dispose();
  };
  await heading.dragTo(entrance,{sourcePosition:{x:8,y:8},targetPosition:{x:12,y:25}});
  assert.equal(await heading.getAttribute('data-anchor-position'),'entrance');
  assert.equal(await crib.getAttribute('data-anchor-position'),'entrance');
  await crib.getByRole('button',{name:/위로$/}).click();
  assert.equal(await crib.evaluate(row => row.nextElementSibling.dataset.titleKey),'section:christmas_crib');
  await crib.getByRole('button',{name:/아래로$/}).click();
  assert.equal(await heading.evaluate(row => row.nextElementSibling.dataset.rite),'christmas_crib');
  const offertory = page.locator('[data-anchor="offertory"]');
  await drop(heading,offertory,true);
  assert.equal(await heading.getAttribute('data-anchor-position'),'offertory');
  assert.equal(await crib.getAttribute('data-anchor-position'),'offertory');
  await drop(crib,offertory,false);
  assert.equal(await crib.getAttribute('data-anchor-position'),'ordinary-section:3');
  await drop(crib,heading,true);
  assert.equal(await crib.getAttribute('data-anchor-position'),'offertory');
  assert.equal(await heading.evaluate(row => row.nextElementSibling.dataset.rite),'christmas_crib');

  await title('section:christmas_crib','구유 예식 대제목','Edited crib section');
  await title('rite:christmas_crib','구유 예식 세부 제목','Edited crib title');
  const addCategory = async (kind,left,right,fromOrder = false) => {
    if (fromOrder) {
      const major = kind === 'section';
      const label = major ? '대제목 추가' : '소제목 추가';
      await page.locator('.order-toolbar').getByRole('button',{name:label,exact:true}).click();
      assert.equal(await page.locator('#title-dialog-heading').textContent(),label);
      assert.equal(await page.locator('#category-kind').inputValue(),kind);
      assert(await page.locator('#category-type').isHidden());
    } else {
      await page.click('#add-part');
      await page.selectOption('#category-kind',kind);
    }
    await page.locator('#title-left').fill(left);
    await page.locator('#title-right').fill(right);
    await page.click('#title-apply');
    await page.waitForFunction(() => !document.querySelector('#title-dialog').open);
    return (await page.locator('#part').inputValue()).split(':')[1];
  };
  const addedSection = await addCategory('section','새 예식 대분류','New rite heading',true);
  assert.match(addedSection,/^editor_/u);
  assert(await page.locator('#variant').isDisabled());
  assert(await page.locator('#add-text').isDisabled());
  const addedRite = await addCategory('rite','새 예식 소분류','New rite subsection',true);
  const newHeading = page.locator('[data-title-key="section:' + addedSection + '"]');
  const newRite = page.locator('[data-rite="' + addedRite + '"]');
  assert.equal(await newHeading.evaluate(row => row.nextElementSibling.dataset.rite),addedRite);
  assert(await newRite.evaluate(row => row.getBoundingClientRect().left > row.previousElementSibling.getBoundingClientRect().left));
  await page.click('#add-text');
  await left.locator('textarea').fill('추가한 특수 기도문입니다.');
  await page.click('#add-text-right');
  await right.locator('textarea').fill('New special prayer from the editor.');
  await title('rite:' + addedRite,'수정한 새 소분류','Renamed rite subsection');
  await newHeading.getByRole('button',{name:/아래로$/}).click();
  assert.equal(await newHeading.getAttribute('data-anchor-position'),'prayer_offerings');
  assert.equal(await newRite.getAttribute('data-anchor-position'),'prayer_offerings');
  assert.equal(await heading.getByRole('button',{name:/분류 삭제/}).count(),0);
  const removeCategory = async (key, choice, cancel = false) => {
    const row = page.locator('[data-title-key="' + key + '"]');
    await row.getByRole('button',{name:/분류 삭제/}).click();
    const dialog = page.locator('#delete-category-dialog');
    assert(await dialog.isVisible());
    if (choice) await dialog.locator('input[value="' + choice + '"]').check();
    else assert(await dialog.locator('#delete-category-options').isHidden());
    await (cancel ? dialog.getByRole('button',{name:'취소'}) : dialog.getByRole('button',{name:'삭제',exact:true})).click();
    assert.equal(await row.count(),cancel ? 1 : 0);
  };
  const keepHeading = await addCategory('section','분류만 지울 예식','Heading to remove only');
  const keepChild = await addCategory('rite','남길 기도','Prayer to retain');
  await page.click('#add-text');
  await left.locator('textarea').fill('분류를 지운 뒤 남는 본문입니다.');
  await removeCategory('section:' + keepHeading,'keep',true);
  await removeCategory('section:' + keepHeading,'keep');
  assert.equal(await page.locator('[data-rite="' + keepChild + '"]').count(),1);
  assert.equal(await left.locator('textarea').inputValue(),'분류를 지운 뒤 남는 본문입니다.');
  await removeCategory('rite:' + keepChild);
  const cascadeHeading = await addCategory('section','하위 항목과 함께 지울 예식','Heading to remove with children');
  const cascadeChild = await addCategory('rite','함께 삭제할 기도','Prayer to remove with heading');
  await page.click('#add-text-right');
  await right.locator('textarea').fill('Removed with the heading.');
  await page.setViewportSize({width:320,height:844});
  await removeCategory('section:' + cascadeHeading,'remove');
  assert.equal(await page.locator('[data-rite="' + cascadeChild + '"]').count(),0);
  await page.setViewportSize({width:1280,height:1900});
  const removedIds = [keepHeading,keepChild,cascadeHeading,cascadeChild];
  await save('#save','KR');
  await save('#save-right','US');
  const saved = backend.entries('KR').find(item => item.id === 'christmas_vigil').entry;
  assert.deepEqual(saved.riteData.KR.christmas_crib.lines,[{rubric:changed},{sp:'',text:'첫 문장입니다.'}]);
  assert.deepEqual(saved.insertRites.map(node => [node.section || node.rite,node.after]),[
    ['christmas_crib','offertory'],['christmas_crib','offertory'],
    [addedSection,'prayer_offerings'],[addedRite,'prayer_offerings']
  ]);
  assert.equal(saved.ordinaryOrder,undefined);
  const translated = backend.entries('US').find(item => item.id === 'christmas_vigil').entry;
  for (const entry of [saved,translated]) {
    assert(entry.insertRites.every(node => !removedIds.includes(node.section || node.rite)));
    assert(Object.keys(entry.titles).every(key => !removedIds.includes(key.split(':')[1])));
    for (const parts of Object.values(entry.riteData)) assert(Object.keys(parts).every(key => !removedIds.includes(key)));
  }
  const englishCrib = translated.riteData.EN.christmas_crib;
  assert.deepEqual(englishCrib.lines[0],{sp:'C.',text:'Edited English crib prayer.'});
  assert.deepEqual(englishCrib.lines.at(-1),{rubric:'Edited English stage direction.'});
  assert(englishCrib.lines.some(row => row.text?.startsWith('God of every nation and people')));
  const spanishCrib = backend.entries('ES').find(item => item.id === 'christmas_vigil').entry.riteData.ES.christmas_crib;
  assert(spanishCrib.lines.some(row => row.text?.startsWith('Señor Dios, Padre nuestro')));
  assert(spanishCrib.lines.some(row => row.text?.startsWith('Oh Dios, Padre nuestro')));
  assert.equal(translated.titles['section:christmas_crib'].EN,'Edited crib section');
  assert.equal(translated.titles['rite:' + addedRite].EN,'Renamed rite subsection');

  for (const width of [390,320]) {
    await page.setViewportSize({width,height:844});
    await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth,null,{timeout:5000});
    assert(await oneLine());
    assert(await page.evaluate(() => document.querySelector('.editor-sidebar').getBoundingClientRect().top
      >= document.querySelector('.editor-passage').getBoundingClientRect().bottom));
    await page.locator('[data-rite="christmas_crib"]').getByRole('button',{name:/위로$/}).click();
    await page.waitForFunction(() => {
      const row = document.querySelector('[data-rite="christmas_crib"]');
      return row.nextElementSibling.dataset.titleKey === 'section:christmas_crib';
    });
    await page.locator('[data-rite="christmas_crib"]').getByRole('button',{name:/아래로$/}).click();
  }
  const toast = page.locator('#upload-toast');
  const message = toast.getByRole('status');
  const upload = page.locator('#upload');
  await page.evaluate(() => {
    window.ordoFirebaseUploader = {upload: async ({endpoint,setStatus}) => {
      if (endpoint !== '/api/special/firebase-export') throw new Error('Invalid special export endpoint.');
      await new Promise(resolve => { window.releaseUploadPreparation = resolve; });
      setStatus('Firebase 업로드 중… 1 / 2');
      await new Promise(resolve => { window.releaseUploadProgress = resolve; });
      setStatus('Firebase 업로드 완료 · 2건','ok');
      return {cancelled:false};
    }};
  });
  await upload.click();
  assert.match(await message.textContent(),/준비하는 중/);
  assert(await upload.isDisabled());
  assert(await toast.evaluate(node => {
    const rect = node.getBoundingClientRect();
    return rect.top > innerHeight / 2 && rect.bottom <= innerHeight && rect.left >= 0 && rect.right <= innerWidth;
  }));
  await page.evaluate(() => window.releaseUploadPreparation());
  assert.match(await message.textContent(),/1 \/ 2/);
  await page.evaluate(() => window.releaseUploadProgress());
  assert.equal(await toast.getAttribute('data-kind'),'ok');
  assert.match(await message.textContent(),/업로드 완료/);
  assert(await upload.isEnabled());
  await toast.getByRole('button',{name:'업로드 알림 닫기'}).click();
  assert(await toast.isHidden());
  await page.evaluate(() => {
    window.ordoFirebaseUploader = {upload: async () => { throw new Error('Firebase 연결 오류'); }};
  });
  await upload.click();
  assert.equal(await toast.getAttribute('data-kind'),'error');
  assert.equal(await message.textContent(),'Firebase 연결 오류');
  assert(await upload.isEnabled());
  await page.evaluate(() => {
    window.ordoFirebaseUploader = {upload: async () => ({cancelled:true})};
  });
  await upload.click();
  assert(await toast.isHidden());

  await page.selectOption('#entry','ash_wednesday');
  const parts = await page.locator('#part option').evaluateAll(options => options.map(option => option.value));
  assert.deepEqual(parts,['riteData:blessing_and_distribution_of_ashes']);
  for (const language of ['KR','EN','LA','IT','VN']) {
    const ash = backend.entries('KR').find(item => item.id === 'ash_wednesday').entry.riteData[language].blessing_and_distribution_of_ashes;
    const parts = backend.entries('KR').find(item => item.id === 'presentation_of_the_lord').entry.riteData[language];
    assert(ash.source.pdfPages.length && ash.lines[3].text && ash.lines[6].text);
    assert(parts.blessing_of_candles.source.pdfPages.length);
    for (const variant of Object.values(parts.blessing_of_candles.variants)) {
      assert.equal(variant.lines.length,1);
      assert(variant.lines[0].rubric);
    }
    const prayers = parts.candle_blessing_prayer.variants;
    assert.deepEqual(Object.keys(prayers),language === 'VN' ? ['first'] : ['first','second']);
    for (const variant of Object.values(prayers)) assert(variant.lines.some(line => line.text?.length > 80));
  }
  await page.selectOption('#entry','presentation_of_the_lord');
  assert.equal(await page.locator('#part option[value="section:candle_rites"]').textContent(), '초 축복과 행렬');
  assert.equal((await page.locator('#part option[value="riteData:blessing_of_candles"]').textContent()).trim(), '예식 시작');
  assert.equal((await page.locator('#part option[value="riteData:candle_processional_chant"]').textContent()).trim(), '행렬');
  assert.equal(await page.locator('#part option[value="riteData:candle_procession_invitation"]').count(), 0);
  for (const [part, variants] of [
    ['blessing_of_candles',[':procession',':solemn_entrance']],
    ['candle_blessing_prayer',[':',':first',':second']],
    ['candle_processional_chant',[':',':canticum',':sion']]
  ]) {
    await page.selectOption('#part','riteData:' + part);
    assert.deepEqual(await page.locator('#variant option').evaluateAll(rows=>rows.map(row=>row.value)),variants);
  }
  await page.selectOption('#entry','holy_thursday');
  const thursdayParts = await page.locator('#part option').evaluateAll(options => options.map(option => option.value));
  assert(thursdayParts.includes('prefaceText:') && thursdayParts.every(key => !key.startsWith('data:')));
  await page.selectOption('#entry','easter_vigil');
  const vigilParts = await page.locator('#part option').evaluateAll(options => options.map(option => option.value));
  assert(!vigilParts.includes('riteData:vigil_reading_1'));
  for (const id of ids) {
    await page.selectOption('#entry',id);
    const movable = page.locator('#order [draggable=true]');
    assert.equal(await page.locator('#order .move-controls').count(),await movable.count(),id);
    assert.equal(await page.locator('#order .anchor button, #order .anchor[draggable=true]').count(),0,id);
    assert(await page.locator('#add-part').isEnabled());
  }
  await page.selectOption('#entry','easter_vigil');
  assert.equal(await page.locator('[data-rite="vigil_reading_1"] button').count(),0);
  await page.selectOption('#entry','holy_thursday');
  const previousOrder = backend.entries('KR').find(item => item.id === 'holy_thursday').entry.order;
  const addedExplicit = await addCategory('rite','성목요일에 추가한 예식','Additional Holy Thursday rite');
  await save('#save','KR');
  const newOrder = backend.entries('KR').find(item => item.id === 'holy_thursday').entry.order;
  assert(newOrder.some(node => node.rite === addedExplicit));
  assert.deepEqual(newOrder.filter(node => node.rite !== addedExplicit),previousOrder);
  await removeCategory('rite:' + addedExplicit);
  await save('#save','KR');
  assert.deepEqual(backend.entries('KR').find(item => item.id === 'holy_thursday').entry.order,previousOrder);
  await page.selectOption('#entry','ash_wednesday');
  await page.selectOption('#compare-country','TW');
  await page.waitForFunction(() => !document.getElementById('editor').hidden);
  await page.getByRole('button',{name:'Google →',exact:true}).first().click();
  await page.waitForFunction(() => document.querySelector('#translator-output').value === 'google-ZH');
  assert.equal(translations.at(-1).targetLanguage,'ZH');
  await page.screenshot({path:path.join(fixture,'editor-mobile.png'), fullPage:true});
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
    const credits = [
      ['ZH','TW','IT','IT'], ['PT','PT','PT','BR'], ['ES','ES','ES','MX'], ['DE','DE','ES','AR']
    ].map(([original,country,translation,target]) => {
      Object.assign(state,{activeTab:'mass',currentLoc:original,selectedLocationCode:country,targetLang:translation,targetLocationCode:target});
      updateFooterCopyright();
      return document.getElementById('main-footer').textContent;
    });
    Object.assign(state,{currentLoc:'KR',selectedLocationCode:'KR',targetLang:'EN',targetLocationCode:'US'});
    const christmas = await select(12,24,'christmas_vigil');
    christmas.riteText = document.querySelector('[data-part-id="christmas_crib"]')?.textContent;
    christmas.sectionTitles = [...document.querySelectorAll('#missal-root .section-bar')].map(node => node.textContent);
    christmas.prayerTitle = document.querySelector('[data-part-id="prayer_after"] .pc-header-row')?.textContent;
    const customRite = window.uploadedCountrySpecialLiturgies.KR.vigils.find(item => item.id === 'christmas_vigil')
      .insertRites.find(node => node.rite?.startsWith('editor_')).rite;
    christmas.customRite = customRite;
    christmas.customText = document.querySelector('[data-part-id="' + customRite + '"]')?.textContent;
    const christmasNight = await select(12,25,'christmas_night');
    christmasNight.riteText = document.querySelector('[data-part-id="christmas_crib"]')?.textContent;
    const christmasDawn = await select(12,25,'christmas_dawn');
    // Firestore maps do not preserve the choice order from the source file.
    const openingData = globalThis.countrySpecialLiturgies.universal.celebrations
      .find(row => row.id === 'presentation_of_the_lord').insertRites.find(node => node.rite === 'blessing_of_candles');
    openingData.choices = Object.fromEntries(Object.entries(openingData.choices).reverse());
    const presentation = await select(2,2);
    const gathering = 'blessing_of_candles';
    const blessing = 'candle_blessing_prayer';
    const chant = 'candle_processional_chant';
    const presentationParts = [gathering,'candle_address',blessing,chant];
    const candlePart = id => document.querySelector('[data-part-id="' + id + '"]');
    const selectCandleOption = (id, value) => {
      const control = candlePart(id).querySelector('.inline-option-control-row select');
      control.value = value;
      control.dispatchEvent(new Event('change',{bubbles:true}));
    };
    const candleSnapshot = () => Object.fromEntries(presentationParts.map(id => {
      const part = candlePart(id).cloneNode(true);
      part.querySelectorAll('select').forEach(select => select.remove());
      return [id,part.textContent];
    }));
    const major = [...document.querySelectorAll('#missal-root .section-bar-primary')].filter(node => node.textContent === '초 축복과 행렬');
    presentation.majorCount = major.length;
    presentation.majorPrecedesOpening = major[0]?.parentElement.nextElementSibling === candlePart(gathering);
    presentation.formLabels = [...candlePart(gathering).querySelector('.inline-option-control-row select').options].map(option => option.textContent);
    presentation.headerHasMenu = presentationParts.some(id => candlePart(id).querySelector('.pc-header-row select'));
    presentation.candleHeadings = presentationParts.map(id => candlePart(id).querySelector('.pc-header-row').textContent);
    const optionAfterText = (id, text) => {
      const control = candlePart(id).querySelector('.eucharist-inline-options');
      return !!control && [...candlePart(id).children].slice(0,[...candlePart(id).children].indexOf(control)).some(row => row.textContent.includes(text));
    };
    presentation.blessingMenuAfterRubric = optionAfterText(blessing,'초를 축복한다');
    presentation.chantMenuAfterRubric = optionAfterText(chant,'모두 촛불을 들고 행렬한다');
    presentation.first = candleSnapshot();
    selectCandleOption(blessing,'second');
    presentation.secondBlessing = candleSnapshot();
    selectCandleOption(chant,'sion');
    presentation.secondChant = candleSnapshot();
    selectCandleOption(gathering,'solemn_entrance');
    presentation.solemnEntrance = candleSnapshot();
    const gospel = {
      cit_kr:'루카 2,22-40', cit_en:'Luke 2:22-40 or 2:22-32',
      optionCits_kr:[{cit_kr:'루카 2,22-40'},{cit_kr:'루카 2,22-32'}],
      optionCits_en:[{cit_en:'Luke 2:22-40 or 2:22-32'},{cit_en:''}],
      kr_lines:[parsedLine('','시메온은 아기를 두 팔에 받아 안고 하느님을 찬미하였다. 이어 시메온과 한나 이야기가 계속되었다.','body'),parsedLine('','또는:'),parsedLine('','시메온은 아기를 두 팔에 받아 안고 하느님을 찬미하였다.','body')],
      en_lines:[parsedLine('','Simeon took the child in his arms and blessed God. Afterwards Simeon and Anna spoke to the family about the child.','body'),parsedLine('','Or:'),parsedLine('','Simeon took the child in his arms and blessed God.','body')]
    };
    const readings = {gospel};
    applyCachedVariantAlignments(readings, new Date(2026,1,2,12));
    applyDailyReadingsToMassData(readings);
    render();
    const gospelPart = candlePart('gospel');
    presentation.gospelOptions = [...gospelPart.querySelector('select').options].map(option => option.textContent);
    presentation.gospelCitations = Object.values(massData.find(item => getBaseId(item.id) === 'gospel').variants)
      .map(variant => [variant.cit.cit_kr, variant.cit.cit_en]);
    const selectGospel = value => {
      const control = candlePart('gospel').querySelector('select');
      control.value = value;
      control.dispatchEvent(new Event('change',{bubbles:true}));
      return candlePart('gospel').textContent;
    };
    presentation.gospelLong = selectGospel('A');
    presentation.gospelShort = selectGospel('B');
    const ash = await select(2,18);
    ash.blessing = document.querySelector('[data-part-id="blessing_and_distribution_of_ashes"]').textContent;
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
    return {credits,christmas,christmasNight,christmasDawn,presentation,ash,palm,thursday,friday,easter,pentecost,corpus,germanCorpus,autumn,novemberEntries,responses};
  });
  const before = (mass, left, right) => {
    assert(mass.parts.includes(left) && mass.parts.includes(right) && mass.parts.indexOf(left) < mass.parts.indexOf(right), [left, right, ...mass.parts].join(' '));
  };
  assert.deepEqual([result.christmas,result.christmasNight,result.christmasDawn,result.presentation,result.ash,result.palm,result.thursday,result.friday,result.easter,result.pentecost,result.corpus].map(item => item.record), ids);
  assert(result.christmasNight.riteText.includes('편집한 성탄 밤 미사 구유경배 지시문'));
  assert(!result.christmasDawn.parts.includes('christmas_crib'));
  before(result.christmas,'offertory','christmas_crib');
  assert(result.christmas.riteText.includes(changed));
  assert(result.christmas.riteText.includes('Edited English crib prayer.'));
  assert(result.christmas.riteText.includes('Edited English stage direction.'));
  assert(result.christmas.riteText.includes('구유 예식 세부 제목') && result.christmas.riteText.includes('Edited crib title'));
  assert(result.christmas.sectionTitles.some(title => title.includes('구유 예식 대제목') && title.includes('Edited crib section')));
  assert(result.christmas.sectionTitles.some(title => title.includes('새 예식 대분류') && title.includes('New rite heading')));
  assert(result.christmas.customText.includes('수정한 새 소분류') && result.christmas.customText.includes('Renamed rite subsection'));
  assert(result.christmas.customText.includes('추가한 특수 기도문입니다.') && result.christmas.customText.includes('New special prayer from the editor.'));
  before(result.christmas,'prayer_offerings',result.christmas.customRite);
  assert(result.christmas.sectionTitles.some(title => title.includes('시작 예식')));
  assert(result.christmas.prayerTitle.includes('영성체 후 기도'));
  const {first,secondBlessing,secondChant,solemnEntrance} = result.presentation;
  assert(first.blessing_of_candles.includes('불을 켜지 않은 초'));
  assert(solemnEntrance.blessing_of_candles.includes('행렬할 수 없는 곳'));
  assert(!solemnEntrance.blessing_of_candles.includes('불을 켜지 않은 초'));
  assert(first.candle_blessing_prayer.includes('모든 빛의 샘이시며') && first.candle_blessing_prayer.includes('O God, source and origin of all light'));
  assert(!first.candle_blessing_prayer.includes('참빛이신 하느님'));
  assert(secondBlessing.candle_blessing_prayer.includes('참빛이신 하느님') && secondBlessing.candle_blessing_prayer.includes('O God, true light'));
  assert(!secondBlessing.candle_blessing_prayer.includes('모든 빛의 샘이시며'));
  assert(first.candle_processional_chant.includes('제 눈으로 당신 구원을 보았나이다'));
  assert(!first.candle_processional_chant.includes('시온아'));
  assert(secondChant.candle_processional_chant.includes('시온아, 너의 신방을') && secondChant.candle_processional_chant.includes('Sion, adorn'));
  assert(!secondChant.candle_processional_chant.includes('제 눈으로 당신 구원을 보았나이다'));
  assert.equal(first.candle_processional_chant,secondBlessing.candle_processional_chant);
  assert.equal(secondBlessing.candle_blessing_prayer,secondChant.candle_blessing_prayer);
  for (const part of Object.keys(first).filter(id => id !== 'blessing_of_candles')) {
    assert.equal(secondChant[part],solemnEntrance[part],part);
  }
  assert.equal(result.presentation.majorCount,1);
  assert(result.presentation.majorPrecedesOpening);
  assert.deepEqual(result.presentation.formLabels,['제1양식: 행렬','제2양식: 성대한 입당']);
  assert(!result.presentation.headerHasMenu);
  for (const [index, title] of ['예식 시작','촛불 점화와 권고','초 축복 기도','행렬'].entries()) {
    assert(result.presentation.candleHeadings[index].includes(title));
  }
  assert(!result.presentation.candleHeadings.some(heading => /[567]\.\s|행렬 시작|행렬 노래/u.test(heading)));
  assert(result.presentation.blessingMenuAfterRubric);
  assert(result.presentation.chantMenuAfterRubric);
  assert(!result.presentation.parts.includes('candle_procession_invitation'));
  assert.deepEqual(result.presentation.gospelCitations,[['루카 2,22-40','Luke 2:22-40'],['루카 2,22-32','Luke 2:22-32']]);
  assert.deepEqual(result.presentation.gospelOptions,['고유 복음 (긴 복음)','고유 복음 (짧은 복음)']);
  assert(result.presentation.gospelLong.includes('시메온과 한나') && result.presentation.gospelLong.includes('Simeon and Anna'),result.presentation.gospelLong);
  assert(result.presentation.gospelShort.includes('시메온은 아기를 두 팔에') && result.presentation.gospelShort.includes('Simeon took the child'));
  assert(!result.presentation.gospelShort.includes('시메온과 한나'));
  assert(first.candle_processional_chant.includes('평화의 행렬을 합시다'));
  assert(secondChant.candle_processional_chant.includes('평화의 행렬을 합시다'));
  before(result.presentation,'blessing_of_candles','candle_blessing_prayer');
  before(result.presentation,'candle_blessing_prayer','candle_processional_chant');
  before(result.presentation,'candle_processional_chant','entrance');
  assert(result.ash.blessing.includes('비천한 사람을 굽어보시고') && result.ash.blessing.includes('죄인들의 죽음을 바라지 않으시고'));
  before(result.presentation,'blessing_of_candles','entrance');
  assert(result.presentation.parts.includes('gloria') && !result.presentation.parts.includes('penitential'));
  before(result.ash,'homily','blessing_and_distribution_of_ashes');
  before(result.ash,'blessing_and_distribution_of_ashes','universal');
  assert(!result.ash.parts.some(id => ['gloria','creed','penitential'].includes(id)));
  assert(!result.friday.parts.includes('eucharist') && result.friday.parts.includes('lords_prayer'));
  assert(result.easter.parts.includes('vigil_reading_7'));
  before(result.pentecost,'Sequence','gospel_accl');
  for (const [index,left,right] of [
    [0,'天主教會台灣地區主教團','Fondazione di Religione'],
    [1,'Secretariado Nacional de Liturgia','Edições CNBB'],
    [2,'Conferencia Episcopal Española','Conferencia del Episcopado Mexicano'],
    [3,'Ständige Kommission','Cono Sur']
  ]) assert(result.credits[index].includes(left) && result.credits[index].includes(right),result.credits[index]);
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
    console.log('Verified special-Mass dates, editor drag and touch controls, Firebase export-to-app fidelity, and Lenten verse alignment at desktop and mobile widths.');
  } finally {
    await browser?.close();
    server.closeAllConnections();
    app.closeAllConnections();
    await Promise.all([server,app].map(item => new Promise(resolve => item.close(resolve))));
  }
})().catch(error => { console.error(error); process.exitCode=1; });
