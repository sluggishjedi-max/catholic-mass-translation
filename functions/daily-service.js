'use strict';
const crypto=require('node:crypto');
const {createStore}=require('./daily-store');
const {resolveKtcg}=require('./daily-ktcg');
const {countries:conoSurCountries,archivedConoSurFetch}=require('./daily-cono-sur');
const {COUNTRIES,COLLECTION,JOBS,RUNS,countryCode,isoDate,sourceId,recordId,datesFrom,koreaToday,providers,PARSER_REVISION}=require('./daily-schema');
function requestIdentity(value){
  const country=countryCode(value.country),date=isoDate(value.date);
  const source=country==='VN'?(value.source||'hanoi'):'official';
  const profile=source==='ktcg'?(value.profile==='VIETNAM_NORTH'?'VIETNAM_NORTH':'VIETNAM_SOUTH'):'';
  const variant=String(value.variant||'day');
  const id=sourceId(country,source,profile);recordId(id,variant);
  return {country,date,source,profile,variant,sourceId:id};
}
function createDailyService({db,enqueue,logger=console,fetchImpl=fetch,runtimeFactory}){
  const store=createStore(db),metadataCache=new Map();
  async function metadata(country){
    const existing=metadataCache.get(country);if(existing&&Date.now()-existing.savedAt<600000)return existing.value;
    const codes=[...new Set([country,'KR',country==='GB-WLS'?'GB-ENG':country,...(conoSurCountries.has(country)?['AR']:[])])];
    const snapshots=await Promise.all(codes.map(code=>db.collection('country_mass_metadata').where('jurisdiction','==',code).get()));
    const value=Object.fromEntries(snapshots.flatMap(snapshot=>snapshot.docs.map(doc=>{const data=doc.data();return [data.jurisdiction,data];})));
    metadataCache.set(country,{value,savedAt:Date.now()});return value;
  }
  async function queueOne(identity,runId,{onDemand=false}={}){
    const input=requestIdentity(identity),id=runId+'__'+input.country+'_'+input.date+'_'+input.sourceId;
    const reference=db.collection(JOBS).doc(id);
    const shouldEnqueue=await db.runTransaction(async tx=>{
      const snapshot=await tx.get(reference);
      if(snapshot.exists)return false;
      tx.create(reference,{...input,runId,status:'queued',createdAt:new Date().toISOString(),onDemand});return true;
    });
    if(shouldEnqueue){
      try{await enqueue({...input,jobId:id,runId,onDemand});}
      catch(error){await reference.delete();throw error;}
    }
    return shouldEnqueue;
  }
  async function queueRange({start=koreaToday(),days=30,countries=Object.keys(COUNTRIES),runId='manual-'+crypto.randomUUID(),onDemand=false}={}){
    countries=[...new Set(countries.map(countryCode))];
    const dates=datesFrom(isoDate(start),Number(days));
    const ref=db.collection(RUNS).doc(runId);
    const planned=dates.length*countries.reduce((total,country)=>total+providers(country).length,0);
    const previous=await ref.get();
    if(previous.exists&&Number(previous.data().done||0)>=planned){
      const status=previous.data().failed?'completed-with-errors':'completed';
      if(previous.data().status!==status)await ref.set({status},{merge:true});
      return {runId,queued:0,start,days:dates.length,countries};
    }
    await ref.set({start,days:dates.length,countries,planned,status:'queuing',createdAt:new Date().toISOString(),parserRevision:PARSER_REVISION},{merge:true});
    let queued=0;
    // Interleave countries so one source host is not hammered with 30 dates at once.
    for(const date of dates)for(const country of countries)for(const provider of providers(country)){
      if(await queueOne({country,date,...provider},runId,{onDemand}))queued++;
    }
    await ref.set({status:'queued',queued:planned,newlyQueued:queued,finishedQueuingAt:new Date().toISOString()},{merge:true});
    return {runId,queued,start,days:dates.length,countries};
  }
  async function collectScheduledDay(value,runId){
    const request=requestIdentity(value),jobId=runId+'__'+request.country+'_'+request.date+'_'+request.sourceId;
    const run=db.collection(RUNS).doc(runId),job=db.collection(JOBS).doc(jobId),createdAt=new Date().toISOString();
    // The scheduler awaits collection itself, so a failed source can trigger
    // its retry policy. No background task is also queued for this same job.
    await db.runTransaction(async tx=>{
      const [runSnapshot,jobSnapshot]=await Promise.all([tx.get(run),tx.get(job)]);
      if(!runSnapshot.exists)tx.create(run,{start:request.date,days:1,countries:[request.country],planned:1,queued:1,status:'queued',createdAt,parserRevision:PARSER_REVISION,execution:'scheduled-direct'});
      if(!jobSnapshot.exists)tx.create(job,{...request,runId,status:'queued',createdAt,onDemand:false});
    });
    const result=await collect({...request,runId,jobId});
    if(!result.duplicate&&(!result.results?.length||result.results.some(item=>item.status!=='ready'))){
      throw Error('scheduled-source-incomplete:'+request.country+':'+request.date);
    }
    return result;
  }
  async function collect(input){
    const request=requestIdentity(input),job=db.collection(JOBS).doc(input.jobId);
    const claimed=await db.runTransaction(async tx=>{
      const snapshot=await tx.get(job),previous=snapshot.exists?snapshot.data():{};
      if(previous.status==='completed')return false;
      if(previous.leaseUntil>Date.now())throw Error('collection-already-running');
      tx.set(job,{status:'running',leaseUntil:Date.now()+500000,startedAt:new Date().toISOString(),lastError:''},{merge:true});return true;
    });
    if(!claimed)return {duplicate:true};
    let runtime;
    const results=[];
    async function finish(status,extra={}){
      const runRef=db.collection(RUNS).doc(input.runId);
      await db.runTransaction(async tx=>{
        const [jobSnapshot,runSnapshot]=await Promise.all([tx.get(job),tx.get(runRef)]);
        const previous=jobSnapshot.exists?jobSnapshot.data():{},failed=status!=='completed';
        tx.set(job,{status,leaseUntil:0,results,finishedAt:new Date().toISOString(),counted:true,failedCounted:failed,...extra},{merge:true});
        if(runSnapshot.exists){
          const run=runSnapshot.data(),done=Number(run.done||0)+(previous.counted?0:1),failures=Number(run.failed||0)+(failed?1:0)-(previous.counted&&previous.failedCounted?1:0);
          tx.set(runRef,{done,failed:failures,status:done>=run.planned?(failures?'completed-with-errors':'completed'):'running',updatedAt:new Date().toISOString()},{merge:true});
        }
      });
    }
    try{
      const createRuntime=runtimeFactory||require('./daily-runtime').createRuntime;
      let sourceDocuments;
      if(request.country==='TW'){
        try{sourceDocuments=await require('./daily-taiwan').collectTaiwanDocuments({date:request.date,db,fetchImpl});}
        catch(error){if(!/12-(?:24|25)$/u.test(request.date))throw error;}
      }
      let kpvPrayerSupplement;
      if(request.source==='ktcg' && request.variant==='day'){
        const daily=await store.get({...request,source:'hanoi',sourceId:'hanoi',profile:''});
        if(daily?.publishedKind==='collected' && daily.date===request.date && daily.parsed?.sourceUrl
            && daily.collectionStatus!=='partial')kpvPrayerSupplement=daily.parsed;
      }
      runtime=createRuntime(request,{metadata:await metadata(request.country),fetchImpl:conoSurCountries.has(request.country)?archivedConoSurFetch(db,fetchImpl):fetchImpl,sourceDocuments,kpvPrayerSupplement,ktcgProvider:(date,profile,instance)=>resolveKtcg(date,profile,instance)});
      if(request.country==='PT'&&request.date.endsWith('-11-02'))runtime.setSourceDocuments(await require('./daily-portugal').collectPortugalDocuments({date:request.date,context:runtime.portugalContext(),db,fetchImpl}));
      await store.registerVariants(request,runtime.variantChoices());
      const variants=runtime.variants(),registered=new Set(variants);
      for(const variant of variants){
        const scoped={...request,variant};
        try{
          let result, htmlError;
          try{result=await runtime.collect(variant);}catch(error){htmlError=error;}
          if((htmlError||!result.validation.complete)&&request.country==='PT'&&variant==='day'&&!request.date.endsWith('-11-02')){
            try{
              runtime.setSourceDocuments(await require('./daily-portugal').collectPortugalDocuments({date:request.date,context:runtime.portugalContext(),db,fetchImpl}));
              result=await runtime.collect(variant);htmlError=null;
            }catch(error){logger.warn('Portuguese daily lectionary fallback unavailable',{date:request.date,error:error.message});}
          }
          if(htmlError)throw htmlError;
          result.comparison=runtime.ktcgComparison||null;
          const saved=await store.appendCollected(scoped,result);
          results.push({variant,status:result.validation.complete?'ready':'partial',missing:result.validation.missing,...saved});
        }catch(error){
          await store.status(scoped,error);results.push({variant,status:'unavailable',error:String(error.message).slice(0,400)});
          logger.warn('Daily Mass source unavailable',{country:request.country,date:request.date,source:request.sourceId,variant,error:error.message});
        }
        let discovered=false;
        for(const choice of runtime.refreshVariantChoices?.()||[])if(!registered.has(choice.id)){
          if(registered.size>=128)throw Error('publisher-mass-count-exceeded');
          registered.add(choice.id);variants.push(choice.id);discovered=true;
        }
        if(discovered)await store.registerVariants(request,runtime.variantChoices());
      }
      await finish(results.every(result=>result.status==='ready')?'completed':'completed-with-errors');
      return {country:request.country,date:request.date,source:request.sourceId,results};
    }catch(error){
      // Discovery can fail before a runtime/variant exists (for example an
      // unpublished dated PDF). Persist that attempt on the requested head as
      // well, so clients do not retain an older error or see "not collected".
      await store.status(request,error);
      await finish('failed',{lastError:String(error.message).slice(0,400)});throw error;
    }
    finally{runtime?.close();}
  }
  async function read(value,{queueMissing=false,includeSourceMasses=queueMissing}={}){
    const request=requestIdentity(value),record=await store.get(request);
    if(queueMissing&&(!record?.parsed||record.latestParserRevision!==PARSER_REVISION)){
      const date=new Date(request.date+'T12:00:00Z'),today=new Date(koreaToday()+'T12:00:00Z');
      const offset=(date-today)/86400000;
      // Repair already-published fixed fallbacks even when the user is
      // checking a later feast. Keep new missing-date collection at 30 days.
      const repairFixed=!!record?.parsed?.fallbackSource?.calendarInvariant&&offset<366;
      if(offset>=-7&&(offset<30||repairFixed))await queueOne(request,'demand-'+PARSER_REVISION+'-'+koreaToday(),{onDemand:true});
    }
    // The editor reads the exact selected snapshot. Public translation reads
    // additionally receive the other independently published Masses for this
    // source/date, so a local feast cannot conceal the temporal formulary.
    if(includeSourceMasses&&record?.parsed&&record.publishedKind!=='edited'){
      const masses=await store.publishedSourceMasses(request);
      if(masses.length)return {...record,parsed:{...record.parsed,sourceMasses:masses}};
    }
    return record;
  }
  return {store,queueOne,queueRange,collect,collectScheduledDay,read,requestIdentity,
    async sourceFile(request,number,id){const version=await store.version(request,number);if(!version)return null;const provenance=await store.provenance(request,version),selected=provenance.files.find(file=>file.id===id);if(!selected)return null;const file=await require('./daily-pdf').readPdf(db,id);return file?{...file,metadata:{...file.metadata,name:selected.name||file.metadata.name}}:null;},
    async collectionJob(value,runId){
      if(!/^[a-zA-Z0-9_-]{1,120}$/.test(String(runId||'')))throw Error('invalid-run-id');
      const request=requestIdentity(value),snapshot=await db.collection(JOBS).doc(runId+'__'+request.country+'_'+request.date+'_'+request.sourceId).get();
      if(!snapshot.exists)return {status:'not-found'};
      const job=snapshot.data();return {status:job.status,results:job.results||[],lastError:job.lastError||'',startedAt:job.startedAt||'',finishedAt:job.finishedAt||''};
    },
    async list({country,start,days=30}){
      country=countryCode(country);
      const dates=datesFrom(start,days);
      const snapshots=await db.getAll(...dates.map(date=>db.collection(COLLECTION).doc(require('./daily-schema').dayId(country,date))));
      return snapshots.map((snapshot,index)=>({key:snapshot.id,date:dates[index],...(snapshot.exists?snapshot.data():{country,status:'not-collected'})}));
    },
    async runs(){const data=await db.collection(RUNS).orderBy('createdAt','desc').limit(10).get();return data.docs.map(doc=>({id:doc.id,...doc.data()}));}
  };
}
module.exports={createDailyService,requestIdentity};
