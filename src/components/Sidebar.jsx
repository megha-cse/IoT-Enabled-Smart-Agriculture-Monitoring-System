import { Sprout, LayoutDashboard, Waves, ChartNoAxesCombined, Bell, Settings, HelpCircle, Leaf, X } from 'lucide-react';

const items = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Field monitoring', icon: Waves },
  { label: 'Analytics', icon: ChartNoAxesCombined },
  { label: 'Alerts', icon: Bell, count: '2' }
];

export default function Sidebar({ active, onNavigate, open, onClose }) {
  return (
    <>
      {open && <button className="mobile-overlay" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Sprout size={23} /></div>
          <div><strong>AgriSense</strong><span>SMART FARMING</span></div>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close menu"><X size={19} /></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          {items.map(({ label, icon: Icon, count }) => (
            <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => { onNavigate(label); onClose(); }}>
              <Icon size={19} strokeWidth={1.8} />
              <span>{label}</span>
              {count && <small>{count}</small>}
            </button>
          ))}
        </nav>

        <div className="workspace-label tools-label">PREFERENCES</div>
        <nav className="side-nav">
          <button className="nav-item" onClick={() => onNavigate('Settings')}><Settings size={19} /><span>Settings</span></button>
          <button className="nav-item" onClick={() => onNavigate('Help & support')}><HelpCircle size={19} /><span>Help & support</span></button>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Leaf size={18} /></div>
            <strong>Grow smarter</strong>
            <p>Your farm insights, all in one place.</p>
            <span>FRONTEND DEMO</span>
          </div>
          <div className="profile">
            <div className="avatar">M</div>
            <div className="profile-info"><strong>Megha</strong><span>Farm administrator</span></div>
            <span className="online-dot" />
          </div>
        </div>
      </aside>
    </>
  );
}
