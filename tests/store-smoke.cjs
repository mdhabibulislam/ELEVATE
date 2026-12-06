/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS transpilation harness for portable smoke tests. */
// Portable smoke test; run after npm ci. Transpile only local TS modules with the installed compiler.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require('fake-indexeddb/auto');
require.extensions['.ts'] = (module, file) => module._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText, file);
const store = require('../src/lib/store.ts');
const dates = require('../src/lib/dates.ts');
(async()=>{
 assert.equal(dates.localDate(new Date('2026-12-05T20:00:00Z'),'Asia/Dhaka'),'2026-12-06');
 assert.equal(dates.addMonths('2026-01-31',1),'2026-02-28');
 assert.match(store.uid(),/^[0-9a-f-]{36}$/);
 await store.openStore('smoke');
 assert.equal(store.all('weight_logs').length,0);
 store.put('weight_logs',{id:store.naturalId('weight_logs','2026-12-06'),date:'2026-12-06',weight_kg:48,notes:'',history:[]});
 await store.kvSet('test','flush');
 assert.equal(store.all('weight_logs').length,1);
 store.closeStore();
 const opening=store.openStore('smoke');
 // Simulate React reading the empty table while IndexedDB is still loading.
 assert.equal(store.all('weight_logs').length,0);
 await opening;
 assert.equal(store.all('weight_logs')[0].weight_kg,48);
 await Promise.all([store.openStore('other'),store.openStore('smoke')]);
 assert.equal(store.userId(),'smoke');
 assert.equal(store.all('weight_logs').length,1);
 await store.wipeLocal('smoke');
 await store.wipeLocal('other');
 console.log('PASS: dates, UUID, local save/reopen, stale-snapshot recovery, concurrent store opens.');
})().catch(e=>{console.error(e);process.exitCode=1;});
