/** Shared browser-persisted batch registry used by inventory, logistics, verification and recalls. */
export interface BatchRecord {
  id: string; name: string; manufacturer: string; mfg: string; expiry: string;
  quantity: number; registered: boolean; events: string[];
}
const STORAGE_KEY = 'mx_batch_registry';
const seed: BatchRecord[] = [
  {id:'PCM-24-081',name:'Paracetamol 500mg',manufacturer:'MedSupply India',mfg:'2026-08-12',expiry:'2027-08-12',quantity:1240,registered:true,events:['Batch registered by manufacturer','Shipment dispatched from Jaipur','Received at City Hospital · Agra']},
  {id:'AMX-24-117',name:'Amoxicillin 250mg',manufacturer:'HealthFirst Pharma',mfg:'2026-02-18',expiry:'2027-02-18',quantity:84,registered:true,events:['Batch registered by manufacturer','Shipment created · Lucknow']},
  {id:'INS-24-053',name:'Insulin Glargine',manufacturer:'BioCare Ltd.',mfg:'2026-06-14',expiry:'2026-12-14',quantity:42,registered:true,events:['Batch registered by manufacturer','Cold-chain shipment created · Delhi']},
  {id:'AZI-24-044',name:'Azithromycin 500mg',manufacturer:'MedSupply India',mfg:'2026-05-03',expiry:'2027-05-03',quantity:310,registered:true,events:['Batch registered by manufacturer','Shipment delivered · Mathura']},
  {id:'DEMO-FAKE-001',name:'Unregistered demo medicine',manufacturer:'Unknown manufacturer',mfg:'2026-01-01',expiry:'2027-01-01',quantity:0,registered:false,events:[]},
];
function read(): BatchRecord[] {
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) as BatchRecord[] : seed; }
  catch { return seed; }
}
function write(rows: BatchRecord[]) { localStorage.setItem(STORAGE_KEY, JSON.stringify(rows)); }
export function getBatchRegistry(): BatchRecord[] {
  const rows = read();
  // One-time migration from the existing inventory store, keeping the live stock quantity authoritative.
  try {
    const inventory = JSON.parse(localStorage.getItem('mx_inventory') || '[]') as {batch:string;name:string; supplier:string; qty:number; expiry:string}[];
    let changed = false;
    for (const item of inventory) {
      const existing = rows.find(b => b.id.toLowerCase() === item.batch.toLowerCase());
      if (existing && existing.quantity !== item.qty) { existing.quantity = item.qty; changed = true; }
      else if (!existing) { rows.push({id:item.batch,name:item.name,manufacturer:item.supplier,mfg:'',expiry:item.expiry,quantity:item.qty,registered:true,events:['Imported from inventory catalogue']}); changed = true; }
    }
    if (changed || !localStorage.getItem(STORAGE_KEY)) write(rows);
  } catch { if (!localStorage.getItem(STORAGE_KEY)) write(rows); }
  return rows;
}
export function findBatch(batchId: string): BatchRecord | undefined {
  return getBatchRegistry().find(b => b.id.toLowerCase() === batchId.trim().toLowerCase());
}
export function registerBatch(batch: BatchRecord): void {
  const rows = getBatchRegistry();
  const index = rows.findIndex(b => b.id.toLowerCase() === batch.id.toLowerCase());
  if (index >= 0) rows[index] = {...rows[index], ...batch}; else rows.push(batch);
  write(rows);
}
export function updateBatchQuantity(batchId: string, quantity: number): void {
  const rows = getBatchRegistry();
  const batch = rows.find(b => b.id.toLowerCase() === batchId.toLowerCase());
  if (batch) { batch.quantity = quantity; write(rows); }
}
export function addBatchEvent(batchId: string, event: string): void {
  const rows = getBatchRegistry();
  const batch = rows.find(b => b.id.toLowerCase() === batchId.toLowerCase());
  if (batch) { batch.events = [...batch.events, event]; write(rows); }
}
