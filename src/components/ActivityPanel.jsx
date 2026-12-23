import { Droplets, Thermometer, Activity, Clock3, ArrowUpRight } from 'lucide-react';

const icons = { droplet: Droplets, thermometer: Thermometer, activity: Activity };

export default function ActivityPanel({ activities }) {
  return (
    <section className="panel activity-panel">
      <div className="panel-heading">
        <div><h3>Recent activity</h3><p>Latest updates from your field</p></div>
        <button className="text-button">View all <ArrowUpRight size={14} /></button>
      </div>
      <div className="activity-list">
        {activities.map((item) => {
          const Icon = icons[item.type] || Activity;
          return <div className="activity-row" key={item.id}>
            <div className="activity-icon"><Icon size={17} /></div>
            <div className="activity-copy"><strong>{item.title}</strong><span>{item.detail}</span></div>
            <div className="activity-time"><Clock3 size={12} />{item.time}</div>
          </div>;
        })}
      </div>
    </section>
  );
}
