import { Menu, Search, ChevronDown, CalendarDays } from 'lucide-react';

export default function Header({ onMenu }) {
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open menu"><Menu size={21} /></button>
      <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
      <div className="topbar-actions">
        <div className="date-chip"><CalendarDays size={16} /><span>Today, 23 Dec 2026</span></div>
        <button className="icon-button search-button" aria-label="Search"><Search size={19} /></button>
        <button className="user-menu"><span className="avatar small-avatar">M</span><span>Megha</span><ChevronDown size={15} /></button>
      </div>
    </header>
  );
}
