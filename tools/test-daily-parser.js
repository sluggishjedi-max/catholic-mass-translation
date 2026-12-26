const assert=require('node:assert/strict');
const {createRuntime}=require('../functions/daily-runtime');
const vigil=createRuntime({country:'US',date:'2026-04-04',source:'official'});
try {
  const words=['creation','blessing','deliverance','covenant','promise','wisdom','renewal'];
  vigil.window.__vigilSource='Title: Holy Saturday At the Easter Vigil in the Holy Night of Easter\nMarkdown Content:\n'
    + ['I','II','III','IV','V','VI','VII'].map((num,index)=>
      ['### Reading '+num,'Genesis 1:1','A passage about '+words[index]+'.','### Responsorial Psalm',
        'Psalm 104:1','R. Praise the Lord.','The heavens tell of God.'].join('\n')).join('\n')
    + '\n### Epistle\nRomans 6:3-11\nReading from the letter.\n### Alleluia\nPsalm 118:1\nR. Alleluia.\n### Gospel\nMatthew 28:1-10\nThe Gospel ended.';
  const parsed=vigil.run(`ordoSpecialOrder.parseParts(
    specialLiturgyProfile('US').vigils.find(item=>item.id==='easter_vigil'),'EN',__vigilSource,getActiveLiturgicalSourceDate())`);
  for (let n=1;n<=7;n++) {
    const reading=parsed['vigil_reading_'+n]?.text || '';
    assert(reading.includes('A passage about '+words[n-1]+'.'), 'Missing USCCB vigil reading '+n);
    assert(!reading.includes('Praise the Lord'), 'Archived reading absorbed the following psalm');
    assert(parsed['vigil_psalm_'+n]?.text.includes('The heavens tell of God.'), 'Missing USCCB vigil psalm '+n);
  }
  assert(parsed.vigil_epistle?.text.includes('Reading from the letter.'));
  assert.equal(vigil.run("strictIdentifySection('At the Mass - Reading I','EN')?.key"),'reading1');
} finally {vigil.close();}
const thursday=createRuntime({country:'US',date:'2026-04-02',source:'official'});
try {
  thursday.window.__usccbIndex='Markdown Content:\n'
    +'[Chrism Mass](https://bible.usccb.org/bible/readings/040226-Chrism.cfm)\n'
    +'[Evening Mass of the Lord’s Supper](https://bible.usccb.org/bible/readings/040226-Supper.cfm)';
  assert.equal(thursday.run(`strictChooseMassLink('EN',__usccbIndex,'https://bible.usccb.org/bible/readings/040226.cfm',
    getActiveLiturgicalSourceDate(),{slot:'day'},'US')?.href`),'https://bible.usccb.org/bible/readings/040226-Supper.cfm');
} finally {thursday.close();}
const runtime=createRuntime({country:'DE',date:'2026-10-30',source:'official'});
try{
 runtime.window.__mexicanIntro={heading:'PRIMERA LECTURA',lines:['Por amor a Cristo.','De la carta del apóstol san Pablo a los filipenses: 3, 3-8','Hermanos: Original approved passage.']};
 const mexicanIntro=runtime.run("strictParseReadingSection('ES','reading1',__mexicanIntro)");
 assert.match(mexicanIntro.cit_es,/filipenses 3, 3-8/iu);assert(!mexicanIntro.lines.find(line=>line.role==='intro').text.includes('3-8'));assert(mexicanIntro.text.includes('Original approved passage.'));
 runtime.window.__mexicanGospel={heading:'EVANGELIO',lines:['Del santo Evangelio según san Lucas: 15, 1-10','En aquel tiempo, original Gospel.']};
 assert.match(runtime.run("strictParseReadingSection('ES','gospel',__mexicanGospel)").cit_es,/Lucas 15, 1-10/iu);
 runtime.window.__mexicanLetter={heading:'SEGUNDA LECTURA',lines:['De la primera carta del apóstol san Pablo a los tesalonicenses: 4, 13-18','Lo que les decimos, como palabra del Señor, es que todos estaremos con el Señor. Palabra de Dios. R. Te alabamos, Señor.']};
 const mexicanLetter=runtime.run("strictParseReadingSection('ES','reading2',__mexicanLetter)");
 assert.match(mexicanLetter.cit_es,/1 tesalonicenses 4, 13-18/iu);assert(mexicanLetter.text.includes('como palabra del Señor, es que todos estaremos con el Señor.'),'A biblical mention of the word of the Lord truncated the reading');assert(!mexicanLetter.text.includes('Te alabamos'));
 for(const [intro,citation]of [['De la carta del apóstol san Pablo a Filemón: 7-20','Filemón 7-20'],['De la segunda carta del apóstol san Juan: 4-9','2 Juan 4-9'],['De la tercera carta del apóstol san Juan: 5-8','3 Juan 5-8']]){runtime.window.__singleChapter={heading:'PRIMERA LECTURA',lines:[intro,'Original approved single-chapter passage.']};assert.equal(runtime.run("strictParseReadingSection('ES','reading1',__singleChapter)").cit_es,citation);}
 assert(runtime.run("strictLooksLikeCitation('ダニエル補遺・アザルヤ30+32、34+栄唱','JP')"),'Japanese canticle reference was stored as the Psalm response');
 runtime.window.__malformedSchott='<html><body><h2>Erste Lesung<span class="lb_right">Jes 63,16</span></h2><p>Original first reading.</p><p>ZUR 2. LESUNG Commentary.&newpage;<LB_u1>Zweite Lesung<span class="lb_right">1 Kor 1,3–9</span></p><p>Lesung aus dem ersten Brief an die Korinther.</p><p>Original approved second reading.</p><h2>Evangelium<span class="lb_right">Mk 13,33–37</span></h2><p>Original Gospel.</p></body></html>';
 const malformedSchott=runtime.run("strictParseDailyMass('DE',__malformedSchott,getActiveLiturgicalSourceDate(),'DE')");
 assert(malformedSchott.data.reading2?.text.includes('Original approved second reading.'),'Malformed source heading hid the Sunday second reading');assert.match(malformedSchott.data.reading2.cit_de,/1 Kor 1,3–9/u);assert(!malformedSchott.data.reading2.text.includes('Commentary'));
 runtime.window.__alternateSchott = '<div id="schott">'
   + '<h2>Erste Lesung<span>Hld 2, 8–14</span></h2><p>Lesung aus dem Hohelied.</p><p>Erster Lesungstext.</p>'
   + '<p class="lb_tx">Oder:</p><p class="lb_tx">Ein Kommentar zur zweiten Wahl.</p>'
   + '<h2>Erste Lesung<span>Zef 3, 14–17 (14–18a)</span></h2><p>Lesung aus dem Buch Zefánja.</p><p>Zweiter Lesungstext.</p>'
   + '<h2>Evangelium<span>Lk 1,39–45</span></h2><p>Aus dem heiligen Evangelium nach Lukas.</p><p>Evangeliumstext.</p></div>';
 const alternateSchott=runtime.run("ordoDailyContent.normalizeParsed(strictParseDailyMass('DE',__alternateSchott,getActiveLiturgicalSourceDate(),'DE')).data.reading1");
 assert.deepEqual(Array.from(alternateSchott.options,row=>row.cit_de),['Hld 2, 8–14','Zef 3, 14–18a']);
 assert(alternateSchott.options.every(row=>!row.text.includes('Kommentar')));
 const schottPsalm=runtime.run("ordoDailyContent.normalizeSection(strictParseGermanPsalm('Ps 128, 1-2',['Kv Selig die Menschen. – Kv','1 Erster Vers. – Kv','Oder:']))");
 assert(!schottPsalm.options);
 assert(!schottPsalm.text.includes('Oder'));

 runtime.window.__bareReading='Title: Memorial\nMarkdown Content:\n### Reading\nRevelation 11:4-12\nFirst original passage.\n### Responsorial Psalm\nPsalm 144:1-2\nR. Praise the Lord.\n### Alleluia\nJohn 1:1\nAlleluia.\nA proper acclamation.\nAlleluia.\n### Gospel\nLuke 20:27-40\nThe original Gospel.';
 const bareReading=runtime.run("strictParseDailyMass('EN',__bareReading,getActiveLiturgicalSourceDate(),'US')");
 assert(bareReading.data.reading1?.lines.some(line=>line.text.includes('First original passage.')),'An unnumbered Reading heading lost the first reading');
 assert.equal(runtime.run("strictIdentifySection('Reading 2','EN').key"),'reading2','Bare Reading support captured Reading 2');
 runtime.window.__dateListing='Markdown Content:\n[Thursday of the Thirty-fourth Week in Ordinary Time](https://bible.usccb.org/bible/readings/112626-Ordinary)\n[Thanksgiving Day](https://bible.usccb.org/bible/readings/112626-Thanksgiving)';
 assert.equal(runtime.run("strictChooseMassLink('EN',__dateListing,'https://bible.usccb.org/bible/readings/112626.cfm',new Date(2026,10,26),{slot:'day'},'US').href"),'https://bible.usccb.org/bible/readings/112626-Ordinary','Dated multi-Mass listing did not resolve its actual ordinary Mass');
 runtime.window.__publicWindow='Title: Other dates\nMarkdown Content:\nThe Universalis web site shows you:\nYesterday.\nToday.\nThe week ahead.\nIf you want to see texts for more than a week ahead, then you need to get one of our apps or programs.';
 assert.throws(()=>runtime.run("strictParseDailyMass('EN',__publicWindow,getActiveLiturgicalSourceDate(),'GB-ENG')"),/source-date-outside-public-window/,'A source access notice was stored as a reading');
 for(const [lang,heading,reading,gospel] of [['KR','[백] 주님 성탄 대축일 - 전야 미사','제1독서','복음'],['EN','Christmas Vigil Mass','Reading 1','Gospel'],['JP','主の降誕 前晩のミサ','第一朗読','福音']]){
  runtime.window.__vigilLines=[heading,'<이 미사는 성탄 대축일 제1 저녁 기도 앞이나 뒤에 드린다.>',reading,'Selected original reading.',gospel,'Selected original Gospel.'];
  runtime.window.__vigilLang=lang;
  const scoped=runtime.run("strictScopeLinesForMassVariant(__vigilLines,{slot:'vigil',specialVigil:'christmas_vigil'},__vigilLang)");
  assert(scoped.includes('Selected original Gospel.'),lang+' numbered prayer rubric truncated the Vigil Mass');
 }
 runtime.window.__source=`<html><body><h1>Erzabtei navigation</h1><div id="schott"><h1>FREITAG</h1><h2>TAGESgebet</h2><p>Gebet für diesen Tag.</p>
 <h4>Jahr I</h4><h2>ERSTE Lesung<span class="lb_right">Röm 9, 1–5</span></h2><p>Lesung aus dem Brief an die Römer.</p><p>Nur im ungeraden Jahr zu verwenden.</p><h2>ANTWORTPSALM<span class="lb_right">Ps 147, 12–13</span></h2><p>Kv Lobt den Herrn. – Kv</p>
 <h4>Jahr II</h4><h2>ERSTE Lesung<span class="lb_right">Phil 1, 1–11</span></h2><p>Lesung aus dem Brief an die Philipper.</p><p>Dies ist der Lesungstext für das gerade Jahr.</p><h2>ANTWORTPSALM<span class="lb_right">Ps 111 (110), 1–2.3–4</span></h2><p>Kv Groß sind die Werke des Herrn. – Kv</p><p>Ich danke dem Herrn von ganzem Herzen.</p>
 <h4>Jahr I und II</h4><h2>RUF VOR DEM EVANGELIUM<span class="lb_right">Vers: Joh 10, 27</span></h2><p>Halleluja. Halleluja.</p><p>Meine Schafe hören auf meine Stimme.</p><h2>Evangelium<span class="lb_right">Lk 14, 1–6</span></h2><p>Aus dem heiligen Evangelium nach Lukas.</p><p>Der Herr sprach zu seinen Jüngern.</p></div></body></html>`;
 const parsed=JSON.parse(JSON.stringify(runtime.run("strictParseDailyMass('DE',__source,getActiveLiturgicalSourceDate(),'DE')")));
 for(const key of ['reading1','psalm','gospel_accl','gospel'])assert(parsed.data[key],key+' was lost when citation touched the section heading');
 assert(JSON.stringify(parsed.data.reading1).includes('Phil'));assert(!JSON.stringify(parsed.data.reading1).includes('Röm'));
 assert(!parsed.title.includes('Erzabtei'));
 runtime.window.__published={...parsed,serverRecord:{version:1,kind:'collected'}};
 assert(runtime.run("hasCompleteGermanDailyMass(__published,'DE')"),'Published server readings were blocked by optional Missal prayers');
 assert(!runtime.run("hasCompleteGermanDailyMass({...__published,serverRecord:null},'DE')"),'Direct-source proper validation was bypassed');
 runtime.run('loadAllSoulsMassConfigIfNeeded(new Date(2026,10,2))');
 assert(runtime.window.allSoulsMassConfig,'All Souls collection waited forever for a browser script element');
 assert.throws(()=>runtime.run("loadScriptOnce('JS%20file/not-packaged.js')"),/server-module-not-packaged/);
 for(const marker of ['See Te Deum','see te deum','(See Te Deum)','Cf. Te Deum','See Te Deum 21']){
  runtime.window.__acclamation={heading:'Alleluia '+marker,lines:[marker,'R. Alleluia, alleluia.','The actual acclamation verse is preserved.','R. Alleluia, alleluia.']};
  const parsed=runtime.run("strictFormatSection('EN','gospel_accl',__acclamation)");
  assert(!/te\s+deum/iu.test(JSON.stringify(parsed)),'Reference label was parsed as a verse or Bible citation');
  assert(parsed.text.includes('actual acclamation verse'));
 }
 runtime.window.__acclamation={heading:'Alleluia',lines:['See John 15:16','R. Alleluia, alleluia.','Te Deum laudamus is part of this synthetic verse.','R. Alleluia, alleluia.']};
 const biblical=runtime.run("strictFormatSection('EN','gospel_accl',__acclamation)");assert(biblical.cit_en.includes('John 15:16'));assert(biblical.text.includes('Te Deum laudamus'));
 runtime.window.__old={title:'Cached reading',data:{gospel_accl:{lines:[{sp:'Versicle',text:'See Te Deum'},{sp:'Versicle',text:'The actual verse remains.'}],text:'See Te Deum\nThe actual verse remains.',cit_en:'See Te Deum'}}};
 const cleaned=runtime.run('sanitizeDailyAcclamationReferences(__old)');assert(!/te\s+deum/iu.test(JSON.stringify(cleaned)));assert(cleaned.data.gospel_accl.text.includes('actual verse remains'));assert(runtime.window.__old.data.gospel_accl.text.includes('See Te Deum'),'Original stored version was mutated');
 runtime.window.__source='<html><header class="globalheader"><h2>聖シモン聖ユダ使徒</h2></header><article class="contenu"><h4 class="spip title">第一朗読</h4><h5 class="references">エフェソ2・19−22</h5><p class="intro">朗読の要約</p><h3>使徒パウロの手紙</h3><p class="text"><em class="verset">2・19</em>本文を保ちます。<em class="verset">20</em>次の本文です。</p><h4 class="title">答唱詩編</h4><h5>詩編19・2+3</h5><p class="intro">答唱です。</p><p><em class="verset">19・2</em>詩編の本文。<em class="verset">3</em>続きの本文。</p><h4 class="title">福音朗読</h4><h5>ルカ6・12-19</h5><p>アレルヤ、アレルヤ。歓呼の本文。アレルヤ、アレルヤ。</p><h3>ルカによる福音</h3><p><em class="verset">6・12</em>福音の本文。</p></article></html>';
 const jp=runtime.run("ordoDailyContent.normalizeParsed(strictParseDailyMass('JP',__source,getActiveLiturgicalSourceDate(),'JP'))");
 assert(jp.title.includes('聖シモン'));assert.equal(jp.data.reading1.cit_jp,'エフェソ2・19−22');assert.equal(jp.data.gospel.cit_jp,'ルカ6・12-19');assert(jp.data.psalm.text.includes('詩編の本文'));assert(!jp.data.reading1.text.includes('2・19'));assert(!jp.data.reading1.text.includes('詩編の本文'));assert(!jp.data.gospel.text.includes('6・12'));
 runtime.window.__source='<h1>Dedicação da Basílica (Festa)Data: 09 de Novembro</h1><h2>Antífona de entrada</h2><div class="guia ativa">Primeira opção de texto. (Cf. Ap 21, 2)<br><p>Ou;</p><br>Segunda opção de texto. (Cf. Ap 21, 3)</div><h2>Oração coleta</h2><p>Uma oração.</p>';
 const br=runtime.run("ordoDailyContent.normalizeParsed(strictParseDailyMass('PT',__source,getActiveLiturgicalSourceDate(),'BR'))");assert(!br.title.includes('Data:'));assert.equal(br.data.entrance.options.length,2);assert(br.data.entrance.options[0].text.includes('Primeira'));assert(br.data.entrance.options[1].text.includes('Segunda'));assert.equal(br.data.entrance.options[0].cit_pt,'Ap 21, 2');assert.equal(br.data.entrance.options[1].cit_pt,'Ap 21, 3');
 runtime.window.__trailing={heading:'Vangelo',lines:['Dal Vangelo secondo Luca','Il testo originale rimane. (SAL 37,22-23)']};
 const it=runtime.run("strictFormatSection('IT','gospel',__trailing)");assert(it.cit_it.includes('SAL 37,22-23'));assert(!it.text.includes('(SAL'));assert(it.text.includes('testo originale'));
 runtime.window.__trailing.lines=['Dal Vangelo secondo Luca','Il testo originale (tutti) rimane.'];assert(runtime.run("strictFormatSection('IT','gospel',__trailing)").text.includes('(tutti)'));
 runtime.window.__november4=require('./fixtures/taiwan-20261104-display.json').sources.TW;
 const originalNovember4=JSON.stringify(runtime.window.__november4);
 const repairedNovember4=runtime.run('sanitizeDailyAcclamationReferences(__november4)');
 assert.equal(repairedNovember4.data.gospel_accl.lines.length,3,'Chinese physical PDF wrap retained a fourth acclamation row');
 assert(repairedNovember4.data.gospel_accl.lines[1].text.endsWith('身上。'));
 assert.equal(JSON.stringify(runtime.window.__november4),originalNovember4,'Cached original was mutated');
 runtime.window.__splitOptions={data:{gospel_accl:{options:[{id:'A',lines:runtime.window.__november4.data.gospel_accl.lines},{id:'B',lines:[{sp:'R.',text:'Alleluia.'},{sp:'V.',text:'The Holy Spirit rests'},{sp:'',text:'upon you.'},{sp:'R.',text:'Alleluia.'}]}]}}};
 const repairedOptions=runtime.run('sanitizeDailyAcclamationReferences(__splitOptions)').data.gospel_accl.options;
 assert.equal(repairedOptions.length,2);assert(repairedOptions.every(option=>option.lines.length===3),'Alternative acclamations were not independently repaired');
 assert.equal(repairedOptions[1].lines[1].text,'The Holy Spirit rests upon you.');
 assert(runtime.run("isAlleluiaOnlyText('阿肋路亞。') && isAlleluiaOnlyText('Aleluya, aleluya.') && isAlleluiaOnlyText('Halleluja!')"));
 assert(!runtime.run("isAlleluiaOnlyText('Alleluia. The proper verse remains.')"),'A proper verse was mistaken for a fixed response');
 const isaiah = ['イザヤ9・1-3、5-6','Isaiah 9:2-7','Is 9, 2-4. 6-7 Hr 1-3. 5-6'];
 for (const [index, citation] of isaiah.entries()) {
  runtime.window.__christmasIsaiah={citation,lang:['JP','EN','VN'][index]};
  assert(runtime.run("passageCitationsEquivalent('reading1','이사 9,1-6',__christmasIsaiah.citation,'KR',__christmasIsaiah.lang)"));
 }
 assert(!runtime.run("passageCitationsEquivalent('reading1','이사 9,1-6','Isaiah 9:7-10','KR','EN')"));
 assert(runtime.run("passageCitationsEquivalent('psalm','詩編96','시편 96(95),1-2.2-3.11-12.13','JP','KR')"));
 assert(!runtime.run("passageCitationsEquivalent('psalm','詩編96','시편 96(95),4-7','JP','KR')"));
 runtime.window.__japaneseStanzas=['<span class=','会衆の答唱です。','ORDO-PSALM-STANZA','1 第一節。','2 第二節。','ORDO-PSALM-STANZA','11 第十一節。','12 第十二節。'];
 const stanzas=JSON.parse(JSON.stringify(runtime.run("buildJapanesePsalmLines(__japaneseStanzas,'詩編96')")));
 assert.equal(stanzas[0].text,'会衆の答唱です。');
 assert.deepEqual(stanzas.slice(1).map(row=>row.verseRefs),[[1,2],[11,12]]);
 console.log('Source regressions: Japanese nested sections/verse spans, Brazilian mixed-content alternatives, trailing Bible references and wrapped multilingual acclamations passed.');
 assert.equal(runtime.run("strictAllSoulsRank('（第三臺彌撒）')"),'third');
 assert.equal(runtime.run("strictAllSoulsRank('追思已亡第三式')"),'third');
 for(const label of ['第一式（上主必將遺棄他們，直到孕婦生產的時候。）','第二式（天主所預知和所預定的人。）','第三式']){
  runtime.window.__readingOptionLabel=label;
  assert.equal(runtime.run('strictAllSoulsRank(__readingOptionLabel)'),'',label+' was treated as a whole Mass');
 }
 assert.equal(runtime.run("strictAllSoulsRank('死者の日（第三のミサ）')"),'third');
 assert.equal(runtime.run("strictAllSoulsRank('【加上讀經一，讀經可選自追思彌撒任選讀經。】')"),'');
 runtime.window.__thirdLines=['（第三臺彌撒）','進堂詠','Original entrance.','【加上讀經一，讀經可選自追思彌撒任選讀經。】','讀經一','Original reading.','福音','Original Gospel.'];
 const third=runtime.run("strictScopeLinesForMassVariant(__thirdLines,{allSoulsChoice:'third'},'ZH')");assert(third.includes('Original Gospel.'),'Reading instructions prematurely ended the third Mass');
 console.log('Acclamation references: Te Deum labels omitted across dates and cached versions; actual verses and Bible citations preserved.');
 console.log('Daily Mass parser: inline German HTML citations retain every reading section and select the requested year cycle.');
 runtime.window.__massLines=['COMMEMORAZIONE DI TUTTI I FEDELI DEFUNTI (MESSA 1)','Prima Lettura','First source.','Vangelo','First Gospel.','COMMEMORAZIONE DI TUTTI I FEDELI DEFUNTI (MESSA 2)','Prima Lettura','Second source.','Vangelo','Second Gospel.','COMMEMORAZIONE DI TUTTI I FEDELI DEFUNTI (MESSA 3)','Prima Lettura','Third source.','Vangelo','Third Gospel.'];
 for(const [index,variant] of ['first','second','third'].entries()){
  runtime.window.__selector={allSoulsChoice:variant,sourceTitle:'COMMEMORAZIONE DI TUTTI I FEDELI DEFUNTI (MESSA 3)'};
  const scoped=runtime.run("strictScopeLinesForMassVariant(__massLines,__selector,'IT')");
  assert(scoped.includes(['First Gospel.','Second Gospel.','Third Gospel.'][index]),variant+' CEI Mass was not selected');
  assert.equal(scoped.filter(line=>line.endsWith('Gospel.')).length,1,'Multiple CEI Masses were merged');
 }
 assert(runtime.run("strictLooksLikeCitation('ローマ8・31b-35、37-39','JP')"),'Japanese subverse reference was treated as prose');
 assert.equal(runtime.run("strictExtractCitation({heading:'福音'},['恭讀聖瑪竇福音 廿五 31-46','保留原文。'],'ZH').citation"),'聖瑪竇福音 25,31-46','PDF chapter shorthand lost the Gospel citation');
 assert.equal(runtime.run("traditionalChineseChapterNumber('一Ο二')"),102);
 console.log('All Souls source forms: three CEI Masses scoped independently despite the last-form page title; Japanese subverses and Chinese PDF chapters retained.');
}finally{runtime.close();}

const christmasKpv = createRuntime({country:'VN',date:'2026-12-25',source:'ktcg'});
try {
  christmasKpv.run("getStrictMassSelector=()=>({specialVigil:'christmas_night',slot:'vigil'});");
  const prayer = text => ({CONTENT:'<p>'+text+'</p>'});
  const selected = {display_text:'Thánh lễ Ban Đêm',
    opening_prayer:[prayer('Lạy Chúa, đây là bản văn kiểm thử của lời nguyện nhập lễ.')],
    over_offerings:[prayer('Lạy Chúa, đây là bản văn kiểm thử của lời nguyện tiến lễ.')],
    postcommunion:[prayer('Lạy Chúa, đây là bản văn kiểm thử của lời nguyện hiệp lễ.')]};
  const alternate = {display_text:'Thánh lễ Ban Ngày', opening_prayer:[prayer('Bản văn của lễ ban ngày.')]};
  christmasKpv.window.__choices = {mass_reading:[alternate,selected]};
  const legacy = christmasKpv.run(`(() => {
    const date = getActiveLiturgicalSourceDate();
    return ktcgkpvDailySectionsFromChoices([],ktcgkpvOrderedLiturgyChoices(__choices,date),date);
  })()`);
  assert.match(legacy.collect.text,/lời nguyện nhập lễ/u);
  assert.match(legacy.prayer_offerings.text,/lời nguyện tiến lễ/u);
  assert.match(legacy.prayer_after.text,/lời nguyện hiệp lễ/u);
  assert(!legacy.collect.text.includes('Bản văn của lễ ban ngày'), 'Another Mass supplied the KPV proper prayer');
  const slot = text => ({html:'<p>'+text+'</p>'});
  christmasKpv.window.__mass = {templates:[{units:[{options:[{contents:{
    'collect/1':slot('Lạy Chúa, lời nguyện nhập lễ thứ nhất.'),
    'prayer_over_offerings/1':slot('Lạy Chúa, lời nguyện tiến lễ thứ nhất.'),
    'postcommunion/1':slot('Lạy Chúa, lời nguyện hiệp lễ thứ nhất.')
  }}]}]}]};
  const modern = christmasKpv.run(`(() => {
    const date = getActiveLiturgicalSourceDate();
    return ktcgkpvDailySectionsFromChoices([kpvMassCandidateAsLegacyChoice(__mass,date)]);
  })()`);
  assert.deepEqual(Object.keys(modern).sort(),['collect','prayer_after','prayer_offerings']);
  assert.match(modern.prayer_offerings.text,/lời nguyện tiến lễ thứ nhất/u);
  christmasKpv.run("globalThis.ordoChristmasFormularies={'VN:hanoi':{night:{data:{collect:{text:'Hanoi prayer must remain separate'}}}}};");
  const withoutPrayers=christmasKpv.run("completeChristmasDailyProperSections({data:{}},'VN',getActiveLiturgicalSourceDate())");
  assert.equal(withoutPrayers.data.collect,undefined,'A prayer from Hanoi replaced a missing KPV prayer');
  const cachedHanoi = {data:{collect:{text:'A prayer from a different edition'}},
    properSources:{collect:{kind:'diocesan-missal'}}};
  christmasKpv.window.__cachedHanoi = cachedHanoi;
  assert.equal(christmasKpv.run("completeChristmasDailyProperSections(__cachedHanoi,'VN',getActiveLiturgicalSourceDate()).data.collect"),undefined);
  cachedHanoi.serverRecord = {kind:'edited'};
  assert.equal(christmasKpv.run("completeChristmasDailyProperSections(__cachedHanoi,'VN',getActiveLiturgicalSourceDate()).data.collect.text"),
    cachedHanoi.data.collect.text);
  christmasKpv.window.__checkedSupplement = {gospel:'Lc 2, 1-14',sourceName:'Giáo phận Ban Mê Thuột',
    sourceUrl:'https://gpbanmethuot.net/',data:legacy};
  christmasKpv.run("ordoChristmasFormularies['VN:ktcg']={night:{prayerSupplement:__checkedSupplement}};");
  const nativePrayer = {text:'KPV prayer stays in place',lines:[{text:'KPV prayer stays in place'}]};
  const selectedGospel = {text:'KPV Gospel',cit_vn:'Lc 2,1-14',lines:[{text:'KPV Gospel'}]};
  christmasKpv.window.__kpvOwn = {data:{collect:nativePrayer,gospel:selectedGospel}};
  const filled = christmasKpv.run("completeChristmasDailyProperSections(__kpvOwn,'VN',getActiveLiturgicalSourceDate())");
  assert.equal(filled.data.collect.text,nativePrayer.text);
  assert.equal(filled.data.gospel.text,selectedGospel.text);
  assert.equal(filled.properSources.prayer_after.sourceName,'Giáo phận Ban Mê Thuột');
  assert.equal(filled.data.prayer_after.text,legacy.prayer_after.text);
  selectedGospel.cit_vn = 'Lc 2,15-20';
  assert.equal(christmasKpv.run("completeChristmasDailyProperSections(__kpvOwn,'VN',getActiveLiturgicalSourceDate()).data.prayer_after"),undefined);
} finally { christmasKpv.close(); }
