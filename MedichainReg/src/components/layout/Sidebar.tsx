import { useLocation, NavLink } from 'react-router-dom';
import { X, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { navigation, patientNavigation, doctorNavigation, hospitalNavigation, pharmacyNavigation, laboratoryNavigation, manufacturerNavigation, distributorNavigation, regulatorNavigation } from '../../data/navigation';
import { currentProfile } from '../../pages/Auth';
import { useAppStore } from '../../store/useAppStore';
import { canAccess } from '../../store/permissions';
interface Props { mobileOpen:boolean; onClose:()=>void; collapsed:boolean; onToggle:()=>void; }
export default function Sidebar({mobileOpen,onClose,collapsed,onToggle}:Props){
 const location=useLocation(); const role=useAppStore(s=>s.role); const profile=currentProfile(); const visibleNavigation=profile?.role==='Patient'?patientNavigation:profile?.role==='Doctor'?doctorNavigation:profile?.role==='Hospital'?hospitalNavigation:profile?.role==='Pharmacy'?pharmacyNavigation:profile?.role==='Laboratory'?laboratoryNavigation:profile?.role==='Manufacturer'?manufacturerNavigation:profile?.role==='Distributor'?distributorNavigation:profile?.role==='Regulator'?regulatorNavigation:navigation.filter(item=>canAccess(role,item.path));
 return <>
 {mobileOpen&&<div className="sidebar-overlay" onClick={onClose}/>}
 <aside className={`sidebar ${collapsed?'collapsed':''} ${mobileOpen?'mobile-open':''}`}>
  <div className="brand"><div className="brand-mark"><ShieldCheck size={23}/></div>{!collapsed&&<div><div className="brand-name">MediChain<span>X</span></div><div className="brand-sub">HEALTHCARE TRUST</div></div>}<button className="mobile-close" onClick={onClose}><X size={18}/></button></div>
  <div className="nav-caption">{profile?.role==='Patient'?'PATIENT SPACE':profile?.role==='Doctor'?'DOCTOR SPACE':profile?.role==='Hospital'?'HOSPITAL SPACE':profile?.role==='Pharmacy'?'PHARMACY SPACE':profile?.role==='Laboratory'?'LAB SPACE':profile?.role==='Manufacturer'?'MANUFACTURER SPACE':profile?.role==='Distributor'?'DISTRIBUTOR SPACE':profile?.role==='Regulator'?'REGULATOR SPACE':'WORKSPACE'}</div>
  <nav className="nav-list">{visibleNavigation.map(({label,path,icon:Icon})=><NavLink key={path} to={path} onClick={onClose} title={collapsed?label:undefined} className={({isActive})=>`nav-item ${isActive?'active':''}`}><Icon size={18}/>{!collapsed&&<span>{label}</span>}{label==='Risk Detection'&&!collapsed&&<span className="nav-alert">3</span>}</NavLink>)}</nav>
  {!collapsed&&<div className="sidebar-footer"><div className="network-card"><div className="network-dot"/><div><strong>Demo network</strong><small>Simulation environment</small></div></div><div className="sidebar-footnote">MediChainX · Prototype v0.1</div></div>}
  <button className="collapse-btn" onClick={onToggle}>{collapsed?<ChevronRight size={17}/>:<ChevronLeft size={17}/>}</button>
 </aside></>;
}
