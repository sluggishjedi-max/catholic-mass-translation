'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
(async()=>{
 const records=new Map(),reads={};let offline=false,revision='published edit',specialRevision='published special edit';
 const entry=text=>({id:'1.4 kyrie',jurisdiction:'KR',type:'part',order:0,lines:[{text_kr:text}]});
 const special=title=>({jurisdiction:'KR',vigils:[{id:'christmas_vigil',names:{KR:title}}]});
 records.set('country_special_liturgies:KR',{savedAt:Date.now(),items:[special('stale cached special')]});
 records.set('order_of_mass:KR:source-layout-v1',{savedAt:Date.now(),items:[entry('stale cached edit')]});records.set('prayer_data:KR',{savedAt:Date.now(),items:[{id:'cached-prayer',jurisdiction:'KR'}]});
 const request=result=>{const value={result};queueMicrotask(()=>value.onsuccess?.());return value;};
 const database={
  transaction(){
   return{objectStore(){
    return{get:key=>request(records.get(key)),put:(value,key)=>{records.set(key,value);return request(key);}};
   }};
  }
 };
 const db={collection(name){return{where(){return{async get(options){reads[name]=(reads[name]||0)+1;if(offline)throw Error('offline');if(name==='country_special_liturgies')assert.equal(options?.source,'server');const rows=name==='order_of_mass'?[entry(revision)]:name==='country_special_liturgies'&&specialRevision?[special(specialRevision)]:[];return{docs:rows.map(data=>({data:()=>data}))};}};}};}};
 const sandbox={console:{warn(){}},setTimeout,clearTimeout,indexedDB:{open:()=>request(database)},CustomEvent:class{constructor(name,init){this.name=name;this.detail=init?.detail;}},dispatchEvent(){},firebase:{apps:[{}],initializeApp(){},firestore:()=>db}};sandbox.globalThis=sandbox;vm.createContext(sandbox);vm.runInContext(fs.readFileSync('JS file/firebase_data_loader.js','utf8'),sandbox);
 await sandbox.ordoFirebaseDataApi.ensure('mass',['KR']);assert.equal(reads.order_of_mass,1);assert.equal(sandbox.uploadedCountryMassData.KR.ordinary[0].lines[0].text_kr,'published edit','A fresh local cache hid an editor publication');
 assert.equal(reads.country_special_liturgies,1);
 assert.equal(sandbox.uploadedCountrySpecialLiturgies.KR.vigils[0].names.KR,specialRevision);
 revision='second published edit';specialRevision='second special publication';await sandbox.ordoFirebaseDataApi.ensure('mass',['KR'],{force:true});assert.equal(reads.order_of_mass,2);assert.equal(sandbox.uploadedCountryMassData.KR.ordinary[0].lines[0].text_kr,revision);
 assert.equal(sandbox.uploadedCountrySpecialLiturgies.KR.vigils[0].names.KR,specialRevision);
 offline=true;await sandbox.ordoFirebaseDataApi.ensure('mass',['KR'],{force:true});assert.equal(sandbox.uploadedCountryMassData.KR.ordinary[0].lines[0].text_kr,revision,'The last published ordinary was unavailable offline');
 assert.equal(sandbox.uploadedCountrySpecialLiturgies.KR.vigils[0].names.KR,specialRevision,'The last published special Mass was unavailable offline');
 offline=false;specialRevision='';
 await sandbox.ordoFirebaseDataApi.ensure('mass',['KR'],{force:true});
 assert.equal(sandbox.uploadedCountrySpecialLiturgies.KR,undefined,'A stale scope survived an empty server result');
 await sandbox.ordoFirebaseDataApi.ensure('prayers',['KR']);assert.equal(reads.prayer_data||0,0,'Auxiliary data lost its existing fast-cache behavior');
 console.log('Ordinary and special publication: reload revalidates a fresh cache, explicit refresh sees the next edit, offline fallback retains the last publication, and auxiliary caches stay fast.');
})().catch(error=>{console.error(error);process.exitCode=1});
