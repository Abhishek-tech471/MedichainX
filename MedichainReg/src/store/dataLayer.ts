/** Shared frontend demo registry: unified batch identity across modules. */
export type SharedBatch={batchId:string;medicine:string;manufacturer:string;expiry:string;quantity:number;source:string;updatedAt:string;status?:string};
const KEY='mx_shared_batches';
export function getSharedBatches():SharedBatch[]{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}}
export function upsertSharedBatch(batch:Omit<SharedBatch,'updatedAt'> & {updatedAt?:string}){const all=getSharedBatches();const next={...batch,updatedAt:batch.updatedAt||new Date().toISOString()};const idx=all.findIndex(x=>x.batchId.toLowerCase()===batch.batchId.toLowerCase());if(idx>=0)all[idx]={...all[idx],...next};else all.unshift(next);localStorage.setItem(KEY,JSON.stringify(all));return next;}
export function getSharedBatch(batchId:string){return getSharedBatches().find(x=>x.batchId.toLowerCase()===batchId.trim().toLowerCase())||null;}
export function syncSharedBatchQuantity(batchId:string,quantity:number){const b=getSharedBatch(batchId);if(b)upsertSharedBatch({...b,quantity});}
