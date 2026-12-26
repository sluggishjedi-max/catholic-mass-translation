'use strict';
const { JSDOM } = require('jsdom');
const { downloadPdf } = require('./daily-pdf');
const INDEX = 'https://wordandlife.org/downloads.php';
const NOVENA = 'ph-christmas-novena';
const month = date => new Date(date+'T12:00:00Z').toLocaleString('en-US',{month:'long',timeZone:'UTC'});
const clean = s => s.normalize('NFKC').replace(/\s+/gu,' ').trim();
const line = (text,sp='',role='') => ({sp,text:clean(text),...(role?{role}:{})});
const section = (lines,citation='') => ({
  lines,text:lines.map(row=>row.text).join('\n'),...(citation?{cit_en:clean(citation).replace(/^([1-3]?\s*[A-Za-z]+ \d+),\s*(?=\d)/u,'$1:')}:{})
});

// Use the dated English download cards only. A novena is its own Mass.
// The publisher dates the Christmas midnight Mass on the evening of Dec 24.
function findEditions(html,date){
  const doc=new JSDOM(html);
  const editions=new Map();
  try {
    for(const card of doc.window.document.querySelectorAll('.dl-box')){
      const dateLabel=clean(card.querySelector('.dl-date')?.textContent||'');
      const title=clean(card.querySelector('.dl-title')?.textContent||'');
      const href=card.querySelector('a[href]')?.getAttribute('href');
      if(!title||!href||!/^([a-z]+) \d{1,2}, \d{4}$/iu.test(dateLabel))continue;
      const night=/Midnight Mass|Mass during the Night/iu.test(title);
      const printDate=night&&date.endsWith('-12-25')?date.slice(0,8)+'24':date;
      if(dateLabel!==month(printDate)+' '+Number(printDate.slice(-2))+', '+printDate.slice(0,4))continue;
      const url=new URL(href,INDEX);
      let pdf;
      if(url.origin===new URL(INDEX).origin&&/^\/pdf\/.+\.pdf$/iu.test(url.pathname))pdf=url.href;
      else if(url.origin==='https://drive.google.com'){
        const id=url.pathname.match(/^\/file\/d\/([a-zA-Z0-9_-]+)\/view$/u)?.[1];
        if(id)pdf='https://drive.google.com/uc?export=download&id='+id;
      }
      if(!pdf)continue;
      const id=night?'christmas_night':/Mass at Dawn/iu.test(title)?'christmas_dawn'
        :/Christmas Novena/iu.test(title)?NOVENA:/Vigil/iu.test(title)?'vigil':'day';
      if(night&&!date.endsWith('-12-25')||id==='vigil')continue;
      editions.set(id,{id,title,printDate,url:pdf,sourceUrl:url.href});
    }
    return editions;
  } finally {doc.window.close();}
}

function parseMissalette(text,edition){
  const {title,printDate,sourceUrl}=edition;
  const dateExpression=new RegExp('\\b0?'+Number(printDate.slice(-2))+' '+month(printDate)+' '+printDate.slice(0,4)+'\\b','iu');
  if(!dateExpression.test(clean(text)))throw Error('ph-missalette-date-mismatch');
  if(edition.id===NOVENA&&!/Christmas Novena/iu.test(text))throw Error('ph-novena-mismatch');
  const rows=text.normalize('NFKC').split(/\r?\n/u).map(clean).filter(s=>s&&!dateExpression.test(s)
    &&!/^LITURGY OF THE (?:WORD|EUCHARIST)$|^CHRISTMAS NOVENA [–-] \w+ DAY$|^FEAST OF THE HOLY FAMILY$/iu.test(s));
  function range(start,end,required=true){
    const i=rows.findIndex(s=>start.test(s));
    const j=i<0?-1:rows.findIndex((s,n)=>n>i&&end.test(s));
    if(i<0||j<0){
      if(required)throw Error('ph-missalette-missing-'+start.source);
      return null;
    }
    return [rows[i].replace(start,'').trim(),rows.slice(i+1,j)];
  }
  const data={};
  for(const [key,marker] of [['reading1',/^(?:1st|First) Reading\s+/iu],['reading2',/^(?:2nd|Second) Reading\s+/iu],['gospel',/^Gospel (?=(?:Mt|Mk|Lk|Jn|Matthew|Mark|Luke|John)\b)/iu]]){
    const gospel=key==='gospel';
    const part=range(marker,gospel?/^The Gospel of the Lord\./iu:/^The Word of the Lord\./iu,key!=='reading2');
    if(!part)continue;
    const [cit,body]=part;
    const i=body.findIndex(s=>/^[RP]\s*[–-]\s*A reading/iu.test(s));
    if(i<0||!/\d/u.test(cit))throw Error('ph-missalette-reading-intro');
    let j=gospel?body.findIndex(s=>/^All\s*[–-]\s*Glory to you/iu.test(s)):i+1;
    if(!gospel)while((/^(?:to|of|from|the|according|Saint)\b/u.test(body[j]||'')||/\b(?:prophet|to|to the|of|of the)$/iu.test(body[j-1]))&&j<i+3)j++;
    if(j<=i)throw Error('ph-missalette-reading-end');
    const intro=body.slice(i,j).join(' ').replace(/^[RP]\s*[–-]\s*/u,'');
    const prose=clean(body.slice(j+(gospel?1:0)).join(' '));
    if(prose.length<45||/[\uE000-\uF8FF]|(?:All|[PR])\s*–|^OR$|\b(?:Shorter|Longer) (?:Form|Version)/iu.test(prose))throw Error('ph-missalette-ambiguous-reading');
    data[key]=section([line(intro,'','intro'),line(prose,'','body')],cit);
  }
  const [psalm,verses]=range(/^Responsorial Psalm\s+/iu,/^(?:2nd Reading|Second Reading|Gospel Acclamation)/iu);
  const parts=verses.join(' ').split(/\*\s*/u);
  const refrain=parts.shift().replace(/^R\s*[–-]\s*/iu,'').replace(/\s+R\.\s+M\..*$/u,'');
  // Read the printed response and starred verses only. The music block is separate.
  const stanzas=parts.map(s=>s.match(/^(.+?)\s+R\.(?:\s|$)/u)?.[1]);
  if(!refrain||stanzas.length<2||stanzas.some(s=>!s)||/[\uE000-\uF8FF]/u.test([refrain,...stanzas].join('')))throw Error('ph-missalette-psalm');
  data.psalm=section([line(refrain,'R.'),...stanzas.map(s=>line(s,'Versicle'))],psalm);
  const [cite,acclamation]=range(/^Gospel Acclamation\b/iu,/^Gospel \w+\s*\d/iu);
  const ac=acclamation.join(' ').replace(/^All\s*[–-]\s*/iu,'').match(/^(Alleluia,?\s*alleluia[.!])\s*(.+?)\s*(Alleluia,?\s*alleluia[.!])/iu);
  if(!ac)throw Error('ph-missalette-acclamation');
  data.gospel_accl=section([line(ac[1],'R.'),line(ac[2],'Versicle'),line(ac[3],'R.')],cite);
  for(const [key,start,end] of [['entrance',/^Entrance Antiphon$/iu,/^Greeting$/iu],['communion',/^Communion Antiphon$/iu,/^Prayer after Communion$/iu]]){
    const result=range(start,end,false);
    if(!result)continue;
    const body=result[1].join(' ').replace(/^\(To be recited[^)]*\)\s*/iu,'');
    const citation=body.match(/\s*\(((?:cf\.\s*)?[A-Za-z0-9 ]+\s+\d[\d:(),.a-f –-]*)\)$/iu);
    const value=citation?body.slice(0,citation.index):body;
    if(value&&value.length<500&&!/–|\bOR\b/u.test(value))data[key]=section([line(value)],citation?.[1]);
  }
  for(const [key,start] of [['collect',/^Collect(?: \(Opening Prayer\))?$/iu],['prayer_offerings',/^Prayer over the Offerings$/iu],['prayer_after',/^Prayer after Communion$/iu]]){
    const result=range(start,/^All\s*[–-]\s*Amen/iu,false);
    if(!result)continue;
    const body=result[1].join(' ').replace(/^P\s*[–-]\s*/iu,'').replace(/^Let us pray\.\s*/iu,'');
    if(!body||body.length>1100||/All\s*–|[\uE000-\uF8FF]/u.test(body))continue;
    data[key]=section(body.split(/ (?=Through (?:our Lord Jesus Christ|Christ our Lord)\b|Who lives and reigns with you)/u).map(s=>line(s)));
  }
  if(!data.reading2&&(new Date(printDate+'T12:00:00Z').getUTCDay()===0||/Holy Family|Christmas Eve|Mass During the Day/iu.test(title)))throw Error('ph-missalette-second-reading');
  return {title,sourceUrl,sourcePage:INDEX,sourceMode:'ph-word-life-pdf',data};
}

function createPhilippineSource(date,fetchImpl){
  let index;
  async function editions(){
    const response=await fetchImpl(INDEX,{signal:AbortSignal.timeout(10000),redirect:'error'});
    if(!response.ok)throw Error('ph-missalette-index-'+response.status);
    const html=await response.text();
    if(html.length>1000000)throw Error('ph-missalette-index-size');
    return findEditions(html,date);
  }
  return async function load(variant,choices,snapshots){
    const list=await (index ||= editions());
    const novena=list.get(NOVENA);
    if(novena)choices.set(NOVENA,{id:NOVENA,label:novena.title,sourceUrl:novena.sourceUrl});
    const edition=list.get(variant);
    if(!edition)return null;
    const file=await downloadPdf(edition.url,{maxBytes:6000000,fetchImpl:(url,init)=>fetchImpl(url,{...init,signal:AbortSignal.timeout(20000),redirect:url.startsWith('https://drive.google.com/')?'follow':'error'})});
    const text=file.pages.join('\n');
    const parsed=parseMissalette(text,edition);
    snapshots.push({url:edition.sourceUrl,status:200,kind:'pdf-extraction',sha256:file.sha256,body:text});
    return parsed;
  };
}
module.exports={createPhilippineSource,findEditions,parseMissalette,NOVENA};
