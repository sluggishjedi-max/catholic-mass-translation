'use strict';
const assert=require('node:assert/strict');
const {memoryFirestore}=require('./test-daily-service');
const {createDailyService}=require('../functions/daily-service');
const {collectVaticanDay}=require('../functions/daily-functions');
const {romeToday,koreaToday}=require('../functions/daily-schema');
(async()=>{
 const calls=[],stub={collectScheduledDay:async(value,runId)=>{calls.push({value,runId});return{duplicate:false,results:[{status:'ready'}]};}};
 for(const time of ['2026-11-05T23:15:00Z','2026-05-31T22:15:00Z'])await collectVaticanDay(stub,{scheduleTime:time},new Date(time));
 // A run-now Scheduler event may name tomorrow's next scheduled attempt.
 // Only the execution clock decides which source date is available.
 const realDate=Date,futureSchedule='2099-11-07T23:15:00Z';
 try{global.Date=class extends realDate{constructor(...args){super(...(args.length?args:['2026-11-06T00:12:00Z']));}static now(){return new realDate('2026-11-06T00:12:00Z').getTime();}};await collectVaticanDay(stub,{scheduleTime:futureSchedule});await collectVaticanDay(stub,{scheduleTime:'2026-10-01T22:15:00Z'});}finally{global.Date=realDate;}
 assert.deepEqual(calls.map(call=>call.value),[{country:'VA',date:'2026-11-06',source:'official',variant:'day'},{country:'VA',date:'2026-06-01',source:'official',variant:'day'},{country:'VA',date:'2026-11-06',source:'official',variant:'day'},{country:'VA',date:'2026-11-06',source:'official',variant:'day'}]);
 assert.deepEqual(calls.map(call=>call.runId),['vatican-daily-2026-11-06','vatican-daily-2026-06-01','vatican-daily-2026-11-06','vatican-daily-2026-11-06']);
 const christmasDate=new Date('2026-12-24T23:15:00Z');
 await collectVaticanDay(stub,{},christmasDate);
 assert.equal(calls.at(-1).value.date,'2026-12-25');
 assert.equal(calls.at(-1).runId,'vatican-daily-2026-12-25');
 const runtime=require('../functions/daily-runtime').createRuntime(calls.at(-1).value);
 try{
  const variants=new Set(['day','christmas_night','christmas_dawn']);
  assert.deepEqual(new Set(runtime.variants()),variants);
  runtime.snapshots.push({url:'https://www.societaslaudis.org/en/2026-12-25/mass/',status:200,body:
    '<main><a href="/en/2026-12-25/mass/ad-tertiam">Missa – Ad Tertiam</a></main>'});
  assert.deepEqual(new Set(runtime.refreshVariantChoices().map(choice=>choice.id)),variants);
 }finally{runtime.close();}
 assert.equal(romeToday(new Date('2026-11-05T22:59:00Z')),'2026-11-05');assert.equal(romeToday(new Date('2026-11-05T23:00:00Z')),'2026-11-06');
 assert.equal(koreaToday(new Date('2026-11-05T23:15:00Z')),'2026-11-06');
 const db=memoryFirestore();let requests=0,queued=0,available=false;
 const source='<html><body><h3>연중 제31주간 금요일</h3><h4>제1독서</h4><h5>필리 3,17―4,1</h5><p>▥ 사도 바오로의 필리피서 말씀입니다.</p><p>형제 여러분, 여러분은 나를 본받는 사람이 되십시오. 주님 안에 굳건히 서 있으십시오.</p><h4>화답송 시편 122(121),1-2</h4><p>◎ 기뻐하며 주님의 집으로 가리라.</p><p>○ 주님의 집에 가자 할 제 나는 기뻤노라.</p><h4>복음 환호송</h4><p>◎ 알렐루야.</p><p>○ 그리스도의 말씀을 굳게 간직하여라.</p><p>◎ 알렐루야.</p><h4>복음</h4><h5>루카 16,1-8</h5><p>✠ 루카가 전한 거룩한 복음입니다.</p><p>그때에 예수님께서 제자들에게 말씀하셨다. 어떤 부자가 집사를 두었는데 그 집사에게 할 일을 맡겼다.</p></body></html>';
 const service=createDailyService({db,enqueue:async()=>{queued++;},logger:{warn(){}},fetchImpl:async()=>{requests++;return new Response(available?source:'<html><body>The dated source is being prepared.</body></html>');}});
 const input={country:'KR',date:'2026-11-06'},runId='fixture-scheduled-day';
 await assert.rejects(()=>service.collectScheduledDay(input,runId),/scheduled-source-incomplete/);
 const firstAttempt=(await db.collection('daily_mass_runs').doc(runId).get()).data();assert.equal(firstAttempt.done,1);assert.equal(firstAttempt.failed,1);
 await db.collection('daily_mass_jobs').doc(runId+'__KR_2026-11-06_official').set({lastError:'Previous source attempt'},{merge:true});available=true;
 const result=await service.collectScheduledDay(input,runId);assert.equal(result.results[0].status,'ready');assert(requests>0);assert.equal(queued,0,'Direct scheduled collection also queued a background duplicate');
 assert.equal((await db.collection('daily_mass_jobs').doc(runId+'__KR_2026-11-06_official').get()).data().lastError,'','A successful retry retained an obsolete source error');
 const published=await service.store.get({...input,sourceId:'official',variant:'day'});assert(published.parsed.data.gospel.text.includes('집사'));
 const before=requests;assert.equal((await service.collectScheduledDay(input,runId)).duplicate,true);assert.equal(requests,before);
 const run=(await db.collection('daily_mass_runs').doc(runId).get()).data();assert.equal(run.status,'completed');assert.equal(run.done,1);assert.equal(run.failed,0);
 const failureDb=memoryFirestore(),failure=createDailyService({db:failureDb,enqueue:async()=>{throw Error('Unexpected background task');},logger:{warn(){}},fetchImpl:async()=>{throw Error('fixture-source-temporarily-unavailable');}});
 const failed={country:'TW',date:'2026-12-04'},failedRun='fixture-scheduled-retry';
 for(let attempt=0;attempt<2;attempt++)await assert.rejects(()=>failure.collectScheduledDay(failed,failedRun));
 const failedState=(await failureDb.collection('daily_mass_runs').doc(failedRun).get()).data();assert.equal(failedState.done,1);assert.equal(failedState.failed,1,'Retries counted the same scheduled day more than once');
 console.log('Vatican daily schedule: Rome winter/summer date rollover, direct source parsing/storage, no background duplicate, idempotent replay, and retry-safe failure counters passed.');
})().catch(error=>{console.error(error);process.exitCode=1;});
