import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {readScenarios} from '../tools/inspect-data.mjs';
test('合成资料可读取并保留交付顺序',()=>{const r=readScenarios();assert.ok(r.scenarios.length>=2);assert.match(r.sha256,/^[0-9a-f]{64}$/);for(const s of r.scenarios){assert.ok(s.deliveries.length>0);assert.ok(s.initial);}});
test('损坏封装不能被资料检查器接受',()=>{const dir=mkdtempSync(join(tmpdir(),'wire-'));try{const p=join(dir,'bad.json');writeFileSync(p,JSON.stringify([{name:'broken',initial:{},deliveries:[{type:'x',data:{}}]}]));assert.throws(()=>readScenarios(p),/交付封装无效/);}finally{rmSync(dir,{recursive:true});}});
