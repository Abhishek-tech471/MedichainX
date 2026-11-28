import { Bell, Search, Menu, ChevronDown, UserCircle2, LogOut } from 'lucide-react';
import { logout, currentProfile } from '../../pages/Auth';
import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import type { UserRole } from '../../types';

const roles: UserRole[] = ['Administrator', 'Doctor', 'Patient', 'Hospital', 'Manufacturer', 'Distributor', 'Pharmacy', 'Laboratory', 'Regulator'];
interface Props { onMenu: () => void; title: string; }

export default function Navbar({ onMenu, title }: Props) {
  const { role, setRole } = useAppStore();
  const profile = currentProfile();
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(false);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button menu-button" onClick={onMenu}><Menu size={20} /></button>
        <div className="breadcrumb"><span>Workspace</span><b>/</b><strong>{title}</strong></div>
      </div>
      <div className="topbar-actions">
        <div className="search-box"><Search size={16} /><input placeholder="Search patients, batches..." /><kbd>⌘ K</kbd></div>
        <div className="relative">
          <button className="icon-button notification-button" onClick={() => setNotifications(!notifications)}><Bell size={19} /><i /></button>
          {notifications && (
            <div className="popover notification-pop">
              <strong>Notifications</strong>
              <div className="notice"><span className="notice-dot red" />Temperature excursion detected<small>Batch MED-2841 · 12 min ago</small></div>
              <div className="notice"><span className="notice-dot blue" />New access request<small>Dr. Sharma · 38 min ago</small></div>
              <div className="notice"><span className="notice-dot amber" />Recall status updated<small>RX-2026-014 · 1 hr ago</small></div>
            </div>
          )}
        </div>
        {profile?.role !== 'Patient' && (
          <div className="role-select-wrap">
            <button className="role-select" onClick={() => setOpen(!open)}>
              <span className="avatar"><UserCircle2 size={20} /></span>
              <span className="role-text"><small>Demo role</small><strong>{profile?.name || role}</strong></span>
              <ChevronDown size={15} />
            </button>
            {open && (
              <div className="popover role-pop">
                {roles.map((r) => (
                  <button key={r} className={`role-option ${r === role ? 'selected' : ''}`} onClick={() => { setRole(r); setOpen(false); }}>
                    {r}{r === role && <span>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        <button className="mx-logout" title="Sign out" onClick={logout}><LogOut size={16} /></button>
      </div>
    </header>
  );
}
