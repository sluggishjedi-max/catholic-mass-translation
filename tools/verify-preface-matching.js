const assert=require('node:assert/strict'),matcher=require('../JS file/preface_matching');
const catalog=Object.fromEntries(Object.keys(matcher.aliases).map(key=>[key,{title:{en:key},content:[]}]));
catalog.common_1={title:{en:'COMMON PREFACE I - The renewal of all things in Christ'},content:[]};
catalog.common_2.title.en='COMMON PREFACE II - Salvation through Christ';
let titles=0;
for(const[key,aliases]of Object.entries(matcher.aliases))for(const title of aliases){
 const number=key.match(/_(\d+)$/u)?.[1],section={lines:[{text:(number?'（'+number+'）':'')+'（'+title+'）'},{text:'正文保留。'},{text:'（另有其他五式「通用頌謝詞」供選擇使用，請看《感恩祭典》。）'}]};
 const result=matcher.match(section,'zh',catalog);assert.equal(result.key,key,title);assert.equal(result.body,'正文保留。');titles++;
}
for(const title of ['COMMON PREFACE II','공통 감사송 2','通用頌謝詞（二）','共通叙唱二','Kinh Tiền Tụng Chung II','Præfatio II communis','Prefazio comune II','Prefácio comum II','Prefacio común II','Allgemeine Präfation II']){
 const result=matcher.match({lines:[{text:title},{text:'The authorized prayer body.'}]},'en',catalog);
 assert.equal(result.key,'common_2',title);assert.equal(result.body,'The authorized prayer body.',title+' heading leaked into body');
}
assert.equal(matcher.match({text:'（二）（未辨識的標題）\n正文。'},'zh',catalog).key,'','An ordinal alone must not identify a preface');
assert.equal(matcher.match({text:'（天主藉牧者聖人照顧教會）\n正文。'},'zh',catalog).key,'pastors','The unnumbered November 4 title must match the existing preface');
const unnumbered=matcher.match({text:'（未辨識的專用標題）\n正文。\n（正文中的括注。）'},'zh',catalog);
assert.equal(unnumbered.key,'');assert.equal(unnumbered.body,'正文。\n\n（正文中的括注。）','An unnumbered title leaked into the body or a body note was removed');
assert.equal(matcher.match({text:'（三）（藉基督獲救恩）\n正文。'},'zh',catalog).key,'','Contradictory title and number must stay unresolved');
assert.equal(matcher.match({text:'COMMON PREFACE II - The renewal of all things in Christ\nPrayer.'},'en',catalog).key,'','A different known subtitle must not be merged by its number');
const text='A complete authoritative prayer paragraph that is long enough to establish an exact same-language body match without guessing its title.';
catalog.custom={title:{en:'Custom verified title'},content:[{text_en:text}]};
assert.equal(matcher.match({text},'en',catalog).key,'custom','Exact known bodies must work for future catalogue entries');
catalog.future={title:{future:'Название проверенного предисловия'},content:[]};
const future=matcher.match({lines:[{text:catalog.future.title.future},{text:'Authorized future-language body.'}]},'future',catalog);
assert.equal(future.key,'future');assert.equal(future.body,'Authorized future-language body.','A future language catalogue heading leaked into body text');
for(const note of ['다른 감사송은 123쪽을 참조하세요.','Other prefaces: see page 123.','他の叙唱は123頁を参照。','Aliae praefationes: vide paginam 123.','Altre prefazioni: vedi pagina 123.','Outros prefácios: ver página 123.','Otros prefacios: véase página 123.','Andere Präfationen: siehe Seite 123.','Các kinh tiền tụng khác: xem trang 123.']){
 assert.equal(matcher.extract({lines:[{text:'Authorized prayer.'},{text:note}]}).body,'Authorized prayer.',note);
}
assert.equal(matcher.extract({lines:[{text:'Future title',role:'preface_title'},{text:'Prayer.'},{text:'Future-language footer',role:'preface_reference'}]}).body,'Prayer.');
for(const sentence of ['수집된 감사송의 정확한 첫 본문.','This prayer mentions the preface without being a heading.','本禱文中的頌謝詞不可刪除。','Esta oração menciona o prefácio.']){
 assert.equal(matcher.extract({lines:[{text:sentence}]}).body,sentence,'A body sentence mentioning a preface was removed');
}
assert.equal(matcher.match({lines:[{text:'COMMON PREFACE II.'},{text:'Prayer body.'}]},'en',catalog).key,'common_2','Numbered heading punctuation must remain supported');
catalog.advent_1a={title:{it:'Prefazio dell’Avvento I/A — Cristo, Signore e giudice della storia',es:'PREFACIO III DE ADVIENTO — CRISTO, SEÑOR Y JUEZ DE LA HISTORIA'},content:[]};
for(const [lower,full] of Object.entries(catalog.advent_1a.title)){
 for(const title of [full,full.split(' — ')[0]]){
  const result=matcher.match({lines:[{text:title},{text:'Prayer body.'}]},lower,catalog);
  assert.equal(result.key,'advent_1a',title);
  assert.equal(result.body,'Prayer body.');
 }
}
for(const[value,number]of [['卅一',31],['三一',31],['XIV',14],['二',2],['12',12]])assert.equal(matcher.ordinal(value),number);
const massEditor=require('./mass-data-editor');
const nativeEnglish=['AU','GB-ENG','GB-SCT','GB-WLS','IE','NZ','PH','US'];
const countryRegistry=massEditor.runCountryMassSources(massEditor.readCountryMassSources()).registry;
for(const country of nativeEnglish){
 const eucharist=countryRegistry[country].ordinary.find(item=>item.id==='3.3 eucharist');
 for(const [key,preface] of Object.entries(eucharist.songs)){
  const label=preface.title?.en || '';
  const [heading,subtitle]=label.split(/ [-–—] /u,2);
  assert(heading===heading.toUpperCase()&&subtitle?.trim(),country+' '+key+' needs an uppercase English title and a subtitle');
 }
}
console.log(JSON.stringify({chineseTitles:titles,languages:10,bodyAndTitleMatching:true,ambiguousPrefacesPreserved:true,englishCatalogues:nativeEnglish.length}));
