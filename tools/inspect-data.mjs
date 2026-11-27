import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export function readScenarios(path = new URL('../data/scenarios.json', import.meta.url)) {
 const raw=readFileSync(path); const value=JSON.parse(raw);
 if(!Array.isArray(value)||!value.length) throw new Error('缺少场景');
 for(const s of value){
  if(typeof s.name!=='string'||!s.initial||!Array.isArray(s.deliveries)) throw new Error('场景封装无效');
  const ids=new Set();
  for(const d of s.deliveries){
   if(ids.has(d.delivery_id)||typeof d.type!=='string'||!d.data||!Number.isFinite(Date.parse(d.received_at))) throw new Error('交付封装无效');
   ids.add(d.delivery_id);
  }
 }
 return {scenarios:value,sha256:createHash('sha256').update(raw).digest('hex')};
}
if(process.argv[1] && import.meta.url===new URL(process.argv[1],'file:').href){
 const {scenarios,sha256}=readScenarios();
 console.log(JSON.stringify({资料摘要:sha256,场景:scenarios.map(s=>({名称:s.name,交付数:s.deliveries.length,记录类型:[...new Set(s.deliveries.map(d=>d.type))]}))},null,2));
}
