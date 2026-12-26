'use strict';

// A publisher can return the entire reading in one block. Keep the summary
// and introduction separate before interpreting any marginal verse numbers.
function normalizeReading(section) {
  if (!section?.lines?.length) return;
  for (const choice of section.options || []) normalizeReading(choice);
  const reference = section.cit_vn?.match(/\b(\d+)\s*,\s*(\d+)\s*(?:[-–]\s*(\d+))?/u);
  if (!reference) return;
  let changed=false;
  if (section.lines.length===1 && section.lines[0].role==='body') {
    const lines=section.lines[0].text.split('\n');
    const intro=lines.findIndex(text=>/^(?:Bài trích|[✠✝]?\s*Tin Mừng Chúa)/iu.test(text));
    if (intro>=0 && intro<=1 && lines.length>intro+1) {
      const row=(role,text)=>({role,sp:'',text});
      section.lines=[...(intro?[row('summary',lines[0])]:[]),row('intro',lines[intro].replace(/^[✠✝]\s*/u,'')),row('body',lines.slice(intro+1).join('\n'))];
      changed=true;
    }
  }
  const [,chapter,first,last]=reference;
  for (const line of section.lines) {
    if (line.role!=='body') continue;
    const text=line.text.replace(/^(\d{1,3})(?:[ ]+(\d{1,3})\s+|\n)(?=\p{Lu})/u,
      (marker,c,v)=>c===chapter && (!v || v===first)?'':marker)
      .replace(/^(\d{1,3})(?=[“«])/gmu,(value)=>last && +value>=+first && +value<=+last?'':value);
    if (text!==line.text) {line.text=text;changed=true;}
  }
  if (changed) section.text=section.lines.map(l=>l.text).join('\n');
}

function normalizeVietnameseReadings(parsed,originals) {
  for(const key of ['reading1','reading2','gospel'])normalizeReading(parsed.data?.[key]);
  const gospel=parsed.data?.gospel;
  if (!gospel?.lines || gospel.options?.length) return;
  const body=gospel.lines.find(l=>l.role==='body');
  const parts=body?.text.split(/\nHoặc đọc bài vắn này:[^\n]*\n/iu);
  if (parts?.length!==2) return;
  // Read the short reference from the same raw edition, before stripping
  // verse numbers. Never derive it from a different Vietnamese edition.
  const shortRef=originals.map(s=>s.body?.match(/Hoặc đọc bài vắn này[_*]*\s*:\s*([1-3]?\s*[\p{L}]+ \d+,\s*\d+(?:\s*[-.,–]\s*\d+)+)/iu)?.[1]).find(Boolean);
  if(!shortRef || !gospel.cit_vn?.startsWith(shortRef.split(',')[0]+',')) return;
  const fullRef=gospel.cit_vn.replace(/\s+bài dài$/iu,'');
  const summary=gospel.lines.find(l=>l.role==='summary')?.text;
  const normalize=s=>s?.replace(/[^\p{L}]/gu,'').toLowerCase();
  const short=parts[1].split('\n');
  if(summary && normalize(summary)===normalize(short[0]))short.shift();
  if(!short.join('').trim()||!parts[0].trim())return;
  const option=(id,label,cit_vn,value)=>{
    const lines=gospel.lines.map(l=>l===body?{...l,text:value.trim()}:{...l});
    return {id,label,kind:'proper',cit_vn,lines,text:lines.map(l=>l.text).join('\n')};
  };
  const full=option('A','Bài dài',fullRef,parts[0]),brief=option('B','Bài vắn',shortRef,short.join('\n'));
  parsed.data.gospel={text:full.text,lines:full.lines,cit_vn:fullRef,options:[full,brief],optionCits:[{cit_vn:fullRef},{cit_vn:shortRef}]};
}

module.exports={normalizeVietnameseReadings};
