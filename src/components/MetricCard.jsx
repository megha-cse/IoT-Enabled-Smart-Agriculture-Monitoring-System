import { Droplets, Thermometer, CloudSun, Sun, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const iconMap = { Droplets, Thermometer, CloudSun, Sun };

export default function MetricCard({ title, value, unit, note, trend, icon, tone, progress }) {
  const Icon = iconMap[icon] || Droplets;
  const TrendIcon = trend?.startsWith('+') ? ArrowUpRight : ArrowDownRight;
  return (
    <article className="metric-card">
      <div className="metric-top">
        <div className={`metric-icon ${tone}`}><Icon size={20} /></div>
        <span className="metric-period">LIVE DEMO</span>
      </div>
      <p className="metric-title">{title}</p>
      <div className="metric-value">{value}<span>{unit}</span></div>
      <div className="metric-footer">
        <span className="metric-note">{note}</span>
        <span className={`trend ${trend?.startsWith('+') ? 'trend-up' : 'trend-down'}`}><TrendIcon size={14} />{trend}</span>
      </div>
      <div className="progress-track"><div className={`progress-fill ${tone}`} style={{ width: `${progress}%` }} /></div>
    </article>
  );
}
