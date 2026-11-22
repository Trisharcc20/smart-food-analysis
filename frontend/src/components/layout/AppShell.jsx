import { NavLink, Outlet } from 'react-router-dom';
import {
  Leaf, LayoutDashboard, Search, ChartColumn, Sprout, Scale, ShieldCheck,
  Package, Bell, ScanFace, BrainCircuit, MessageCircle, Settings, Menu
} from 'lucide-react';
import { useState } from 'react';

const groups = [
  { label: 'WORKSPACE', links: [
    ['/dashboard', LayoutDashboard, 'Dashboard'], ['/foods', Search, 'Food Explorer'],
    ['/nutrition', ChartColumn, 'Nutrition'], ['/ayurveda', Sprout, 'Ayurveda'] ] },
  { label: 'YOUR TOOLS', links: [
    ['/compare', Scale, 'Compare Foods'], ['/compatibility', ShieldCheck, 'Compatibility'],
    ['/inventory', Package, 'Inventory'], ['/notifications', Bell, 'Notifications'],
    ['/prakriti', ScanFace, 'Prakriti Profile'] ] },
  { label: 'COMING LATER', links: [
    ['/ml', BrainCircuit, 'ML Insights'], ['/assistant', MessageCircle, 'AI Assistant'],
    ['/admin', Settings, 'Admin'] ] },
];

export default function AppShell() {
  const [open, setOpen] = useState(false);
  return (
    <div className="app-layout">
      <aside className={'sidebar ' + (open ? 'sidebar-open' : '')}>
        <div className="brand"><span className="brand-icon"><Leaf size={22}/></span><div><strong>SmartFood<span className="brand-dot">.</span></strong><small>INTELLIGENCE PLATFORM</small></div></div>
        <div className="sidebar-scroll">
          {groups.map(group => <section className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.links.map(([url, Icon, title]) =>
              <NavLink onClick={()=>setOpen(false)} key={url} to={url} className={({isActive}) => 'nav-link ' + (isActive?'nav-active':'')}>
                <Icon size={17} strokeWidth={1.8}/><span>{title}</span>
              </NavLink>)}
          </section>)}
        </div>
        <div className="sidebar-bottom"><span className="status-dot"/> Starter build · v0.1</div>
      </aside>
      {open && <button className="mobile-overlay" onClick={()=>setOpen(false)} aria-label="Close menu"/>}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu"><Menu size={22}/></button><span className="breadcrumb">PLATFORM <span>/</span> WORKSPACE</span></div>
          <div className="topbar-right"><span className="environment-tag">DEVELOPMENT</span><div className="avatar">SF</div></div>
        </header>
        <main className="page-content"><Outlet /></main>
        <footer className="footer">Educational demonstration · Nutritional data and traditional Ayurvedic knowledge must be clearly distinguished · Not medical advice.</footer>
      </div>
    </div>
  );
}
