'use strict';
const assert=require('assert/strict'),{createRuntime}=require('../functions/daily-runtime'),fixture=require('./fixtures/psalm-refrains-20261117.json');
for(const sample of fixture){const r=createRuntime({country:'US',date:sample.date,source:'official'});try{r.window.__source=sample.html;const part=r.run("ordoDailyContent.normalizeParsed(strictParseDailyMass('EN',__source,getActiveLiturgicalSourceDate(),'US')).data.psalm");assert(!part.options,sample.date+' refrain-only differences became different psalms');assert.equal(part.lines.filter(line=>line.sp==='R.').length,2);assert.equal(part.lines.filter(line=>line.rubric==='or:'||line.rubric==='Or:').length,1);const verses=part.lines.filter(line=>line.sp==='Versicle');assert.equal(verses.length,sample.stanzas,sample.date+' stanza boundaries collapsed');assert(verses.every(line=>line.text.length>35));assert(!part.lines.some(line=>/^(?:or|Or):?$/u.test(line.text)));if(sample.date==='2026-11-17'){assert(verses.at(-1).text.includes('want for no good thing'));assert(part.lines.some(line=>line.text==='Taste and see the goodness of the Lord.'));}}finally{r.close();}}
const stAndrew = createRuntime({country:'US',date:'2026-11-30',source:'official'});
try {
    const sharedBlock = '<div class="b-verse">' + [
        ['Reading I','Romans 10:9-18','A reading with a complete body.'],
        ['Responsorial Psalm','Psalm 19:8, 9',
            'R. (10) The judgments of the Lord are true.<br>or:<br>R. (John 6:63) Your words, Lord, are Spirit and life.<br>' +
            'The first stanza is shared.<br>R. The judgments of the Lord are true.<br>or:<br>R. Your words, Lord, are Spirit and life.<br>' +
            'The second stanza is shared.<br>R. The judgments of the Lord are true.<br>or: R. Your words, Lord, are Spirit and life.'],
        ['Alleluia','Matthew 4:19','R. Alleluia.<br>Come after me, says the Lord.<br>R. Alleluia.'],
        ['Gospel','Matthew 4:18-22','A complete Gospel proclamation.']
    ].map(([section,citation,body]) => '<header class="content-header"><h3 class="name">' + section +
        '</h3><p class="address">' + citation + '</p></header><p>' + body + '</p>').join('') + '</div>';
    stAndrew.window.__source = sharedBlock;
    const parsed = stAndrew.run("JSON.parse(JSON.stringify(ordoDailyContent.normalizeParsed(strictParseDailyMass('EN',__source,getActiveLiturgicalSourceDate(),'US'))))");
    assert.ok(parsed.data.reading1?.text && parsed.data.gospel_accl?.text && parsed.data.gospel?.text);
    const psalm = parsed.data.psalm;
    assert.equal(psalm.options, undefined);
    assert.equal(psalm.cit_en, 'Psalm 19:8, 9 (10; John 6:63)');
    assert.deepEqual(Array.from(psalm.lines.filter(line => line.sp === 'R.'), line => line.text),
        ['The judgments of the Lord are true.', 'Your words, Lord, are Spirit and life.']);
    assert.deepEqual(Array.from(psalm.lines.filter(line => line.sp === 'Versicle'), line => line.verseRefs.join()), ['8', '9']);
    assert.equal(psalm.lines.filter(line => line.rubric === 'or:').length, 1);
    assert.ok(!psalm.text.includes('John 6:63'));
    assert.equal(stAndrew.run("englishPsalmResponseParts('(In prayer) we wait for the Lord.').text"), '(In prayer) we wait for the Lord.');
    stAndrew.window.__twoPsalmPassages = [
        'Psalm 128:1-2, 3, 4-5.',
        'R. (cf. 1) Praise the Lord.',
        'The first Psalm has its own stanza.',
        'R. Praise the Lord.',
        'or',
        'Psalm 105:1-2, 3-4, 5-6, 8-9',
        'R. (7a , 8a) Remember his covenant.',
        'The second Psalm has a different stanza.',
        'R. Remember his covenant.'
    ];
    const distinct = stAndrew.run("ordoDailyContent.options(strictFormatSection('EN','psalm',{lines:__twoPsalmPassages}))");
    assert.deepEqual(Array.from(distinct,row=>row.cit_en),[
        'Psalm 128:1-2, 3, 4-5. (cf. 1)','Psalm 105:1-2, 3-4, 5-6, 8-9 (7a , 8a)'
    ]);
    assert.deepEqual(Array.from(distinct,row=>row.lines.filter(line=>line.sp==='Versicle').length),[1,1]);
    assert(!distinct[0].text.includes('different stanza'));
    assert(!distinct[1].text.includes('own stanza'));
} finally { stAndrew.close(); }
const hanoi = createRuntime({country:'VN',date:'2026-12-06',source:'hanoi'});
try {
    const wires = [
        'Tv 84, 9ab-10. 11-12. 13-14',
        'Ðáp: Lạy Chúa, xin nghe chúng con. Xướng: Đây là câu đầu tiên. - Đáp.',
        'Xướng: Đây là câu thứ hai.',
        'Xướng: Đây là câu thứ ba. – Đáp.'
    ];
    hanoi.window.__hanoiPsalmLines = wires;
    const actual = JSON.parse(hanoi.run("JSON.stringify(ordoDailyContent.normalizeSection(strictFormatSection('VN','psalm',{heading:'Đáp ca',lines:__hanoiPsalmLines})))"));
    assert.deepEqual(actual.lines.map(({sp,text})=>[sp,text]), [
        ['Đáp','Lạy Chúa, xin nghe chúng con.'],
        ['Xướng','Đây là câu đầu tiên. - Đáp.'],
        ['Xướng','Đây là câu thứ hai. - Đáp.'],
        ['Xướng','Đây là câu thứ ba. - Đáp.']
    ]);
    assert.deepEqual(actual.lines.slice(1).map(row=>row.verseRefs), [[9,10],[11,12],[13,14]]);
} finally { hanoi.close(); }
const korean=createRuntime({country:'KR',date:'2026-11-17',source:'official'});try{const part=korean.run("ordoDailyContent.normalizeSection(strictFormatSection('KR','psalm',{heading:'화답송',lines:['시편 34(33),2-3.4-5','◎ 첫째 응답입니다.','또는','◎ 둘째 응답입니다.','○ 첫 선창 본문을 보존합니다.','◎ 첫째 응답입니다.','또는','◎ 둘째 응답입니다.','○ 마지막 선창 본문도 보존합니다.','◎ 첫째 응답입니다.','또는','◎ 둘째 응답입니다.']}))");assert(!part.options);assert.equal(part.lines.filter(line=>line.sp==='◎').length,2);assert.equal(part.lines.filter(line=>line.sp==='○').length,2);assert.equal(part.lines.find(line=>line.rubric)?.rubric,'또는');}finally{korean.close();}
const japanese = createRuntime({country:'JP',date:'2026-11-25',source:'official'});
try {
    const result = japanese.run(`(() => {
        const korean = { __dailySourceIndexes:{kr:0}, cit:{cit_kr:'시편 97(96),1-3.7-9'}, lines:[
            {sp_kr:'◎',text_kr:'첫 응송입니다.'},
            {rubric_kr:'또는'},
            {sp_kr:'◎',text_kr:'다른 응송입니다.'},
            {sp_kr:'○',text_kr:'첫 계송입니다.<br>첫 계송의 끝입니다.'},
            {sp_kr:'○',text_kr:'둘째 계송입니다.'}
        ] };
        const japanese = { __dailySourceIndexes:{jp:0}, cit:{cit_jp:'詩編 97,1-3.7-9'} };
        const different = {...japanese, cit:{cit_jp:'詩編 121,1-2'}};
        return [
            hasDistinctPsalmSourceOption({A:korean,B:japanese}, korean, 'kr', 'jp'),
            hasDistinctPsalmSourceOption({A:korean,B:different}, korean, 'kr', 'jp'),
            hasDistinctPsalmSourceOption({A:korean,B:{...different,__dailySourceIndexes:{kr:1,jp:0}}}, korean, 'kr', 'jp'),
            hasDistinctPsalmSourceOption({A:different,B:korean}, different, 'jp', 'kr'),
            hasDistinctPsalmSourceOption({A:korean}, korean, 'kr', 'jp'),
            shouldSuppressAIFallbackForLine({text_kr:'첫 단락'}, 'psalm', 'jp'),
            shouldSuppressAIFallbackForLine({text_kr:'첫 단락'}, 'psalm', 'en'),
            appendWholePsalmTranslation(document.createElement('section'), korean, 'KR', 'JP', true),
            !appendWholePsalmTranslation(document.createElement('section'), { ...korean, lines:[
                {...korean.lines[0],sp_jp:'会',text_jp:'同じ詩編の答唱。'}, ...korean.lines.slice(1)
            ] }, 'KR', 'JP', false),
            ...[false,true].map(stacked => {
                const section = document.createElement('section');
                appendWholePsalmTranslation(section, korean, 'JP', 'KR', stacked);
                const buttons = section.querySelectorAll('.line-jp .btn-ai-trans');
                const prompt = buttons[0]?.getAttribute('onclick') || '';
                return buttons.length === 1 &&
                    prompt.includes('첫 응송입니다.') && prompt.includes('또는') && prompt.includes('다른 응송입니다.') &&
                    prompt.includes('첫 계송의 끝입니다.') && prompt.includes('둘째 계송입니다.') &&
                    !prompt.includes('97(96)') && section.querySelectorAll('.line-kr .text-content').length === 4;
            })
        ];
    })()`);
    assert.deepEqual(Array.from(result), [false,true,true,true,false,true,true,true,true,true,true]);
} finally { japanese.close(); }
console.log(JSON.stringify({realSourcePsalms:fixture.length,stanzasPerPsalm:5,responses:2,singleChoice:true,alternativeAsRubric:true,koreanAlternativePreserved:true}));
