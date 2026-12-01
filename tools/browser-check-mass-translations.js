'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {chromium} = require('playwright');
const mass = require('./mass-data-editor');
const release = require('./app-release');

const root = path.resolve(__dirname, '..');
const registry = mass.runCountryMassSources(mass.readCountryMassSources()).registry;
const countries = Object.fromEntries(['KR','US','TW','VA'].map(code => [code, registry[code]]));
const remote = process.argv.find(arg => arg.startsWith('--base='))?.slice(7);
const html = remote ? new URL(release.html, remote).href : '';

async function checkPage(browser, base, width) {
    const page = await browser.newPage({viewport:{width, height:900}});
    const errors = [];
    const psalmRequests = [];
    let releaseCaptions;
    let markCaptionsRequested;
    const captionsRequested = new Promise(resolve => { markCaptionsRequested = resolve; });
    const captionsGate = new Promise(resolve => { releaseCaptions = resolve; });
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(data => {
        window.ordoPrayerEditorPreview = true;
        window.uploadedCountryMassData = window.countryMassData = data;
    }, countries);
    await page.route('**/*', async route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.host === new URL(base).host) return route.continue();
        if (!url.pathname.endsWith('/geminiProxy')) return route.abort();
        const headers = {
            'Access-Control-Allow-Origin':'*',
            'Access-Control-Allow-Headers':'content-type',
            'Access-Control-Allow-Methods':'POST, OPTIONS'
        };
        if (request.method() === 'OPTIONS') return route.fulfill({status:204, headers});
        const prompt = request.postDataJSON().promptConfig?.contents?.[0]?.parts?.[0]?.text || '';
        let result;
        if (prompt.includes('Translate every Roman Missal preface')) {
            const items = JSON.parse(prompt.split('\n').at(-1));
            if (Object.values(items).some(item => item.text === 'Preface II of Holy Martyrs')) {
                markCaptionsRequested();
                await captionsGate;
            }
            const captions = {
                'Preface II of Holy Martyrs':'순교자 감사송 2',
                'The victory of the Martyrs':'순교자들의 승리',
                'The work of God in the Saints':'성인들 안에서 이루어진 하느님의 일'
            };
            result = JSON.stringify(Object.fromEntries(Object.entries(items).map(([id, item]) => [id, captions[item.text] || item.text])));
        } else if (prompt.includes('entire Catholic responsorial psalm')) {
            psalmRequests.push(JSON.parse(prompt.split('\n').at(-1)));
            result = JSON.stringify(['R. 주님께 감사하여라.', '두 번째 응답입니다.', 'V. 주님께서 돌보신다.\n주님의 자비는 영원하다. – R.']);
        } else {
            result = '시험 번역';
        }
        return route.fulfill({status:200, headers, json:{candidates:[{content:{parts:[{text:result}]}}]}});
    });

    try {
        await page.goto(html || new URL(release.html, base).href, {waitUntil:'domcontentloaded'});
        await page.waitForFunction(() => typeof render === 'function');
        const preliminary = await page.evaluate(() => {
            startupNoticeDecision = true;
            state.useGps = false;
            state.currentLoc = state.selectedLocationCode = 'KR';
            state.targetLang = 'EN';
            state.targetLocationCode = 'US';
            state.uiLang = 'KR';
            state.options = {eucharist:'2', eucharist_song:'ordinary_1'};
            state.autoEucharistSongKey = '';
            state.autoBlessingSignature = '';
            document.getElementById('consent-modal').style.display = 'none';
            document.body.classList.remove('consent-pending','startup-loading');
            const date = new Date(2026, 10, 16, 12);
            getActiveLiturgicalSourceDate = () => date;
            state.liturgyInfo = {...buildGeneratedLiturgyInfo(date), prefaceKey:'ordinary_1'};
            resetMassDataFrom(getStartupOrdinaryMassData());
            const eucharist = eucharisticPrayerEntry(massData);
            eucharist.songs = {
                ordinary_1: eucharist.songs.ordinary_1,
                lent_2: eucharist.songs.lent_2,
                martyrs_2: {
                    title:{en:'Preface II of Holy Martyrs'},
                    subtitle:{en:'The victory of the Martyrs'},
                    content:[{text_en:'For the victory of the Martyrs.'}]
                },
                saints_2: {
                    title:{kr:'성인 감사송 2',en:'Preface II of Saints'},
                    subtitle:{en:'The work of God in the Saints'},
                    content:[{text_en:'For your work in the Saints.'}]
                }
            };
            const blessing = massData.find(entry => getBaseId(entry.id) === 'blessing');
            blessing.variants = Object.fromEntries(Object.entries(blessing.variants).sort(([left], [right]) => left.localeCompare(right)));
            massData.splice(0, massData.length, {
                id:'2.2 psalm', type:'part', header:{kr:'화답송', en:'Responsorial Psalm'},
                lines:[
                    {sp_en:'R.',text_en:'Give thanks to the Lord.'},
                    {rubric_en:'Or:'},
                    {sp_en:'R.',text_en:'The second refrain.'},
                    {sp_en:'Versicle',text_en:'The Lord takes care.<br>His mercy endures forever. - R.'}
                ]
            }, eucharist, blessing);
            render();
            const option = document.querySelector('select[data-preface-lang="KR"] option[value="martyrs_2"]');
            const list = document.getElementById('set-target-lang');
            rebuildSettingsLocationSelect(list, 'KR');
            return {
                pendingLabel:option?.textContent,
                nativeLabel:document.querySelector('select[data-preface-lang="KR"] option[value="lent_2"]')?.textContent,
                taiwan:list.querySelector('option[value="TW"]')?.textContent,
                taiwanLanguage:localizedLanguageOptionLabel('ZH','KR'),
                version:document.getElementById('settings-version-label').textContent
            };
        });
        assert.match(preliminary.pendingLabel, /Preface II of Holy Martyrs/);
        assert.match(preliminary.nativeLabel, /사순 감사송 2 : 참회/);
        assert.match(preliminary.taiwan, /\(Release\)$/u);
        assert.match(preliminary.taiwanLanguage, /\(Release\)$/u);
        assert.equal(preliminary.version, release.version);

        await Promise.race([captionsRequested, page.waitForTimeout(5000).then(() => { throw Error('Caption translation did not start automatically'); })]);
        await page.evaluate(() => render());
        releaseCaptions();
        const untranslatedChoice = 'select[data-preface-lang="KR"] option[value="martyrs_2"]';
        await page.waitForFunction(selector => document.querySelector(selector)?.textContent ===
            '순교자 감사송 2 : 순교자들의 승리 (한국어 본문 없음)', untranslatedChoice);
        await page.waitForFunction(() => document.querySelector('select[data-preface-lang="KR"] option[value="saints_2"]')?.textContent ===
            '성인 감사송 2 : 성인들 안에서 이루어진 하느님의 일 (한국어 본문 없음)');
        assert.notEqual(await page.locator('select[data-preface-lang="KR"]').inputValue(), 'martyrs_2');

        const separators = await page.evaluate(() => Object.fromEntries(SUPPORTED_LANGS.map(lang => {
            const lower = lang.toLowerCase();
            const songs = {martyrs_2:{title:{[lower]:'주제 — 부제'},content:[{['text_'+lower]:'본문'}]}};
            return [lang, getEucharistSongLabels({songs},'martyrs_2',lang).full];
        })));
        assert.deepEqual(separators, {
            KR:'주제 : 부제',VN:'주제 - 부제',EN:'주제 - 부제',JP:'주제「부제」',LA:'주제 - 부제',
            ZH:'주제（부제）',IT:'주제 — 부제',PT:'주제 — 부제',ES:'주제 — 부제',DE:'주제: 부제'
        });

        const psalm = page.locator('[data-part-id="psalm"]');
        await psalm.locator('.line-kr .btn-ai-trans').click();
        await psalm.locator('.line-kr .ai-badge').waitFor();
        const translated = await psalm.locator('.line-kr .text-content').innerText();
        assert.match(translated, /◎ 주님께 감사하여라\.[\s\S]*또는[\s\S]*◎ 두 번째 응답입니다\./u);
        assert.match(translated, /○ 주님께서 돌보신다\.\s+주님의 자비는 영원하다\. ◎/u);
        assert.doesNotMatch(translated, /\b[RV]\./u);
        assert.match(await psalm.locator('.line-en').last().innerText(), / - R\./u);
        assert.deepEqual(psalmRequests, [[
            {kind:'response',text:'Give thanks to the Lord.'},
            {kind:'response',text:'The second refrain.'},
            {kind:'versicle',text:'The Lord takes care.\nHis mercy endures forever.'}
        ]]);

        const targetCues = await page.evaluate(async () => {
            const original = fetchGeminiViaFirebase;
            fetchGeminiViaFirebase = async () => ({candidates:[{content:{parts:[{text:JSON.stringify(['Versicle: Localized stanza. - R.'])}]}}]});
            try {
                const verse = JSON.stringify([{kind:'versicle',text:'A verse.'}]);
                return Object.fromEntries(await Promise.all(SUPPORTED_LANGS.map(async lang => [lang, await translatePsalmWithGemini(verse, lang)])));
            } finally {
                fetchGeminiViaFirebase = original;
            }
        });
        assert.deepEqual(targetCues, {
            KR:'○ Localized stanza. ◎',VN:'X. Localized stanza. - Đáp.',EN:'V. Localized stanza. - R.',
            JP:'先 Localized stanza. - 答唱。',LA:'℣ Localized stanza. - ℟',ZH:'領 Localized stanza. - 答。',
            IT:'V. Localized stanza. - R.',PT:'V. Localized stanza. - R.',ES:'V. Localized stanza. - R.',
            DE:'V. Localized stanza. - Kv'
        });
        const missingPsalmLanguages = await page.evaluate(() => SUPPORTED_LANGS.filter(lang => {
            const target = lang;
            const source = lang === 'KR' ? 'EN' : 'KR';
            const lower = source.toLowerCase();
            const host = document.createElement('section');
            const display = appendWholePsalmTranslation(host, {lines:[
                {['sp_'+lower]:psalmResponseSpeakers[source],['text_'+lower]:'Antiphon'},
                {['sp_'+lower]:psalmVersicleSpeakers[source],['text_'+lower]:'Stanza'}
            ]}, source, target, innerWidth < 700);
            return !display || !host.querySelector('.line-' + target.toLowerCase() + ' .btn-ai-trans');
        }));
        assert.deepEqual(missingPsalmLanguages, [], 'Languages without the structured Psalm translation control');

        const blessing = page.locator('[data-part-id="blessing"]');
        const category = blessing.locator('select[data-blessing-category]').first();
        const detail = blessing.locator('select[data-blessing-detail]').first();
        assert.deepEqual(await category.locator('option').allTextContents(), ['일반적인 강복','주교집전 양식','백성을 위한 기도','장엄강복']);
        assert.equal(await category.inputValue(), 'A');
        assert.equal(await detail.count(), 0);
        await category.selectOption('B');
        assert.equal(await detail.count(), 0);
        await category.selectOption('people_general_1');
        const general = await detail.locator('option[value^="people_general_"]').evaluateAll(options => options.map(option => option.value));
        assert.deepEqual(general, Array.from({length:28}, (_,i) => 'people_general_' + (i+1)));
        const displayedNumbers = (await detail.locator('option[value^="people_general_"]').allTextContents())
            .map(label => Number(label.match(/\d+/u)?.[0]));
        assert.deepEqual(displayedNumbers, Array.from({length:28}, (_,i) => i+1));
        await detail.selectOption('people_general_10');
        assert.equal(await category.inputValue(), 'people_general_10');
        assert.match(await blessing.innerText(), /풍성한 은총을 베푸시고/u);
        await category.selectOption({label:'장엄강복'});
        assert.ok((await detail.locator('option').evaluateAll(options => options.map(option=>option.value))).every(value => value.startsWith('solemn_')));
        await category.selectOption('A');
        assert.equal(await detail.count(), 0);

        const dates = [['2026-02-18','people_lent_0_3'],['2026-04-05','solemn_easter'],['2026-12-25','solemn_christmas'],['2026-11-16','A']];
        for (const [value, expected] of dates) {
            await page.evaluate(value => {
                const date = new Date(value + 'T12:00:00');
                getActiveLiturgicalSourceDate = () => date;
                state.liturgyInfo = {...buildGeneratedLiturgyInfo(date), prefaceKey:'ordinary_1'};
                render();
            }, value);
            assert.equal(await category.inputValue(), expected, value);
            if (expected !== 'A') assert.equal(await detail.inputValue(), expected, value);
            else assert.equal(await detail.count(), 0);
        }

        await page.evaluate(() => {
            state.currentLoc = state.selectedLocationCode = 'KR';
            state.targetLang = 'ZH';
            state.targetLocationCode = 'TW';
            state.layoutStacked = innerWidth < 700;
            state.options = {eucharist:'3', eucharist3_intercession:'ordinary'};
            resetMassDataFrom(getStartupOrdinaryMassData());
            render();
        });
        const originalChoice = page.getByRole('combobox', {name:'제3양식 전구',exact:true});
        const translatedChoice = page.getByRole('combobox', {name:'感恩經第三式轉求',exact:true});
        assert.equal(await originalChoice.inputValue(), 'ordinary');
        assert.equal(await translatedChoice.inputValue(), 'ordinary');
        assert.match((await originalChoice.locator('option').allTextContents()).join(' '), /일반 미사.*죽은 이를 위한 미사/u);
        assert.match((await translatedChoice.locator('option').allTextContents()).join(' '), /一般彌撒.*追思彌撒/u);
        const ep3 = page.locator('[data-part-id="eucharist"]');
        assert.match(await ep3.innerText(), /求祢垂憐我們的祖先、已亡的親友/u);
        assert.doesNotMatch(await ep3.innerText(), /那時祢將擦乾我們的眼淚/u);
        const taiwanFuneral = width < 700 ? 'funeral' : 'funeral_zh';
        await translatedChoice.selectOption(taiwanFuneral);
        assert.equal(await originalChoice.inputValue(), taiwanFuneral);
        assert.match(await ep3.innerText(), /追思彌撒可以念以下經文。/u);
        assert.match(await ep3.innerText(), /那時祢將擦乾我們的眼淚/u);
        assert.doesNotMatch(await ep3.innerText(), /求祢垂憐我們的祖先、已亡的親友/u);

        await page.evaluate(() => optChange('eucharist','1'));
        const canon = page.locator('[data-part-id="eucharist"] select[onchange*="roman_canon_season"]');
        assert.equal(await canon.count(), 2);
        assert.deepEqual(await canon.first().locator('option').allTextContents(),
            ['연중 시기','성탄','주님 공현','부활','주님 승천','성령 강림']);
        assert.deepEqual(await canon.last().locator('option').allTextContents(),
            ['常年期','聖誕','主顯節','復活','耶穌升天','聖神降臨']);
        await canon.first().selectOption('epiphany');
        assert.equal(await canon.last().inputValue(),'epiphany');
        await canon.last().selectOption('pentecost');
        assert.equal(await canon.first().inputValue(),'pentecost');
        await page.evaluate(() => {
            const christmas = new Date(2026,11,25,12);
            getActiveLiturgicalSourceDate = () => christmas;
            state.liturgyInfo = buildGeneratedLiturgyInfo(christmas);
            state.options.roman_canon_season = '';
            state.autoRomanCanonSeason = '';
            render();
        });
        assert.equal(await canon.first().inputValue(),'christmas');
        assert.equal(await canon.last().inputValue(),'christmas');

        await page.evaluate(() => {
            state.currentLoc = 'LA';
            state.selectedLocationCode = 'VA';
            state.targetLang = 'KR';
            state.targetLocationCode = 'KR';
            state.options = {eucharist:'2',eucharist_song:'lent_1'};
            resetMassDataFrom(getStartupOrdinaryMassData());
            render();
        });
        const latin = page.locator('select[data-preface-lang="LA"]');
        assert.equal(await latin.locator('option[value="lent_1"]').textContent(),
            'PRÆFATIO I DE QUADRAGESIMA - De spiritali significatione Quadragesimæ');
        assert.equal(await latin.locator('option[value="common_1"]').textContent(),
            'PRÆFATIO COMMUNIS I - De universali restauratione in Christo');
        assert.deepEqual(errors, []);
        console.log(JSON.stringify({width, version:preliminary.version, automaticCaptionTranslation:true, separators:10, prayers:general.length, seasonalDefaults:dates.length, taiwan:'Release'}));
    } finally {
        releaseCaptions();
        await page.close();
    }
}

(async () => {
    const server = http.createServer((request, response) => {
        const url = new URL(request.url,'http://localhost');
        const file = path.resolve(root,'.'+decodeURIComponent(url.pathname));
        if (!file.startsWith(root+path.sep)) return response.writeHead(403).end();
        fs.readFile(file,(error,body) => {
            if (error) return response.writeHead(404).end();
            return response.setHeader('Content-Type',file.endsWith('.js')?'application/javascript':'text/html;charset=utf-8').end(body);
        });
    });
    await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
    let browser;
    try {
        browser = await chromium.launch({headless:true, channel:process.env.ORDO_CHROME_CHANNEL || undefined});
        const base = remote || 'http://127.0.0.1:'+server.address().port+'/';
        for(const width of [1280,390]) await checkPage(browser, base, width);
    } finally {
        if (browser) await browser.close();
        server.closeAllConnections();
        await new Promise(resolve => server.close(resolve));
    }
})().catch(error => { console.error(error); process.exitCode=1; });
