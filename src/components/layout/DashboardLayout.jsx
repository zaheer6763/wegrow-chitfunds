import { NavLink, Outlet } from 'react-router-dom'
import { useState } from 'react'
import { Activity, Bell, ChevronDown, CircleHelp, CreditCard, LayoutDashboard, Menu, Search, Settings, Users, Wallet, X, Building2, Gavel } from 'lucide-react'

const nav = [
  { label: 'Overview', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Members', to: '/admin/members', icon: Users },
  { label: 'Chit groups', to: '/admin/chit-groups', icon: Wallet },
  { label: 'Payments', to: '/admin/payments', icon: CreditCard },
  { label: 'Auctions', to: '/admin/auctions', icon: Gavel },
  { label: 'Branches', to: '/admin/branches', icon: Building2 },
  { label: 'Staff', to: '/admin/staff', icon: Activity },
]
export default function DashboardLayout() {
  const [open, setOpen] = useState(false)
  return (
    <div className="app-shell">
      {open && <button aria-label="Close navigation" className="mobile-scrim" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">W</div>
          <div><strong>WeGrow</strong><span>CHITFUNDS</span></div>
          <button className="icon-button mobile-close" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18}/></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          {nav.map(({ label, to, icon: Icon }) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={18}/><span>{label}</span></NavLink>)}
        </nav>
        <div className="sidebar-bottom">
          <NavLink to="/admin/reports" className="nav-link"><Activity size={18}/>Reports</NavLink>
          <NavLink to="/admin/notifications" className="nav-link"><Bell size={18}/>Notifications</NavLink>
          <NavLink to="/settings" className="nav-link"><Settings size={18}/>Settings</NavLink>
          <div className="help-card"><CircleHelp size={18}/><div><b>Need a hand?</b><span>Explore the demo workspace</span></div></div>
          <div className="profile-mini"><div className="avatar">AD</div><div><b>Admin Demo</b><span>Super administrator</span></div><ChevronDown size={16}/></div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button menu-toggle" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
          <div className="breadcrumb">Workspace <span>/</span> <b>Overview</b></div>
          <div className="top-actions"><button className="search-pill"><Search size={16}/> <span>Search anything</span><kbd>⌘ K</kbd></button><button className="icon-button notification-button" aria-label="Notifications"><Bell size={19}/><i/></button><div className="top-avatar">AD</div></div>
        </header>
        <div className="page-content"><Outlet/></div>
      </main>
    </div>
  )
}