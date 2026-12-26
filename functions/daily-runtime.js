'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {JSDOM,VirtualConsole}=require('jsdom');
const {COUNTRIES,PARSER_REVISION,isoDate,countryCode,digest}=require('./daily-schema');
const {discoverSourceMasses}=require('./daily-source-inventory');
const directory=path.join(__dirname,'daily-runtime');
let bundle;
function bundleFiles(){
  if(!bundle){const manifest=JSON.parse(fs.readFileSync(path.join(directory,'manifest.json'),'utf8'));bundle={manifest,html:fs.readFileSync(path.join(directory,'index.html'),'utf8'),sources:new Map()};}
  return bundle;
}
function scriptSource(file){const files=bundleFiles();if(!files.sources.has(file))files.sources.set(file,fs.readFileSync(path.join(directory,file),'utf8'));return files.sources.get(file);}
function safeSourceUrl(value){
  const url=new URL(value);
  if(url.protocol!=='https:'||url.username||url.password||url.port||!url.hostname.includes('.')||/^(?:localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(url.hostname)||url.hostname.endsWith('.internal'))throw Error('source-url-not-public');
  return url;
}
function createRuntime(input,{metadata={},fetchImpl=fetch,ktcgProvider,sourceDocuments,kpvPrayerSupplement}={}){
  const country=countryCode(input.country),date=isoDate(input.date),lang=COUNTRIES[country][1];
  const virtualConsole=new VirtualConsole();
  const dom=new JSDOM(bundleFiles().html,{url:new URL(bundleFiles().manifest.htmlFile||'index.html','https://sluggishjedi-max.github.io/catholic-mass-translation/').href,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole});
  const window=dom.window,context=dom.getInternalVMContext();
  const snapshots=[],nativeChoices=new Map(),parsedChoices=new Map(),discoveredSources=new Set(),collectedMasses=new Map();
  const philippineSource=country==='PH'?require('./daily-philippines').createPhilippineSource(date,fetchImpl):null;
  let snapshotBytes=0;
  const deadline=Date.now()+150000;
  let requests=0;
  window.ordoPrayerEditorPreview=true;window.ordoServerCollector=true;
  if(country==='JP')window.ordoJapanesePsalmRefrains=require('./japanese-psalm-refrains');
  if(input.source==='ktcg')window.ordoKpvPrayerSupplement=kpvPrayerSupplement;
  window.ordoSpecialDailyFormularies=require('./special-daily-formularies.json');
  window.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
  window.Headers=Headers;window.Request=Request;window.Response=Response;window.AbortController=AbortController;window.AbortSignal=AbortSignal;
  window.uploadedCountryMassMetadata=metadata;
  window.fetch=async(value,options={})=>{
    if(Date.now()>deadline||++requests>50)throw Error('source-request-budget-exceeded');
    const url=safeSourceUrl(value);
    if(/cloudfunctions\.net$/.test(url.hostname)||url.pathname.includes('geminiProxy'))throw Error('collector-does-not-call-app-or-ai-proxies');
    let target=url,response,requestOptions={...options};
    for(let redirect=0;redirect<6;redirect++){
      const headers=new Headers(requestOptions.headers||{}),cookies=dom.cookieJar.getCookieStringSync(target.href);
      if(cookies)headers.set('Cookie',cookies);
      response=await fetchImpl(target,{...requestOptions,headers,redirect:'manual',signal:AbortSignal.any([AbortSignal.timeout(Math.min(30000,Math.max(1,deadline-Date.now()))),...(options.signal?[options.signal]:[])])});
      for(const cookie of response.headers.getSetCookie?.()||[])try{dom.cookieJar.setCookieSync(cookie,target.href);}catch{}
      if(![301,302,303,307,308].includes(response.status))break;
      const location=response.headers.get('location');if(!location)break;
      target=safeSourceUrl(new URL(location,target).href);
      if(response.status===303||([301,302].includes(response.status)&&requestOptions.method==='POST'))requestOptions={method:'GET'};
      if(redirect===5)throw Error('too-many-source-redirects');
    }
    const copy=response.clone();
    const text=await copy.text();
    if(Buffer.byteLength(text)>5*1024*1024)throw Error('source-response-too-large');
    snapshotBytes+=Buffer.byteLength(text);
    if(snapshotBytes>12*1024*1024)throw Error('source-snapshot-budget-exceeded');
    snapshots.push({url:response.url||url.href,status:response.status,body:text});
    return response;
  };
  function run(code,name='daily-runtime-bridge'){return vm.runInContext(code,context,{filename:name,timeout:10000});}
  const loaded=new Set();
  function load(file){if(!loaded.has(file)){run(scriptSource(file),file);loaded.add(file);}}
  const appFile=bundleFiles().manifest.core.find(file=>/\/app_v[\d_]+(?:\.min)?\.js$/.test(file));
  if(!appFile)throw Error('Packaged application runtime is missing');
  for(const file of bundleFiles().manifest.core.filter(file=>file!==appFile))load(file);
  const special='JS file/lazy/special-'+country+'.js';if(bundleFiles().manifest.hashes[special])load(special);
  const missal='JS file/lazy/missal-'+lang+'.js';if(bundleFiles().manifest.hashes[missal])load(missal);
  if(country==='TW')load('JS file/countries/taiwan/taiwan_daily_mass_data.js');
  load(appFile);
  // jsdom does not execute dynamically inserted script elements. Resolve only
  // packaged app modules directly, and fail immediately for missing modules.
  window.__loadServerModule=src=>{
    const file=decodeURIComponent(String(src).split('?')[0]);
    if(!bundleFiles().manifest.hashes[file])throw Error('server-module-not-packaged:'+file);
    load(file);return Promise.resolve(true);
  };
  run('loadScriptOnce = src => __loadServerModule(src);');
  const [year,month,day]=date.split('-').map(Number);
  window.__collectorInput={...input,country,lang,year,month,day};
  window.__nativeSourceUrl='';
  run(`
    state.currentLoc=__collectorInput.lang;state.selectedLocationCode=__collectorInput.country;
    state.targetLang=__collectorInput.lang==='KR'?'EN':'KR';state.targetLocationCode=state.targetLang==='KR'?'KR':'US';
    state.useGps=false;state.vnReadingSource=__collectorInput.source==='ktcg'?'ktcg':'hanoi';state.vnReadingSourceConfirmed=true;
    state.gpsCoordinates=__collectorInput.profile==='VIETNAM_NORTH'?{lat:21.03,lon:105.85,lng:105.85}:{lat:10.78,lon:106.69,lng:106.69};
    getStrictDateBase=()=>({localDay:new Date(__collectorInput.year,__collectorInput.month-1,__collectorInput.day),hour:12,timeZone:'Asia/Seoul'});
    getActiveLiturgicalSourceDate=()=>new Date(__collectorInput.year,__collectorInput.month-1,__collectorInput.day,12);
    const collectorOriginalSourceEntryUrl=strictDailySourceEntryUrl;
    strictDailySourceEntryUrl=(lang,date,location)=>__nativeSourceUrl&&lang===__collectorInput.lang?__nativeSourceUrl:collectorOriginalSourceEntryUrl(lang,date,location);
    const collectorOriginalSpecialMassRecord=countrySpecialMassRecord;
    countrySpecialMassRecord=(date,location)=>__nativeSourceUrl?null:collectorOriginalSpecialMassRecord(date,location);
    state.liturgicalDateContext=null;
    state.liturgyInfo=buildGeneratedLiturgyInfo(getActiveLiturgicalSourceDate());
    fetchGeminiViaFirebase=async()=>{throw Error('AI is disabled in server collection');};
    const collectorOriginalFetchJinaHtml=fetchJinaHtml;
    fetchJinaHtml=(url,options={})=>collectorOriginalFetchJinaHtml(url,{...options,timeoutMs:Math.max(25000,options.timeoutMs||0)});
    const collectorOriginalCandidates=buildFetchCandidates;
    buildFetchCandidates=url=>[...new Set([url,...collectorOriginalCandidates(url)])];
  `);
  if(ktcgProvider){
    window.__ktcgProvider=async requestedDate=>ktcgProvider(requestedDate,input.profile||'VIETNAM_SOUTH',runtime);
    run('fetchKtcgkpvMassReadingJson = date => __ktcgProvider(formatDateIso(kpvMassPublicationDate(date)));');
  }
  const christmasDate=date.endsWith('-12-25');
  function christmasVariantId(kind){
    if(!christmasDate)return '';
    if(kind==='day')return 'day';
    if(kind==='vigil')return 'christmas_vigil';
    return ['night','dawn'].includes(kind)?'christmas_'+kind:'';
  }
  function isChristmasFormulary(title){
    if(!christmasDate)return false;
    window.__sourceLabel=title;
    return !!christmasVariantId(run('strictVariantKind(__sourceLabel)'));
  }
  function prepareDocuments(documents){
    if(!documents)return documents;
    return documents.flatMap(document=>{
      if(document.error||!document.text)return [document];
      window.__documentLines=document.text.split(/\r?\n/u);
      const markers=JSON.parse(JSON.stringify(run(`(()=>{const markers=__documentLines.flatMap((line,index)=>{const label=strictCleanLine(line);if(!label||label.length>140||/^[<〈]/u.test(label))return [];const kind=strictVariantKind(label);return kind?[{index,kind,label}]:[];});const hasCore=lines=>{const keys=lines.map(line=>strictIdentifySection(line,__collectorInput.lang)?.key);return keys.includes('reading1')&&keys.includes('gospel');};if(markers.length&&hasCore(__documentLines.slice(0,markers[0].index)))markers.unshift({index:0,kind:'day',label:''});return markers.filter((marker,index)=>hasCore(__documentLines.slice(marker.index+1,markers[index+1]?.index||__documentLines.length))).map(marker=>({...marker,end:markers.find(next=>next.index>marker.index)?.index||__documentLines.length}));})()`)));
      if(markers.length<2)return [document];
      return markers.map((marker,index)=>({...document,id:christmasVariantId(marker.kind)||(['first','second','third'].includes(marker.kind)?marker.kind:index===0?document.id:'pdf-'+digest({parent:document.id,label:marker.label}).slice(0,20)),label:marker.label||document.label,text:window.__documentLines.slice(marker.index,marker.end).join('\n')}));
    });
  }
  sourceDocuments=prepareDocuments(sourceDocuments);
  const runtime={
    window,run,snapshots,input:{...input,country,date,lang},
    setSourceDocuments(documents){sourceDocuments=prepareDocuments(documents);},
    portugalContext(){return JSON.parse(JSON.stringify(run(`(()=>{const date=getActiveLiturgicalSourceDate(),meta=getSeasonMeta(date),year=date.getFullYear()+(date>=getAdventStart(date.getFullYear())?1:0);return {...meta,cycle:['C','A','B'][year%3],title:state.liturgyInfo.names?.PT||'',temporalTitle:formatSeasonalName('PT',meta.season,meta.week,meta.day,meta.sundayCycle),rank:state.liturgyInfo.isSolemnity?'solemnity':state.liturgyInfo.meta?.rank||''};})()`)));},
    async fetch(url,options){return window.fetch(url,options);},
    legacyChoice(mass){window.__mass=mass;return JSON.parse(JSON.stringify(run('kpvMassCandidateAsLegacyChoice(__mass,getActiveLiturgicalSourceDate())')));},
    normalizeLegacy(payload){window.__legacy=payload;return JSON.parse(JSON.stringify(run('normalizeKpvMassReadingPayload(__legacy,getActiveLiturgicalSourceDate())')));},
    variantChoices(){const choices=sourceDocuments?.length?sourceDocuments.map(document=>({id:document.id,label:document.label})):JSON.parse(JSON.stringify(run(`(()=>{const date=getActiveLiturgicalSourceDate(),profile=specialLiturgyProfile(__collectorInput.country);if(isAllSoulsDate(date))return ['first','second','third'].map((id,index)=>({id,label:profile.allSouls?.[id]?.names?.[__collectorInput.lang]||profile.allSouls?.[id]?.names?.KR||'위령의 날 '+(index+1)+'미사'}));return [{id:'day',label:'당일 미사'},...profile.vigils.filter(entry=>entry.enabled!==false&&specialDefinitionMatchesDate(entry,date,__collectorInput.country)).map(entry=>({id:entry.id,label:entry.names?.[__collectorInput.lang]||entry.names?.KR||entry.id}))];})()`)));return choices.concat([...nativeChoices.values()].filter(choice=>!choices.some(existing=>existing.id===choice.id)));},
    refreshVariantChoices(){
      // The Latin Christmas publisher exposes a selector for the hours of
      // the Divine Office alongside the three Masses. The verified forms
      // already come from the Christmas calendar and its own source URLs.
      if(christmasDate&&country==='VA')return runtime.variantChoices();
      const native=collectedMasses.get('day')?.parsed;
      const identity=parsed=>digest({title:parsed.title,data:Object.fromEntries(['reading1','reading2','gospel'].map(key=>[key,parsed.data?.[key]||null]))});
      const addParsed=(mass,originals)=>{
        if(!mass?.id||!mass.data||isChristmasFormulary(mass.title)||native&&identity(mass)===identity(native))return;
        const id=mass.id==='day'?'source-day':mass.id;
        if(!/^[a-z][a-z0-9_-]{0,70}$/u.test(id))throw Error('invalid-publisher-mass-id');
        const {sourceMasses,...parsed}=mass;
        if(!parsedChoices.has(id)){
          parsedChoices.set(id,{parsed,snapshots:originals});
          nativeChoices.set(id,{id,label:mass.title||id,sourceUrl:mass.sourceUrl||'',sourceMode:mass.sourceMode||'publisher-formulary'});
        }
      };
      for(const collected of collectedMasses.values())for(const mass of collected.parsed.sourceMasses||[])addParsed(mass,collected.snapshots);
      if(!sourceDocuments)for(const source of snapshots.filter(source=>source.status===200&&!source.verification)){
        const key=digest({url:source.url,body:source.body});if(discoveredSources.has(key))continue;discoveredSources.add(key);
        window.__inventorySource=source.body;
        let inventorySource=source.body;
        if(country==='MX'){
          // An earlier HTTP-200 loading shell is not the dated CEM response.
          try{inventorySource=run('strictScopeMexicanCemDailySource(__inventorySource,getActiveLiturgicalSourceDate())');}catch{continue;}
        }
        const discovered=discoverSourceMasses({window,source:inventorySource,url:source.url,date,parse(html){
          // The CEM response has already been scoped to its exact dated row.
          // Preserve that declaration when parsing an isolated child formulary.
          window.__inventoryHtml=country==='MX'?date+' 00:00:00'+html:html;
          return JSON.parse(JSON.stringify(run(`(()=>{const saved=getStrictMassSelector;try{getStrictMassSelector=()=>({slot:'day'});return ordoDailyContent.normalizeParsed(sanitizeDailyAcclamationReferences(strictParseDailyMass(__collectorInput.lang,__inventoryHtml,getActiveLiturgicalSourceDate(),__collectorInput.country)));}finally{getStrictMassSelector=saved;}})()`)));
        }});
        for(const choice of discovered.links){
          if(!isChristmasFormulary(choice.label)&&!christmasVariantId(choice.id)&&!nativeChoices.has(choice.id))nativeChoices.set(choice.id,choice);
        }
        for(const mass of discovered.masses)addParsed(mass,[source]);
      }
      return runtime.variantChoices();
    },
    variants(){return runtime.variantChoices().map(choice=>choice.id);},
    async collect(variant='day'){
      const snapshotStart=snapshots.length;
      window.__variant=variant;window.__nativeSourceUrl=nativeChoices.get(variant)?.sourceUrl||'';
      run(`getStrictMassSelector=()=>({slot:__nativeSourceUrl||__variant==='day'||['first','second','third'].includes(__variant)?'day':'vigil',specialVigil:__nativeSourceUrl||__variant==='day'||['first','second','third'].includes(__variant)?'':__variant,sourceChoice:__nativeSourceUrl?__variant:'',allSoulsChoice:['first','second','third'].includes(__variant)?__variant:''});state.allSoulsNavChoice=['first','second','third'].includes(__variant)?__variant:'';`);
      const document=sourceDocuments?.find(item=>item.id===variant),stored=parsedChoices.get(variant);
      let parsed;
      try{
        if(philippineSource&&!stored&&!sourceDocuments){
          const novena=variant===require('./daily-philippines').NOVENA;
          try{
            parsed=await philippineSource(variant,nativeChoices,snapshots);
            if(!parsed&&novena)throw Error('ph-novena-not-published');
          }catch(error){
            if(novena)throw error;
            console.warn('PH missalette unavailable',date,variant,error.message);
          }
        }
        if(parsed){
          window.__phParsed=parsed;
          parsed=run('ordoDailyContent.normalizeParsed(sanitizeDailyAcclamationReferences(__phParsed))');
        }else if(stored)parsed=structuredClone(stored.parsed);
        else if(sourceDocuments){
          if(!document)throw Error('requested-pdf-mass-not-found');
          if(document.error)throw Error(document.error);
          window.__pdfSource='Title: '+document.label+'\nURL Source: '+document.sourceUrl+'\n\nMarkdown Content:\n'+document.text;
          parsed=run('ordoDailyContent.normalizeParsed(sanitizeDailyAcclamationReferences(strictParseDailyMass(__collectorInput.lang,__pdfSource,getActiveLiturgicalSourceDate(),__collectorInput.country)))');
          parsed.title=document.label||parsed.title;parsed.sourceUrl=document.sourceUrl;parsed.sourcePage=document.sourcePage;parsed.sourceFiles=[document.file];parsed.sourceMode='official-pdf';
          snapshots.push({url:document.sourceUrl,status:200,kind:'pdf-extraction',file:document.file,body:document.text});
        }else parsed=await run('Promise.resolve(dailySourceFetchers[__collectorInput.lang](getActiveLiturgicalSourceDate(),{locationCode:__collectorInput.country})).then(sanitizeDailyAcclamationReferences).then(ordoDailyContent.normalizeParsed)');
        window.__parsed=parsed;
        parsed=run('enforceChristmasGospelVariant(__parsed,getActiveLiturgicalSourceDate(),__collectorInput.lang)');
      }catch(error){
        if(!/12-(?:24|25)$/u.test(date)||variant==='ph-christmas-novena')throw error;
        await run('loadChristmasFormularies(getActiveLiturgicalSourceDate())');
        parsed=run('validatedBundledChristmasMass(__collectorInput.lang,getActiveLiturgicalSourceDate(),__collectorInput.country)');
        if(!parsed)throw error;
      }
      if(!stored&&!sourceDocuments){
        collectedMasses.set(variant,{parsed:JSON.parse(JSON.stringify(parsed)),snapshots:snapshots.slice(snapshotStart)});
        runtime.refreshVariantChoices();
        const title=value=>String(value||'').normalize('NFKC').replace(/\s+/gu,' ').trim().toLocaleLowerCase();
        const isolated=[...parsedChoices.entries()].find(([,choice])=>title(choice.parsed.title)===title(parsed.title));
        if(isolated){
          // Several complete formularies on one page are independent Masses.
          // Repeated scripture headings must not merge them into reading options.
          const [id,choice]=isolated;parsed={...parsed,...structuredClone(choice.parsed)};
          if(variant==='day'){parsedChoices.delete(id);nativeChoices.delete(id);}
        }
      }
      window.__parsed=parsed;
      parsed=run('enforceChristmasGospelVariant(__parsed,getActiveLiturgicalSourceDate(),__collectorInput.lang)');
      window.__parsed=parsed;
      // Evaluate completeness only after KPV native readings and matching
      // supplementary sections have been assembled for this Mass.
      parsed=input.source==='ktcg'
        ? await run('applyKpvMissalPrayers(__parsed,getActiveLiturgicalSourceDate())')
        : run('completeMissingDailyProperSections(__parsed,__collectorInput.lang,getActiveLiturgicalSourceDate())');
      window.__parsed=parsed;
      if(parsed.data?.collect && (country==='PH' ||
          (country==='US' && date>='2021-02-17' && parsed.properSources?.collect?.kind==='missal-supplement'))){
        // USCCB (Ash Wednesday 2021) and CBCP (Advent 2021) collect
        // conclusion. Preserve publisher text in the US and leave the Creed alone.
        const collect=parsed.data.collect;
        const ending=text=>typeof text==='string'?text.replace(/(Holy Spirit,\s*)one God(?=,\s*for ever and ever)/giu,'$1God'):text;
        for(const section of [collect,...(collect.options||[])]){
          if(section.text)section.text=ending(section.text);
          for(const line of section.lines||[])if(line.text)line.text=ending(line.text);
        }
      }
      const validation=run(`({missing:missingCoreDailyReadingSections(__parsed,getActiveLiturgicalSourceDate(),__collectorInput.lang,__collectorInput.country),fixed:countrySpecialMassRecord(getActiveLiturgicalSourceDate(),__collectorInput.country)?.fetchDaily===false})`);
      if(validation.missing.length&&!validation.fixed&&!Object.keys(parsed.data||{}).length)throw Error('incomplete-source:'+validation.missing.join(','));
      const result=JSON.parse(JSON.stringify(parsed));
      if(input.source==='ktcg'&&runtime.ktcgComparison?.selectedProvider==='ktcgkpv.org'){
        result.sourceUrl='https://ktcgkpv.org/readings/mass-reading';result.sourceName='KTCG · ktcgkpv.org';
      }
      const originals=snapshots.slice(snapshotStart);
      if(stored)originals.push(...stored.snapshots);
      if(country==='VN')require('./daily-vietnamese-readings').normalizeVietnameseReadings(result,originals);
      if(!originals.length)originals.push({url:'app-bundle://'+PARSER_REVISION+'/'+country+'/'+date+'/'+variant,status:200,kind:'compiled-data',body:JSON.stringify({parsed:result})});
      collectedMasses.set(variant,{parsed:result,snapshots:originals});
      return {parsed:result,validation:{complete:!validation.missing.length||validation.fixed,missing:validation.missing,fixed:validation.fixed},parserRevision:PARSER_REVISION,snapshots:originals,fingerprint:digest({parsed:result,sources:originals.filter(s=>s.status===200&&!s.verification).map(s=>({url:s.url,body:s.body.replace(/\r\n/g,'\n').trim()})).sort((a,b)=>a.url.localeCompare(b.url))})};
    },
    close(){dom.window.close();}
  };
  return runtime;
}
module.exports={createRuntime,safeSourceUrl};
