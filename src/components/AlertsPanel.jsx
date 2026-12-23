import { AlertTriangle, CheckCircle2, Info, ArrowUpRight } from 'lucide-react';

const iconMap = { warning: AlertTriangle, success: CheckCircle2, info: Info };

export default function AlertsPanel({ alerts }) {
  return (
    <section className="panel alerts-panel">
      <div className="panel-heading">
        <div><h3>Field alerts</h3><p>Things that may need your attention</p></div>
        <span className="alert-count">2 active</span>
      </div>
      <div className="alert-list">
        {alerts.map((alert) => {
          const Icon = iconMap[alert.level] || Info;
          return <div className={`alert-row ${alert.level}`} key={alert.id}>
            <div className="alert-icon"><Icon size={17} /></div>
            <div className="alert-copy"><strong>{alert.title}</strong><span>{alert.detail}</span><small>{alert.time}</small></div>
          </div>;
        })}
      </div>
      <button className="all-alerts">See all alerts <ArrowUpRight size={14} /></button>
    </section>
  );
}
