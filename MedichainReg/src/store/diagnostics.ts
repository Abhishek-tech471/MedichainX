import { getLedger, verifyLedgerIntegrity } from './blockchain';
import { getSharedBatches } from './dataLayer';

export type Diagnostic={name:string;status:'pass'|'warn'|'fail';detail:string};
const safeRead=(key:string):any[]=>{try{const v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v:[]}catch{return[]}};
export async function runSystemDiagnostics():Promise<Diagnostic[]>{
 const inventory=safeRead('mx_inventory'); const recalls=safeRead('mx_recalls'); const shipments=safeRead('mx_shipments'); const cold=safeRead('mx_coldchain'); const shared=getSharedBatches(); const registry=safeRead('mx_batch_registry'); const ledger=getLedger();
 const checks:Diagnostic[]=[];
 const duplicateIds=(rows:any[],key:string)=>rows.filter((x,i)=>rows.findIndex(y=>String(y?.[key]).toLowerCase()===String(x?.[key]).toLowerCase())!==i);
 const dupInventory=duplicateIds(inventory,'batch'); checks.push({name:'Inventory batch identifiers',status:dupInventory.length?'warn':'pass',detail:dupInventory.length?`${dupInventory.length} duplicate batch identifier(s) found.`:`${inventory.length} inventory entries checked; no duplicate batch IDs.`});
 const negative=inventory.filter(x=>Number(x?.qty)<0);checks.push({name:'Inventory quantities',status:negative.length?'fail':'pass',detail:negative.length?`${negative.length} item(s) have negative stock.`:'All inventory quantities are non-negative.'});
 const activeRecallIds=new Set(recalls.filter(r=>!['closed','resolved','completed'].includes(String(r?.status||'').toLowerCase())).map(r=>String(r?.batch||r?.batchId||'').toLowerCase()));
 const recallStock=inventory.filter(i=>activeRecallIds.has(String(i?.batch||'').toLowerCase()));checks.push({name:'Recall / inventory alignment',status:recallStock.length?'warn':'pass',detail:recallStock.length?`${recallStock.length} inventory batch(es) have active recall flags and require quarantine review.`:'No active recalled batch IDs currently match inventory.'});
 const sharedMissing=inventory.filter(i=>!shared.some(b=>b.batchId.toLowerCase()===String(i?.batch||'').toLowerCase()));checks.push({name:'Shared batch registry',status:sharedMissing.length?'warn':'pass',detail:sharedMissing.length?`${sharedMissing.length} inventory batch(es) are absent from the shared registry.`:`Shared registry contains ${shared.length} batch(es); inventory IDs matched.`});
 checks.push({name:'Shipment records',status:'pass',detail:`${shipments.length} shipment record(s) stored locally.`});
 checks.push({name:'Cold-chain records',status:'pass',detail:`${cold.length} cold-chain record(s) stored locally.`});
 checks.push({name:'Batch registry',status:'pass',detail:`${registry.length} registry record(s) available.`});
 const chain=await verifyLedgerIntegrity();checks.push({name:'Simulated ledger integrity',status:chain.valid?'pass':'fail',detail:chain.valid?`${ledger.length} transaction(s) checked; hash links are intact.`:`Ledger issue at transaction ${chain.index+1}: ${chain.reason}`});
 return checks;
}
export function exportDemoData(){const keys=Object.keys(localStorage).filter(k=>k.startsWith('mx_'));const data:Record<string,unknown>={exportedAt:new Date().toISOString(),application:'MediChainX demo',data:{}};for(const key of keys){try{(data.data as Record<string,unknown>)[key]=JSON.parse(localStorage.getItem(key)||'null')}catch{(data.data as Record<string,unknown>)[key]=localStorage.getItem(key)}}return data;}
