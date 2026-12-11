'use strict';
const assert=require('assert/strict'),{createRuntime}=require('../functions/daily-runtime'),r=createRuntime({country:'KR',date:'2026-11-17',source:'official'});
try {
const exactPsalm = "passageCitationsEquivalent('psalm','시편 1,1-2.3.4와 6(◎ 요한 8,12 참조)','Psalm 1:1-2, 3, 4 and 6 (see John 8:12)','KR','EN')";
assert(r.run(exactPsalm),'A colon-style Psalm reference treated a list comma as a chapter boundary');
assert(r.run("passageCitationsConflict('psalm','시편 1,1-2.3.4와 6','Psalm 110:1, 2, 3, 4','KR','EN')"));
const pairedReferences = [
 ['gospel','마태 26,14─27.66','Matthew 26:14—27:66'],
 ['gospel','요한 18,1―19,42','John 18:1—19:42'],
 ['gospel','마태 9,35─10,1.6-8','Matthew 9:35–10:1, 5a, 6-8'],
 ['psalm','시편 85(84),9-14','Psalm 85:9-10-11-12, 13-14 (8)'],
 ['psalm','루카 1,46ㄴ-48.49-50.53-54(◎ 이사 61,10ㄱ 참조)','Luke 1:46-48, 49-50, 53-54 (Is 61:10b)']
];
for (const [section,kr,en] of pairedReferences) {
 assert(r.run('passageCitationsEquivalent('+[section,kr,en,'KR','EN'].map(JSON.stringify).join(',')+')'),kr+' / '+en);
}
assert(r.run("passageCitationsConflict('gospel','마태 26,14─27.66','Matthew 27:11-54','KR','EN')"));
assert(r.run("passageCitationsConflict('gospel','마태 1,18-24','Matthew 1:18–25','KR','EN')"));
for (const [key,citation,proclamation,expected] of [
 ['gospel','26,14─27.66','○ 마태오가 전한 우리 주 예수 그리스도의 수난기입니다.','마태 26,14─27.66'],
 ['reading1','1,1-11','▥ 사도 바오로의 필리피서 시작입니다.','필리 1,1-11'],
 ['reading1','3,14-18ㄱ','▥ 스바니야 예언서의 말씀입니다.','스파 3,14-18ㄱ']
]) {
 r.window.__legacyReading = {data:{[key]:{cit_kr:citation,
   lines:[{role:'summary',text:'제목'},{role:'body',text:proclamation+'\n독서 본문입니다.'}]
 }}};
 assert.equal(r.run('normalizeDailyScriptureOptions(__legacyReading,"KR").data.'+key+'.cit_kr'),expected);
}
r.window.__repeatedPsalm = {data:{psalm:{options:[
 {cit_en:'Psalm 146:7, 8-9a',lines:[{sp:'R.',text:'Praise the Lord.'},{sp:'Versicle',text:'A shared stanza.'}]},
 {cit_en:'Psalm 146:7, 8-9a (5a)',lines:[{sp:'R.',text:'Alleluia.'},{sp:'Versicle',text:'A shared stanza.'}]},
 {cit_en:'Psalm 146:7, 8-9a',lines:[{sp:'R.',text:'Praise the Lord.'},{sp:'Versicle',text:'A shared stanza.'}]},
 {cit_en:'Psalm 146:7, 8-9a',lines:[{sp:'R.',text:'Another refrain.'},{sp:'Versicle',text:'A different stanza.'}]}
]}}};
const reducedPsalm = r.run('normalizeDailyScriptureOptions(__repeatedPsalm,"EN").data.psalm');
assert.equal(reducedPsalm.options.length,2);
assert.deepEqual(Array.from(reducedPsalm.options[0].lines.filter(row=>row.sp==='R.'),row=>row.text),['Praise the Lord.','Alleluia.']);
assert.equal(reducedPsalm.options[1].lines[1].text,'A different stanza.');

r.window.__ashOptions = {data:{gospel:{options:[
 {cit_kr:'마태 6,1-6.16-18',lines:[{role:'body',text:'복음 본문입니다.'}]},
 {lines:[{role:'body',text:'+ 하느님, 죄인들의 죽음을 바라지 않으시고 오직 회개를 바라시니'}]},
 {lines:[{role:'body',text:'+ 사람아, 너는 먼지이니, 먼지로 돌아갈 것을 생각하여라.'}]}
]}}};
assert.equal(r.run('normalizeDailyScriptureOptions(__ashOptions,"KR").data.gospel.options.length'),1);
const internationalPassages = [
 ['reading1','創世記3・9-15、20','JP','Gen 3, 9-15. 20','ES'],
 ['reading1','民数記24・2-7、15-17','JP','Num 24, 2-7.15-17a','PT'],
 ['reading1','サムエル下7・1-5、8b-12、14a、16','JP','2 Sam 7, 1-5.8b-12.14a.16','PT'],
 ['reading2','エフェソ1・3-6、11-12','JP','Ephesians 1:3-6,11-12','EN'],
 ['reading2','②ペトロ3・8-14','JP','2 Petr 3, 8-14','LA'],
 ['reading2','聖伯鐸後書 3,8-14','ZH','②ペトロ3・8-14','JP'],
 ['reading2','Dt 2, 14-18','VN','ヘブライ2・14-18','JP'],
 ['reading2','ガラテヤ4・4-7','JP','Gal 4, 4-7','ES'],
 ['reading2','Hechos 13, 16-17. 22-25','ES','Acts 13:16-17, 22-25','EN'],
 ['gospel','Luca 1:26-38','VN','Lucas 1,26-38','ES'],
 ['reading1','シラ書48・1-4、9-11','JP','Sir 48,1-4.9-11 NV [gr. 48,1-4.9-11b]','IT'],
 ['psalm','依六一 10b, 路一 46-50, 53-54','ZH','Luke 1:46-48, 49-50, 53-54 (Is 61:10b)','EN'],
 ['psalm','詠一 1-4-6','ZH','Psalm 1:1-2, 3, 4 and 6','EN'],
 ['psalm','Ps 34(33):2-3. 6-7. 17-18. 19, 23. ℟cf.7a','EN','시편 34(33),2-3.6-7.17-18.19.23','KR']
];
for (const [key,left,leftLang,right,rightLang] of internationalPassages) {
 const args=[key,left,right,leftLang,rightLang].map(JSON.stringify).join(',');
 assert(r.run('passageCitationsEquivalent('+args+')'),leftLang+' '+left+' / '+rightLang+' '+right);
}
assert(r.run("passageCitationsConflict('gospel','ルカ2・22-40','Lucas 2,22-32','JP','ES')"));
assert.equal(r.run("bibleCitation.resolve('Ecclesiasticus','EN').id"),'SIR');
assert.equal(r.run("bibleCitation.resolve('Jo','PT').id"),'JHN');
assert.equal(r.run("bibleCitation.resolve('Jó','PT').id"),'JOB');
const groupedReference = 'Luke 2:22-40 or 2:22-32';
r.window.__legacyGospel = {
 cit_en:groupedReference,
 options:[
  {cit_en:groupedReference,lines:[{text:'Long proclamation.'}]},
  {cit_en:'',lines:[{text:'Short proclamation.'}]}
 ]
};
const legacy=r.run("ordoDailyContent.normalizeSection(__legacyGospel)");
assert.deepEqual(Array.from(legacy.options,option=>option.cit_en),['Luke 2:22-40','Luke 2:22-32']);
assert.deepEqual(Array.from(legacy.options,option=>option.text),['Long proclamation.','Short proclamation.']);
assert(r.run("passageCitationsConflict('gospel','루카 2,22-40','Luke 2:22-32','KR','EN')"));
r.window.__legacyGospel.options[1].cit_en='Luke 2:22-30';
assert.equal(r.run("ordoDailyContent.normalizeSection(__legacyGospel).options[1].cit_en"),'Luke 2:22-30');
let cases=0;for(const key of ['entrance','communion'])for(const marker of ['참조','참고'])for(const lines of [[`마태 25,34.36.40 ${marker} 주님이 말씀하신다. 내 아버지께 복을 받은 이들아, 오너라.`],[`마태 25,34.36.40 ${marker}`,'주님이 말씀하신다. 내 아버지께 복을 받은 이들아, 오너라.']]){r.window.__section={lines};r.window.__key=key;const part=r.run("ordoDailyContent.normalizeSection(strictFormatSection('KR',__key,__section))");assert.equal(part.cit_kr,'마태 25,34.36.40 '+marker);assert.equal(part.lines[0].text,'주님이 말씀하신다. 내 아버지께 복을 받은 이들아, 오너라.');assert(!part.text.includes(marker));cases++;}
r.window.__section={lines:['마태 25,34.36.40 참조 주님이 말씀하신다. 첫째 본문입니다.','또는','시편 112(111),9 그는 가난한 이에게 넉넉히 나누어 주니.']};const alternatives=r.run("ordoDailyContent.normalizeSection(strictFormatSection('KR','entrance',__section))");assert.equal(alternatives.options.length,2);assert(alternatives.options[0].cit_kr.endsWith('참조'));assert(!alternatives.options[1].cit_kr.includes('참조'));assert(!alternatives.options.some(option=>option.text.includes('참조')));
assert.equal(r.run("strictFormatSection('KR','entrance',{lines:['주님은 말씀하신다. 이 본문 중간의 참조 표현은 그대로 둔다.']}).text"),'주님은 말씀하신다. 이 본문 중간의 참조 표현은 그대로 둔다.');
for(const [name,book,reference] of [['마태오','마태','28,16-20'],['마르코','마르','16,15-20ㄴ'],['루카','루카','24,46-53']]){
 const intro=name+'가 전한 거룩한 복음의 끝입니다.';
 for(const proclamation of [['✠ '+intro,reference],['✠ '+intro+' '+reference]]) {
  r.window.__section={lines:['<주님께서 말씀하셨다.>',...proclamation,'그때에 예수님께서 제자들에게 이르셨다.','주님의 말씀입니다.']};
  const gospel=r.run("strictFormatSection('KR','gospel',__section)");
  assert.equal(gospel.cit_kr,book+' '+reference);
  assert.equal(gospel.lines.find(line=>line.role==='intro')?.text,intro);
  assert.equal(gospel.lines.find(line=>line.role==='intro')?.sp,'✠');
  assert.equal(gospel.lines.find(line=>line.role==='body')?.text,'그때에 예수님께서 제자들에게 이르셨다.');
 }
}
assert.equal(r.run("passageCitationsEquivalent('gospel_accl','묵시 2,10 참조','Apoc 2, 10c','KR','ES')"),true);
assert.deepEqual(JSON.parse(JSON.stringify(r.run("strictFormatSection('ES','gospel_accl',{lines:['Apoc 2,10c','Aleluia. Sé fiel hasta la muerte y te daré la corona de la vida. Aleluia.']}).lines.map(line=>line.sp)"))),['R.','V.','R.']);
for(const caption of ['', 'El Maestro instruye a sus discípulos']){
 r.window.__conoFixture='<html><body><p>Evangelio</p>'+ (caption?'<p>'+caption+'</p>':'')
  +'<p>✠ Evangelio de nuestro Señor Jesucristo según san Lucas 21, 12-19</p><p>Jesús habló a sus discípulos.</p><p>Palabra del Señor.</p>';
 const plan="ordoConoSurDaily.parse({document:parseHtml(__conoFixture),plan:{url:'fixture',title:'Día',requireTwo:false},date:new Date(2026,10,25),formatSection:strictFormatSection,summarized:strictEnsureReadingSummarySlots})";
 r.window.__conoFixture=r.window.__conoFixture.replace('<body>','<body><p>Lectura del libro del Apocalipsis 15, 1-4</p><p>Juan fue testigo.</p><p>Palabra de Dios.</p><p>Salmo 97, 1</p><p>Un canto al Señor.</p>');
 const gospel=r.run(plan+".data.gospel");
 assert.equal(gospel.cit_es,'Lucas 21, 12-19');
 assert.equal(gospel.lines.find(row=>row.role==='intro')?.text,'Evangelio de nuestro Señor Jesucristo según san Lucas');
 assert.equal(gospel.lines.find(row=>row.role==='summary')?.text,caption||undefined);
 assert.equal(gospel.lines.find(row=>row.role==='body')?.text,'Jesús habló a sus discípulos.');
}
const conoReadingFixture = '<p>Antífona de entrada</p><p>Alaben al Señor todas las naciones.</p>'
  + '<p>Gloria</p><p>Liturgia de la Palabra</p><p>(Ver Ordinario de la Misa)</p>'
  + '<p align="right"><font color="red"><i>El pueblo escucha.<br>La palabra de Dios.</i></font></p>'
  + '<p><b>Lectura del libro de Isaías</b> <font color="red">40, 1-5</font><br>Consuelen a mi pueblo.<br>Palabra de Dios.</p>'
  + '<p>SALMO Sal 84, 9</p><p>El Señor habla de paz.</p>'
  + '<p>Lectura de la segunda carta del apóstol san Pedro<br>3, 8-14<br>Esperamos cielos nuevos.<br>Palabra de Dios.</p>'
  + '<p>Evangelio</p><p>Evangelio de nuestro Señor Jesucristo según san Marcos 1, 1-8<br>Juan pregonaba el bautismo.<br>Palabra del Señor.</p>';
r.window.__conoReadingFixture=conoReadingFixture;
const conoReadings=r.run("ordoConoSurDaily.parse({document:parseHtml(__conoReadingFixture),plan:{url:'fixture',title:'Día',requireTwo:true},date:new Date(2026,10,25),formatSection:strictFormatSection,summarized:strictEnsureReadingSummarySlots}).data");
assert.equal(conoReadings.entrance.text,'Alaben al Señor todas las naciones.');
r.window.__chileForms = '<div class="titulos">Eucaristía del Domingo 3 de enero de 2027</div>'
  + '<p>Misa de la Vigilia</p><p>Antífona de entrada</p><p>Antífona de la vigilia.</p>'
  + '<p>Misa del día</p><p>Antífona de entrada</p><p>Antífona del día.</p>'
  + '<p>Liturgia de la Palabra</p><p>Misa de la Vigilia</p>'
  + '<p>Lectura del libro del Génesis 1, 1-2</p><p>Lectura reservada a la vigilia.</p><p>Palabra de Dios.</p>'
  + '<p>Misa del día</p>'+conoReadingFixture.replace(/^<p>Antífona de entrada<\/p><p>[^<]+<\/p>/u,'');
const chileForms=r.run("ordoConoSurDaily.parse({document:parseHtml(__chileForms),iso:'2027-01-03',plan:{url:'fixture',scope:'dated',title:'Epifanía',requireTwo:true},date:new Date(2027,0,3),formatSection:strictFormatSection,summarized:strictEnsureReadingSummarySlots})").data;
assert.equal(chileForms.entrance.text,'Antífona del día.');
assert.equal(chileForms.reading1.cit_es,'Isaías 40, 1-5');
assert(!chileForms.reading1.options);
assert.equal(chileForms.reading2.cit_es,'2 Pedro 3, 8-14');

for(const [key,summary,intro,body,citation] of [
 ['reading1','El pueblo escucha. La palabra de Dios','Lectura del libro de Isaías','Consuelen a mi pueblo.','Isaías 40, 1-5'],
 ['reading2',undefined,'Lectura de la segunda carta del apóstol san Pedro','Esperamos cielos nuevos.','2 Pedro 3, 8-14']
]){
 const reading=conoReadings[key];
 assert.equal(reading.lines.find(row=>row.role==='summary')?.text,summary);
 assert.equal(reading.lines.filter(row=>row.role==='intro').length,1);
 assert.equal(reading.lines.find(row=>row.role==='intro').text,intro);
 assert.equal(reading.lines.find(row=>row.role==='body').text,body);
 assert.equal(reading.cit_es,citation);
}
for (const [heading, reference, citation, expectedHeading = heading] of [
 ['Lectura del libro del Apocalipsis','20, 1-4.11 \u0097 21, 2','Apocalipsis 20, 1-4.11 — 21, 2'],
 ['Lectura del libro del Apocalipsis','21, 1 – 5ª. 6b - 7','Apocalipsis 21, 1 – 5a. 6b - 7'],
 ['Lectura de la segunda carta del apóstol san Juan','4-9','2 Juan 4-9'],
 ['Lectura de la carta del apóstol san Pablo a Filemón','7-20','Filemón 7-20'],
 ['Lectura de la primera carta del apóstol san Pablo a los cristianos de Corinto','1-3-9','1 Corintios 1, 3-9'],
 ['Lectura del libro del Eclesiástico','48, 1-4. 9-11','Eclo 48, 1-4. 9-11'],
 ['Lectura del segundo libro de Samuel','7, 1-5. 8b-12. 14a. 16','2 Samuel 7, 1-5. 8b-12. 14a. 16'],
 ['Lectura del primer libro de los Reyes','18, 1-2a. 41-46','1 Reyes 18, 1-2a. 41-46'],
 ['Lectura del libro de lsaías','48, 17-19','Isaías 48, 17-19','Lectura del libro de Isaías']
]) {
 r.window.__conoFixture='<p><b>'+heading+'</b> '+reference+'<br>Hermanos, escuchen esta palabra.<br>Palabra de Dios.</p>'
  +'<p>Salmo 97, 1</p><p>Un canto al Señor.</p><p>Evangelio</p>'
  +'<p>Evangelio de nuestro Señor Jesucristo según san Lucas 1, 1<br>Jesús habló a sus discípulos.<br>Palabra del Señor.</p>';
 const part=r.run("ordoConoSurDaily.parse({document:parseHtml(__conoFixture),plan:{url:'fixture',title:'Día',requireTwo:false},date:new Date(2026,10,25),formatSection:strictFormatSection,summarized:strictEnsureReadingSummarySlots}).data.reading1");
 assert.equal(part.lines.find(row=>row.role==='intro')?.text,expectedHeading);
 assert.equal(part.cit_es,citation);
 assert.equal(part.lines.find(row=>row.role==='body')?.text,'Hermanos, escuchen esta palabra.');
}
console.log(JSON.stringify({cases,referenceKeptInCitation:true,optionsIndependent:true,ordinaryBodyWordsPreserved:true}));}finally{r.close();}
