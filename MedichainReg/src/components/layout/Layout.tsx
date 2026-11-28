import { Outlet, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { navigation, patientNavigation, doctorNavigation, hospitalNavigation, pharmacyNavigation, laboratoryNavigation } from '../../data/navigation';
import { currentProfile } from '../../pages/Auth';
export default function Layout(){const [mobileOpen,setMobileOpen]=useState(false);const [collapsed,setCollapsed]=useState(false);const location=useLocation();const profile=currentProfile();const activeNav=profile?.role==='Patient'?patientNavigation:profile?.role==='Doctor'?doctorNavigation:profile?.role==='Hospital'?hospitalNavigation:profile?.role==='Pharmacy'?pharmacyNavigation:profile?.role==='Laboratory'?laboratoryNavigation:navigation;const title=activeNav.find(n=>n.path===location.pathname)?.label||'Overview';return <div className="app-shell"><Sidebar mobileOpen={mobileOpen} onClose={()=>setMobileOpen(false)} collapsed={collapsed} onToggle={()=>setCollapsed(!collapsed)}/><div className={`main-shell ${collapsed?'sidebar-collapsed':''}`}><Navbar title={title} onMenu={()=>setMobileOpen(true)}/><main className="main-content"><Outlet/></main></div></div>}
