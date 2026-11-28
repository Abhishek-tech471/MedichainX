/** Phase 2 cross-module activity bridge. Frontend demo only; not a trusted audit service. */
export type IntegrationEvent={id:string;actor:string;role:string;action:string;resource:string;category:string;severity:string;date:string;details:string;ip:string};
export function recordIntegrationEvent(input:Omit<IntegrationEvent,'id'|'date'|'ip'> & {date?:string;ip?:string}){
  const event:IntegrationEvent={...input,id:`INT-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,date:input.date||new Date().toLocaleString(),ip:input.ip||'LOCAL DEMO'};
  try{
    const key='mx_integration_events';const events:IntegrationEvent[]=JSON.parse(localStorage.getItem(key)||'[]');localStorage.setItem(key,JSON.stringify([event,...events].slice(0,500)));
    const auditKey='mx_audit_logs';const logs:any[]=JSON.parse(localStorage.getItem(auditKey)||'[]');localStorage.setItem(auditKey,JSON.stringify([{...event,id:`AUD-${event.id}`,category:event.category},...logs].slice(0,500)));
  }catch{/* storage unavailable: integration event is best-effort */}
  return event;
}
export function getIntegrationEvents():IntegrationEvent[]{try{return JSON.parse(localStorage.getItem('mx_integration_events')||'[]')}catch{return[]}}
